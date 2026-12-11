"use strict";

function isKnown(value) {
  return value !== undefined && value !== null && value !== "" && value !== "unknown";
}

function draftField(value) {
  return isKnown(value)
    ? { status: "draft_value_needs_independent_review", value }
    : { status: "unknown", value: null };
}

function buildPricingEvidenceReviewQueue({ catalog, audit, batches = [] } = {}) {
  if (!Array.isArray(catalog)) throw new TypeError("catalog must be an array");
  if (!audit || !Array.isArray(audit.items)) throw new TypeError("audit.items must be an array");
  if (!Array.isArray(batches)) throw new TypeError("batches must be an array");

  const catalogIds = catalog.map(item => item && item.id);
  if (catalogIds.some(id => !Number.isInteger(id))) throw new TypeError("every catalog item must have an integer ID");
  if (new Set(catalogIds).size !== catalogIds.length) throw new Error("duplicate catalog ID");

  const auditById = new Map();
  for (const item of audit.items) {
    if (!item || !Number.isInteger(item.catalogId)) continue;
    if (auditById.has(item.catalogId)) throw new Error("duplicate audit item for catalog ID " + item.catalogId);
    auditById.set(item.catalogId, item);
  }
  const catalogIdSet = new Set(catalogIds);
  for (const id of auditById.keys()) {
    if (!catalogIdSet.has(id)) throw new Error("audit item outside catalog: " + id);
  }
  for (const id of catalogIds) {
    if (!auditById.has(id)) throw new Error("missing audit item for catalog ID " + id);
  }

  const profiles = new Map();
  for (const batch of batches) {
    const records = batch && batch.data && Array.isArray(batch.data.records) ? batch.data.records : [];
    for (const record of records) {
      if (!record || !Number.isInteger(record.catalogId)) continue;
      if (profiles.has(record.catalogId)) throw new Error("duplicate profile for catalog ID " + record.catalogId);
      profiles.set(record.catalogId, { file: batch.file || null, profile: record.profile || null });
    }
  }
  for (const id of profiles.keys()) {
    if (!catalogIdSet.has(id)) throw new Error("profile ID outside catalog: " + id);
  }

  const items = catalog.map(tool => {
    const auditItem = auditById.get(tool.id);
    const profileMatch = profiles.get(tool.id);
    const profile = profileMatch && profileMatch.profile;
    const pricing = profile && profile.pricing || {};
    const pages = Array.isArray(auditItem.pages) ? auditItem.pages : [];
    const pricingPages = pages.filter(page =>
      page && typeof page.kind === "string" && page.kind.startsWith("pricing") &&
      page.status === "http_ok_html" && typeof (page.finalUrl || page.url) === "string"
    );
    const candidateEvidence = pricingPages.map(page => ({
      url: page.finalUrl || page.url,
      title: page.title || null,
      canonicalUrl: page.canonicalUrl || null,
      sourceTrust: page.trust || "not_recorded",
      status: "reachable_official_source_candidate_not_claim_verification"
    }));
    const signals = [];
    for (const page of pricingPages) {
      for (const signal of Array.isArray(page.pricingSignals) ? page.pricingSignals : []) {
        if (!signal || typeof signal.type !== "string" || typeof signal.match !== "string") continue;
        signals.push({
          type: signal.type,
          match: signal.match,
          context: typeof signal.context === "string" ? signal.context : signal.match,
          sourceUrl: page.finalUrl || page.url,
          verified: false,
          reviewState: "candidate_needs_review"
        });
      }
    }
    const homepageReachable = pages.some(page => page && page.kind === "homepage" && page.status === "http_ok_html");
    const anyReachable = pages.some(page => page && page.status === "http_ok_html");
    const pricingStatus = pricing.status === "requires_confirmation" ? "requires_confirmation"
      : signals.length ? "candidate_signals_needs_review"
      : pricingPages.length ? "pricing_page_reachable_no_signals"
      : homepageReachable ? "homepage_only_needs_pricing_source"
      : anyReachable ? "reachable_non_pricing_source_needs_review"
      : "no_reachable_source";

    const signalCounts = {};
    for (const signal of signals) signalCounts[signal.type] = (signalCounts[signal.type] || 0) + 1;

    return {
      catalogId: tool.id,
      name: tool.name || null,
      category: tool.cat || tool.category || null,
      officialHomepageUrl: auditItem.officialHomepageUrl || tool.officialWebsiteUrl || null,
      profileBatch: profileMatch && profileMatch.file || null,
      profileReviewState: profile && profile.reviewState || "not_started",
      pricingStatus,
      candidateEvidence,
      signals,
      signalCounts,
      fields: {
        pricingModel: draftField(pricing.pricingModel),
        freePlan: draftField(pricing.freePlan),
        freeTrial: draftField(pricing.freeTrial),
        startingPrice: draftField(pricing.startingPrice),
        currency: draftField(pricing.currency),
        billingInterval: draftField(pricing.billingInterval),
        pricingCheckedAt: draftField(pricing.checkedAt)
      },
      nextAction: pricingStatus === "requires_confirmation"
        ? "resolve_conflicting_vendor_source_claims"
        : signals.length
          ? "review_each_signal_against_source_context_and_complete_plan_terms"
          : pricingPages.length
            ? "inspect_pricing_page_for_rendered_or_unparsed_terms"
            : homepageReachable
              ? "discover_and_verify_vendor_pricing_page"
              : "retry_official_source_or_find_vendor_owned_documentation"
    };
  });

  const count = status => items.filter(item => item.pricingStatus === status).length;
  const signalCounts = {};
  for (const item of items) {
    for (const [type, amount] of Object.entries(item.signalCounts)) signalCounts[type] = (signalCounts[type] || 0) + amount;
  }
  return {
    schemaVersion: "1.0",
    generatedAt: audit.generatedAt || null,
    purpose: "Per-tool pricing evidence review queue. This is an internal research worklist, not publishable pricing data.",
    rules: [
      "Every catalog ID must have exactly one queue item.",
      "Page reachability and text signals are candidates, not independently verified pricing claims.",
      "Every extracted signal is forced to verified=false and candidate_needs_review.",
      "Draft values remain marked for independent review; absent values remain unknown.",
      "No price, plan, trial, usage limit, billing interval, currency, or regional value is inferred."
    ],
    summary: {
      catalogCount: items.length,
      profiledCount: items.filter(item => item.profileReviewState !== "not_started").length,
      unprofiledCount: items.filter(item => item.profileReviewState === "not_started").length,
      candidateSignalsNeedsReviewCount: count("candidate_signals_needs_review"),
      pricingPageReachableNoSignalsCount: count("pricing_page_reachable_no_signals"),
      homepageOnlyNeedsPricingSourceCount: count("homepage_only_needs_pricing_source"),
      noReachableSourceCount: count("no_reachable_source"),
      requiresConfirmationCount: count("requires_confirmation"),
      totalCandidateEvidencePages: items.reduce((sum, item) => sum + item.candidateEvidence.length, 0),
      totalCandidateSignals: items.reduce((sum, item) => sum + item.signals.length, 0),
      signalCounts
    },
    items
  };
}

module.exports = { buildPricingEvidenceReviewQueue };
