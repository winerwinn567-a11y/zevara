const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const engine = require("../features/engine.js");
const catalog = require("../features/catalog.json");
const related = require("../features/related-tools.js");

// RELATED section for the "project management" query (2026-12-07).
// RELATED products are shown in Browse under CORE, with a short reason. They are not counted in CORE,
// do not change CORE ranking, and never enter the engine's project-management results.
const OUT = ["Notion", "Airtable", "Confluence", "Toggl Track", "Clockify", "Harvest", "Bluebeam"];
const pm = engine.searchCatalog("project management", catalog, catalog.length).map((t) => t.name);

test("RELATED module lists 14 products, each present in the catalog exactly once with a reason", () => {
  const names = Object.keys(related.RELATED);
  assert.equal(names.length, 14);
  names.forEach((name) => {
    assert.equal(catalog.filter((t) => t.name === name).length, 1, name + " must exist exactly once");
    assert.ok(related.RELATED[name].length >= 20 && related.RELATED[name].length <= 160, name + " needs a short reason");
  });
});

test("RELATED products are never in the engine's project-management results", () => {
  const leaked = Object.keys(related.RELATED).filter((name) => pm.includes(name));
  assert.deepEqual(leaked, []);
});

test("OUT products are not shown in the RELATED section", () => {
  const leaked = Object.keys(related.RELATED).filter((name) => OUT.includes(name));
  assert.deepEqual(leaked, []);
});

test("forQuery returns the RELATED products only for 'project management' and nothing for other queries", () => {
  assert.equal(related.forQuery("project management", catalog).length, 14);
  assert.equal(related.forQuery("  Project   Management ", catalog).length, 14);
  assert.deepEqual(related.forQuery("crm", catalog), []);
  assert.deepEqual(related.forQuery("", catalog), []);
});

test("forQuery returns the catalog record and reason for each product", () => {
  const rows = related.forQuery("project management", catalog);
  rows.forEach((row) => {
    assert.ok(row.tool && row.tool.name, "row needs a catalog record");
    assert.ok(row.reason && row.reason.length > 0, "row needs a reason");
  });
});

test("Browse has a RELATED section after CORE with the agreed heading and loads the module", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "browse", "index.html"), "utf8");
  assert.ok(html.includes('id="related-results"'), "missing #related-results");
  assert.ok(html.includes("Related tools — not core project management"), "missing agreed heading");
  assert.ok(html.includes("features/related-tools.js"), "Browse must load features/related-tools.js");
  const coreIndex = html.indexOf('id="results"');
  const relatedIndex = html.indexOf('id="related-results"');
  assert.ok(coreIndex > -1 && relatedIndex > coreIndex, "RELATED section must come after CORE results");
});
