"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const cloud = require("../features/price-observatory-cloud");
const quotes = require("../features/price-observatory");

function sample() {
  return quotes.normalizeQuote({
    vendor: "Acme", product: "CRM", plan: "Pro", comparisonGroup: "small-crm",
    country: "US", currency: "USD", amount: 29, billingPeriod: "monthly",
    seats: 3, pricingBasis: "per-seat", observedAt: "2026-12-04",
    sourceUrl: "https://acme.example/pricing", officialHost: "acme.example"
  });
}

test("database mapping round-trips quote fields without marking evidence verified", () => {
  const quote = sample();
  const row = cloud.toDatabaseRow(quote, "user-123");
  assert.equal(row.user_id, "user-123");
  assert.equal(row.quote_key, quote.id);
  assert.equal(row.comparison_group, quote.comparisonGroup);
  assert.equal(row.billing_period, quote.billingPeriod);
  assert.equal(row.evidence_status, "user-recorded-unverified");
  const roundTrip = cloud.fromDatabaseRow(row);
  assert.equal(roundTrip.vendor, quote.vendor);
  assert.equal(roundTrip.product, quote.product);
  assert.equal(roundTrip.plan, quote.plan);
  assert.equal(roundTrip.amount, quote.amount);
  assert.equal(roundTrip.verified, false);
  assert.equal(roundTrip.deletedAt, null);
  assert.equal(quotes.normalizeQuote(roundTrip).id, quote.id);
});

test("cloud adapter requires an authenticated owner and never accepts owner from quote input", async () => {
  assert.throws(() => cloud.createAdapter(null, "user-123", quotes.normalizeQuote));
  assert.throws(() => cloud.createAdapter({ from() {} }, "", quotes.normalizeQuote));
  let captured;
  const builder = {
    upsert(rows, options) { captured = { rows, options }; return Promise.resolve({ error: null }); }
  };
  const client = { from(table) { assert.equal(table, cloud.TABLE); return builder; } };
  const adapter = cloud.createAdapter(client, "trusted-user", quotes.normalizeQuote);
  await adapter.upsert([sample()]);
  assert.equal(captured.rows[0].user_id, "trusted-user");
  assert.equal(captured.options.onConflict, "user_id,quote_key");
  assert.equal(Object.hasOwn(captured.rows[0], "verified"), false);
});

test("adapter reads and deletes only rows scoped to its authenticated owner", async () => {
  const quote = sample();
  const row = cloud.toDatabaseRow(quote, "trusted-user");
  const calls = [];
  const client = {
    from(table) {
      assert.equal(table, cloud.TABLE);
      return {
        select(columns) { calls.push(["select", columns]); return this; },
        eq(column, value) { calls.push(["eq", column, value]); return this; },
        order(column, options) {
          calls.push(["order", column, options]);
          return Promise.resolve({ data: [row], error: null });
        },
        update(values) { calls.push(["update", values]); return this; },
        is(column, value) { calls.push(["is", column, value]); return Promise.resolve({ error: null }); }
      };
    }
  };
  const adapter = cloud.createAdapter(client, "trusted-user", quotes.normalizeQuote);
  const loaded = await adapter.list();
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].id, quote.id);
  assert.ok(calls.some(call => call[0] === "eq" && call[1] === "user_id" && call[2] === "trusted-user"));
  await adapter.remove(quote);
  assert.ok(calls.some(call => call[0] === "eq" && call[1] === "quote_key" && call[2] === quote.id));
  assert.ok(calls.some(call => call[0] === "update" && call[1].deleted_at));
  assert.ok(calls.some(call => call[0] === "is" && call[1] === "deleted_at" && call[2] === null));
});

test("reconciliation prevents a stale local device from resurrecting a cloud-deleted quote", () => {
  const deleted = sample();
  const another = quotes.normalizeQuote({
    vendor: "Other", product: "CRM", plan: "Starter", comparisonGroup: "small-crm",
    country: "US", currency: "USD", amount: 10, billingPeriod: "monthly",
    seats: 3, pricingBasis: "per-seat", observedAt: "2026-12-04",
    sourceUrl: "https://other.example/pricing"
  });
  const remote = [{ ...deleted, deletedAt: "2026-12-04T10:00:00.000Z" }, another];
  const merged = cloud.reconcileQuotes([deleted, another], remote, quotes.mergeQuotes);
  assert.deepEqual(merged.map(q => q.id), [another.id]);
});
