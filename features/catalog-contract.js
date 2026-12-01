"use strict";

const VERIFICATION_STATUSES = Object.freeze(["verified","needs_review","outdated","discontinued","unconfirmed"]);

function isHttpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try { const url = new URL(value); return url.protocol === "https:" && Boolean(url.hostname); }
  catch (_) { return false; }
}

function isDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function validateCatalogRecord(record) {
  const errors = [];
  if (!record || typeof record !== "object" || Array.isArray(record)) return ["record must be an object."];
  ["name","slug","category"].forEach((field) => {
    if (typeof record[field] !== "string" || !record[field].trim()) errors.push(field + " is required.");
  });
  if (!isHttpsUrl(record.officialWebsiteUrl)) errors.push(record.officialWebsiteUrl ? "officialWebsiteUrl must be an absolute HTTPS URL." : "officialWebsiteUrl is required and must never be replaced by an affiliate URL.");
  if (record.affiliateUrl != null && record.affiliateUrl !== "" && !isHttpsUrl(record.affiliateUrl)) errors.push("affiliateUrl must be null or an absolute HTTPS URL.");
  if (record.pricingUrl != null && record.pricingUrl !== "" && !isHttpsUrl(record.pricingUrl)) errors.push("pricingUrl must be null or an absolute HTTPS URL.");
  if (!VERIFICATION_STATUSES.includes(record.verificationStatus)) errors.push("verificationStatus must be one of: " + VERIFICATION_STATUSES.join(", ") + ".");
  if (!Array.isArray(record.sources)) errors.push("sources must be an array.");
  else record.sources.forEach((source) => { if (!source || !isHttpsUrl(source.url) || !isDate(source.checkedAt)) errors.push("every source requires an absolute HTTPS URL and checkedAt date."); });
  if (record.verificationStatus === "verified" && (!isDate(record.verifiedAt) || !Array.isArray(record.sources) || record.sources.length === 0)) errors.push("verified records require verifiedAt and at least one source.");
  if (record.verifiedAt != null && record.verifiedAt !== "" && !isDate(record.verifiedAt)) errors.push("verifiedAt must be a YYYY-MM-DD date or null.");
  return errors;
}

function resolveOfficialUrl(legacyRecord) {
  if (!legacyRecord) return null;
  // Only explicitly designated official website fields are authoritative.
  // Affiliate, pricing, and feature URLs must never be promoted to the vendor homepage.
  const excluded = [legacyRecord.affiliateUrl,legacyRecord.pricingUrl,legacyRecord.pricingLink,legacyRecord.featuresUrl,legacyRecord.featuresLink]
    .filter(isHttpsUrl).map(value => new URL(value).href);
  const candidate = [legacyRecord.officialWebsiteUrl,legacyRecord.officialUrl,legacyRecord.websiteUrl]
    .find(value => isHttpsUrl(value) && !excluded.includes(new URL(value).href));
  if (!candidate) return null;
  try { return new URL(candidate).href; } catch (_) { return null; }
}

function resolveAffiliateUrl(legacyRecord) {
  if (!legacyRecord || legacyRecord.affiliate !== true) return null;
  const candidate = legacyRecord.affiliateUrl || null;
  return isHttpsUrl(candidate) ? candidate : null;
}

function migrateLegacyRecord(record) {
  const officialWebsiteUrl = resolveOfficialUrl(record);
  const affiliateUrl = resolveAffiliateUrl(record);
  const pricingUrl = [record.pricingUrl, record.pricingLink].find(isHttpsUrl) || null;
  const featuresUrl = [record.featuresUrl, record.featuresLink].find(isHttpsUrl) || null;
  return {
    ...record,
    category: record.category || record.cat || "Uncategorized",
    officialWebsiteUrl,
    affiliateUrl,
    pricingUrl,
    featuresUrl,
    legacyUrl: record.affiliateUrl || null,
    verificationStatus: record.verificationStatus || "needs_review",
    verifiedAt: record.verifiedAt || null,
    sources: Array.isArray(record.sources) ? record.sources : [],
    priceVerificationStatus: record.priceVerificationStatus || "unverified"
  };
}

module.exports = { VERIFICATION_STATUSES, isHttpsUrl, isDate, validateCatalogRecord, resolveOfficialUrl, resolveAffiliateUrl, migrateLegacyRecord };
