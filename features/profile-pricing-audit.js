"use strict";

const { collectEvidenceReferenceErrors } = require("../scripts/validate-catalog-profiles.js");
const { isValidDate, normalizeHttpsUrl } = require("./profile-evidence-audit.js");

function auditProfilePricing({ batches, catalog, today, regionalFreshnessDays = 30 } = {}) {
  if (!Array.isArray(batches)) throw new TypeError("batches must be an array");
  if (!isValidDate(today)) throw new TypeError("today must be a real YYYY-MM-DD date");
  if (!Number.isInteger(regionalFreshnessDays) || regionalFreshnessDays < 1 || regionalFreshnessDays > 3650) {
    throw new RangeError("regionalFreshnessDays must be between 1 and 3,650");
  }

  const errors = [];
  const warnings = [];
  const metrics = {
    profileCount: 0,
    planCount: 0,
    availablePlans: 0,
    customQuotePlans: 0,
    availablePlansWithoutPrice: 0,
    pricedPlans: 0,
    priceOptionCount: 0,
    formulaPricedPlans: 0,
    plansWithOfficialPricingEvidence: 0,
    plansWithoutPricingPageEvidence: 0,
    freePlanClaims: 0,
    freePlanEvidenceLinked: 0,
    freeTrialClaims: 0,
    freeTrialEvidenceLinked: 0,
    trialDetailsProfiles: 0,
    trialDurationsKnown: 0,
    limitRecords: 0,
    freePlanLimitRecords: 0,
    regionalPricingRecords: 0,
    profilesWithRegionalPricing: 0
  };
  const reviewStates = {};
  const profileCatalogIds = [];
  const add = (severity, code, location, message, extra = {}) => {
    const issue = { severity, code, location, message, ...extra };
    (severity === "error" ? errors : warnings).push(issue);
  };
  const todayMs = Date.parse(today + "T00:00:00Z");

  for (const batch of batches) {
    const records = batch && batch.data && Array.isArray(batch.data.records) ? batch.data.records : [];
    for (const record of records) {
      metrics.profileCount++;
      if (record && Number.isInteger(record.catalogId)) profileCatalogIds.push(record.catalogId);
      const location = (batch.file || "batch") + ":catalogId=" + String(record && record.catalogId);
      const profile = record && record.profile;
      if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
        add("error", "missing-profile", location, "Profile object is missing.");
        continue;
      }
      const state = String(profile.reviewState || "missing");
      reviewStates[state] = (reviewStates[state] || 0) + 1;
      const pricing = profile.pricing || {};
      const evidence = Array.isArray(profile.evidence) ? profile.evidence : [];
      const evidenceIds = new Set(evidence.map(source => source && source.id).filter(Boolean));

      const unresolved = collectEvidenceReferenceErrors(profile, location);
      for (const issue of unresolved) {
        add("error", "unresolved-pricing-evidence-reference", issue.location || location,
          "Pricing, plan, trial, limit, or regional-price evidence reference does not resolve.", issue);
      }

      const plans = Array.isArray(pricing.plans) ? pricing.plans : [];
      for (const plan of plans) {
        metrics.planCount++;
        if (plan.status === "available") metrics.availablePlans++;
        if (plan.status === "custom_quote") metrics.customQuotePlans++;
        if (!Array.isArray(plan.evidenceRefs) || plan.evidenceRefs.length === 0) {
          add("error", "plan-without-evidence", location + ":plan=" + plan.name,
            "Every plan record must cite at least one profile evidence ID.");
        }
        const hasPrice = typeof plan.price === "number" && Number.isFinite(plan.price);
        const hasFormula = typeof plan.priceFormula === "string" && Boolean(plan.priceFormula.trim());
        const priceOptions = Array.isArray(plan.priceOptions) ? plan.priceOptions : [];
        const hasCurrentOptionPrice = priceOptions.some(option =>
          option && option.status === "current" && typeof option.price === "number" && Number.isFinite(option.price)
        );
        if (hasFormula) metrics.formulaPricedPlans++;
        if (hasPrice) {
          metrics.pricedPlans++;
          if (!/^[A-Z]{3}$/.test(String(plan.currency || ""))) {
            add("error", "priced-plan-missing-currency", location + ":plan=" + plan.name,
              "A numeric plan price requires an explicit ISO 4217 currency code.");
          }
          if (plan.price > 0 && (!plan.billingInterval || plan.billingInterval === "unknown")) {
            add("error", "priced-plan-missing-billing-interval", location + ":plan=" + plan.name,
              "A numeric plan price requires a billing interval or an explicit usage/custom basis.");
          }
        } else if (plan.price !== null && plan.price !== undefined && typeof plan.price !== "number") {
          add("error", "plan-price-not-numeric", location + ":plan=" + plan.name,
            "A plan price must be a number or null; do not parse or guess a text value.");
        } else if (plan.status === "available" && !hasFormula && !hasCurrentOptionPrice) {
          metrics.availablePlansWithoutPrice++;
          add("warning", "available-plan-price-missing", location + ":plan=" + plan.name,
            "The plan is listed as available but has no numeric current price or explicit pricing formula; keep the amount unknown until confirmed.",
            { planName: plan.name, billingInterval: plan.billingInterval || null });
        }

        for (const option of priceOptions) {
          metrics.priceOptionCount++;
          const optionLocation = location + ":plan=" + plan.name + ":priceOption";
          if (!Array.isArray(option.evidenceRefs) || option.evidenceRefs.length === 0) {
            add("error", "price-option-without-evidence", optionLocation,
              "Every billing or promotional price option must cite at least one evidence ID.");
          }
          if (typeof option.price === "number" && Number.isFinite(option.price)) {
            if (!/^[A-Z]{3}$/.test(String(option.currency || ""))) {
              add("error", "price-option-missing-currency", optionLocation,
                "A numeric price option requires an explicit ISO 4217 currency code.");
            }
            if (option.price > 0 && (!option.billingInterval || option.billingInterval === "unknown")) {
              add("error", "price-option-missing-billing-interval", optionLocation,
                "A positive price option requires a billing interval or explicit usage/custom basis.");
            }
          }
          if (option.status === "promotional" &&
              (!Number.isInteger(option.promotionDurationMonths) || option.promotionDurationMonths < 1 ||
               !String(option.promotionEligibility || "").trim())) {
            add("error", "promotional-price-incomplete", optionLocation,
              "Promotional price options require a duration and eligibility/terms note.");
          }
          if (!isValidDate(option.checkedAt)) {
            add("error", "invalid-price-option-date", optionLocation,
              "Price option checkedAt must be a real YYYY-MM-DD date.");
          }
          for (const ref of option.evidenceRefs || []) {
            if (!evidenceIds.has(ref)) {
              add("error", "unresolved-pricing-evidence-reference", optionLocation,
                "Price option evidence reference is missing from the profile evidence list.", { evidenceRef: ref });
            }
          }
        }
        if (plan.status === "custom_quote" && hasPrice) {
          add("warning", "custom-quote-has-numeric-price", location + ":plan=" + plan.name,
            "A custom-quote plan also has a numeric price; confirm whether this is a published starting price or an internal estimate.");
        }
        const planSources = (plan.evidenceRefs || []).map(ref => evidence.find(source => source && source.id === ref)).filter(Boolean);
        if (planSources.some(source => source.sourceType === "official_pricing_page")) {
          metrics.plansWithOfficialPricingEvidence++;
        } else {
          metrics.plansWithoutPricingPageEvidence++;
          add("warning", "plan-without-pricing-page-evidence", location + ":plan=" + plan.name,
            "Plan evidence does not include an official pricing-page source; review whether the cited product/documentation page explicitly supports the plan details.",
            { sourceTypes: planSources.map(source => source.sourceType) });
        }
        for (const ref of plan.evidenceRefs || []) {
          if (!evidenceIds.has(ref)) {
            add("error", "unresolved-pricing-evidence-reference", location + ":plan=" + plan.name,
              "Plan evidence reference is missing from the profile evidence list.", { evidenceRef: ref });
          }
        }
      }

      if (pricing.freePlan && pricing.freePlan !== "unknown") {
        metrics.freePlanClaims++;
        if (Array.isArray(pricing.freePlanEvidenceRefs) && pricing.freePlanEvidenceRefs.length) {
          metrics.freePlanEvidenceLinked++;
        } else {
          add("warning", "free-plan-evidence-missing", location,
            "Free-plan status needs a field-level evidence reference; do not treat the value as verified.");
        }
      }

      if (pricing.freeTrial && pricing.freeTrial !== "unknown") {
        metrics.freeTrialClaims++;
        if (Array.isArray(pricing.freeTrialEvidenceRefs) && pricing.freeTrialEvidenceRefs.length) {
          metrics.freeTrialEvidenceLinked++;
        } else {
          add("warning", "free-trial-evidence-missing", location,
            "Trial/demo status needs a field-level evidence reference; do not treat the value as verified.");
        }
      }

      const trialDetails = pricing.trialDetails;
      if (trialDetails && typeof trialDetails === "object") {
        metrics.trialDetailsProfiles++;
        if (!Array.isArray(trialDetails.evidenceRefs) || trialDetails.evidenceRefs.length === 0) {
          add("error", "trial-details-without-evidence", location,
            "Structured trial details must cite at least one profile evidence ID.");
        }
        if (Number.isInteger(trialDetails.durationDays) && trialDetails.durationDays > 0) metrics.trialDurationsKnown++;
        else if (pricing.freeTrial === "yes") {
          add("warning", "trial-duration-unknown", location,
            "A free trial is claimed but its duration is not confirmed in the structured trial details.");
        }
        for (const ref of trialDetails.evidenceRefs || []) {
          if (!evidenceIds.has(ref)) {
            add("error", "unresolved-pricing-evidence-reference", location + ":trialDetails",
              "Trial detail evidence reference is missing from the profile evidence list.", { evidenceRef: ref });
          }
        }
      } else if (pricing.freeTrial === "yes") {
        add("warning", "trial-duration-unknown", location,
          "A free trial is claimed but duration, credit-card requirement, and trial type are not structured.");
      }

      const limits = Array.isArray(pricing.limits) ? pricing.limits : [];
      metrics.limitRecords += limits.length;
      for (const limit of limits) {
        if (!Array.isArray(limit.evidenceRefs) || limit.evidenceRefs.length === 0) {
          add("error", "limit-without-evidence", location + ":limit=" + limit.metric,
            "Every structured plan limit must cite at least one profile evidence ID.");
        }
        if (limit.appliesTo === "free_plan") metrics.freePlanLimitRecords++;
        for (const ref of limit.evidenceRefs || []) {
          if (!evidenceIds.has(ref)) {
            add("error", "unresolved-pricing-evidence-reference", location + ":limit=" + limit.metric,
              "Limit evidence reference is missing from the profile evidence list.", { evidenceRef: ref });
          }
        }
      }
      if (pricing.freePlan === "limited" && !limits.some(limit => limit.appliesTo === "free_plan")) {
        add("warning", "limited-free-plan-without-limits", location,
          "The free plan is marked limited but no structured free-plan limits are recorded.");
      }

      const regionalPricing = Array.isArray(pricing.regionalPricing) ? pricing.regionalPricing : [];
      if (regionalPricing.length) metrics.profilesWithRegionalPricing++;
      metrics.regionalPricingRecords += regionalPricing.length;
      const seenCountries = new Set();
      for (const regional of regionalPricing) {
        const regionalLocation = location + ":region=" + String(regional.countryCode || regional.region);
        const countryCode = String(regional.countryCode || "");
        if (countryCode && seenCountries.has(countryCode)) {
          add("error", "duplicate-regional-price", regionalLocation,
            "Only one regional pricing record per country is allowed within a profile.");
        }
        if (countryCode) seenCountries.add(countryCode);

        for (const ref of regional.evidenceRefs || []) {
          if (!evidenceIds.has(ref)) {
            add("error", "unresolved-pricing-evidence-reference", regionalLocation,
              "Regional pricing evidence reference is missing from the profile evidence list.", { evidenceRef: ref });
          }
        }

        if (regional.status === "current") {
          const regionalUrl = normalizeHttpsUrl(regional.pricingPageUrl);
          const match = evidence.find(source =>
            source && source.sourceType === "official_pricing_page" &&
            normalizeHttpsUrl(source.url) === regionalUrl &&
            source.checkedAt === regional.checkedAt &&
            Array.isArray(regional.evidenceRefs) && regional.evidenceRefs.includes(source.id)
          );
          if (!regionalUrl || !match) {
            add("error", "regional-price-without-matching-evidence", regionalLocation,
              "Current regional pricing requires a matching official pricing URL and checked date.");
          }
        }

        if (!isValidDate(regional.checkedAt)) {
          add("error", "invalid-regional-pricing-date", regionalLocation,
            "Regional pricing checkedAt must be a real YYYY-MM-DD date.");
        } else {
          const ageDays = Math.floor((todayMs - Date.parse(regional.checkedAt + "T00:00:00Z")) / 86400000);
          if (ageDays < 0) {
            add("error", "future-regional-pricing-date", regionalLocation,
              "Regional pricing checkedAt cannot be in the future.");
          } else if (ageDays > regionalFreshnessDays) {
            add("warning", "stale-regional-pricing", regionalLocation,
              "Regional pricing evidence is older than the configured review window.",
              { ageDays, regionalFreshnessDays });
          }
        }
      }
    }
  }

  let catalogCoverage = null;
  if (catalog !== undefined) {
    if (!Array.isArray(catalog)) throw new TypeError("catalog must be an array when provided");
    const catalogIds = catalog.map(item => item && item.id).filter(Number.isInteger);
    const catalogIdSet = new Set(catalogIds);
    const profileIdSet = new Set(profileCatalogIds);
    const duplicateCatalogIds = catalogIds.filter((id, index) => catalogIds.indexOf(id) !== index);
    const duplicateProfileIds = profileCatalogIds.filter((id, index) => profileCatalogIds.indexOf(id) !== index);
    const missingProfileIds = catalogIds.filter(id => !profileIdSet.has(id));
    const profilesOutsideCatalog = profileCatalogIds.filter(id => !catalogIdSet.has(id));
    catalogCoverage = {
      catalogCount: catalog.length,
      catalogIdsWithValidIntegerId: catalogIds.length,
      profilesMatchedToCatalog: catalogIds.filter(id => profileIdSet.has(id)).length,
      catalogIdsWithoutProfile: missingProfileIds.length,
      missingProfileCatalogIds: missingProfileIds,
      duplicateCatalogIds: [...new Set(duplicateCatalogIds)],
      duplicateProfileCatalogIds: [...new Set(duplicateProfileIds)],
      profileIdsOutsideCatalog: [...new Set(profilesOutsideCatalog)],
      coveragePercent: catalogIds.length ? Number(((catalogIds.length - missingProfileIds.length) / catalogIds.length * 100).toFixed(2)) : 0
    };
    if (duplicateCatalogIds.length) add("error", "duplicate-catalog-id", "catalog", "Catalog contains duplicate numeric IDs.", { ids: [...new Set(duplicateCatalogIds)] });
    if (duplicateProfileIds.length) add("error", "duplicate-profile-catalog-id", "enrichment-batches", "More than one pricing profile exists for a catalog ID.", { ids: [...new Set(duplicateProfileIds)] });
    if (profilesOutsideCatalog.length) add("error", "profile-id-not-in-catalog", "enrichment-batches", "Pricing profiles reference catalog IDs that do not exist.", { ids: [...new Set(profilesOutsideCatalog)] });
    if (missingProfileIds.length) add("warning", "catalog-pricing-profile-missing", "catalog", "Catalog items without a pricing profile remain unreviewed; no pricing facts were inferred.", { count: missingProfileIds.length });
  }

  const warningCounts = {};
  for (const issue of warnings) warningCounts[issue.code] = (warningCounts[issue.code] || 0) + 1;

  return {
    metrics,
    catalogCoverage,
    reviewStates,
    errors,
    warnings,
    warningCounts,
    methodology: "Read-only pricing and plan audit. It checks plan price/currency/billing completeness, field-level evidence links for free-plan and trial claims, trial detail evidence, structured plan limits, regional pricing uniqueness/freshness, and current regional price source/date matches. It does not fetch vendor pages, authenticate vendor ownership, independently confirm prices, or promote any profile to verified."
  };
}

module.exports = { auditProfilePricing };
