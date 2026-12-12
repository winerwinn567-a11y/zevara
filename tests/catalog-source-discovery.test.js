"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { buildCatalogSourceDiscoveryQueue } = require("../features/catalog-source-discovery.js");

test("covers the complete live catalog and every existing enrichment batch", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const root = path.join(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const dir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(dir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))
  }));
  const queue = buildCatalogSourceDiscoveryQueue({ catalog, batches });
  assert.equal(queue.summary.catalogCount, catalog.length);
  assert.equal(queue.items.length, catalog.length);
  assert.equal(new Set(queue.items.map(item => item.catalogId)).size, catalog.length);
  assert.equal(queue.summary.candidateUrlsAreEvidence, false);
  assert.ok(queue.items.every(item => item.candidateIsEvidence === false));
});

test("creates one safe official-source research record for every catalog item", () => {
  const queue = buildCatalogSourceDiscoveryQueue({
    catalog: [
      { id: 1, name: "Vendor A", officialWebsiteUrl: "https://vendor-a.example/", pricingUrl: "https://vendor-a.example/pricing" },
      { id: 2, name: "Vendor B", officialWebsiteUrl: "https://vendor-b.example/" }
    ],
    batches: []
  });
  assert.equal(queue.summary.catalogCount, 2);
  assert.equal(queue.items.length, 2);
  assert.deepEqual(queue.items.map(item => item.catalogId), [1, 2]);
  assert.equal(queue.items[0].pricingCandidateUrl, "https://vendor-a.example/pricing");
  assert.equal(queue.items[0].pricingCandidateStatus, "candidate_only_not_verified");
  assert.equal(queue.items[1].pricingCandidateUrl, null);
  assert.equal(queue.items[1].pricingCandidateStatus, "not_found");
});

test("rejects pricing URLs outside the vendor official domain and unsafe schemes", () => {
  const queue = buildCatalogSourceDiscoveryQueue({
    catalog: [
      { id: 1, name: "Vendor", officialWebsiteUrl: "https://vendor.example", pricingUrl: "https://vendor.example.attacker.test/pricing" },
      { id: 2, name: "Vendor 2", officialWebsiteUrl: "https://vendor2.example", pricingUrl: "javascript:alert(1)" }
    ],
    batches: []
  });
  assert.equal(queue.items[0].pricingCandidateUrl, null);
  assert.equal(queue.items[0].pricingCandidateStatus, "needs_manual_source_discovery");
  assert.equal(queue.items[1].pricingCandidateUrl, null);
});

test("attaches existing profile evidence without treating catalog URLs as evidence", () => {
  const queue = buildCatalogSourceDiscoveryQueue({
    catalog: [{ id: 1, name: "Vendor", officialWebsiteUrl: "https://vendor.example", pricingUrl: "https://vendor.example/pricing" }],
    batches: [{ file: "pilot.json", data: { records: [{ catalogId: 1, profile: {
      reviewState: "in_progress",
      evidence: [{ id: "official-price", url: "https://vendor.example/pricing", sourceType: "official_pricing_page", checkedAt: "2026-12-12", evidenceLevel: "primary" }]
    } }] } }]
  });
  assert.equal(queue.items[0].profileStatus, "in_progress");
  assert.deepEqual(queue.items[0].primaryEvidenceUrls, ["https://vendor.example/pricing"]);
  assert.equal(queue.items[0].pricingCandidateStatus, "candidate_only_not_verified");
  assert.equal(queue.items[0].candidateIsEvidence, false);
});

test("rejects duplicate catalog IDs, duplicate profile IDs, and profiles outside catalog", () => {
  assert.throws(() => buildCatalogSourceDiscoveryQueue({ catalog: [{ id: 1 }, { id: 1 }], batches: [] }), /duplicate catalog ID/);
  assert.throws(() => buildCatalogSourceDiscoveryQueue({
    catalog: [{ id: 1 }],
    batches: [{ data: { records: [{ catalogId: 1, profile: {} }, { catalogId: 1, profile: {} }] } }]
  }), /duplicate profile/);
  assert.throws(() => buildCatalogSourceDiscoveryQueue({
    catalog: [{ id: 1 }],
    batches: [{ data: { records: [{ catalogId: 2, profile: {} }] } }]
  }), /outside catalog/);
});

test("builds explicit pricing-field dispositions for every catalog ID", () => {
  const { buildCatalogPricingGapReport } = require("../features/catalog-pricing-gap-report.js");
  const report = buildCatalogPricingGapReport({
    catalog: [
      { id: 1, name: "Draft vendor", officialWebsiteUrl: "https://draft.example" },
      { id: 2, name: "Unprofiled vendor", officialWebsiteUrl: "https://unprofiled.example" }
    ],
    batches: [{
      file: "draft.json",
      data: { records: [{ catalogId: 1, profile: {
        reviewState: "in_progress",
        evidence: [{ id: "price", url: "https://draft.example/pricing", sourceType: "official_pricing_page", checkedAt: "2026-12-12", evidenceLevel: "primary" }],
        pricing: {
          pricingModel: "freemium", freePlan: "yes", freeTrial: "unknown",
          currency: "USD", startingPrice: 10, billingInterval: "monthly",
          pricingPageUrl: "https://draft.example/pricing", checkedAt: "2026-12-12",
          plans: [{ name: "Starter", status: "available", price: 10, currency: "USD", billingInterval: "monthly", evidenceRefs: ["price"] }],
          freePlanEvidenceRefs: ["price"], limits: [], regionalPricing: []
        }
      } }] }
    }]
  });
  assert.equal(report.summary.catalogCount, 2);
  assert.equal(report.summary.profiledCount, 1);
  assert.equal(report.summary.notStartedCount, 1);
  assert.equal(report.items.length, 2);
  assert.equal(report.items[0].pricingReviewState, "in_progress_needs_independent_review");
  assert.equal(report.items[0].fields.pricingModel.status, "present_in_draft");
  assert.equal(report.items[0].fields.freeTrial.status, "unknown_or_missing");
  assert.equal(report.items[0].fields.plans.count, 1);
  assert.equal(report.items[0].fields.freePlanEvidence.status, "linked");
  assert.equal(report.items[1].pricingReviewState, "needs_source_discovery");
  assert.equal(report.items[1].fields.pricingPage.status, "not_found");
});

test("pricing gap report assigns a disposition to every live catalog ID", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const { buildCatalogPricingGapReport } = require("../features/catalog-pricing-gap-report.js");
  const root = path.join(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const dir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(dir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))
  }));
  const report = buildCatalogPricingGapReport({ catalog, batches });
  assert.equal(report.items.length, catalog.length);
  assert.equal(new Set(report.items.map(item => item.catalogId)).size, catalog.length);
  assert.equal(report.summary.catalogCount, catalog.length);
  assert.equal(report.summary.profiledCount + report.summary.notStartedCount, catalog.length);
  assert.equal(report.items.every(item => item.pricingReviewState && item.fields && item.nextAction), true);
});

test("joins live source scan to every catalog pricing review and keeps claims unverified", () => {
  const { buildCatalogPricingGapReport } = require("../features/catalog-pricing-gap-report.js");
  const report = buildCatalogPricingGapReport({
    catalog: [
      { id: 1, name: "Vendor One", officialWebsiteUrl: "https://one.example" },
      { id: 2, name: "Vendor Two", officialWebsiteUrl: "https://two.example" },
      { id: 3, name: "Vendor Three", officialWebsiteUrl: "https://three.example" }
    ],
    batches: [],
    sourceAudit: { items: [
      { catalogId: 1, pages: [{ kind: "homepage", status: "http_ok_html" }, { kind: "pricing", status: "http_ok_html", finalUrl: "https://one.example/pricing", pricingSignals: [{ type: "price", match: "$19/month", context: "Starter $19/month", verified: false, reviewState: "candidate_needs_review" }] }] },
      { catalogId: 2, pages: [{ kind: "homepage", status: "http_ok_html" }] },
      { catalogId: 3, pages: [{ kind: "homepage", status: "timeout" }] }
    ] }
  });
  assert.equal(report.items.length, 3);
  assert.equal(report.items[0].liveSourceReview.state, "pricing_claims_need_manual_verification");
  assert.equal(report.items[0].liveSourceReview.claimCandidates[0].sourceUrl, "https://one.example/pricing");
  assert.equal(report.items[0].liveSourceReview.claimCandidates[0].verified, false);
  assert.equal(report.items[1].liveSourceReview.state, "pricing_source_not_reached");
  assert.equal(report.items[2].liveSourceReview.state, "official_source_unreachable");
  assert.equal(report.summary.liveSourceAuditCoverage, 3);
  assert.equal(report.summary.claimCandidatesAwaitingReview, 1);
});
