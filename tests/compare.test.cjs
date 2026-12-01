const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const catalog = require("../features/catalog.json");
const engine = require("../features/engine.js");

test("Compare Tools presents the distinct Decision Arena experience", () => {
  const html = fs.readFileSync(path.join(__dirname, "../compare/index.html"), "utf8");
  assert.match(html, /THE DECISION ARENA/);
  assert.match(html, /Make the call with confidence/);
  assert.match(html, /id="product-a"/);
  assert.match(html, /id="product-b"/);
  assert.match(html, /id="comparison-board"/);
  assert.match(html, /Evidence &amp; sources|Evidence & sources/);
  assert.match(html, /The verdict/);
});

test("Compare Tools has structured decision tabs and a semantic comparison table", () => {
  const html = fs.readFileSync(path.join(__dirname, "../compare/index.html"), "utf8");
  for (const tab of ["Overview", "Features", "Pricing", "Integrations", "Security"]) {
    assert.match(html, new RegExp(tab));
  }
  assert.match(html, /<table[\s>]/);
  assert.match(html, /<th scope="col"/);
});

test("Compare Tools does not reuse the Browse Tools snowfall visual", () => {
  const html = fs.readFileSync(path.join(__dirname, "../compare/index.html"), "utf8");
  assert.doesNotMatch(html, /snowfall|snowflake|@keyframes snowfall/i);
  assert.match(html, /decision-arena|arena-board|comparison-board/);
});

test("comparison engine rejects comparing a product with itself", () => {
  assert.throws(() => engine.compareCatalogTools("activecampaign", "activecampaign", catalog), /different software products/i);
});

test("comparison engine returns two distinct products and transparent catalog-only rows", () => {
  const result = engine.compareCatalogTools("activecampaign", "mailchimp", catalog);
  assert.equal(result.first.slug, "activecampaign");
  assert.equal(result.second.slug, "mailchimp");
  assert.ok(result.rows.length >= 5);
  assert.equal(result.sources.length, 0);
  assert.ok(result.rows.some(row => /not independently verified/i.test(row.label)));
});
