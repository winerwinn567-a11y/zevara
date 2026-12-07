const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../features/engine.js");
const catalog = require("../features/catalog.json");
const related = require("../features/related-tools.js");

// Query intent (2026-12-07). Variants that mean the same project-management search take the same path as
// "project management": trailing product nouns (tool, software, app...) are dropped before the check.
// Other queries keep their current path.
const names = (q) => engine.searchCatalog(q, catalog, catalog.length).map((t) => t.name).sort();
const base = names("project management");

test("accepted variants return the same engine results as 'project management'", () => {
  ["project management tools", "project management software", "project management app"].forEach((q) => {
    assert.deepEqual(names(q), base, q + " must match 'project management'");
  });
});

test("rejected variants do not take the project-management path", () => {
  assert.notDeepEqual(names("project time management"), base);
  assert.notDeepEqual(names("construction project management"), base);
});

test("RELATED shows for accepted variants and not for rejected ones", () => {
  ["project management", "project management tools", "project management software", "project management app", "Project Management Tools"].forEach((q) => {
    assert.equal(related.forQuery(q, catalog).length, 14, q + " must show RELATED");
  });
  ["project time management", "construction project management", "crm", "project management for construction", ""].forEach((q) => {
    assert.deepEqual(related.forQuery(q, catalog), [], q + " must not show RELATED");
  });
});

test("RELATED products never appear in engine results for any accepted variant (no duplicates)", () => {
  ["project management", "project management tools", "project management software"].forEach((q) => {
    const hits = names(q).filter((n) => Object.keys(related.RELATED).includes(n));
    assert.deepEqual(hits, [], q + " leaks RELATED products: " + hits.join(", "));
  });
});
