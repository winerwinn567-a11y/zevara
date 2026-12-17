"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { buildPricingReviewQueue } = require("../features/pricing-review-queue.js");

test("builds a complete queue in 50 fixed slices of 25 catalog items without inventing pricing facts", () => {
  const root = path.join(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const dir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(dir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"))
  }));
  const queue = buildPricingReviewQueue({ catalog, batches, batchSize: 25 });
  assert.equal(queue.summary.catalogCount, 1250);
  assert.equal(queue.summary.existingProfileCount, 1011);
  assert.equal(queue.summary.notStartedCount, 239);
  assert.equal(queue.summary.queueCount, 1250);
  assert.equal(queue.summary.batchCount, 50);
  assert.equal(queue.items.length, 1250);
  assert.equal(new Set(queue.items.map(item => item.catalogId)).size, 1250);
  assert.ok(queue.items.every(item => item.pricingStatus === "not_reviewed" || item.pricingStatus === "profile_in_progress"));
  assert.ok(queue.items.filter(item => item.pricingStatus === "not_reviewed").every(item => item.pricingFacts === null));
});

test("preserves only catalog-provided official URLs and existing profile references", () => {
  const queue = buildPricingReviewQueue({
    catalog: [{ id: 1, name: "Example", officialWebsiteUrl: "https://example.com", pricingUrl: null }],
    batches: [{ file: "pilot.json", data: { records: [{ catalogId: 1, profile: { reviewState: "in_progress", pricing: { status: "unknown" } } }] } }]
  });
  assert.equal(queue.items[0].officialWebsiteUrl, "https://example.com");
  assert.equal(queue.items[0].pricingPageUrl, null);
  assert.equal(queue.items[0].pricingFacts, null);
  assert.equal(queue.items[0].pricingStatus, "profile_in_progress");
});

test("rejects duplicate catalog IDs and duplicate enrichment profiles", () => {
  assert.throws(() => buildPricingReviewQueue({ catalog: [{ id: 1 }, { id: 1 }], batches: [] }), /duplicate catalog ID/);
  assert.throws(() => buildPricingReviewQueue({
    catalog: [{ id: 1 }],
    batches: [{ file: "dup.json", data: { records: [{ catalogId: 1, profile: {} }, { catalogId: 1, profile: {} }] } }]
  }), /duplicate profile/);
});
