"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const {
  extractPricingLinks,
  buildSourceTargets,
  summarizeSourceAudit
} = require("../features/official-source-audit.js");

test("extracts unique same-domain pricing links and ignores external destinations", () => {
  const html = `
    <a href="/pricing">Pricing</a>
    <a href="https://vendor.example/plans">Plans</a>
    <a href="https://evil.example/pricing">External</a>
    <a href="/features">Features</a>
    <a href="/billing?ref=nav">Billing</a>
    <a href="/pricing">Duplicate</a>`;
  assert.deepEqual(
    extractPricingLinks(html, "https://www.vendor.example/", 3),
    ["https://www.vendor.example/pricing", "https://vendor.example/plans", "https://www.vendor.example/billing?ref=nav"]
  );
});

test("rejects unsafe, non-HTTPS and off-domain catalog candidates", () => {
  const targets = buildSourceTargets({
    officialWebsiteUrl: "https://vendor.example/",
    pricingUrl: "http://vendor.example/pricing",
    pricingLink: "https://other.example/pricing",
    featuresUrl: "javascript:alert(1)"
  });
  assert.equal(targets.homepage.url, "https://vendor.example/");
  assert.equal(targets.pricing.length, 0);
  assert.equal(targets.rejectedCandidates.length, 2);
});

test("keeps an explicitly catalog-declared cross-domain pricing URL as untrusted lead", () => {
  const targets = buildSourceTargets({
    officialWebsiteUrl: "https://app.vendor.example/",
    pricingUrl: "https://vendor.example/pricing"
  });
  assert.equal(targets.pricing.length, 1);
  assert.equal(targets.pricing[0].trust, "catalog_candidate_domain_review_required");
});

test("summarizes fetch states without treating a homepage as pricing evidence", () => {
  const report = summarizeSourceAudit([
    { catalogId: 1, name: "A", pages: [{ kind: "homepage", status: "http_ok_html" }] },
    { catalogId: 2, name: "B", pages: [{ kind: "pricing", status: "http_ok_html" }] },
    { catalogId: 3, name: "C", pages: [{ kind: "homepage", status: "fetch_error" }] }
  ]);
  assert.equal(report.summary.catalogCount, 3);
  assert.equal(report.summary.homepageReachableCount, 1);
  assert.equal(report.summary.pricingPageReachableCount, 1);
  assert.equal(report.summary.homepageOnlyCount, 1);
  assert.equal(report.summary.fetchErrorPageCount, 1);
});
