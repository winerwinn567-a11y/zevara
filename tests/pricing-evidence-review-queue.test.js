"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { buildPricingEvidenceReviewQueue } = require("../features/pricing-evidence-review-queue.js");

test("creates one review item for every catalog ID and retains candidate evidence", () => {
  const result = buildPricingEvidenceReviewQueue({
    catalog: [
      { id: 1, name: "Vendor A", cat: "CRM", officialWebsiteUrl: "https://a.example/" },
      { id: 2, name: "Vendor B", cat: "CRM", officialWebsiteUrl: "https://b.example/" },
      { id: 3, name: "Vendor C", cat: "CRM", officialWebsiteUrl: "https://c.example/" }
    ],
    audit: { items: [
      { catalogId: 1, pages: [{ kind: "pricing_discovered", status: "http_ok_html", url: "https://a.example/pricing", title: "Pricing", pricingSignals: [
        { type: "price", match: "$10/month", context: "Starter $10/month", verified: false, reviewState: "candidate_needs_review" }
      ] }] },
      { catalogId: 2, pages: [{ kind: "homepage", status: "http_ok_html", url: "https://b.example/" }] },
      { catalogId: 3, pages: [{ kind: "homepage", status: "fetch_error", url: "https://c.example/" }] }
    ] },
    batches: [{ file: "sample.json", data: { records: [{ catalogId: 1, profile: {
      reviewState: "in_progress",
      pricing: { pricingModel: "subscription", freePlan: "unknown", freeTrial: "unknown", startingPrice: 10, currency: "USD", billingInterval: "monthly" }
    } }] } }]
  });

  assert.equal(result.items.length, 3);
  assert.equal(new Set(result.items.map(item => item.catalogId)).size, 3);
  assert.equal(result.items[0].pricingStatus, "candidate_signals_needs_review");
  assert.equal(result.items[0].candidateEvidence.length, 1);
  assert.equal(result.items[0].signals.length, 1);
  assert.equal(result.items[0].fields.startingPrice.status, "draft_value_needs_independent_review");
  assert.equal(result.items[0].fields.freePlan.status, "unknown");
  assert.equal(result.items[1].pricingStatus, "homepage_only_needs_pricing_source");
  assert.equal(result.items[2].pricingStatus, "no_reachable_source");
  assert.equal(result.summary.catalogCount, 3);
  assert.equal(result.summary.profiledCount, 1);
});

test("does not promote signals to verified pricing or infer absent values", () => {
  const result = buildPricingEvidenceReviewQueue({
    catalog: [{ id: 9, name: "Vendor Z", officialWebsiteUrl: "https://z.example/" }],
    audit: { items: [{ catalogId: 9, pages: [{ kind: "pricing", status: "http_ok_html", url: "https://z.example/pricing", pricingSignals: [
      { type: "price", match: "$99", context: "$99", verified: false, reviewState: "candidate_needs_review" }
    ] }] }] },
    batches: []
  });
  assert.equal(result.items[0].fields.startingPrice.status, "unknown");
  assert.equal(result.items[0].signals[0].verified, false);
  assert.equal(result.items[0].pricingStatus, "candidate_signals_needs_review");
});


test("matches candidate signals to existing dated official evidence without marking them verified", () => {
  const result = buildPricingEvidenceReviewQueue({
    catalog: [{ id: 10, name: "Vendor Match", officialWebsiteUrl: "https://match.example/" }],
    audit: { generatedAt: "2026-12-29T00:00:00.000Z", items: [{ catalogId: 10, pages: [{
      kind: "pricing", status: "http_ok_html", url: "https://match.example/pricing",
      pricingSignals: [{ type: "price", match: "$10/month", context: "Starter costs $10/month", verified: false }]
    }] }] },
    batches: [{ file: "match.json", data: { records: [{ catalogId: 10, profile: {
      reviewState: "in_progress",
      pricing: { status: "current", startingPrice: 10, currency: "USD", billingInterval: "monthly", checkedAt: "2026-12-29" },
      evidence: [{ id: "vendor-price-2026-12-29", url: "https://match.example/pricing/", sourceType: "official_pricing_page", checkedAt: "2026-12-29", supports: ["Starter costs $10/month"] }]
    } }] } }]
  });

  const item = result.items[0];
  assert.equal(item.pricingStatus, "profile_evidence_matched_pending_independent_review");
  assert.equal(item.signals[0].reviewState, "profile_evidence_matched_pending_independent_review");
  assert.equal(item.signals[0].verified, false);
  assert.deepEqual(item.signals[0].matchedEvidenceIds, ["vendor-price-2026-12-29"]);
  assert.equal(result.summary.profileEvidenceMatchedSignalsCount, 1);
  assert.equal(result.summary.candidateSignalsNeedsReviewCount, 0);
  assert.equal(item.nextAction, "independent_review_profile_evidence");
});
