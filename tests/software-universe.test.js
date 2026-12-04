"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const universe = require("../features/software-universe.js");

test("expands common buyer language without changing the original query", () => {
  const result = universe.expandQuery("I need CRM for lead management");
  assert.match(result, /customer relationship management/);
  assert.match(result, /sales pipeline/);
  assert.match(result, /^I need CRM for lead management/);
});

test("resolves cross-category discovery intent", () => {
  const result = universe.resolveDiscoveryIntent("email marketing automation");
  assert.ok(result.categories.includes("Marketing & Growth"));
  assert.ok(result.categories.includes("Automation & Integration"));
});

test("builds a category universe from existing catalog records", () => {
  const result = universe.buildUniverse([
    { cat: "CRM & Sales" }, { category: "CRM & Sales" }, { cat: "Marketing & Growth" }
  ]);
  assert.equal(result[0].name, "CRM & Sales");
  assert.equal(result[0].count, 2);
  assert.ok(result[0].related.includes("Marketing & Growth"));
});

test("does not invent categories for empty or malformed catalogs", () => {
  assert.deepEqual(universe.buildUniverse(null), []);
  assert.deepEqual(universe.buildUniverse([{}, null]), []);
});
