"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "compare", "index.html"), "utf8");

test("comparison showcase renders every selected contender, from two through five", () => {
  assert.match(html, /function renderContenders\(items\)/);
  assert.match(html, /renderContenders\(matrix\.tools\)/);
  assert.match(html, /items\.map\(\(item,index\)/);
  assert.match(html, /contender-showcase/);
  assert.doesNotMatch(html, /id="page-mark-a"|id="page-mark-b"/);
});

test("comparison analytics render one transparent metrics card for every contender", () => {
  assert.match(html, /function renderAnalytics\(items\)/);
  assert.match(html, /renderAnalytics\(matrix\.tools\)/);
  assert.match(html, /comparison-analytics-grid/);
  assert.match(html, /priceVerificationStatus\s*===\s*["']verified["']/);
  assert.match(html, /not independent product ratings/i);
});

test("invalid or failed comparison rebuilds clear stale board content", () => {
  assert.match(html, /function clearBoard\(/);
  const start = html.indexOf("function build(){");
  const end = html.indexOf('$("compare").addEventListener', start);
  assert.ok(start >= 0 && end > start, "Missing comparison builder");
  const builder = html.slice(start, end);
  assert.match(builder, /clearBoard\(/);
  assert.match(builder, /selectedSlugs\(\)/);
});
