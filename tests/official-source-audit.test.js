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
  assert.equal(targets.pricing.length, 1);
  assert.equal(targets.pricing[0].trust, "catalog_candidate_domain_review_required");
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

test("audits homepage and follows only same-host pricing links", async () => {
  const { auditCatalog } = require("../scripts/audit-official-source-pages.js");
  const calls = [];
  const fetchImpl = async url => {
    calls.push(url);
    if (url === "https://vendor.example/") {
      return new Response('<html><head><title>Vendor</title><meta name="description" content="Official"></head><body><a href="/pricing">Pricing</a><a href="https://other.example/pricing">External</a></body></html>', {
        status: 200, headers: { "content-type": "text/html; charset=utf-8" }
      });
    }
    return new Response('<html><head><title>Pricing</title></head><body>$10 per month</body></html>', {
      status: 200, headers: { "content-type": "text/html" }
    });
  };
  const report = await auditCatalog({
    catalog: [{ id: 1, name: "Vendor", officialWebsiteUrl: "https://vendor.example/" }],
    fetchImpl,
    concurrency: 1
  });
  assert.deepEqual(calls, ["https://vendor.example/", "https://vendor.example/pricing"]);
  assert.equal(report.items[0].pages[0].title, "Vendor");
  assert.equal(report.summary.homepageReachableCount, 1);
  assert.equal(report.summary.pricingPageReachableCount, 1);
  assert.equal(report.items[0].pages[1].pricingSignals.some(signal => signal.type === "price"), true);
  assert.equal(report.summary.pricingSignalVendorCount, 1);
  assert.equal(report.summary.sourceClaimsVerified, false);
});

test("does not follow redirects to a different vendor host", async () => {
  const { fetchOfficialPage } = require("../scripts/audit-official-source-pages.js");
  let calls = 0;
  const result = await fetchOfficialPage("https://vendor.example/pricing", "pricing", "test", async () => {
    calls += 1;
    return new Response(null, { status: 302, headers: { location: "https://attacker.example/collect" } });
  });
  assert.equal(result.status, "redirect_external");
  assert.equal(calls, 1);
});

test("extracts pricing-page signals as review candidates, never verified facts", () => {
  const { extractPricingSignals } = require("../features/official-source-audit.js");
  const signals = extractPricingSignals("Starter $19/month billed annually. Free plan includes 500 contacts. Try a 14-day free trial. Enterprise: contact sales.");
  assert.equal(signals.some(item => item.type === "price" && item.match.includes("$19")), true);
  assert.equal(signals.some(item => item.type === "billing_interval" && /annually/.test(item.match)), true);
  assert.equal(signals.some(item => item.type === "free_plan"), true);
  assert.equal(signals.some(item => item.type === "free_trial"), true);
  assert.equal(signals.some(item => item.type === "usage_limit" && /500 contacts/.test(item.match)), true);
  assert.equal(signals.some(item => item.type === "custom_quote"), true);
  assert.equal(signals.every(item => item.verified === false && item.reviewState === "candidate_needs_review"), true);
});

test("extracts JSON-LD offer prices as unverified structured evidence candidates", () => {
  const { extractStructuredPricingSignals } = require("../features/official-source-audit.js");
  const html = `<script type="application/ld+json">{
    "@context":"https://schema.org",
    "@type":"Product",
    "name":"Acme Cloud",
    "offers":[
      {"@type":"Offer","name":"Pro","price":"19.00","priceCurrency":"USD","priceValidUntil":"2027-01-01","availability":"https://schema.org/InStock"},
      {"@type":"Offer","name":"Team","price":49,"priceCurrency":"EUR"}
    ]
  }</script>`;
  const signals = extractStructuredPricingSignals(html);
  assert.equal(signals.length, 2);
  assert.equal(signals[0].type, "structured_price");
  assert.match(signals[0].match, /19\.00 USD/);
  assert.match(signals[0].context, /Pro/);
  assert.equal(signals[0].verified, false);
  assert.equal(signals[0].reviewState, "candidate_needs_review");
  assert.equal(signals[1].match, "49 EUR");
});

test("ignores malformed JSON-LD and non-offer structured data", () => {
  const { extractStructuredPricingSignals } = require("../features/official-source-audit.js");
  const html = `
    <script type="application/ld+json">{bad json</script>
    <script type="application/ld+json">{"@type":"Organization","name":"Acme","price":"999"}</script>
  `;
  assert.deepEqual(extractStructuredPricingSignals(html), []);
});

test("extracts product price and currency from pricing metadata as unverified candidates", () => {
  const { extractMetaPricingSignals } = require("../features/official-source-audit.js");
  const html = `
    <meta property="product:price:amount" content="29.00">
    <meta property="product:price:currency" content="USD">
    <meta name="description" content="Pricing plans">
  `;
  const signals = extractMetaPricingSignals(html);
  assert.equal(signals.length, 1);
  assert.equal(signals[0].type, "meta_price");
  assert.equal(signals[0].match, "29.00 USD");
  assert.equal(signals[0].verified, false);
  assert.equal(signals[0].reviewState, "candidate_needs_review");
});

test("extracts itemprop price without inventing a currency", () => {
  const { extractMetaPricingSignals } = require("../features/official-source-audit.js");
  const signals = extractMetaPricingSignals('<meta itemprop="price" content="9.50">');
  assert.equal(signals.length, 1);
  assert.equal(signals[0].match, "9.50");
  assert.equal(signals[0].context.includes("currency"), false);
});

test("probes common pricing paths only on the official homepage host", () => {
  const { buildCommonPricingPathCandidates } = require("../features/official-source-audit.js");
  assert.deepEqual(
    buildCommonPricingPathCandidates("https://www.vendor.example/app", 3),
    [
      "https://www.vendor.example/pricing",
      "https://www.vendor.example/plans",
      "https://www.vendor.example/billing"
    ]
  );
  assert.deepEqual(buildCommonPricingPathCandidates("http://vendor.example", 3), []);
});

test("discovers a pricing page at a common path when the homepage has no pricing link", async () => {
  const { auditCatalog } = require("../scripts/audit-official-source-pages.js");
  const calls = [];
  const fetchImpl = async url => {
    calls.push(url);
    if (url === "https://vendor.example/") {
      return new Response("<html><head><title>Vendor</title></head><body>Welcome</body></html>", {
        status: 200, headers: { "content-type": "text/html" }
      });
    }
    if (url === "https://vendor.example/pricing") {
      return new Response("<html><head><title>Pricing</title></head><body>Pro $25/month</body></html>", {
        status: 200, headers: { "content-type": "text/html" }
      });
    }
    return new Response("Not found", { status: 404, headers: { "content-type": "text/plain" } });
  };
  const report = await auditCatalog({
    catalog: [{ id: 1, name: "Vendor", officialWebsiteUrl: "https://vendor.example/" }],
    fetchImpl,
    concurrency: 1
  });
  assert.equal(calls.includes("https://vendor.example/pricing"), true);
  assert.equal(report.summary.pricingPageReachableCount, 1);
  assert.equal(report.items[0].pages.some(page => page.kind === "pricing_probed" && page.status === "http_ok_html"), true);
  assert.equal(report.summary.sourceClaimsVerified, false);
});
