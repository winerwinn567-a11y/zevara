const test = require("node:test");
const assert = require("node:assert/strict");
const { validateCatalogRecord, resolveOfficialUrl, resolveAffiliateUrl } = require("./catalog-contract.js");

const base = {
  name: "Example Tool",
  slug: "example-tool",
  category: "Productivity",
  officialWebsiteUrl: "https://example.com",
  affiliateUrl: null,
  pricingUrl: "https://example.com/pricing",
  verificationStatus: "needs_review",
  verifiedAt: null,
  sources: []
};

test("accepts a complete record with an official URL and review state", () => {
  assert.deepEqual(validateCatalogRecord(base), []);
});

test("requires a valid official website URL", () => {
  assert.ok(validateCatalogRecord({ ...base, officialWebsiteUrl: "not-a-url" }).includes("officialWebsiteUrl must be an absolute HTTPS URL."));
});

test("does not allow an affiliate URL to replace the official website URL", () => {
  const record = { ...base, officialWebsiteUrl: null, affiliateUrl: "https://partner.example/ref" };
  assert.ok(validateCatalogRecord(record).includes("officialWebsiteUrl is required and must never be replaced by an affiliate URL."));
});

test("requires source evidence and a date before a record can be verified", () => {
  const record = { ...base, verificationStatus: "verified", verifiedAt: null, sources: [] };
  assert.ok(validateCatalogRecord(record).includes("verified records require verifiedAt and at least one source."));
});

test("requires valid source URLs and checked dates", () => {
  const record = { ...base, sources: [{ url: "bad", checkedAt: null, type: "official" }] };
  assert.ok(validateCatalogRecord(record).includes("every source requires an absolute HTTPS URL and checkedAt date."));
});

test("official website resolution accepts only explicitly designated official URL fields", () => {
  assert.equal(resolveOfficialUrl({ officialWebsiteUrl: "https://official.example" }), "https://official.example/");
  assert.equal(resolveOfficialUrl({ officialUrl: "https://official.example/product" }), "https://official.example/product");
  assert.equal(resolveOfficialUrl({ websiteUrl: "https://official.example" }), "https://official.example/");
  assert.equal(resolveOfficialUrl({ officialWebsiteUrl: "https://vendor.example/pricing", pricingUrl: "https://vendor.example/pricing" }), null);
  assert.equal(resolveOfficialUrl({ officialWebsiteUrl: "https://vendor.example", pricingUrl: "https://vendor.example/pricing" }), "https://vendor.example/");
  assert.equal(resolveOfficialUrl({ affiliate: false, affiliateUrl: "https://example.com/pricing" }), null);
  assert.equal(resolveOfficialUrl({ affiliate: true, affiliateUrl: "https://partner.example/ref" }), null);
  assert.equal(resolveOfficialUrl({ featuresLink: "https://vendor.example/features" }), null);
  assert.equal(resolveOfficialUrl({ pricingLink: "https://vendor.example/pricing" }), null);
  assert.equal(resolveOfficialUrl({ pricingUrl: "https://vendor.example/pricing" }), null);
  assert.equal(resolveAffiliateUrl({ affiliate: true, affiliateUrl: "https://partner.example/ref" }), "https://partner.example/ref");
  assert.equal(resolveAffiliateUrl({ affiliate: false, affiliateUrl: "https://example.com" }), null);
});

test("migrates legacy catalog URLs into distinct official, pricing, and affiliate fields", () => {
  const { migrateLegacyRecord } = require("./catalog-contract.js");
  const migrated = migrateLegacyRecord({
    name: "Example",
    slug: "example",
    cat: "Productivity",
    affiliate: false,
    affiliateUrl: "https://example.com/pricing",
    pricingLink: "https://example.com/pricing",
    featuresLink: "https://example.com/features",
    price: 19,
    zevaraScore: null
  });
  assert.equal(migrated.officialWebsiteUrl, null);
  assert.equal(migrated.pricingUrl, "https://example.com/pricing");
  assert.equal(migrated.featuresUrl, "https://example.com/features");
  assert.equal(migrated.affiliateUrl, null);
  assert.equal(migrated.legacyUrl, "https://example.com/pricing");
  assert.equal(migrated.verificationStatus, "needs_review");
  assert.equal(migrated.priceVerificationStatus, "unverified");
  assert.equal(migrated.price, 19);
  assert.deepEqual(migrated.sources, []);
});

test("keeps approved affiliate destination separate from the official website", () => {
  const { migrateLegacyRecord } = require("./catalog-contract.js");
  const migrated = migrateLegacyRecord({
    name: "Partner Tool",
    slug: "partner-tool",
    cat: "Business",
    affiliate: true,
    affiliateUrl: "https://partner.example/ref=123",
    featuresLink: "https://vendor.example/features",
    pricingLink: "https://vendor.example/pricing"
  });
  assert.equal(migrated.officialWebsiteUrl, null);
  assert.equal(migrated.affiliateUrl, "https://partner.example/ref=123");
  assert.equal(migrated.pricingUrl, "https://vendor.example/pricing");
  assert.equal(migrated.verificationStatus, "needs_review");
});

test("rejects malformed calendar dates instead of accepting JavaScript date normalization", () => {
  const record = {
    name: "Example Tool", slug: "example-tool", category: "Productivity",
    officialWebsiteUrl: "https://example.com", affiliateUrl: null,
    pricingUrl: null, verificationStatus: "verified",
    verifiedAt: "2026-02-31",
    sources: [{ url: "https://example.com", checkedAt: "2026-02-28" }]
  };
  assert.ok(validateCatalogRecord(record).includes("verifiedAt must be a YYYY-MM-DD date or null."));
});


test("accepts valid ISO calendar dates and leap days", () => {
  const { isDate } = require("./catalog-contract.js");
  assert.equal(isDate("2026-12-02"), true);
  assert.equal(isDate("2024-02-29"), true);
  assert.equal(isDate("2025-02-29"), false);
});
