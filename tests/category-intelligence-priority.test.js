"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { mapPrimaryCategory } = require("../features/category-intelligence.js");

test("classifies corporate spend platforms with finance-first category intent", () => {
  assert.equal(
    mapPrimaryCategory("Spend Management & Corporate Finance").primaryCategory,
    "Finance & Accounting"
  );
});

test("classifies workforce learning management as education rather than HR administration", () => {
  assert.equal(
    mapPrimaryCategory("Learning Management & Workforce Training").primaryCategory,
    "Education & Learning"
  );
});

test("classifies employee experience and people analytics as an HR platform", () => {
  assert.equal(
    mapPrimaryCategory("Employee Experience & People Analytics").primaryCategory,
    "HR & Recruiting"
  );
});
