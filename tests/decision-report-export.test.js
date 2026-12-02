"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "decision-engine", "index.html"), "utf8");

test("Decision Report Generator exposes a print and save-PDF action only after results exist", () => {
  assert.match(html, /<button[^>]*id="print-report"[^>]*hidden[^>]*>Print \/ Save PDF<\/button>/);
  const start = html.indexOf("function renderResults(result){");
  const end = html.indexOf('$("tool-search").addEventListener', start);
  assert.ok(start >= 0 && end > start, "Missing decision result renderer");
  assert.match(html.slice(start, end), /\$\("print-report"\)\.hidden\s*=\s*false/);
});

test("the report action uses the browser print flow and has a print-friendly layout", () => {
  assert.match(html, /\$\("print-report"\)\.addEventListener\(["']click["'],\s*\(\)\s*=>\s*window\.print\(\)\)/);
  assert.match(html, /@media print/);
  assert.match(html, /decision-results/);
  assert.match(html, /method-text/);
  assert.match(html, /layout\s*>\s*section:first-child/);
});

test("failed decision evaluation hides report export instead of printing stale results", () => {
  const start = html.indexOf('$("run-decision").addEventListener');
  const end = html.indexOf('$("menu-toggle").addEventListener', start);
  assert.ok(start >= 0 && end > start, "Missing decision submit handler");
  const handler = html.slice(start, end);
  assert.match(handler, /catch\(error\)/);
  assert.match(handler, /print-report/);
  assert.match(handler, /decision-results/);
});
