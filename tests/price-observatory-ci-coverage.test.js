"use strict";
// Guards against CI silently skipping price-related tests. The workflow must run every
// tests/*price*.test.js file through an explicit glob, and the DB runner must be wired in.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const workflow = fs.readFileSync(path.join(root, ".github/workflows/price-observatory-cloud.yml"), "utf8");
const priceTests = fs.readdirSync(path.join(__dirname)).filter(f => /price/i.test(f) && /\.test\.js$/.test(f));

test("every price-related test file is covered by a glob the CI unit job runs", () => {
  assert.match(workflow, /node --test tests\/price-observatory\*\.test\.js tests\/price-tracker\.test\.js/);
  const covered = f => /^price-observatory.*\.test\.js$/.test(f) || f === "price-tracker.test.js";
  const uncovered = priceTests.filter(f => !covered(f));
  assert.deepEqual(uncovered, [], "a price test is not covered by the CI command");
});

test("CI does not hard-code a test list that could drift", () => {
  const unit = workflow.slice(workflow.indexOf("Run all Price Observatory unit tests"), workflow.indexOf("Upload test diagnostics"));
  assert.doesNotMatch(unit, /tests\/price-observatory-[a-z-]+\.test\.js(?!\*)/, "explicit per-file test names found");
});

test("path filters include every file that the CI jobs depend on", () => {
  for (const p of ["price-tracker/**", "features/price-observatory*.js", "features/price-tracker.js",
    "tests/price-observatory*.test.js", "tests/price-tracker.test.js", "supabase/migrations/*price_observatory*.sql",
    "supabase/tests/**", "scripts/db-test-price-observatory.sh", "docs/price-observatory-rollback.sql"]) {
    assert.ok(workflow.includes(`"${p}"`), `paths filter missing ${p}`);
  }
});

test("database job runs the runner against a Postgres service and the runner refuses Supabase hosts", () => {
  assert.match(workflow, /price-observatory-database:/);
  assert.match(workflow, /image: postgres:16/);
  assert.match(workflow, /scripts\/db-test-price-observatory\.sh/);
  const runner = fs.readFileSync(path.join(root, "scripts/db-test-price-observatory.sh"), "utf8");
  assert.match(runner, /\*supabase\.co\*\|\*supabase\.com\*\)/);
  assert.match(runner, /localhost\|127\.0\.0\.1\|\/\*\)/);
});
