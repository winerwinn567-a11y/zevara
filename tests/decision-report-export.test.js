const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const page = fs.readFileSync(path.join(__dirname, "..", "decision-engine", "index.html"), "utf8");

test("decision brief offers a print and Save as PDF action after evaluation", () => {
  assert.match(page, /id="print-decision-report"/);
  assert.match(page, /Print \/ Save as PDF/);
  assert.match(page, /function printDecisionReport\(/);
  assert.match(page, /window\.print\(\)/);
});

test("print layout isolates the evidence-based decision report", () => {
  assert.match(page, /id="decision-report-print"/);
  assert.match(page, /@media print/);
  assert.match(page, /decision-report-print/);
});
