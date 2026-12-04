"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const po = require("../features/price-observatory.js");
const cloud = require("../features/price-observatory-cloud.js");

const base = { vendor: "V", product: "P", plan: "L", comparisonGroup: "G", country: "US", currency: "USD",
  amount: 10, billingPeriod: "monthly", seats: 1, pricingBasis: "per-seat", observedAt: "2026-12-01",
  sourceUrl: "https://example.com/pricing", officialHost: "example.com" };
const quote = (over = {}) => po.normalizeQuote({ ...base, ...over });

// A fake adapter that records every call in order and serves a scripted remote state.
function fakeAdapter(remoteRows) {
  const log = [];
  let remote = remoteRows.slice();
  return {
    log,
    async list() { log.push(["list"]); return remote.map(r => ({ ...r })); },
    async remove(id) { log.push(["remove", id]); remote = remote.map(r => r.id === id && !r.deletedAt ? { ...r, deletedAt: "t" } : r); },
    async restore(id) { log.push(["restore", id]); remote = remote.map(r => r.id === id ? { ...r, deletedAt: null } : r); },
    async upsert(rows) { log.push(["upsert", rows.map(r => r.id)]); }
  };
}

// Pending isolation between accounts.
test("pending changes recorded for one account are invisible to another account", () => {
  const all = cloud.withPending({}, "user-a", { deletes: ["k1"], restores: [] });
  assert.deepEqual(cloud.pendingFor(all, "user-a"), { deletes: ["k1"], restores: [] });
  assert.deepEqual(cloud.pendingFor(all, "user-b"), { deletes: [], restores: [] });
});

test("withPending with no changes removes that account's bucket and keeps others", () => {
  let all = cloud.withPending({}, "user-a", { deletes: ["k1"], restores: [] });
  all = cloud.withPending(all, "user-b", { deletes: ["k2"], restores: ["k3"] });
  all = cloud.withPending(all, "user-a", { deletes: [], restores: [] });
  assert.equal(Object.prototype.hasOwnProperty.call(all, "user-a"), false);
  assert.deepEqual(cloud.pendingFor(all, "user-b"), { deletes: ["k2"], restores: ["k3"] });
});

test("pending changes without a signed-in account cannot be recorded", () => {
  assert.throws(() => cloud.withPending({}, "", { deletes: ["k"], restores: [] }), /signed-in user/);
  assert.deepEqual(cloud.pendingFor({ "user-a": { deletes: ["k"], restores: [] } }, null), { deletes: [], restores: [] });
});

test("pending entries are sanitized: non-strings and oversized keys are dropped", () => {
  const p = cloud.pendingFor({ u: { deletes: ["ok", 5, null, "x".repeat(1201)], restores: "bad" } }, "u");
  assert.deepEqual(p, { deletes: ["ok"], restores: [] });
});

test("removeFlushed keeps changes recorded while a sync was running", () => {
  const snapshot = { deletes: ["a"], restores: ["r1"] };
  const current = { deletes: ["a", "b"], restores: ["r1", "r2"] };
  assert.deepEqual(cloud.removeFlushed(current, snapshot), { deletes: ["b"], restores: ["r2"] });
});

// runSync ordering and results.
test("runSync flushes deletes then restores before listing, and uploads only syncable quotes", async () => {
  const a = quote({ vendor: "A" });
  const tooLong = quote({ vendor: '"'.repeat(160), product: '"'.repeat(160), plan: '"'.repeat(160), sourceUrl: "https://example.com/" + "a".repeat(480) });
  const adapter = fakeAdapter([]);
  const result = await cloud.runSync({ adapter, local: [a, tooLong], pending: { deletes: ["gone"], restores: ["back"] },
    mergeQuotes: po.mergeQuotes, cloudSyncable: po.cloudSyncable });
  const kinds = adapter.log.map(c => c[0]);
  assert.deepEqual(kinds, ["remove", "restore", "list", "upsert", "list"]);
  assert.deepEqual(adapter.log[3][1], [a.id], "only the syncable quote is uploaded");
  assert.equal(result.skipped, 1);
  assert.equal(result.dropped, 0);
});

test("runSync calls onFlushed after the flush and before the remote read", async () => {
  const adapter = fakeAdapter([]);
  const order = [];
  await cloud.runSync({ adapter, local: [], pending: { deletes: ["x"], restores: [] }, mergeQuotes: po.mergeQuotes,
    cloudSyncable: po.cloudSyncable, onFlushed: () => order.push("flushed") });
  assert.deepEqual(adapter.log.map(c => c[0]), ["remove", "list", "upsert", "list"]);
  assert.deepEqual(order, ["flushed"]);
});

test("runSync does not re-upload a quote deleted on another device and reports it", async () => {
  const a = quote({ vendor: "A" });
  const adapter = fakeAdapter([{ ...a, deletedAt: "t" }]);
  const result = await cloud.runSync({ adapter, local: [a], pending: { deletes: [], restores: [] },
    mergeQuotes: po.mergeQuotes, cloudSyncable: po.cloudSyncable });
  assert.equal(result.dropped, 1);
  assert.deepEqual(result.quotes, []);
  assert.deepEqual(adapter.log.find(c => c[0] === "upsert")[1], []);
});

test("a restore flushed before the sync brings the quote back and keeps it", async () => {
  const a = quote({ vendor: "A" });
  const adapter = fakeAdapter([{ ...a, deletedAt: "t" }]);
  const result = await cloud.runSync({ adapter, local: [a], pending: { deletes: [], restores: [a.id] },
    mergeQuotes: po.mergeQuotes, cloudSyncable: po.cloudSyncable });
  assert.equal(result.dropped, 0);
  assert.deepEqual(result.quotes.map(q => q.id), [a.id]);
  assert.deepEqual(adapter.log.find(c => c[0] === "upsert")[1], [a.id]);
});

test("runSync rejects missing inputs instead of silently syncing", async () => {
  await assert.rejects(() => cloud.runSync({ local: [], pending: {}, mergeQuotes: po.mergeQuotes, cloudSyncable: po.cloudSyncable }), /adapter/);
  await assert.rejects(() => cloud.runSync({ adapter: fakeAdapter([]), local: "x", pending: {}, mergeQuotes: po.mergeQuotes, cloudSyncable: po.cloudSyncable }), /array/);
});

test("a failed flush throws before any upload, so pending changes are kept for retry", async () => {
  const adapter = fakeAdapter([]);
  adapter.remove = async () => { throw new Error("offline"); };
  let flushed = false;
  await assert.rejects(() => cloud.runSync({ adapter, local: [], pending: { deletes: ["x"], restores: [] },
    mergeQuotes: po.mergeQuotes, cloudSyncable: po.cloudSyncable, onFlushed: () => { flushed = true; } }), /offline/);
  assert.equal(flushed, false);
  assert.equal(adapter.log.some(c => c[0] === "upsert"), false);
});
