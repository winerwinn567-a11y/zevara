"use strict";

const VERIFICATION_STATUSES = Object.freeze([
  "verified",
  "needs_review",
  "outdated",
  "discontinued",
  "unconfirmed"
]);

function isHttpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname);
  } catch (_) {
    return false;
  }
}

function isDate(value) {
  return typeof value === "string" && /^\\d{4}-\\d{2}-\\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value));
}

function validateCatalogRecord(record) {
  const errors = [];
  if (!record || typeof record !== "object" || Array.isArray(record)) {
    return ["record must be an object."];
  }

  ["name", "slug", "category"].forEach((field) => {
    if (typeof record[field] !== "string" || !record[field].trim()) {
      errors.push(field + " is required.");
    }
  });

  if (!isHttpsUrl(record.officialWebsiteUrl)) {
    errors.push(record.officialWebsiteUrl
      ? "officialWebsiteUrl must be an absolute HTTPS URL."
      : "officialWebsiteUrl is required and must never be replaced by an affiliate URL.");
  }

  if (record.affiliateUrl != null && record.affiliateUrl !== "" && !isHttpsUrl(record.affiliateUrl)) {
    errors.push("affiliateUrl must be null or an absolute HTTPS URL.");
  }

  if (record.pricingUrl != null && record.pricingUrl !== "" && !isHttpsUrl(record.pricingUrl)) {
    errors.push("pricingUrl must be null or an absolute HTTPS URL.");
  }

  if (!VERIFICATION_STATUSES.includes(record.verificationStatus)) {
    errors.push("verificationStatus must be one of: " + VERIFICATION_STATUSES.join(", ") + ".");
  }

  if (!Array.isArray(record.sources)) {
    errors.push("sources must be an array.");
  } else {
    record.sources.forEach((source) => {
      if (!source || !isHttpsUrl(source.url) || !isDate(source.checkedAt)) {
        errors.push("every source requires an absolute HTTPS URL and checkedAt date.");
      }
    });
  }

  if (record.verificationStatus === "verified" &&
      (!isDate(record.verifiedAt) || !Array.isArray(record.sources) || record.sources.length === 0)) {
    errors.push("verified records require verifiedAt and at least one source.");
  }

  if (record.verifiedAt != null && record.verifiedAt !== "" && !isDate(record.verifiedAt)) {
    errors.push("verifiedAt must be a YYYY-MM-DD date or null.");
  }

  return errors;
}

/*
 * Legacy migration helpers are intentionally conservative:
 * - affiliateUrl from a legacy affiliate record remains affiliate-only.
 * - non-affiliate legacy URLs may be retained as the official destination.
 * - no legacy price or score is promoted to verified data.
 */
function resolveOfficialUrl(legacyRecord) {
  if (!legacyRecord || legacyRecord.affiliate === true) return null;
  const candidate = legacyRecord.officialWebsiteUrl || legacyRecord.affiliateUrl || null;
  return isHttpsUrl(candidate) ? candidate : null;
}

function resolveAffiliateUrl(legacyRecord) {
  if (!legacyRecord || legacyRecord.affiliate !== true) return null;
  const candidate = legacyRecord.affiliateUrl || null;
  return isHttpsUrl(candidate) ? candidate : null;
}

module.exports = {
  VERIFICATION_STATUSES,
  isHttpsUrl,
  validateCatalogRecord,
  resolveOfficialUrl,
  resolveAffiliateUrl
};
