"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const taxonomy = JSON.parse(fs.readFileSync(path.join(root, "features/taxonomy.json"), "utf8"));
const queue = JSON.parse(fs.readFileSync(path.join(root, "features/taxonomy-product-review.json"), "utf8"));
const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));

test("canonical taxonomy has unique IDs and preserves all 1,095 legacy labels", () => {
  const ids = taxonomy.categories.map(category => category.id);
  assert.equal(taxonomy.categories.length, 30);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(Object.keys(taxonomy.legacyLabelMappings).length, 1095);
  for (const mapping of Object.values(taxonomy.legacyLabelMappings)) {
    for (const candidateId of mapping.candidateCategoryIds || []) {
      assert.ok(ids.includes(candidateId), "unknown taxonomy category: " + candidateId);
    }
    if (mapping.canonicalCategoryId) {
      assert.ok(ids.includes(mapping.canonicalCategoryId), "unknown canonical category: " + mapping.canonicalCategoryId);
    }
  }
});

test("product review queue maps one-to-one to the unchanged 1,250-record main catalog", () => {
  assert.equal(catalog.length, 1250);
  assert.equal(queue.products.length, catalog.length);
  const catalogById = new Map(catalog.map(product => [String(product.id), product]));
  const queueIds = new Set();
  for (const product of queue.products) {
    const id = String(product.productId);
    assert.ok(!queueIds.has(id), "duplicate queue product ID: " + id);
    queueIds.add(id);
    const source = catalogById.get(id);
    assert.ok(source, "queue product missing from catalog: " + id);
    assert.equal(product.slug, source.slug, "slug mismatch for product ID " + id);
    if (product.candidatePrimaryCategoryId === null) {
      assert.equal(product.mappingBasis, "ambiguous_or_unmapped_legacy_label");
      if (product.reviewStatus === "editorial_reviewed_from_catalog_metadata") {
        assert.equal(product.needsExternalVerification, true);
        assert.equal(product.officialSourceChecked, false);
      }
    } else {
      assert.ok(taxonomy.categories.some(category => category.id === product.candidatePrimaryCategoryId),
        "unknown candidate category for product ID " + id);
    }
  }
  assert.equal(queueIds.size, catalogById.size);
});

test("taxonomy summary counts are derived from queue records and never imply vendor verification", () => {
  const summary = queue.summary;
  const count = predicate => queue.products.filter(predicate).length;
  assert.equal(summary.totalProducts, queue.products.length);
  assert.equal(summary.unique_legacy_label_match, count(p => p.mappingBasis === "unique_legacy_label_match"));
  assert.equal(summary.ambiguous_or_unmapped_legacy_label, count(p => p.mappingBasis === "ambiguous_or_unmapped_legacy_label"));
  assert.equal(summary.editorialReviewedCount, count(p => p.reviewStatus === "editorial_reviewed_from_catalog_metadata"));
  assert.equal(summary.needsProductReviewCount, count(p => p.reviewStatus === "needs_product_review"));
  assert.equal(summary.editorialReviewedCount, 98);
  assert.equal(summary.needsProductReviewCount, 1152);
  assert.match(summary.caution, /not vendor-source verification/i);
  assert.ok(queue.products.every(p => p.needsExternalVerification === true || p.reviewStatus === "needs_product_review"),
    "reviewed metadata-only records must remain explicitly marked for external verification");
});
