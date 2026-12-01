const test = require("node:test");
const assert = require("node:assert/strict");
const catalog = require("../features/catalog.json");
const engine = require("../features/engine.js");

test("Browse Tools keeps every retained product record addressable", () => {
  assert.ok(catalog.length > 0);
  assert.equal(new Set(catalog.map(item => item.slug)).size, catalog.length);
  assert.ok(catalog.every(item => item.name && item.slug && (item.cat || item.category)));
});

test("Browse Tools search finds products by name and category", () => {
  assert.ok(engine.searchCatalog("ActiveCampaign", catalog).some(item => item.slug === "activecampaign"));
  assert.ok(engine.searchCatalog("CRM", catalog).length > 0);
});

test("Browse Tools search returns no false results for unmatched queries", () => {
  assert.deepEqual(engine.searchCatalog("xqzvblorp", catalog), []);
});

test("Browse Tools renders visible snow crystals above the page without blocking interaction", () => {
  const fs = require("node:fs");
  const html = fs.readFileSync(require("node:path").join(__dirname, "../browse/index.html"), "utf8");
  assert.match(html, /<div class='snowfall' aria-hidden='true'><\/div>/);
  assert.match(html, /\.snowfall\{[^}]*z-index:30;pointer-events:none/s);
  assert.match(html, /\.snowfall:before,.snowfall:after\{content:"❄"/);
  assert.match(html, /@keyframes snowfallDrift/);
});
test("Browse Tools uses a premium discovery layout with featured tools and a responsive filter rail", () => {
  const fs = require("node:fs");
  const html = fs.readFileSync(require("node:path").join(__dirname, "../browse/index.html"), "utf8");
  assert.match(html, /class=["']discovery-layout["']/);
  assert.match(html, /class=["']filter-rail["']/);
  assert.match(html, /id=["']featured-tools["']/);
  assert.match(html, /class=["']results-panel["']/);
});

test("Browse Tools renders vendor favicon logos with an accessible monogram fallback", () => {
  const fs = require("node:fs");
  const html = fs.readFileSync(require("node:path").join(__dirname, "../browse/index.html"), "utf8");
  assert.match(html, /google\.com\/s2\/favicons/);
  assert.match(html, /brand-logo/);
  assert.match(html, /logo-fallback/);
});

test("Browse Tools prefers recognizable brand-colour SVG marks and safely falls back to vendor favicons", () => {
  const fs = require("node:fs");
  const html = fs.readFileSync(require("node:path").join(__dirname, "../browse/index.html"), "utf8");
  assert.match(html, /cdn\\.simpleicons\\.org/);
  assert.match(html, /SIMPLE_ICON_SLUGS/);
  assert.match(html, /brand-favicon/);
  assert.match(html, /logo-fallback/);
});
