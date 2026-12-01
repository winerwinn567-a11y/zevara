"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const page = fs.readFileSync(path.join(__dirname, "..", "cost-calculator", "index.html"), "utf8");
const { createScenario, normalizeScenarios, upsertScenario, removeScenario } = require("../cost-calculator/scenario-engine.js");

const sample = { name: "Lean launch", months: 12, tax: 8, items: [{ name: "CRM", monthlyPrice: "20", seats: "3" }], total: 259.2, perSeat: 7.2, createdAt: "2026-12-02T00:00:00.000Z" };

test("creates a named scenario with a stable snapshot of user-entered assumptions", () => {
  const scenario = createScenario(sample, () => "scenario-1");
  assert.equal(scenario.id, "scenario-1");
  assert.equal(scenario.name, "Lean launch");
  assert.equal(scenario.months, 12);
  assert.equal(scenario.items[0].monthlyPrice, "20");
  assert.equal(scenario.total, 259.2);
});

test("rejects missing names, invalid periods, and empty scenario inputs", () => {
  assert.throws(() => createScenario({ ...sample, name: " " }), /name/i);
  assert.throws(() => createScenario({ ...sample, months: 0 }), /period/i);
  assert.throws(() => createScenario({ ...sample, items: [] }), /at least one tool/i);
  assert.throws(() => createScenario({ ...sample, items: [{ name: " " }] }), /every saved tool needs a name/i);
});

test("normalizes stored scenarios and discards malformed records", () => {
  const result = normalizeScenarios([sample, null, { id: "bad", name: "Bad", items: "not-list" }]);
  assert.equal(result.length, 1);
  assert.equal(result[0].name, "Lean launch");
});

test("upserts newest scenarios first and enforces a 20-scenario cap", () => {
  const many = Array.from({ length: 20 }, (_, i) => ({ ...sample, id: "s" + i, name: "Scenario " + i }));
  const next = upsertScenario(many, { ...sample, id: "new", name: "Newest" });
  assert.equal(next.length, 20);
  assert.equal(next[0].id, "new");
  assert.equal(next.some(s => s.id === "s19"), false);
});

test("replaces a scenario with the same ID instead of duplicating it", () => {
  const next = upsertScenario([{ ...sample, id: "same", name: "Old" }], { ...sample, id: "same", name: "Updated" });
  assert.equal(next.length, 1);
  assert.equal(next[0].name, "Updated");
});

test("removes only the requested scenario", () => {
  const list = [{ ...sample, id: "a" }, { ...sample, id: "b" }];
  assert.deepEqual(removeScenario(list, "a").map(s => s.id), ["b"]);
});

test("cost calculator exposes local scenario save, restore, and delete controls", () => {
  assert.match(page, /Saved cost scenarios/);
  assert.match(page, /id="save-scenario"/);
  assert.match(page, /data-scenario-action="restore"/);
  assert.match(page, /data-scenario-action="delete"/);
  assert.match(page, /Stored only in this browser/);
  assert.match(page, /scenario-engine\.js/);
});
