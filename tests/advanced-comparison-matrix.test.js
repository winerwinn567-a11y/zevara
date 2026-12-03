const test = require("node:test");
const assert = require("node:assert/strict");
const { buildComparisonMatrix } = require("../features/comparison-matrix.js");

const catalog = [
  { name: "Alpha", slug: "alpha", category: "CRM", bestFor: "Small teams", description: "Customer management", pros: ["Easy setup"], cons: ["Limited reports"], price: "$19/month", priceVerificationStatus: "verified", pricingUrl: "https://alpha.example/pricing", officialWebsiteUrl: "https://alpha.example/", verificationStatus: "verified", sources: [{ url: "https://alpha.example/pricing", checkedAt: "2026-12-01" }] },
  { name: "Beta", slug: "beta", cat: "CRM", bestFor: "Sales teams", desc: "Pipeline management", pros: ["Automation"], cons: ["Learning curve"], price: "$49/month", priceVerificationStatus: "unverified", pricingUrl: "https://beta.example/pricing", officialWebsiteUrl: "https://beta.example/", verificationStatus: "needs_review", sources: [] },
  { name: "Gamma", slug: "gamma", category: "Marketing", bestFor: "Campaign teams", desc: "Campaign planning", officialWebsiteUrl: "http://gamma.example/" },
  { name: "Delta", slug: "delta", category: "Design", bestFor: "Design teams", desc: "Design collaboration", officialWebsiteUrl: "https://delta.example/" },
  { name: "Epsilon", slug: "epsilon", category: "Analytics", bestFor: "Analysts", desc: "Data dashboards" }
];

test("builds a side-by-side matrix for two through five distinct catalog tools", () => {
  for (const count of [2, 3, 4, 5]) {
    const matrix = buildComparisonMatrix(catalog.slice(0, count).map((item) => item.slug), catalog);
    assert.equal(matrix.tools.length, count);
    assert.ok(matrix.rows.length >= 6);
    assert.equal(matrix.rows.find((row) => row.key === "category").values.length, count);
  }
});

test("rejects fewer than two, more than five, duplicate, and unknown tools", () => {
  assert.throws(() => buildComparisonMatrix(["alpha"], catalog), /two to five/i);
  assert.throws(() => buildComparisonMatrix(["alpha", "beta", "gamma", "delta", "epsilon", "alpha"], catalog), /two to five/i);
  assert.throws(() => buildComparisonMatrix(["alpha", "alpha"], catalog), /different/i);
  assert.throws(() => buildComparisonMatrix(["alpha", "missing"], catalog), /not in the catalog/i);
});

test("does not display unverified prices as facts", () => {
  const matrix = buildComparisonMatrix(["alpha", "beta"], catalog);
  const pricing = matrix.rows.find((row) => row.key === "pricing");
  assert.match(pricing.values[0].value, /19\/month/);
  assert.match(pricing.values[1].value, /not verified/i);
  assert.equal(pricing.values[1].sourceUrl, null);
});

test("only exposes HTTPS official websites and source links", () => {
  const matrix = buildComparisonMatrix(["alpha", "gamma"], catalog);
  assert.equal(matrix.tools[0].officialWebsiteUrl, "https://alpha.example/");
  assert.equal(matrix.tools[0].pricingUrl, "https://alpha.example/pricing");
  assert.equal(matrix.tools[1].officialWebsiteUrl, null);
  assert.equal(matrix.tools[1].pricingUrl, null);
  assert.equal(matrix.tools[0].sources[0].url, "https://alpha.example/pricing");
  assert.deepEqual(matrix.tools[1].sources, []);
});

test("missing catalog fields remain explicitly unavailable", () => {
  const matrix = buildComparisonMatrix(["gamma", "epsilon"], catalog);
  const strengths = matrix.rows.find((row) => row.key === "strengths");
  assert.equal(strengths.values[0].value, "Not listed in the catalog.");
  assert.equal(strengths.values[1].value, "Not listed in the catalog.");
});

test("never substitutes affiliate destinations for official websites", () => {
  const affiliateOnly = [{ name: "Partner", slug: "partner", affiliateUrl: "https://partner.example/ref", affiliate: true }];
  const matrix = buildComparisonMatrix(["partner", "alpha"], [...affiliateOnly, ...catalog]);
  assert.equal(matrix.tools[0].officialWebsiteUrl, null);
});

test("rejects non-HTTPS pricing destinations before exposing them", () => {
  const unsafe = [{ ...catalog[0], slug: "unsafe", pricingUrl: "javascript:alert(1)" }];
  const matrix = buildComparisonMatrix(["unsafe", "beta"], [...unsafe, ...catalog.slice(1)]);
  assert.equal(matrix.tools[0].pricingUrl, null);
  assert.equal(matrix.rows.find(row => row.key === "pricing").values[0].sourceUrl, null);
});

test("summarizes evidence records without upgrading unreviewed catalog entries", () => {
  const { getEvidenceSummary } = require("../features/comparison-matrix.js");
  const matrix = buildComparisonMatrix(["alpha", "beta", "gamma"], catalog);
  const verified = getEvidenceSummary(matrix.tools[0]);
  const review = getEvidenceSummary(matrix.tools[1]);
  const unconfirmed = getEvidenceSummary(matrix.tools[2]);
  assert.deepEqual(
    { status: verified.status, sourceCount: verified.sourceCount, latestCheckedAt: verified.latestCheckedAt },
    { status: "verified", sourceCount: 1, latestCheckedAt: "2026-12-01" }
  );
  assert.equal(review.status, "needs_review");
  assert.equal(review.sourceCount, 0);
  assert.equal(unconfirmed.status, "unconfirmed");
});

test("only reports valid HTTPS vendor favicon URLs", () => {
  const { getVendorFaviconUrl } = require("../features/comparison-matrix.js");
  assert.equal(getVendorFaviconUrl(catalog[0]), "https://alpha.example/favicon.ico");
  assert.equal(getVendorFaviconUrl(catalog[2]), null);
  assert.equal(getVendorFaviconUrl({ officialWebsiteUrl: "javascript:alert(1)" }), null);
});
