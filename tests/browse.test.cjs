const test = require("node:test");
const assert = require("node:assert/strict");
const catalog = require("../features/catalog.json");
const engine = require("../features/engine.js");

test("Browse Tools does not publish the retired 51-product Zevara catalog", () => {
  assert.deepEqual(catalog, [], "Only newly curated and verified BENITEZH listings may be published");
});

test("Browse Tools search works against the new catalog record shape", () => {
  const fixture = [
    { name: "Northstar AI", slug: "northstar-ai", cat: "AI Research", bestFor: "Research workflows", desc: "Evidence synthesis assistant", pros: ["Source tracking"], alternatives: [] },
    { name: "Studio Canvas", slug: "studio-canvas", cat: "Design", bestFor: "Interface design", desc: "Collaborative product design", pros: ["Prototyping"], alternatives: [] }
  ];
  assert.equal(engine.searchCatalog("Northstar AI", fixture)[0].slug, "northstar-ai");
  assert.equal(engine.searchCatalog("Design", fixture)[0].slug, "studio-canvas");
});

test("Browse Tools returns no invented results when the verified catalog is empty", () => {
  assert.deepEqual(engine.searchCatalog("anything", catalog), []);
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

test("Browse Tools renders vendor logos with an accessible fallback", () => {
  const fs = require("node:fs");
  const html = fs.readFileSync(require("node:path").join(__dirname, "../browse/index.html"), "utf8");
  assert.match(html, /brand-logo/);
  assert.match(html, /logo-fallback/);
});
