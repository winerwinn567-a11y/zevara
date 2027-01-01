"use strict";

function isKnown(value) {
  return value !== undefined && value !== null && value !== "" && value !== "unknown";
}

function draftField(value) {
  return isKnown(value)
    ? { status: "draft_value_needs_independent_review", value }
    : { status: "unknown", value: null };
}

function normalizeEvidenceUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return "";
    url.hash = "";
    url.search = "";
    if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, "");
    return url.href;
  } catch (_) {
    return "";
  }
}

function normalizeClaimText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[\u2010-\u2015]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

function projectDate(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "";
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta", year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const part = type => parts.find(item => item.type === type).value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

function evidenceIsFresh(checkedAt, referenceDate) {
  if (typeof checkedAt !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(checkedAt)) return false;
  const checkedMs = Date.parse(checkedAt + "T00:00:00Z");
  const referenceMs = Date.parse(referenceDate + "T00:00:00Z");
  if (!Number.isFinite(checkedMs) || !Number.isFinite(referenceMs)) return false;
  const ageDays = Math.floor((referenceMs - checkedMs) / 86400000);
  return ageDays >= 0 && ageDays <= 30;
}

function profileContainsSignalClaim(signal, pricing) {
  const match = String(signal.match || "");
  const numbers = [...match.matchAll(/\d+(?:\.\d+)?/g)].map(item => Number(item[0]));
  const plans = Array.isArray(pricing.plans) ? pricing.plans : [];
  if (signal.type === "price") {
    const prices = [pricing.startingPrice];
    for (const plan of plans) {
      prices.push(plan.price);
      for (const option of Array.isArray(plan.priceOptions) ? plan.priceOptions : []) prices.push(option.price);
    }
    return numbers.some(number => prices.some(price => typeof price === "number" && price === number));
  }
  if (signal.type === "trial" || signal.type === "free_trial") return pricing.freeTrial === "yes" || Boolean(pricing.trialDetails);
  if (signal.type === "free_plan") return pricing.freePlan === "yes" || pricing.freePlan === "limited";
  if (signal.type === "billing_interval") {
    const intervals = [
      pricing.billingInterval,
      ...plans.map(plan => plan.billingInterval),
      ...plans.flatMap(plan => (Array.isArray(plan.priceOptions) ? plan.priceOptions : []).map(option => option.billingInterval))
    ].map(value => String(value || "").toLowerCase());
    const text = match.toLowerCase();
    return intervals.some(interval => interval && text.includes(interval)) ||
      (text.includes("monthly") && intervals.includes("monthly")) ||
      (/(annual|yearly|year)/.test(text) && intervals.includes("annually"));
  }
  if (signal.type === "usage_limit") {
    const values = [];
    for (const limit of Array.isArray(pricing.limits) ? pricing.limits : []) values.push(limit.value);
    for (const plan of plans) values.push(plan.billingUnit);
    const searchable = values.map(value => String(value || "")).join(" ").toLowerCase();
    return numbers.length > 0 && numbers.some(number => searchable.includes(String(number)));
  }
  if (signal.type === "custom_quote") return plans.some(plan => plan.status === "custom_quote");
  return false;
}

// Match only dated official pricing claims already represented in the profile; this never verifies them.
// Currency amount equivalence is accepted only when the same amount is present in both the profile and same-URL evidence.
function evidenceSupportsSignal(signal, supportedText) {
  const claimTexts = [signal.match, signal.context].map(normalizeClaimText).filter(Boolean);
  if (claimTexts.some(claim => supportedText.includes(claim))) return true;
  if (signal.type === "price") {
    const amounts = [...String(signal.match || "").matchAll(/\d+(?:\.\d+)?/g)].map(item => Number(item[0]));
    const supportedAmounts = [...supportedText.matchAll(/(?:\$|usd\s*)(\d+(?:\.\d+)?)/gi)].map(item => Number(item[1]));
    return amounts.some(amount => supportedAmounts.includes(amount));
  }
  if (signal.type === "trial" || signal.type === "free_trial") return /free trial/.test(supportedText);
  if (signal.type === "free_plan") return /free plan|free forever|\bfree\s+usd\s*0/.test(supportedText);
  if (signal.type === "custom_quote") return /custom quote|custom pricing|contact for pricing|contact sales|request a quote/.test(supportedText);
  if (signal.type === "billing_interval") {
    const match = normalizeClaimText(signal.match);
    if (/monthly|per month|\/month/.test(match)) return /monthly|per month|\/month/.test(supportedText);
    if (/annual|yearly|billed annually|billed yearly/.test(match)) return /annual|yearly|billed annually|billed yearly/.test(supportedText);
  }
  return false;
}

// Keep source-page matches separate from independent human verification and preserve unmatched claim work.
// Rebuild the audit queue after recording the verified price-option terms in profile data.
// Refresh this queue after the second 100-source review batch and 16 profile evidence updates.
function matchingEvidenceIds(signal, profile, referenceDate) {
  const sourceUrl = normalizeEvidenceUrl(signal.sourceUrl);
  if (!sourceUrl || !profile || !Array.isArray(profile.evidence)) return [];
  if (!profileContainsSignalClaim(signal, profile.pricing || {})) return [];
  const claimTexts = [signal.match, signal.context].map(normalizeClaimText).filter(Boolean);
  const matches = [];
  for (const evidence of profile.evidence) {
    if (!evidence || evidence.sourceType !== "official_pricing_page") continue;
    if (normalizeEvidenceUrl(evidence.url) !== sourceUrl) continue;
    if (!evidenceIsFresh(evidence.checkedAt, referenceDate)) continue;
    const supportedText = normalizeClaimText(Array.isArray(evidence.supports) ? evidence.supports.join(" ") : evidence.supports);
    if (!supportedText || !evidenceSupportsSignal(signal, supportedText)) continue;
    if (evidence.id) matches.push(String(evidence.id));
  }
  return [...new Set(matches)].sort();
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
    const referenceDate = projectDate(audit.generatedAt || new Date().toISOString());
    const signals = [];
    for (const page of pricingPages) {
      for (const signal of Array.isArray(page.pricingSignals) ? page.pricingSignals : []) {
        if (!signal || typeof signal.type !== "string" || typeof signal.match !== "string") continue;
        const candidate = {
          type: signal.type,
          match: signal.match,
          context: typeof signal.context === "string" ? signal.context : signal.match,
          sourceUrl: page.finalUrl || page.url,
          verified: false
        };
        const matchedEvidenceIds = matchingEvidenceIds(candidate, profile, referenceDate);
        signals.push({
          ...candidate,
          matchedEvidenceIds,
          reviewState: matchedEvidenceIds.length
            ? "profile_evidence_matched_pending_independent_review"
            : "candidate_needs_review"
        });
      }
    }
    const homepageReachable = pages.some(page => page && page.kind === "homepage" && page.status === "http_ok_html");
    const anyReachable = pages.some(page => page && page.status === "http_ok_html");
    const allSignalsMatched = signals.length > 0 && signals.every(signal =>
      signal.reviewState === "profile_evidence_matched_pending_independent_review"
    );
    const pricingStatus = pricing.status === "requires_confirmation" ? "requires_confirmation"
      : allSignalsMatched ? "profile_evidence_matched_pending_independent_review"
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
        : signals.some(signal => signal.reviewState === "candidate_needs_review")
          ? "review_each_signal_against_source_context_and_complete_plan_terms"
          : allSignalsMatched
            ? "independent_review_profile_evidence"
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
      "Every extracted signal remains verified=false; an exact, fresh, same-URL match to existing official pricing evidence is labelled profile_evidence_matched_pending_independent_review, never verified.",
      "Only unmatched signals remain in the source-context review queue; matched evidence still requires independent review.",
      "Draft values remain marked for independent review; absent values remain unknown.",
      "No price, plan, trial, usage limit, billing interval, currency, or regional value is inferred."
    ],
    summary: {
      catalogCount: items.length,
      profiledCount: items.filter(item => item.profileReviewState !== "not_started").length,
      unprofiledCount: items.filter(item => item.profileReviewState === "not_started").length,
      candidateSignalsNeedsReviewCount: count("candidate_signals_needs_review"),
      profileEvidenceMatchedPendingIndependentReviewCount: count("profile_evidence_matched_pending_independent_review"),
      profileEvidenceMatchedSignalsCount: items.reduce((sum, item) => sum + item.signals.filter(signal =>
        signal.reviewState === "profile_evidence_matched_pending_independent_review"
      ).length, 0),
      unmatchedCandidateSignalsCount: items.reduce((sum, item) => sum + item.signals.filter(signal =>
        signal.reviewState === "candidate_needs_review"
      ).length, 0),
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
