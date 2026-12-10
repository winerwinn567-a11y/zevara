const test = require("node:test");
const assert = require("node:assert/strict");
const { auditCatalogQuality } = require("../features/catalog-quality.js");

function record(id, name, slug, officialWebsiteUrl) {
  return {
    id, name, slug, category: "CRM", desc: "Business software",
    bestFor: "Small teams", pros: ["Simple"], cons: ["Limited"],
    officialWebsiteUrl, affiliate: false, verificationStatus: "needs_review",
    sources: [{ url: officialWebsiteUrl, checkedAt: "2026-12-01" }]
  };
}

test("flags repeated product names after case and punctuation normalization", () => {
  const report = auditCatalogQuality([
    record(1, "Acme CRM", "acme-crm", "https://acme.example/"),
    record(2, " ACME—CRM ", "acme-crm-copy", "https://other.example/")
  ]);
  assert.equal(report.metrics.duplicateNameGroups, 1);
  assert.equal(report.metrics.duplicateNameRecords, 2);
  assert.ok(report.issues.some(issue => issue.code === "duplicate-normalized-name" && issue.recordId === "2"));
});

test("flags shared vendor domains as review signals, never automatic duplicate merges", () => {
  const report = auditCatalogQuality([
    record(1, "Acme CRM", "acme-crm", "https://www.acme.example/"),
    record(2, "Acme Support", "acme-support", "https://acme.example/support")
  ]);
  assert.equal(report.metrics.sharedOfficialDomainGroups, 1);
  assert.equal(report.metrics.sharedOfficialDomainRecords, 2);
  assert.ok(report.issues.some(issue => issue.code === "shared-official-domain" && issue.severity === "low"));
  assert.equal(report.metrics.duplicateNameGroups, 0);
});

test("does not flag separate product names on unrelated domains or mutate records", () => {
  const input = [
    record(1, "Alpha CRM", "alpha-crm", "https://alpha.example/"),
    record(2, "Beta CRM", "beta-crm", "https://beta.example/")
  ];
  const before = JSON.stringify(input);
  const report = auditCatalogQuality(input);
  assert.equal(report.metrics.duplicateNameGroups, 0);
  assert.equal(report.metrics.sharedOfficialDomainGroups, 0);
  assert.equal(JSON.stringify(input), before);
});
