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


test("matches equivalent official price formatting and free-trial signals while keeping them unverified", () => {
  const result = buildPricingEvidenceReviewQueue({
    catalog: [{ id: 11, name: "Vendor Formatting", officialWebsiteUrl: "https://format.example/" }],
    audit: { generatedAt: "2026-12-29T00:00:00.000Z", items: [{ catalogId: 11, pages: [{
      kind: "pricing", status: "http_ok_html", url: "https://format.example/pricing",
      pricingSignals: [
        { type: "price", match: "$5 /month", context: "Essentials $5 /month" },
        { type: "free_trial", match: "free trial", context: "14-day free trial" }
      ]
    }] }] },
    batches: [{ file: "format.json", data: { records: [{ catalogId: 11, profile: {
      reviewState: "in_progress",
      pricing: { startingPrice: 5, freeTrial: "yes", plans: [{ price: 5, billingInterval: "monthly" }] },
      evidence: [{ id: "format-price", url: "https://format.example/pricing/", sourceType: "official_pricing_page", checkedAt: "2026-12-29", supports: ["Essentials: USD 5 per channel/month; 14-day free trial"] }]
    } }] } }]
  });

  const item = result.items[0];
  assert.equal(item.pricingStatus, "profile_evidence_matched_pending_independent_review");
  assert.equal(item.signals.every(signal => signal.verified === false), true);
  assert.deepEqual(item.signals.map(signal => signal.matchedEvidenceIds), [["format-price"], ["format-price"]]);
});

test("does not match stale official pricing evidence to a current candidate signal", () => {
  const result = buildPricingEvidenceReviewQueue({
    catalog: [{ id: 12, name: "Vendor Stale", officialWebsiteUrl: "https://stale.example/" }],
    audit: { generatedAt: "2026-12-29T00:00:00.000Z", items: [{ catalogId: 12, pages: [{
      kind: "pricing", status: "http_ok_html", url: "https://stale.example/pricing",
      pricingSignals: [{ type: "price", match: "$10/month", context: "Starter $10/month" }]
    }] }] },
    batches: [{ file: "stale.json", data: { records: [{ catalogId: 12, profile: {
      pricing: { startingPrice: 10 },
      evidence: [{ id: "old-price", url: "https://stale.example/pricing", sourceType: "official_pricing_page", checkedAt: "2026-11-01", supports: ["Starter $10/month"] }]
    } }] } }]
  });

  assert.equal(result.items[0].signals[0].reviewState, "candidate_needs_review");
  assert.deepEqual(result.items[0].signals[0].matchedEvidenceIds, []);
  assert.equal(result.items[0].pricingStatus, "candidate_signals_needs_review");
});


test("matches supported free-plan, custom-quote and monthly price-option signals without verifying them", () => {
  const result = buildPricingEvidenceReviewQueue({
    catalog: [{ id: 13, name: "Vendor Plans", officialWebsiteUrl: "https://plans.example/" }],
    audit: { generatedAt: "2026-12-29T00:00:00.000Z", items: [{ catalogId: 13, pages: [{
      kind: "pricing", status: "http_ok_html", url: "https://plans.example/pricing",
      pricingSignals: [
        { type: "free_plan", match: "Free plan", context: "Free plan $0" },
        { type: "custom_quote", match: "Contact sales", context: "Enterprise custom quote" },
        { type: "billing_interval", match: "Monthly", context: "Monthly billing available" }
      ]
    }] }] },
    batches: [{ file: "plans.json", data: { records: [{ catalogId: 13, profile: {
      reviewState: "in_progress",
      pricing: {
        freePlan: "yes",
        billingInterval: "annually",
        plans: [
          { name: "Free", price: 0, billingInterval: "usage_based" },
          { name: "Starter", price: 5, billingInterval: "annually", priceOptions: [{ price: 6, billingInterval: "monthly" }] },
          { name: "Enterprise", price: null, billingInterval: "custom", status: "custom_quote" }
        ]
      },
      evidence: [{ id: "plans-evidence", url: "https://plans.example/pricing", sourceType: "official_pricing_page", checkedAt: "2026-12-29", supports: ["Free plan USD 0. Starter USD 5/month billed annually; monthly billing USD 6/month. Enterprise custom quote."] }]
    } }] } }]
  });

  const signals = result.items[0].signals;
  assert.equal(result.items[0].pricingStatus, "profile_evidence_matched_pending_independent_review");
  assert.equal(signals.every(signal => signal.reviewState === "profile_evidence_matched_pending_independent_review"), true);
  assert.equal(signals.every(signal => signal.verified === false), true);
});
