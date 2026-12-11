"use strict";

const SOURCE_LEVELS = {
  official_product_page: "primary",
  official_pricing_page: "primary",
  official_documentation: "primary",
  official_security_page: "primary",
  official_status_page: "primary",
  official_integration_page: "primary",
  independent_review: "independent",
  review_platform: "independent",
  hands_on_test: "observed",
  vendor_confirmation: "vendor_supplied"
};

const FRESHNESS_DAYS = {
  official_pricing_page: 30,
  independent_review: 90,
  review_platform: 90,
  hands_on_test: 90,
  vendor_confirmation: 90
};

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function normalizeHttpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !url.hostname) return "";
    url.hash = "";
    if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, "");
    return url.href;
  } catch (_) {
    return "";
  }
}

function countEvidenceReferences(value) {
  let count = 0;
  const visit = node => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if (Array.isArray(node.evidenceRefs)) count += node.evidenceRefs.length;
    Object.values(node).forEach(visit);
  };
  visit(value);
  return count;
}

function auditProfileEvidence({ catalog, batches, today, pricingFreshnessDays = 30, defaultFreshnessDays = 180, requireCatalogCoverage = false } = {}) {
  if (!Array.isArray(catalog) || !Array.isArray(batches)) {
    throw new TypeError("catalog and batches must be arrays");
  }
  if (!isValidDate(today)) throw new TypeError("today must be a real YYYY-MM-DD date");
  if (!Number.isInteger(pricingFreshnessDays) || pricingFreshnessDays < 1 || pricingFreshnessDays > 3650) {
    throw new RangeError("pricingFreshnessDays must be between 1 and 3,650");
  }
  if (!Number.isInteger(defaultFreshnessDays) || defaultFreshnessDays < 1 || defaultFreshnessDays > 3650) {
    throw new RangeError("defaultFreshnessDays must be between 1 and 3,650");
  }

  const catalogById = new Map();
  const duplicateCatalogIds = [];
  for (const record of catalog) {
    const id = String(record && record.id);
    if (catalogById.has(id)) duplicateCatalogIds.push(id);
    else catalogById.set(id, record);
  }
  const errors = [];
  const warnings = [];
  const reviewStates = {};
  const seenCatalogIds = new Set();
  const metrics = {
    catalogCount: catalog.length,
    uniqueCatalogCount: catalogById.size,
    coveredCatalogProfiles: 0,
    missingCatalogProfiles: 0,
    catalogCoverage: 0,
    profileCount: 0,
    profilesWithEvidence: 0,
    evidenceCount: 0,
    evidenceReferenceCount: 0,
    currentPricingProfiles: 0,
    currentPricingEvidenceMatched: 0,
    stalePricingEvidence: 0,
    staleOtherEvidence: 0,
    verifiedProfiles: 0,
    approvedAffiliateProfiles: 0
  };

  for (const id of duplicateCatalogIds) {
    errors.push({ severity: "error", code: "duplicate-catalog-id", location: "catalog:id=" + id,
      message: "Catalog IDs must be unique before profile evidence can be mapped." });
  }

  const add = (severity, code, location, message, extra = {}) => {
    const issue = { severity, code, location, message, ...extra };
    (severity === "error" ? errors : warnings).push(issue);
  };

  const todayMs = Date.parse(today + "T00:00:00Z");

  for (const batch of batches) {
    const records = batch && batch.data && Array.isArray(batch.data.records) ? batch.data.records : [];
    for (const record of records) {
      metrics.profileCount++;
      const location = (batch.file || "batch") + ":catalogId=" + String(record && record.catalogId);
      const catalogId = String(record && record.catalogId);
      if (seenCatalogIds.has(catalogId)) {
        add("error", "duplicate-catalog-profile", location, "More than one profile targets the same catalog ID.");
      }
      seenCatalogIds.add(catalogId);
      if (!catalogById.has(catalogId)) {
        add("error", "missing-catalog-record", location, "Profile does not map to an existing catalog record.");
      }

      const profile = record && record.profile;
      if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
        add("error", "missing-profile", location, "Profile object is missing.");
        continue;
      }

      const state = String(profile.reviewState || "missing");
      reviewStates[state] = (reviewStates[state] || 0) + 1;
      if (state === "verified") metrics.verifiedProfiles++;
      const evidence = Array.isArray(profile.evidence) ? profile.evidence : [];
      metrics.evidenceCount += evidence.length;
      if (evidence.length) metrics.profilesWithEvidence++;
      metrics.evidenceReferenceCount += countEvidenceReferences(profile);

      const evidenceIds = new Set();
      for (const source of evidence) {
        const sourceId = String(source && source.id || "");
        const sourceLocation = location + ":evidence=" + sourceId;
        if (!sourceId) {
          add("error", "missing-evidence-id", sourceLocation, "Every evidence record needs a stable ID.");
        } else if (evidenceIds.has(sourceId)) {
          add("error", "duplicate-evidence-id", sourceLocation, "Evidence IDs must be unique within a profile.");
        }
        evidenceIds.add(sourceId);

        const checkedAt = source && source.checkedAt;
        if (!isValidDate(checkedAt)) {
          add("error", "invalid-evidence-date", sourceLocation, "Evidence checkedAt must be a real YYYY-MM-DD date.");
          continue;
        }
        const ageDays = Math.floor((todayMs - Date.parse(checkedAt + "T00:00:00Z")) / 86400000);
        if (ageDays < 0) {
          add("error", "future-evidence-date", sourceLocation, "Evidence checkedAt cannot be in the future.", { checkedAt });
          continue;
        }

        const sourceType = String(source && source.sourceType || "other");
        const expectedLevel = SOURCE_LEVELS[sourceType];
        if (expectedLevel && source.evidenceLevel !== expectedLevel) {
          add("warning", "source-level-mismatch", sourceLocation,
            "Source type and evidence level do not agree; review the classification.",
            { sourceType, evidenceLevel: source.evidenceLevel, expectedLevel });
        }

        const freshnessDays = sourceType === "official_pricing_page"
          ? pricingFreshnessDays
          : (FRESHNESS_DAYS[sourceType] || defaultFreshnessDays);
        if (ageDays > freshnessDays) {
          if (sourceType === "official_pricing_page") metrics.stalePricingEvidence++;
          else metrics.staleOtherEvidence++;
          add("warning", sourceType === "official_pricing_page" ? "stale-pricing-evidence" : "stale-source-evidence",
            sourceLocation, "Evidence is older than its review window and should be rechecked.",
            { ageDays, freshnessDays, checkedAt });
        }
      }

      const visitRefs = (node, at) => {
        if (!node || typeof node !== "object") return;
        if (Array.isArray(node)) {
          node.forEach((child, index) => visitRefs(child, at + "[" + index + "]"));
          return;
        }
        if (Array.isArray(node.evidenceRefs)) {
          for (const ref of node.evidenceRefs) {
            if (!evidenceIds.has(ref)) {
              add("error", "unresolved-evidence-reference", at,
                "A claim points to an evidence ID that does not exist in this profile.", { evidenceRef: ref });
            }
          }
        }
        for (const [key, child] of Object.entries(node)) visitRefs(child, at + "." + key);
      };
      visitRefs(profile, location + ".profile");

      const pricing = profile.pricing || {};
      if (pricing.status === "current") {
        metrics.currentPricingProfiles++;
        const pricingUrl = normalizeHttpsUrl(pricing.pricingPageUrl);
        const match = evidence.find(source =>
          source && source.sourceType === "official_pricing_page" &&
          normalizeHttpsUrl(source.url) === pricingUrl &&
          source.checkedAt === pricing.checkedAt
        );
        if (pricingUrl && match) {
          metrics.currentPricingEvidenceMatched++;
        } else {
          add("error", "current-price-without-matching-evidence", location,
            "A current pricing status requires a matching official pricing source URL and the same checked date.",
            { pricingPageUrl: pricing.pricingPageUrl || null, pricingCheckedAt: pricing.checkedAt || null });
        }
      } else if (pricing.status === "requires_confirmation" && pricing.startingPrice !== null && pricing.startingPrice !== undefined) {
        add("warning", "price-not-publishable", location,
          "A numeric starting price is present but pricing status requires confirmation; do not publish it as current.",
          { startingPrice: pricing.startingPrice });
      }

      const monetization = profile.monetization || {};
      if (monetization.affiliateStatus === "approved") {
        metrics.approvedAffiliateProfiles++;
        if (!normalizeHttpsUrl(monetization.approvedTrackingUrl) ||
            !isValidDate(monetization.approvalCheckedAt) ||
            monetization.disclosureRequired !== true) {
          add("error", "approved-affiliate-incomplete", location,
            "Approved affiliate status requires an HTTPS approved destination, approval date, and disclosure requirement.");
        }
      } else if (monetization.approvedTrackingUrl) {
        add("warning", "affiliate-url-not-approved", location,
          "A tracking URL exists but affiliate status is not approved; keep affiliate promotion disabled.");
      }

      if (state === "reviewed") {
        const review = profile.review || {};
        if (!isValidDate(review.reviewedAt) || !String(review.reviewer || "").trim()) {
          add("error", "reviewed-without-human-review", location,
            "Reviewed status requires a valid review date and a named human reviewer.");
        }
      }

      if (!evidence.length) {
        add("warning", "profile-without-evidence", location, "Profile has no source evidence records.");
      }
    }
  }

  const missingProfileCatalogIds = [...catalogById.keys()]
    .filter(id => !seenCatalogIds.has(id))
    .sort((a, b) => Number(a) - Number(b));
  metrics.coveredCatalogProfiles = [...seenCatalogIds].filter(id => catalogById.has(id)).length;
  metrics.missingCatalogProfiles = missingProfileCatalogIds.length;
  metrics.catalogCoverage = metrics.catalogCount
    ? Math.round(metrics.coveredCatalogProfiles / metrics.catalogCount * 10000) / 100
    : 100;
  const isCatalogEvidenceComplete = missingProfileCatalogIds.length === 0 && duplicateCatalogIds.length === 0;
  if (requireCatalogCoverage && !isCatalogEvidenceComplete) {
    add("error", "incomplete-catalog-profile-coverage", "catalog",
      "Strict catalog coverage requires exactly one profile for every catalog ID.",
      { missingProfileCount: missingProfileCatalogIds.length, duplicateCatalogIds });
  }

  return {
    metrics: {
      ...metrics,
      evidenceCoverage: metrics.profileCount ? Math.round(metrics.profilesWithEvidence / metrics.profileCount * 100) : 0,
      currentPricingEvidenceCoverage: metrics.currentPricingProfiles
        ? Math.round(metrics.currentPricingEvidenceMatched / metrics.currentPricingProfiles * 100)
        : 100
    },
    reviewStates,
    missingProfileCatalogIds,
    isCatalogEvidenceComplete,
    errors,
    warnings,
    methodology: "This is a read-only structural and freshness audit of evidence metadata. It checks source classification, dates, field-level evidence references, current-pricing source/date matches, affiliate approval metadata, and human-review metadata. It does not fetch or authenticate vendor pages, prove that cited passages support a claim, independently verify prices, or mark any profile verified. Stale and incomplete items remain in the human review queue."
  };
}

module.exports = { auditProfileEvidence, isValidDate, normalizeHttpsUrl };
