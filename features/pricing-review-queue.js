"use strict";

function buildPricingReviewQueue({ catalog, batches, batchSize = 25 } = {}) {
  if (!Array.isArray(catalog)) throw new TypeError("catalog must be an array");
  if (!Array.isArray(batches)) throw new TypeError("batches must be an array");
  if (!Number.isInteger(batchSize) || batchSize < 1 || batchSize > 100) {
    throw new RangeError("batchSize must be an integer from 1 to 100");
  }

  const catalogIds = catalog.map(item => item && item.id);
  if (catalogIds.some(id => !Number.isInteger(id))) throw new TypeError("every catalog item must have an integer ID");
  if (new Set(catalogIds).size !== catalogIds.length) throw new Error("duplicate catalog ID");

  const profiles = new Map();
  for (const batch of batches) {
    const records = batch && batch.data && Array.isArray(batch.data.records) ? batch.data.records : [];
    for (const record of records) {
      if (!record || !Number.isInteger(record.catalogId)) continue;
      if (profiles.has(record.catalogId)) throw new Error("duplicate profile for catalog ID " + record.catalogId);
      profiles.set(record.catalogId, { file: batch.file || null, profile: record.profile || null });
    }
  }

  const catalogIdSet = new Set(catalogIds);
  for (const id of profiles.keys()) {
    if (!catalogIdSet.has(id)) throw new Error("profile ID outside catalog: " + id);
  }

  const items = catalog.map(item => {
    const match = profiles.get(item.id);
    const profile = match && match.profile;
    const pricing = profile && profile.pricing;
    return {
      catalogId: item.id,
      name: item.name || null,
      category: item.cat || item.category || null,
      officialWebsiteUrl: item.officialWebsiteUrl || item.website || null,
      pricingPageUrl: item.pricingUrl || item.pricingLink || null,
      pricingStatus: match ? "profile_in_progress" : "not_reviewed",
      profileReviewState: profile && profile.reviewState || null,
      sourceBatch: match && match.file || null,
      pricingFacts: null,
      existingPricingDisposition: pricing && pricing.status || null,
      nextAction: match
        ? "independent_review_and_field_level_evidence_audit"
        : "locate_official_vendor_pricing_source_then_record_pricing_disposition"
    };
  });

  const existingProfileCount = items.filter(item => item.pricingStatus === "profile_in_progress").length;
  const notStartedCount = items.length - existingProfileCount;
  const batchesOut = [];
  for (let offset = 0; offset < items.length; offset += batchSize) {
    const slice = items.slice(offset, offset + batchSize);
    batchesOut.push({
      batchNumber: batchesOut.length + 1,
      firstCatalogId: slice[0].catalogId,
      lastCatalogId: slice[slice.length - 1].catalogId,
      itemCount: slice.length,
      catalogIds: slice.map(item => item.catalogId)
    });
  }

  return {
    schemaVersion: "1.0",
    generatedAt: new Date().toISOString().slice(0, 10),
    purpose: "Complete catalog pricing review queue. This queue is operational scaffolding, not evidence that vendor pricing has been checked.",
    rules: [
      "Do not infer prices, free plans, trials, limits, currencies, billing periods, or regional terms.",
      "Only vendor-owned official pricing pages, official help documentation, or official API pricing documentation may support pricing claims.",
      "A missing pricing URL is a research task, not evidence that pricing is unavailable.",
      "Unknown and custom-quote outcomes must be explicitly evidenced or documented as not publicly disclosed.",
      "Profiles remain unpublished until evidence, schema validation, independent review, and freshness checks pass."
    ],
    summary: {
      catalogCount: items.length,
      existingProfileCount,
      notStartedCount,
      queueCount: items.length,
      batchSize,
      batchCount: batchesOut.length,
      duplicateCatalogIds: 0,
      duplicateProfileIds: 0
    },
    batches: batchesOut,
    items
  };
}

module.exports = { buildPricingReviewQueue };
