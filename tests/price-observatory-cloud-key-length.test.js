"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const po = require("../features/price-observatory.js");

const base = { vendor: "V", product: "P", plan: "L", comparisonGroup: "G", country: "US", currency: "USD",
  amount: 10, billingPeriod: "monthly", seats: 1, pricingBasis: "per-seat", observedAt: "2026-12-01",
  sourceUrl: "https://example.com/pricing", officialHost: "example.com" };

test("plain max-length names stay within the cloud quote_key limit", () => {
  const q = po.normalizeQuote({ ...base, vendor: "v".repeat(160), product: "p".repeat(160), plan: "l".repeat(160),
    comparisonGroup: "g".repeat(120), sourceUrl: "https://example.com/" + "a".repeat(480) });
  assert.equal(po.cloudSyncable(q), true);
});

test("quote marks in names inflate quote_key past the 1200 limit and are rejected at save", () => {
  const q = po.normalizeQuote({ ...base, vendor: '"'.repeat(160), product: '"'.repeat(160), plan: '"'.repeat(160), sourceUrl: "https://example.com/" + "a".repeat(480) });
  assert.equal(q.id.length > po.CLOUD_KEY_MAX_LENGTH, true);
  assert.equal(po.cloudSyncable(q), false);
  assert.throws(() => po.assertCloudSyncable(q), /too long to sync/);
});

test("oversized rows are not uploaded but normal rows remain syncable", () => {
  const ok = po.normalizeQuote(base);
  const big = po.normalizeQuote({ ...base, vendor: '"'.repeat(160), product: '"'.repeat(160), plan: '"'.repeat(160), sourceUrl: "https://example.com/" + "a".repeat(480) });
  assert.deepEqual([ok, big].filter(po.cloudSyncable).map(q => q.id), [ok.id]);
});
