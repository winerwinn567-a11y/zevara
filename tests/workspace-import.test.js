"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { importWorkspace } = require("../saved-stacks/workspace-engine.js");
const page = require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "saved-stacks", "index.html"), "utf8");

const catalog = [
  { id: "alpha", name: "Alpha", category: "Productivity", price: 12 },
  { id: "beta", name: "Beta", category: "CRM", price: 20 }
];

test("imports a valid workspace and rebuilds tools from the trusted catalog", () => {
  const result = importWorkspace({
    format: "BENITEZH Saved Stacks",
    version: 1,
    stacks: [{ id: "stack-a", label: "My stack", savedAt: "2026-12-01", tools: [{ id: "alpha", name: "Tampered", price: 999 }] }]
  }, catalog, []);
  assert.equal(result.importedCount, 1);
  assert.equal(result.stacks[0].tools[0].name, "Alpha");
  assert.equal(result.stacks[0].total, 12);
});

test("merges imported stacks without deleting existing workspace data", () => {
  const existing = [{ id: "existing", label: "Keep me", tools: [catalog[1]] }];
  const result = importWorkspace({
    format: "BENITEZH Saved Stacks", version: 1,
    stacks: [{ id: "new-stack", label: "New", tools: [{ id: "alpha" }] }]
  }, catalog, existing);
  assert.deepEqual(result.stacks.map(s => s.id), ["new-stack", "existing"]);
});

test("reassigns colliding stack IDs so imported collections do not overwrite existing ones", () => {
  const existing = [{ id: "same-id", label: "Existing", tools: [catalog[1]] }];
  const result = importWorkspace({
    format: "BENITEZH Saved Stacks", version: 1,
    stacks: [{ id: "same-id", label: "Imported", tools: [{ id: "alpha" }] }]
  }, catalog, existing);
  assert.equal(result.stacks.length, 2);
  assert.notEqual(result.stacks[0].id, "same-id");
  assert.equal(result.stacks[1].label, "Existing");
});

test("skips invalid stacks and stacks containing tools absent from the current catalog", () => {
  const result = importWorkspace({
    format: "BENITEZH Saved Stacks", version: 1,
    stacks: [
      { id: "empty", label: "Empty", tools: [] },
      { id: "unknown", label: "Unknown", tools: [{ id: "missing" }] },
      { id: "valid", label: "Valid", tools: [{ id: "beta" }] }
    ]
  }, catalog, []);
  assert.equal(result.importedCount, 1);
  assert.equal(result.skippedCount, 2);
});


test("skips imported stacks containing duplicate tool IDs", () => {
  const result = importWorkspace({
    format: "BENITEZH Saved Stacks", version: 1,
    stacks: [{ id: "duplicate", label: "Duplicate", tools: [{ id: "alpha" }, { id: "alpha" }] }]
  }, catalog, []);
  assert.equal(result.importedCount, 0);
  assert.equal(result.skippedCount, 1);
});

test("rejects unsupported export formats, versions, and malformed payloads", () => {
  assert.throws(() => importWorkspace({}, catalog, []), /Unsupported workspace export/);
  assert.throws(() => importWorkspace({ format: "BENITEZH Saved Stacks", version: 9, stacks: [] }, catalog, []), /Unsupported workspace export/);
  assert.throws(() => importWorkspace({ format: "BENITEZH Saved Stacks", version: 1, stacks: "bad" }, catalog, []), /Invalid workspace export/);
});

test("enforces workspace and stack size limits", () => {
  const tooManyStacks = Array.from({ length: 101 }, (_, i) => ({ id: String(i), tools: [{ id: "alpha" }] }));
  assert.throws(() => importWorkspace({ format: "BENITEZH Saved Stacks", version: 1, stacks: tooManyStacks }, catalog, []), /100 stacks/);
  const tooManyTools = Array.from({ length: 51 }, () => ({ id: "alpha" }));
  assert.equal(importWorkspace({ format: "BENITEZH Saved Stacks", version: 1, stacks: [{ id: "large", tools: tooManyTools }] }, catalog, []).skippedCount, 1);
});

test("Saved Stacks page exposes an import control with a bounded JSON file handler", () => {
  assert.match(page, /id="import-all"/);
  assert.match(page, /id="import-file"/);
  assert.match(page, /accept="\.json,application\/json"/);
  assert.match(page, /file\.size>2\*1024\*1024/);
  assert.match(page, /BENITEZHStacks\.importWorkspace/);
  assert.match(page, /Existing workspace data is unchanged/);
});
