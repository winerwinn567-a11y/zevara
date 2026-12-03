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

test("printable brief includes the user's criteria and explicit next steps", () => {
  const start = page.indexOf("function printDecisionReport(){");
  const end = page.indexOf("function renderResults(result){", start);
  assert.ok(start >= 0 && end > start, "Missing decision report builder");
  const builder = page.slice(start, end);
  for (const field of ["decision-priorities", "decision-concerns", "decision-requirements"]) {
    assert.ok(builder.includes(field), "Report omits user criteria: " + field);
  }
  assert.match(builder, /Criteria used/i);
  assert.match(builder, /Next steps/i);
  assert.match(builder, /not evidenced/i);
});

test("failed re-evaluation clears stale results and hides report export", () => {
  const start = page.indexOf('$("run-decision").addEventListener');
  const end = page.indexOf('$("menu-toggle").addEventListener', start);
  assert.ok(start >= 0 && end > start, "Missing decision evaluation handler");
  const handler = page.slice(start, end);
  assert.match(handler, /catch\(error\)/);
  assert.match(handler, /print-decision-report"\)\.hidden\s*=\s*true/);
  assert.match(handler, /decision-results"\)\.replaceChildren\(\)/);
  assert.match(handler, /decision-report-print"\)\.replaceChildren\(\)/);
});
