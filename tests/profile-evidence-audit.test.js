"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { auditProfileEvidence } = require("../features/profile-evidence-audit.js");

function todayInProjectTimezone() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const part = type => parts.find(item => item.type === type).value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function fixture(overrides = {}) {
  const profile = {
    schemaVersion: "1.0",
    reviewState: "in_progress",
    identity: { vendorName: "Vendor", productName: "Product", officialHomepageUrl: "https://vendor.example/" },
    pricing: { status: "current", pricingPageUrl: "https://vendor.example/pricing", checkedAt: "2026-12-05", startingPrice: 10, pricingModel: "subscription" },
    monetization: { affiliateStatus: "not_checked", approvedTrackingUrl: null, approvalCheckedAt: null, disclosureRequired: true },
    evidence: [{
      id: "price-source", url: "https://vendor.example/pricing/", sourceType: "official_pricing_page",
      checkedAt: "2026-12-05", evidenceLevel: "primary", supports: ["Current plan price"]
    }],
    capabilities: { features: [{ name: "Feature A", evidenceRefs: ["price-source"] }] },
    review: { reviewedAt: "2026-12-05", reviewer: null, method: "official_source_review" }
  };
  return {
    catalog: [{ id: 1, name: "Product" }],
    batches: [{ file: "fixture.json", data: { records: [{ catalogId: 1, name: "Product", profile: { ...profile, ...overrides } }] } }]
  };
}

test("matches current pricing only to the same dated official pricing evidence", () => {
  const report = auditProfileEvidence({ ...fixture(), today: "2026-12-13" });
  assert.equal(report.metrics.currentPricingProfiles, 1);
  assert.equal(report.metrics.currentPricingEvidenceMatched, 1);
  assert.equal(report.errors.length, 0);
});

test("rejects a current price without a matching official pricing source and date", () => {
  const input = fixture({ pricing: { status: "current", pricingPageUrl: "https://vendor.example/plans", checkedAt: "2026-12-05", startingPrice: 10 } });
  const report = auditProfileEvidence({ ...input, today: "2026-12-13" });
  assert.ok(report.errors.some(issue => issue.code === "current-price-without-matching-evidence"));
});

test("flags stale pricing evidence without promoting or deleting the claim", () => {
  const input = fixture({ evidence: [{ id: "price-source", url: "https://vendor.example/pricing", sourceType: "official_pricing_page", checkedAt: "2026-10-01", evidenceLevel: "primary", supports: ["Old price"] }], pricing: { status: "requires_confirmation", pricingPageUrl: "https://vendor.example/pricing", checkedAt: "2026-10-01", startingPrice: 10 } });
  const before = JSON.stringify(input);
  const report = auditProfileEvidence({ ...input, today: "2026-12-13" });
  assert.ok(report.warnings.some(issue => issue.code === "stale-pricing-evidence"));
  assert.equal(JSON.stringify(input), before);
});

test("rejects future-dated evidence and duplicate evidence IDs", () => {
  const input = fixture({ evidence: [
    { id: "same", url: "https://vendor.example/pricing", sourceType: "official_pricing_page", checkedAt: "2026-12-13", evidenceLevel: "primary", supports: ["Claim"] },
    { id: "same", url: "https://vendor.example/plans", sourceType: "official_pricing_page", checkedAt: "2026-12-05", evidenceLevel: "primary", supports: ["Claim"] }
  ], pricing: { status: "requires_confirmation", pricingPageUrl: "https://vendor.example/pricing", checkedAt: "2026-12-13", startingPrice: null } });
  const report = auditProfileEvidence({ ...input, today: "2026-12-12" });
  assert.ok(report.errors.some(issue => issue.code === "future-evidence-date"));
  assert.ok(report.errors.some(issue => issue.code === "duplicate-evidence-id"));
});

test("flags a mismatch between official source type and evidence level", () => {
  const input = fixture({ evidence: [{ id: "price-source", url: "https://vendor.example/pricing", sourceType: "official_pricing_page", checkedAt: "2026-12-05", evidenceLevel: "independent", supports: ["Price"] }] });
  const report = auditProfileEvidence({ ...input, today: "2026-12-13" });
  assert.ok(report.warnings.some(issue => issue.code === "source-level-mismatch"));
});

test("approved affiliate status requires an approved URL, approval date, and disclosure", () => {
  const input = fixture({ monetization: { affiliateStatus: "approved", approvedTrackingUrl: null, approvalCheckedAt: null, disclosureRequired: false } });
  const report = auditProfileEvidence({ ...input, today: "2026-12-13" });
  assert.ok(report.errors.some(issue => issue.code === "approved-affiliate-incomplete"));
});

test("reviewed profiles require dated human reviewer metadata", () => {
  const input = fixture({ reviewState: "reviewed", review: { reviewedAt: null, reviewer: null } });
  const report = auditProfileEvidence({ ...input, today: "2026-12-13" });
  assert.ok(report.errors.some(issue => issue.code === "reviewed-without-human-review"));
});

test("does not convert in-progress profiles into verified records", () => {
  const input = fixture();
  const before = JSON.stringify(input);
  const report = auditProfileEvidence({ ...input, today: "2026-12-13" });
  assert.equal(report.reviewStates.in_progress, 1);
  assert.equal(report.metrics.verifiedProfiles, 0);
  assert.equal(JSON.stringify(input), before);
});

test("audits all 1250 source-backed profiles without mutating catalog or batches", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const root = path.join(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const batchDir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(batchDir, file), "utf8"))
  }));
  const beforeCatalog = JSON.stringify(catalog);
  const beforeBatches = JSON.stringify(batches);
  const report = auditProfileEvidence({ catalog, batches, today: todayInProjectTimezone() });
  assert.equal(report.metrics.profileCount, 1250);
  assert.equal(report.metrics.evidenceCoverage, 100);
  assert.equal(report.reviewStates.in_progress, 1247);
  assert.equal(report.metrics.verifiedProfiles, 0);
  assert.equal(report.metrics.currentPricingEvidenceMatched, report.metrics.currentPricingProfiles);
  assert.equal(report.errors.length, 0, JSON.stringify(report.errors.slice(0, 20), null, 2));
  assert.equal(JSON.stringify(catalog), beforeCatalog);
  assert.equal(JSON.stringify(batches), beforeBatches);
});


test("evidence audit reports coverage and missing profiles across the full 1,250-tool catalog", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const root = path.join(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const batchDir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(batchDir, file), "utf8"))
  }));
  const report = auditProfileEvidence({ catalog, batches, today: "2026-12-19" });
  assert.equal(report.metrics.catalogCount, 1250);
  assert.equal(report.metrics.uniqueCatalogCount, 1250);
  assert.equal(report.metrics.coveredCatalogProfiles, 1250);
  assert.equal(report.metrics.missingCatalogProfiles, 0);
  assert.equal(report.metrics.catalogCoverage, 100);
  assert.equal(report.metrics.evidenceCoverage, 100);
  assert.equal(report.missingProfileCatalogIds.length, 0);
  assert.equal(report.isCatalogEvidenceComplete, true);
});

test("evidence audit strict mode can require every catalog item to have a profile", () => {
  const input = fixture();
  const report = auditProfileEvidence({ ...input, today: "2026-12-13", requireCatalogCoverage: true });
  assert.equal(report.isCatalogEvidenceComplete, true);
  assert.deepEqual(report.missingProfileCatalogIds, []);
});


test("strict catalog coverage rejects an audit with missing profiles", () => {
  const input = fixture();
  input.catalog.push({ id: 2, name: "Unprofiled" });
  const report = auditProfileEvidence({ ...input, today: "2026-12-13", requireCatalogCoverage: true });
  assert.equal(report.isCatalogEvidenceComplete, false);
  assert.deepEqual(report.missingProfileCatalogIds, ["2"]);
  assert.ok(report.errors.some(issue => issue.code === "incomplete-catalog-profile-coverage"));
});

test("CLI runs the complete evidence audit and emits machine-readable JSON", () => {
  const { spawnSync } = require("node:child_process");
  const root = require("node:path").join(__dirname, "..");
  const result = spawnSync(process.execPath, [
    require("node:path").join(root, "scripts/audit-profile-evidence.js"),
    "--today=" + todayInProjectTimezone()
  ], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const report = JSON.parse(result.stdout);
  assert.equal(report.metrics.profileCount, 1250);
  assert.equal(report.metrics.evidenceCoverage, 100);
  assert.equal(report.metrics.currentPricingEvidenceCoverage, 100);
  assert.equal(report.errors.length, 0);
});
