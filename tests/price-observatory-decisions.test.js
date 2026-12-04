"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const po = require("../features/price-observatory.js");
const cloud = require("../features/price-observatory-cloud.js");

const base = { vendor: "V", product: "P", plan: "L", comparisonGroup: "G", country: "US", currency: "USD",
  amount: 10, billingPeriod: "monthly", seats: 1, pricingBasis: "per-seat", observedAt: "2026-12-01",
  sourceUrl: "https://example.com/pricing", officialHost: "example.com" };

const migration = fs.readFileSync(path.join(__dirname, "..", "supabase/migrations/20261205120000_price_observatory_cloud_decisions.sql"), "utf8");
const page = fs.readFileSync(path.join(__dirname, "..", "price-tracker/index.html"), "utf8");

// Decision 4: one ceiling in app and database.
test("amount ceiling is 9,000,000,000 in the app and matches the database check", () => {
  assert.equal(po.MAX_AMOUNT, 9000000000);
  assert.equal(po.normalizeQuote({ ...base, amount: 9000000000 }).amount, 9000000000);
  assert.throws(() => po.normalizeQuote({ ...base, amount: 9000000000.000001 }), /six decimal|maximum supported/i);
  assert.throws(() => po.normalizeQuote({ ...base, amount: 9000000001 }), /maximum supported value of 9,000,000,000/);
  assert.match(migration, /amount\s*<=\s*9000000000/);
  assert.match(migration, /amount\s*=\s*round\(amount,\s*6\)/);
  assert.match(migration, /amount\s*>\s*9000000000/, "migration must refuse existing out-of-range rows");
});

// Decision 2: deletion is a tombstone; no client hard delete.
test("migration removes the client DELETE grant and policy", () => {
  assert.match(migration, /drop policy if exists "Users can delete their own price quotes"/i);
  assert.match(migration, /revoke delete on table public\.price_observatory_quotes from authenticated/i);
});

test("remove() tombstones by update and never issues a DELETE", () => {
  const calls = [];
  const chain = { update(v) { calls.push(["update", v]); return chain; }, eq(c, v) { calls.push(["eq", c, v]); return chain; },
    is(c, v) { calls.push(["is", c, v]); return Promise.resolve({ error: null }); }, delete() { calls.push(["delete"]); return chain; } };
  const client = { from() { return chain; }, rpc() { throw new Error("rpc not expected"); } };
  const adapter = cloud.createAdapter(client, "user-1", po.normalizeQuote);
  return adapter.remove("some-key").then(() => {
    assert.ok(!calls.some(c => c[0] === "delete"), "no DELETE call");
    assert.equal(calls[0][0], "update");
    assert.ok(calls[0][1].deleted_at, "tombstone timestamp is set");
    assert.deepEqual(calls.find(c => c[0] === "eq" && c[1] === "quote_key"), ["eq", "quote_key", "some-key"]);
  });
});

// Decision 1: undelete only through the owner-scoped RPC.
test("restore() calls the owner-scoped RPC with the quote key", async () => {
  let seen = null;
  const client = { from() { throw new Error("no table write expected"); },
    rpc(name, args) { seen = { name, args }; return Promise.resolve({ error: null }); } };
  const adapter = cloud.createAdapter(client, "user-1", po.normalizeQuote);
  await adapter.restore(po.normalizeQuote({ ...base }).id);
  assert.equal(seen.name, cloud.RESTORE_RPC);
  assert.equal(seen.args.p_quote_key, po.normalizeQuote({ ...base }).id);
});

test("restore() surfaces RPC errors instead of hiding them", async () => {
  const client = { from() { throw new Error("no table write expected"); }, rpc() { return Promise.resolve({ error: new Error("denied") }); } };
  const adapter = cloud.createAdapter(client, "user-1", po.normalizeQuote);
  await assert.rejects(() => adapter.restore("k"), /denied/);
});

test("migration: undelete requires the restore function and the transaction-local key", () => {
  assert.match(migration, /create or replace function public\.restore_price_observatory_quote\(p_quote_key text\)/i);
  assert.match(migration, /security definer/i);
  assert.match(migration, /auth\.uid\(\)/i);
  assert.match(migration, /set_config\('benitezh\.price_observatory_undelete',\s*p_quote_key,\s*true\)/i);
  assert.match(migration, /revoke all on function public\.restore_price_observatory_quote\(text\) from public, anon/i);
  assert.match(migration, /grant execute on function public\.restore_price_observatory_quote\(text\) to authenticated/i);
  assert.match(migration, /coalesce\(current_setting\('benitezh\.price_observatory_undelete', true\), ''\) is distinct from new\.quote_key/i);
});

// Decisions 1 and 2 in the page: pending changes persist locally and flush before each sync.
test("page records pending deletes and restores, and flushes them before every sync", () => {
  assert.match(page, /const pendingKey="benitezh\.price-observatory\.pending-changes\.v1"/);
  const sync = page.slice(page.indexOf("async function syncCloudQuotes()"), page.indexOf("async function flushPendingChanges()"));
  assert.match(sync, /await flushPendingChanges\(\);/);
  assert.ok(sync.indexOf("flushPendingChanges") < sync.indexOf("cloudAdapter.list()"), "flush runs before the remote read");
  const flush = page.slice(page.indexOf("async function flushPendingChanges()"), page.indexOf("async function persistQuotes("));
  assert.match(flush, /cloudAdapter\.remove\(id\)/);
  assert.match(flush, /cloudAdapter\.restore\(id\)/);
});

test("delete handler no longer deletes remotely inline; it records a pending delete", () => {
  const del = page.slice(page.indexOf('$("po-delete").addEventListener'), page.indexOf('$("po-history").addEventListener'));
  assert.doesNotMatch(del, /cloudAdapter\.remove\(rows/);
  assert.match(del, /pending\.deletes\.push\(removed\.id\)/);
  assert.match(del, /cloudEnabled\s*&&\s*cloudAdapter/);
});

test("explicit re-add cancels a pending delete and queues an undelete", () => {
  const save = page.slice(page.indexOf('$("po-save").addEventListener'), page.indexOf('$("po-delete").addEventListener'));
  assert.match(save, /pending\.restores\.push\(q\.id\)/);
  assert.match(save, /pending\.deletes=pending\.deletes\.filter\(x=>x!==q\.id\)/);
});

test("pending-change storage fails closed on unreadable data", () => {
  const load = page.slice(page.indexOf("function loadPending()"), page.indexOf("function savePending("));
  assert.match(load, /Pending sync changes could not be read safely/);
  assert.doesNotMatch(load, /return\{deletes:\[\],restores:\[\]\};\s*\}\s*catch/, "corrupt data must not reset to empty");
});
