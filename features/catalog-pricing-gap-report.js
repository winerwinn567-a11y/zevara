"use strict";

const { safeHttpsUrl } = require("./catalog-source-discovery.js");

function field(value, known = value !== undefined && value !== null && value !== "") {
  return { status: known ? "present_in_draft" : "unknown_or_missing", value: known ? value : null };
}

function buildCatalogPricingGapReport({ catalog, batches } = {}) {
  if (!Array.isArray(catalog)) throw new TypeError("catalog must be an array");
  if (!Array.isArray(batches)) throw new TypeError("batches must be an array");

  const ids = catalog.map(item => item && item.id);
  if (ids.some(id => !Number.isInteger(id))) throw new TypeError("every catalog item must have an integer ID");
  if (new Set(ids).size !== ids.length) throw new Error("duplicate catalog ID");

  const profiles = new Map();
  for (const batch of batches) {
    const records = batch && batch.data && Array.isArray(batch.data.records) ? batch.data.records : [];
    for (const record of records) {
      if (!record || !Number.isInteger(record.catalogId)) continue;
      if (profiles.has(record.catalogId)) throw new Error("duplicate profile for catalog ID " + record.catalogId);
      profiles.set(record.catalogId, { file: batch.file || null, profile: record.profile || null });
    }
  }
  const catalogIds = new Set(ids);
  for (const id of profiles.keys()) {
    if (!catalogIds.has(id)) throw new Error("profile ID outside catalog: " + id);
  }

  const items = catalog.map(item => {
    const match = profiles.get(item.id);
    const profile = match && match.profile;
    const pricing = profile && profile.pricing || {};
    const evidence = profile && Array.isArray(profile.evidence) ? profile.evidence : [];
    const pricingEvidence = evidence.filter(source =>
      source && source.sourceType === "official_pricing_page" && safeHttpsUrl(source.url)
    );
    const plans = Array.isArray(pricing.plans) ? pricing.plans : [];
    const limits = Array.isArray(pricing.limits) ? pricing.limits : [];
    const regional = Array.isArray(pricing.regionalPricing) ? pricing.regionalPricing : [];
    const freePlanRefs = Array.isArray(pricing.freePlanEvidenceRefs) ? pricing.freePlanEvidenceRefs : [];
    const freeTrialRefs = Array.isArray(pricing.freeTrialEvidenceRefs) ? pricing.freeTrialEvidenceRefs : [];
    const trialDetails = pricing.trialDetails && typeof pricing.trialDetails === "object" ? pricing.trialDetails : null;
    const pageUrl = safeHttpsUrl(pricing.pricingPageUrl);
    const hasProfile = Boolean(profile);
    const state = !hasProfile ? "needs_source_discovery"
      : pricing.status === "requires_confirmation" ? "requires_confirmation"
      : profile.reviewState === "outdated" ? "outdated"
      : profile.reviewState === "discontinued" ? "discontinued"
      : "in_progress_needs_independent_review";

    return {
      catalogId: item.id,
      name: item.name || null,
      category: item.cat || item.category || null,
      officialHomepageUrl: safeHttpsUrl(item.officialWebsiteUrl || item.website),
      profileBatch: match && match.file || null,
      profileReviewState: profile && profile.reviewState || "not_started",
      pricingReviewState: state,
      fields: {
        pricingModel: field(pricing.pricingModel, Boolean(pricing.pricingModel && pricing.pricingModel !== "unknown")),
        freePlan: field(pricing.freePlan, Boolean(pricing.freePlan && pricing.freePlan !== "unknown")),
        freeTrial: field(pricing.freeTrial, Boolean(pricing.freeTrial && pricing.freeTrial !== "unknown")),
        startingPrice: field(pricing.startingPrice, typeof pricing.startingPrice === "number"),
        currency: field(pricing.currency, Boolean(pricing.currency)),
        billingInterval: field(pricing.billingInterval, Boolean(pricing.billingInterval && pricing.billingInterval !== "unknown")),
        pricingPage: { status: pageUrl ? "candidate_or_recorded_url_not_reverified" : "not_found", url: pageUrl },
        checkedAt: field(pricing.checkedAt, Boolean(pricing.checkedAt)),
        plans: { status: plans.length ? "recorded_in_draft" : "not_recorded", count: plans.length },
        freePlanEvidence: { status: freePlanRefs.length ? "linked" : "not_linked", count: freePlanRefs.length },
        freeTrialEvidence: { status: freeTrialRefs.length ? "linked" : "not_linked", count: freeTrialRefs.length },
        trialDetails: { status: trialDetails ? "recorded_in_draft" : "not_recorded", durationDays: trialDetails && trialDetails.durationDays !== undefined ? trialDetails.durationDays : null },
        limits: { status: limits.length ? "recorded_in_draft" : "not_recorded", count: limits.length },
        regionalPricing: { status: regional.length ? "recorded_in_draft" : "not_recorded", count: regional.length },
        officialPricingEvidence: { status: pricingEvidence.length ? "primary_source_references_present_not_reverified" : "not_found", count: pricingEvidence.length }
      },
      nextAction: !hasProfile ? "discover_official_pricing_or_help_sources_and_create_review_profile"
        : state === "requires_confirmation" ? "resolve_vendor_source_conflict"
        : "independently_recheck_claims_and_complete_unknown_fields"
    };
  });

  const count = status => items.filter(item => item.pricingReviewState === status).length;
  const fieldCounts = {};
  for (const key of ["pricingModel","freePlan","freeTrial","startingPrice","currency","billingInterval","pricingPage","checkedAt","plans","freePlanEvidence","freeTrialEvidence","trialDetails","limits","regionalPricing","officialPricingEvidence"]) {
    fieldCounts[key] = {
      presentOrRecorded: items.filter(item => !["unknown_or_missing","not_found","not_recorded","not_linked"].includes(item.fields[key].status)).length,
      missingOrUnknown: items.filter(item => ["unknown_or_missing","not_found","not_recorded","not_linked"].includes(item.fields[key].status)).length
    };
  }

  return {
    schemaVersion: "1.0",
    generatedAt: new Date().toISOString().slice(0, 10),
    purpose: "Per-catalog-ID pricing completeness and review-state report. Presence in a draft does not mean the claim is independently verified or publishable.",
    rules: [
      "Every catalog ID receives an explicit pricing review state.",
      "Draft values and evidence references are not independently re-verified by this report.",
      "Unknown and missing values remain explicit; no price, trial, limit, or regional value is inferred.",
      "A missing pricing URL means source discovery is required, not that the vendor has no public pricing."
    ],
    summary: {
      catalogCount: items.length,
      profiledCount: items.filter(item => item.profileReviewState !== "not_started").length,
      notStartedCount: items.filter(item => item.profileReviewState === "not_started").length,
      needsSourceDiscoveryCount: count("needs_source_discovery"),
      inProgressNeedsIndependentReviewCount: count("in_progress_needs_independent_review"),
      requiresConfirmationCount: count("requires_confirmation"),
      outdatedCount: count("outdated"),
      discontinuedCount: count("discontinued"),
      fieldCounts
    },
    items
  };
}

module.exports = { buildCatalogPricingGapReport };
