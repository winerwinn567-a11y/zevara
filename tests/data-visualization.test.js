"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const studio = require("../data-visualization/engine.js");
const page = fs.readFileSync(path.join(__dirname, "../data-visualization/index.html"), "utf8");

test("CSV parser handles quoted commas, escaped quotes, CRLF and duplicate headers", () => {
  const parsed = studio.parseCSV('Name,Name,Note\r\nAlpha,2,"A, B"\r\nBeta,3,"She said ""yes"""');
  assert.deepEqual(parsed.headers, ["Name", "Name (2)", "Note"]);
  assert.equal(parsed.rows[0].Note, "A, B");
  assert.equal(parsed.rows[1].Note, 'She said "yes"');
});

test("CSV parser rejects empty, header-only and malformed quoted files", () => {
  assert.throws(() => studio.parseCSV("  "), /empty/i);
  assert.throws(() => studio.parseCSV("Name,Value"), /at least one/i);
  assert.throws(() => studio.parseCSV('Name,Value\nA,"2'), /unclosed/i);
});

test("numeric inference recognises currency, percentages and decimal values", () => {
  assert.equal(studio.numericValue("$1,250.50"), 1250.5);
  assert.equal(studio.numericValue("18%"), 18);
  assert.equal(studio.numericValue("n/a"), null);
  assert.deepEqual(studio.inferColumns(["Plan", "Revenue"], [{ Plan: "Pro", Revenue: "$19.00" }, { Plan: "Team", Revenue: "$39.00" }]), [{ name: "Plan", type: "text" }, { name: "Revenue", type: "number" }]);
});

test("aggregation groups and sorts numeric measures while ignoring invalid values", () => {
  const rows = [{ channel: "Search", clicks: "10" }, { channel: "Email", clicks: "7" }, { channel: "Search", clicks: "5" }, { channel: "Other", clicks: "—" }];
  assert.deepEqual(studio.aggregateRows(rows, "channel", "clicks", 5), [{ label: "Search", value: 15 }, { label: "Email", value: 7 }]);
});

test("summary and filtering retain correct row counts and totals", () => {
  const rows = [{ channel: "Search", clicks: "10" }, { channel: "Email", clicks: "7" }, { channel: "Search", clicks: "5" }];
  assert.deepEqual(studio.summarize(rows, "clicks"), { count: 3, total: 22, average: 22 / 3, maximum: 10 });
  assert.equal(studio.filterRows(rows, "search").length, 2);
  assert.equal(studio.filterRows(rows, "email", "channel").length, 1);
});

test("CSV export safely quotes commas, quotes and line breaks", () => {
  const csv = studio.toCSV(["Name", "Note"], [{ Name: "A, B", Note: 'said "yes"\nnext' }]);
  assert.equal(csv, 'Name,Note\r\n"A, B","said ""yes""\nnext"');
});

test("page exposes browser-only import, accessible chart controls and exports", () => {
  assert.match(page, /accept="\.csv,text\/csv"/);
  assert.match(page, /Browser-only processing/);
  assert.match(page, /data-chart="bar"/);
  assert.match(page, /data-chart="line"/);
  assert.match(page, /Export filtered CSV/);
  assert.match(page, /file\.size>5\*1024\*1024/);
  assert.match(page, /BENITEZHDataStudio\.parseCSV/);
});

test("inline browser application script parses without syntax errors", () => {
  const scripts = [...page.matchAll(/<script>([\\s\\S]*?)<\\/script>/g)];
  assert.equal(scripts.length, 1);
  assert.doesNotThrow(() => new vm.Script(scripts[0][1]));
});

test("Data Studio is reachable from the existing Features hub", () => {
  const hub = fs.readFileSync(path.join(__dirname, "../features/index.html"), "utf8");
  assert.match(hub, /href="\\/data-visualization\\/">Data Studio/);
});
