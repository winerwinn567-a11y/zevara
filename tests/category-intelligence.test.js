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

test("maps representative business software labels to their intended discovery groups", () => {
  assert.equal(mapPrimaryCategory("E-Signature & Document Workflows").primaryCategory, "Legal & Compliance");
  assert.equal(mapPrimaryCategory("Property Management & Real Estate Operations").primaryCategory, "Real Estate & Property");
  assert.equal(mapPrimaryCategory("Field Service Management").primaryCategory, "Business Operations");
  assert.equal(mapPrimaryCategory("Interactive Prototyping").primaryCategory, "Design & Creative");
  assert.equal(mapPrimaryCategory("Customer Engagement & Lifecycle Messaging").primaryCategory, "Customer Experience");
  assert.equal(mapPrimaryCategory("Revenue Operations & Forecasting").primaryCategory, "CRM & Sales");
});

test("maps at least 90 percent of the current catalog and accounts for every record", () => {
  const catalog = require("../features/catalog.json");
  const index = buildCategoryIndex(catalog);
  assert.equal(index.total, 1250);
  assert.equal(index.categories.reduce((sum, item) => sum + item.count, 0), catalog.length);
  assert.ok(index.mapped / index.total >= 0.9);
  assert.equal(index.mapped + index.unclassified, index.total);
});
