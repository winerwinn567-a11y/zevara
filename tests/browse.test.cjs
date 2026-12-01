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
  assert.deepEqual(engine.searchCatalog("zz-no-such-software-zz", catalog), []);
});
