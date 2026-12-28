"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const pathLib = require("node:path");
const { auditProfilePricing } = require("../features/profile-pricing-audit.js");
const { validateAgainstSchema } = require("../scripts/validate-catalog-profiles.js");

function todayInProjectTimezone() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(new Date());
  const part = type => parts.find(item => item.type === type).value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function fixture(overrides = {}) {
  const profile = {
    reviewState: "in_progress",
    evidence: [
      { id: "price-source", url: "https://vendor.example/pricing", sourceType: "official_pricing_page", checkedAt: "2026-12-05", evidenceLevel: "primary", supports: ["Starter plan price"] },
      { id: "trial-source", url: "https://vendor.example/trial", sourceType: "official_pricing_page", checkedAt: "2026-12-05", evidenceLevel: "primary", supports: ["14-day trial"] },
      { id: "us-price-source", url: "https://vendor.example/us/pricing", sourceType: "official_pricing_page", checkedAt: "2026-12-05", evidenceLevel: "primary", supports: ["US regional price"] },
      { id: "product-source", url: "https://vendor.example/product", sourceType: "official_product_page", checkedAt: "2026-12-05", evidenceLevel: "primary", supports: ["Product capabilities"] }
    ],
    pricing: {
      status: "current",
      pricingPageUrl: "https://vendor.example/pricing",
      checkedAt: "2026-12-05",
      freePlan: "yes",
      freePlanEvidenceRefs: ["price-source"],
      freeTrial: "yes",
      freeTrialEvidenceRefs: ["trial-source"],
      trialDetails: { durationDays: 14, creditCardRequired: "no", trialType: "full_featured", evidenceRefs: ["trial-source"] },
      plans: [{ name: "Starter", status: "available", price: 10, currency: "USD", billingInterval: "monthly", priceFormula: null, priceNotes: "standard price", priceOptions: [{ price: 10, currency: "USD", billingInterval: "monthly", status: "current", checkedAt: "2026-12-05", evidenceRefs: ["price-source"] }], evidenceRefs: ["price-source"] }],
      limits: [{ metric: "seats", planName: "Free", value: 2, unit: "users", period: null, appliesTo: "free_plan", status: "available", evidenceRefs: ["price-source"] }],
      regionalPricing: [{
        region: "United States", countryCode: "US", currency: "USD", status: "current",
        pricingPageUrl: "https://vendor.example/us/pricing", checkedAt: "2026-12-05",
        startingPrice: 10, billingInterval: "monthly", evidenceRefs: ["us-price-source"]
      }]
    }
  };
  return [{ file: "fixture.json", data: { records: [{ catalogId: 1, name: "Vendor", profile: { ...profile, ...overrides, pricing: { ...profile.pricing, ...(overrides.pricing || {}) } } }] } }];
}

test("accepts a fully evidenced plan, trial, limit, and regional price", () => {
  const report = auditProfilePricing({ batches: fixture(), today: "2026-12-13" });
  assert.equal(report.errors.length, 0, JSON.stringify(report.errors, null, 2));
  assert.ok(report.metrics.planCount >= 4100 && report.metrics.planCount <= 4500, "full-catalog plan count remains within expected bounds");
  assert.equal(report.metrics.trialDetailsProfiles, 1);
  assert.ok(report.metrics.limitRecords >= 1400 && report.metrics.limitRecords <= 1800, "usage limits remain represented");
  assert.ok(report.metrics.regionalPricingRecords >= 10 && report.metrics.regionalPricingRecords <= 50, "regional pricing records remain represented");
});


test("flags plans whose references do not include an official pricing page", () => {
  const batches = fixture({ pricing: { plans: [{ name: "Starter", status: "available", price: 10, currency: "USD", billingInterval: "monthly", evidenceRefs: ["product-source"] }] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.warnings.some(issue => issue.code === "plan-without-pricing-page-evidence"));
});

test("flags available plans with missing numeric prices without inventing a value", () => {
  const batches = fixture({ pricing: { plans: [{ name: "Enterprise", status: "available", price: null, currency: "USD", billingInterval: "custom", evidenceRefs: ["price-source"] }] } });
  const before = JSON.stringify(batches);
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.warnings.some(issue => issue.code === "available-plan-price-missing"));
  assert.equal(JSON.stringify(batches), before);
});

test("requires plan currency and billing interval when a numeric price is supplied", () => {
  const batches = fixture({ pricing: { plans: [{ name: "Starter", status: "available", price: 10, evidenceRefs: ["price-source"] }] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.errors.some(issue => issue.code === "priced-plan-missing-currency"));
  assert.ok(report.errors.some(issue => issue.code === "priced-plan-missing-billing-interval"));
});



test("supports formula-based usage pricing without inventing a flat amount", () => {
  const batches = fixture({ pricing: { plans: [{ name: "Standard Payments", status: "available", price: null, currency: "USD", billingInterval: "usage_based", priceFormula: "2.9% + $0.30 per successful domestic card transaction", evidenceRefs: ["price-source"] }] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.metrics.formulaPricedPlans >= 70 && report.metrics.formulaPricedPlans <= 150, "formula-priced plans remain represented");
  assert.ok(!report.warnings.some(issue => issue.code === "available-plan-price-missing"));
});

test("accepts multiple current billing options and a dated promotional option", () => {
  const options = [
    { price: 18, currency: "USD", billingInterval: "monthly", status: "current", checkedAt: "2026-12-13", evidenceRefs: ["price-source"] },
    { price: 15, currency: "USD", billingInterval: "annually", status: "current", checkedAt: "2026-12-13", evidenceRefs: ["price-source"] },
    { price: 9, currency: "USD", billingInterval: "monthly", status: "promotional", checkedAt: "2026-12-13", promotionDurationMonths: 3, promotionEligibility: "New customers; first three months", evidenceRefs: ["price-source"] }
  ];
  const batches = fixture({ pricing: { plans: [{ name: "Business+", status: "available", price: 15, currency: "USD", billingInterval: "annually", priceOptions: options, evidenceRefs: ["price-source"] }] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.metrics.priceOptionCount >= 600 && report.metrics.priceOptionCount <= 900, "structured billing options remain represented");
  assert.equal(report.errors.length, 0, JSON.stringify(report.errors, null, 2));
});

test("rejects promotional options without duration and eligibility", () => {
  const batches = fixture({ pricing: { plans: [{ name: "Promo", status: "available", price: 10, currency: "USD", billingInterval: "monthly", priceOptions: [{ price: 5, currency: "USD", billingInterval: "monthly", status: "promotional", checkedAt: "2026-12-13", evidenceRefs: ["price-source"] }], evidenceRefs: ["price-source"] }] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.errors.some(issue => issue.code === "promotional-price-incomplete"));
});

test("allows a zero-cost plan without a recurring billing interval", () => {
  const batches = fixture({ pricing: { plans: [{ name: "Free", status: "available", price: 0, currency: "USD", billingInterval: "unknown", evidenceRefs: ["price-source"] }] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(!report.errors.some(issue => issue.code === "priced-plan-missing-billing-interval"));
});

test("flags free-plan and free-trial claims without field-level evidence", () => {
  const batches = fixture({ pricing: { freePlanEvidenceRefs: [], freeTrialEvidenceRefs: [] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.warnings.some(issue => issue.code === "free-plan-evidence-missing"));
  assert.ok(report.warnings.some(issue => issue.code === "free-trial-evidence-missing"));
});

test("does not demand evidence for an unknown trial state", () => {
  const batches = fixture({ pricing: { freeTrial: "unknown", freeTrialEvidenceRefs: [] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(!report.warnings.some(issue => issue.code === "free-trial-evidence-missing"));
});

test("requires a trial duration to be supported by trial evidence", () => {
  const batches = fixture({ pricing: { freeTrial: "yes", freeTrialEvidenceRefs: ["trial-source"], trialDetails: null } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.warnings.some(issue => issue.code === "trial-duration-unknown"));
});


test("flags an unknown duration even when a trial detail record exists", () => {
  const batches = fixture({ pricing: { freeTrial: "yes", trialDetails: { durationDays: null, creditCardRequired: "unknown", trialType: "unknown", evidenceRefs: ["trial-source"] } } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.warnings.some(issue => issue.code === "trial-duration-unknown"));
});

test("flags limited free plans without structured free-plan limits", () => {
  const batches = fixture({ pricing: { freePlan: "limited", limits: [] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.warnings.some(issue => issue.code === "limited-free-plan-without-limits"));
});

test("rejects regional prices without a matching dated official pricing source", () => {
  const batches = fixture({ pricing: { regionalPricing: [{
    region: "United Kingdom", countryCode: "GB", currency: "GBP", status: "current",
    pricingPageUrl: "https://vendor.example/uk/pricing", checkedAt: "2026-12-05",
    startingPrice: 12, billingInterval: "monthly", evidenceRefs: ["price-source"]
  }] } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.errors.some(issue => issue.code === "regional-price-without-matching-evidence"));
});

test("requires unique country-region records and resolved limit evidence", () => {
  const batches = fixture({ pricing: {
    limits: [{ metric: "seats", appliesTo: "free_plan", status: "available", evidenceRefs: ["missing"] }],
    regionalPricing: [
      { region: "United States", countryCode: "US", currency: "USD", status: "unknown", pricingPageUrl: "https://vendor.example/us", checkedAt: "2026-12-05", evidenceRefs: ["price-source"] },
      { region: "United States", countryCode: "US", currency: "USD", status: "unknown", pricingPageUrl: "https://vendor.example/us-2", checkedAt: "2026-12-05", evidenceRefs: ["price-source"] }
    ]
  } });
  const report = auditProfilePricing({ batches, today: "2026-12-13" });
  assert.ok(report.errors.some(issue => issue.code === "unresolved-pricing-evidence-reference"));
  assert.ok(report.errors.some(issue => issue.code === "duplicate-regional-price"));
});

test("schema accepts D1.6 pricing structures and rejects invalid country codes", () => {
  const root = pathLib.join(__dirname, "..");
  const schema = JSON.parse(fs.readFileSync(pathLib.join(root, "schemas/catalog-profile.schema.json"), "utf8"));
  const pricingSchema = schema.properties.profile.properties.pricing;
  const valid = {
    status: "current",
    pricingPageUrl: "https://vendor.example/pricing",
    checkedAt: "2026-12-05",
    freePlan: "yes",
    freePlanEvidenceRefs: ["price-source"],
    freeTrial: "yes",
    freeTrialEvidenceRefs: ["trial-source"],
    trialDetails: { durationDays: 14, creditCardRequired: "no", trialType: "full_featured", evidenceRefs: ["trial-source"] },
    plans: [{ name: "Starter", status: "available", price: 10, currency: "USD", billingInterval: "monthly", priceFormula: null, priceNotes: null, priceOptions: [{ price: 10, currency: "USD", billingInterval: "monthly", status: "current", checkedAt: "2026-12-05", evidenceRefs: ["price-source"] }], evidenceRefs: ["price-source"] }],
    limits: [{ metric: "seats", appliesTo: "free_plan", status: "available", evidenceRefs: ["price-source"] }],
    regionalPricing: [{ region: "United States", countryCode: "US", currency: "USD", status: "current", pricingPageUrl: "https://vendor.example/us", checkedAt: "2026-12-05", evidenceRefs: ["us-price-source"] }]
  };
  assert.deepEqual(validateAgainstSchema(valid, pricingSchema, schema, "pricing"), []);
  valid.regionalPricing[0].countryCode = "USA";
  assert.ok(validateAgainstSchema(valid, pricingSchema, schema, "pricing").some(error => error.includes("countryCode")));
});

test("audits all 1250 catalog profiles without mutating any batch", () => {
  const root = pathLib.join(__dirname, "..");
  const dir = pathLib.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(dir).filter(file => file.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(pathLib.join(dir, file), "utf8"))
  }));
  const before = JSON.stringify(batches);
  const report = auditProfilePricing({ batches, today: todayInProjectTimezone() });
  assert.equal(report.metrics.profileCount, 1250);
  assert.ok(report.metrics.planCount >= 4100 && report.metrics.planCount <= 4500, "full-catalog plan count remains within expected bounds");
  assert.ok(report.metrics.availablePlans >= 3000 && report.metrics.availablePlans <= 3500, "available plan coverage remains healthy");
  assert.ok(report.metrics.customQuotePlans >= 900 && report.metrics.customQuotePlans <= 1100, "custom-quote plans remain represented");
  assert.ok(report.metrics.availablePlansWithoutPrice >= 700 && report.metrics.availablePlansWithoutPrice <= 1000, "plans without normalized prices remain measurable");
  assert.ok(report.metrics.formulaPricedPlans >= 70 && report.metrics.formulaPricedPlans <= 150, "formula-priced plans remain represented");
  assert.ok(report.metrics.priceOptionCount >= 600 && report.metrics.priceOptionCount <= 900, "structured billing options remain represented");
  assert.ok(report.metrics.limitRecords >= 1400 && report.metrics.limitRecords <= 1800, "usage limits remain represented");
  assert.ok(report.metrics.regionalPricingRecords >= 10 && report.metrics.regionalPricingRecords <= 50, "regional pricing records remain represented");
  assert.equal(report.errors.length, 0, JSON.stringify(report.errors.slice(0, 20), null, 2));
  assert.equal(JSON.stringify(batches), before);
});

test("reports full catalog pricing-profile coverage and missing IDs without inventing prices", () => {
  const batches = [
    { file: "one.json", data: { records: [{ catalogId: 1, profile: { reviewState: "in_progress", evidence: [], pricing: {} } }] } }
  ];
  const catalog = [{ id: 1, name: "A" }, { id: 2, name: "B" }, { id: 3, name: "C" }];
  const report = auditProfilePricing({ batches, catalog, today: "2026-12-13" });
  assert.equal(report.catalogCoverage.catalogCount, 3);
  assert.equal(report.catalogCoverage.profilesMatchedToCatalog, 1);
  assert.equal(report.catalogCoverage.catalogIdsWithoutProfile, 2);
  assert.deepEqual(report.catalogCoverage.missingProfileCatalogIds, [2, 3]);
  assert.equal(report.catalogCoverage.coveragePercent, 33.33);
  assert.ok(report.warnings.some(issue => issue.code === "catalog-pricing-profile-missing"));
  assert.equal(report.errors.length, 0);
});

test("flags duplicate catalog IDs and duplicate profile mappings", () => {
  const batches = [{ file: "one.json", data: { records: [
    { catalogId: 1, profile: { reviewState: "in_progress", evidence: [], pricing: {} } },
    { catalogId: 1, profile: { reviewState: "in_progress", evidence: [], pricing: {} } }
  ] } }];
  const report = auditProfilePricing({ batches, catalog: [{ id: 1 }, { id: 1 }], today: "2026-12-13" });
  assert.ok(report.errors.some(issue => issue.code === "duplicate-catalog-id"));
  assert.ok(report.errors.some(issue => issue.code === "duplicate-profile-catalog-id"));
});

test("CLI audits the real pricing batches and emits machine-readable JSON", () => {
  const { spawnSync } = require("node:child_process");
  const root = pathLib.join(__dirname, "..");
  const result = spawnSync(process.execPath, [
    pathLib.join(root, "scripts/audit-profile-pricing.js"),
    "--today=" + todayInProjectTimezone()
  ], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const report = JSON.parse(result.stdout);
  assert.equal(report.metrics.profileCount, 1250);
  assert.ok(report.metrics.planCount >= 4100 && report.metrics.planCount <= 4500, "full-catalog plan count remains within expected bounds");
  assert.equal(report.catalogCoverage.catalogCount, 1250);
  assert.equal(report.catalogCoverage.profilesMatchedToCatalog, 1250);
  assert.equal(report.catalogCoverage.catalogIdsWithoutProfile, 0);
  assert.equal(report.catalogCoverage.coveragePercent, 100);
  assert.ok(report.metrics.availablePlansWithoutPrice >= 700 && report.metrics.availablePlansWithoutPrice <= 1000);
  assert.equal(report.errors.length, 0);
});
