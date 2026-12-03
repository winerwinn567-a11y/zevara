const test = require("node:test");
const assert = require("node:assert/strict");
const { auditCatalogQuality } = require("../features/catalog-quality.js");

test("foundation audit exposes completeness and pricing trust gaps without promoting unverified data", () => {
  const report = auditCatalogQuality([
    {
      id: 1, name: "Alpha", slug: "alpha", category: "CRM",
      desc: "CRM platform", bestFor: "", pros: [], cons: [],
      officialWebsiteUrl: "https://alpha.example/",
      price: 19, priceVerificationStatus: "unverified",
      verificationStatus: "needs_review",
      sources: [{ url: "https://alpha.example/pricing", checkedAt: "2026-12-02" }]
    },
    {
      id: 2, name: "Beta", slug: "beta", category: "Email Marketing",
      desc: "Email platform", bestFor: "Small teams", pros: ["Simple"],
      cons: ["Limited reporting"], officialWebsiteUrl: "https://beta.example/",
      price: null, priceVerificationStatus: "unverified",
      verificationStatus: "needs_review", sources: []
    }
  ]);

  assert.equal(report.metrics.missingBestFor, 1);
  assert.equal(report.metrics.missingPros, 1);
  assert.equal(report.metrics.missingCons, 1);
  assert.equal(report.metrics.recordsWithoutSources, 1);
  assert.equal(report.metrics.pricesPresent, 1);
  assert.equal(report.metrics.pricesUnverified, 1);
  assert.equal(report.metrics.pricesVerified, 0);
  assert.ok(report.issues.some(issue => issue.code === "unverified-price"));
  assert.ok(report.issues.some(issue => issue.code === "missing-pros"));
  assert.ok(report.issues.some(issue => issue.code === "missing-cons"));
  assert.ok(report.issues.some(issue => issue.code === "missing-best-for"));
  assert.ok(report.issues.some(issue => issue.code === "missing-sources"));
});

test("catalog audit never treats syntactically valid source URLs as proof of verification", () => {
  const report = auditCatalogQuality([{
    id: 3, name: "Gamma", slug: "gamma", category: "Analytics",
    desc: "Analytics tool", bestFor: "Analysts", pros: ["Flexible"],
    cons: ["Setup effort"], officialWebsiteUrl: "https://gamma.example/",
    price: 10, priceVerificationStatus: "unverified",
    verificationStatus: "needs_review", verifiedAt: null,
    sources: [{ url: "https://gamma.example/pricing", checkedAt: "2026-12-02" }]
  }]);

  assert.equal(report.metrics.verifiedWithoutEvidence, 0);
  assert.equal(report.metrics.pricesUnverified, 1);
  assert.equal(report.metrics.needsReview, 1);
});
