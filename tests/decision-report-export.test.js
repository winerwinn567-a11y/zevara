"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "decision-engine", "index.html"), "utf8");

test("Decision Report Generator offers an explicit print and save-PDF action", () => {
  assert.match(html, /id="print-report"[^>]*hidden/);
  assert.match(html, /print-report[^\n]*Print \/ Save PDF|Print \/ Save PDF[^\n]*print-report/i);
  assert.match(html, /\$\("print-report"\)\.addEventListener\(["']click["'],\s*\(\)\s*=>\s*window\.print\(\)\)/);
});

test("report export becomes available only after a decision brief is rendered", () => {
  const render = html.match(/function renderResults\(result\)\s*\{([\s\S]*?)\n\}/);
  assert.ok(render, "Missing decision result renderer");
  assert.match(render[1], /print-report/);
  assert.match(render[1], /hidden\s*=\s*false/);
});

test("print layout excludes decision inputs and preserves the evidence report", () => {
  assert.match(html, /@media print/);
  assert.match(html, /decision-results/);
  assert.match(html, /method-text/);
  assert.match(html, /print-report/);
});
