"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const page = fs.readFileSync(path.join(__dirname, "..", "trust-center", "index.html"), "utf8");
const vendorsPage = fs.readFileSync(path.join(__dirname, "..", "vendors", "index.html"), "utf8");
const { buildTrustSummary, filterTrustRecords, countValidSources } = require("../features/trust-report.js");

const records = [
  { name: "Alpha", slug: "alpha", verificationStatus: "verified", verifiedAt: "2026-11-20", officialWebsiteUrl: "https://alpha.example", pricingUrl: "https://alpha.example/pricing", sources: [{ url: "https://alpha.example", checkedAt: "2026-11-20" }], priceVerificationStatus: "verified" },
  { name: "Beta", slug: "beta", verificationStatus: "needs_review", officialWebsiteUrl: null, pricingUrl: null, sources: [], priceVerificationStatus: "unverified" },
  { name: "Gamma", slug: "gamma", verificationStatus: "outdated", officialWebsiteUrl: "https://gamma.example", pricingUrl: null, sources: [{ url: "https://gamma.example", checkedAt: "2025-01-01" }], priceVerificationStatus: "outdated" },
  { name: "Delta", slug: "delta", verificationStatus: "unconfirmed", officialWebsiteUrl: "https://delta.example", pricingUrl: "https://delta.example/pricing", sources: [], priceVerificationStatus: "unverified" }
];

test("trust summary counts only recorded evidence and verification states", () => {
  assert.deepEqual(buildTrustSummary(records), {
    total: 4,
    verified: 1,
    needsReview: 1,
    outdated: 1,
    discontinued: 0,
    unconfirmed: 1,
    unknownStatus: 0,
    officialUrlCount: 3,
    pricingUrlCount: 2,
    sourceBackedCount: 2,
    priceVerifiedCount: 1
  });
});

test("trust summary treats missing or unknown statuses conservatively", () => {
  const summary = buildTrustSummary([{ name: "Unknown", slug: "unknown" }, { name: "Other", slug: "other", verificationStatus: "new_status" }]);
  assert.equal(summary.total, 2);
  assert.equal(summary.verified, 0);
  assert.equal(summary.unknownStatus, 2);
  assert.equal(filterTrustRecords([{ name: "Missing" }, { name: "New", verificationStatus: "new_status" }, { name: "Known", verificationStatus: "verified" }], { status: "unknown" }).length, 2);
  assert.equal(summary.sourceBackedCount, 0);
});

test("filters trust records by status and searches names and categories", () => {
  assert.deepEqual(filterTrustRecords(records, { status: "needs_review", query: "" }).map(x => x.slug), ["beta"]);
  assert.deepEqual(filterTrustRecords(records, { status: "all", query: "gamma" }).map(x => x.slug), ["gamma"]);
  assert.deepEqual(filterTrustRecords(records, { status: "verified", query: "beta" }), []);
});

test("filtering does not mutate the original catalog", () => {
  const original = records.slice();
  filterTrustRecords(records, { status: "all", query: "a" });
  assert.deepEqual(records, original);
});

test("counts only dated HTTPS source evidence", () => {
  assert.equal(countValidSources({ sources: [
    { url: "https://valid.example", checkedAt: "2026-12-01" },
    { url: "http://insecure.example", checkedAt: "2026-12-01" },
    { url: "https://undated.example", checkedAt: null },
    { url: "not-a-url", checkedAt: "2026-12-01" }
  ] }), 1);
});

test("Trust Center renders evidence counts without creating a trust score", () => {
  assert.match(page, /Trust & Evidence Center/);
  assert.match(page, /At least one dated HTTPS source/);
  assert.match(page, /Official website unavailable/);
  assert.match(page, /Price: /);
  assert.match(page, /no trust score is calculated or implied/i);
  assert.doesNotMatch(page, /Trust Score|Trustworthiness Score|Vendor Rating/);
  assert.match(page, /filterTrustRecords/);
  assert.ok(vendorsPage.includes('href="/trust-center/"'));
});


test("evidence gap report prioritizes missing official, pricing, source, and price evidence", () => {
  const { buildEvidenceGapReport } = require("../features/trust-report.js");
  assert.deepEqual(buildEvidenceGapReport(records), {
    missingOfficialWebsite: 1,
    missingPricingReference: 2,
    missingDatedSources: 2,
    priceNotVerified: 3,
    needsAttention: 3
  });
});

test("evidence gap report handles empty and malformed catalogs conservatively", () => {
  const { buildEvidenceGapReport } = require("../features/trust-report.js");
  assert.deepEqual(buildEvidenceGapReport([]), {
    missingOfficialWebsite: 0,
    missingPricingReference: 0,
    missingDatedSources: 0,
    priceNotVerified: 0,
    needsAttention: 0
  });
  assert.deepEqual(buildEvidenceGapReport(null).needsAttention, 0);
});
