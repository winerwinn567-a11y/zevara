"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "intelligence-score", "index.html"), "utf8");

test("editing the product name or any criterion invalidates the previous calculation", () => {
  assert.match(html, /function markDirty\(/);
  assert.match(html, /markDirty\(\)/);
  assert.match(html, /last=null/);
  assert.match(html, /exportBtn\.disabled=true/);
});

test("CSV export remains disabled until a fresh valid calculation exists", () => {
  assert.match(html, /id="export"[^>]*disabled|disabled[^>]*id="export"/);
  assert.match(html, /exportBtn\.disabled=false/);
  assert.match(html, /if\(!last\)return/);
});

test("reset restores the original starter criteria instead of leaving an empty form", () => {
  assert.match(html, /function defaultRows\(/);
  assert.match(html, /rows=defaultRows\(\)/);
  assert.match(html, /Assessment reset/i);
});

test("failed recalculation clears stale score, coverage and export state", () => {
  assert.match(html, /function clearScore\(/);
  const start = html.indexOf("function calculate(){");
  const end = html.indexOf('document.getElementById("add")', start);
  assert.ok(start >= 0 && end > start, "Missing calculate handler");
  const handler = html.slice(start, end);
  assert.match(handler, /catch\(e\)/);
  assert.match(handler, /clearScore\(/);
});
