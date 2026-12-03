"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { mapPrimaryCategory, buildCategoryIndex, PRIMARY_CATEGORIES } = require("../features/category-intelligence.js");

test("maps known source categories to stable primary categories without mutating source records", () => {
  const record = { name: "Example", cat: "Email Marketing & Newsletter Software" };
  const mapped = mapPrimaryCategory(record.cat);
  assert.equal(mapped.primaryCategory, "Marketing & Growth");
  assert.equal(mapped.rawCategory, record.cat);
  assert.equal(mapped.reviewRequired, false);
  assert.equal(record.primaryCategory, undefined);
});

test("maps related category variants into the same discovery group", () => {
  const a = mapPrimaryCategory("Project Management & Team Collaboration");
  const b = mapPrimaryCategory("Agile Project Management");
  assert.equal(a.primaryCategory, "Product & Project Management");
  assert.equal(b.primaryCategory, "Product & Project Management");
});

test("keeps unknown and empty category labels visible as unclassified for review", () => {
  for (const raw of ["", "Unmapped Vendor Category 987"]) {
    const mapped = mapPrimaryCategory(raw);
    assert.equal(mapped.primaryCategory, "Unclassified");
    assert.equal(mapped.reviewRequired, true);
    assert.equal(mapped.rawCategory, raw);
  }
});

test("builds category counts across every catalog record and preserves raw labels", () => {
  const catalog = [
    { name: "A", cat: "Email Marketing" },
    { name: "B", cat: "Email & SMS Marketing" },
    { name: "C", cat: "CRM" },
    { name: "D", cat: "Vendor-only taxonomy" }
  ];
  const index = buildCategoryIndex(catalog);
  assert.equal(index.total, 4);
  assert.equal(index.mapped, 3);
  assert.equal(index.unclassified, 1);
  assert.equal(index.categories.find(x => x.name === "Marketing & Growth").count, 2);
  assert.equal(index.categories.find(x => x.name === "CRM & Sales").count, 1);
  assert.equal(index.categories.find(x => x.name === "Unclassified").count, 1);
  assert.ok(index.rawCategories.includes("Vendor-only taxonomy"));
  assert.equal(index.categories.reduce((sum, item) => sum + item.count, 0), catalog.length);
});

test("exports a stable finite taxonomy", () => {
  assert.ok(PRIMARY_CATEGORIES.includes("Unclassified"));
  assert.equal(new Set(PRIMARY_CATEGORIES).size, PRIMARY_CATEGORIES.length);
});
