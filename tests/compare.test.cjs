const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const catalog = require("../features/catalog.json");
const engine = require("../features/engine.js");

test("Compare Tools presents the distinct Decision Arena experience", () => {
  const html = fs.readFileSync(path.join(__dirname, "../compare/index.html"), "utf8");
  assert.match(html, /THE DECISION ARENA/);
  assert.match(html, /Make the call/);
  assert.match(html, /id="product-a"/);
  assert.match(html, /id="product-b"/);
  assert.match(html, /id="comparison-board"/);
  assert.match(html, /EVIDENCE &amp; SOURCES/);
  assert.match(html, /THE VERDICT/);
});

test("Compare Tools has structured decision tabs and a semantic comparison table", () => {
  const html = fs.readFileSync(path.join(__dirname, "../compare/index.html"), "utf8");
  for (const tab of ["Overview", "Features", "Pricing", "Integrations", "Security"]) {
    assert.match(html, new RegExp(tab));
  }
  assert.match(html, /<table[\s>]/);
  assert.match(html, /class="arena-table"/);
  assert.match(html, /scope="col"/);
});

test("Compare Tools does not reuse the Browse Tools snowfall visual", () => {
  const html = fs.readFileSync(path.join(__dirname, "../compare/index.html"), "utf8");
  assert.doesNotMatch(html, /snowfall|snowflake|@keyframes snowfall/i);
  assert.match(html, /decision-arena|arena-board|comparison-board/);
});

test("comparison engine rejects comparing a product with itself", () => {
  assert.throws(() => engine.compareCatalogTools("claude", "claude", catalog), /different software products/i);
});

test("comparison engine returns two distinct products and transparent catalog-only rows", () => {
  const result = engine.compareCatalogTools("claude", "perplexity", catalog);
  assert.equal(result.first.slug, "claude");
  assert.equal(result.second.slug, "perplexity");
  assert.ok(result.rows.length >= 5);
  assert.equal(result.sources.length, 0);
  assert.ok(result.rows.some(row => /not independently verified/i.test(row.label)));
});

test("Decision Arena uses a facing-page book spread and evidence-led analytics", () => {
  const html = fs.readFileSync(path.join(__dirname, "../compare/index.html"), "utf8");
  assert.match(html, /class="book-spread"/);
  assert.match(html, /class="book-page page-a"/);
  assert.match(html, /class="book-page page-b"/);
  assert.match(html, /class="analytics-panel"/);
  assert.match(html, /class="metric-card"/);
  assert.match(html, /class="comparison-bars"/);
  assert.match(html, /Listed strengths/);
  assert.match(html, /Listed trade-offs/);
  assert.match(html, /Catalog completeness/);
  assert.match(html, /not independent product ratings or measured performance results/i);
});

test("analytics does not invent a currency for raw catalog price values", () => {
  const html = fs.readFileSync(path.join(__dirname, "../compare/index.html"), "utf8");
  assert.match(html, /const price=item=>item\.price===undefined\|\|item\.price===null\|\|item\.price===""\?"—":esc\(item\.price\)/);
  assert.match(html, /confirm current billing, currency, tiers and terms/i);
});

test("Compare Tools uses the same newly curated catalog as Browse Tools", () => {
  assert.ok(catalog.length >= 8);
  assert.ok(catalog.some(item => item.slug === "claude"));
  assert.ok(catalog.some(item => item.slug === "perplexity"));
  assert.ok(catalog.every(item => item.verificationStatus === "official-source-checked"));
  assert.ok(catalog.every(item => item.name !== "ActiveCampaign" && item.name !== "Mailchimp"));
});
