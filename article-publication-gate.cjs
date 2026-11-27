"use strict";

function isHttpsUrl(value) {
  try {
    return new URL(String(value || "")).protocol === "https:";
  } catch {
    return false;
  }
}

function validatePublication(article) {
  const reasons = [];
  const metadata = article && article.metadata && typeof article.metadata === "object"
    ? article.metadata
    : {};

  if (metadata.publish_approval !== "approved") {
    reasons.push("Explicit editorial publication approval is missing.");
  }
  if (String(metadata.language || "").trim().toLowerCase() !== "english") {
    reasons.push("Article language must be verified as English.");
  }
  if (typeof article.content !== "string" || article.content.trim().length < 1500) {
    reasons.push("Article content must contain at least 1,500 non-whitespace characters.");
  }
  if (!String(article.seo_title || "").trim()) {
    reasons.push("SEO title is missing.");
  }
  if (!String(article.seo_description || "").trim()) {
    reasons.push("SEO description is missing.");
  }
  if (!String(article.excerpt || "").trim()) {
    reasons.push("Reader-facing excerpt is missing.");
  }

  const sources = Array.isArray(metadata.sources) ? metadata.sources : [];
  const validSources = sources.filter((source) =>
    source &&
    typeof source === "object" &&
    String(source.title || "").trim() &&
    String(source.publisher || "").trim() &&
    isHttpsUrl(source.url) &&
    String(source.accessed_at || "").trim() &&
    String(source.supports_claim || "").trim()
  );
  if (validSources.length !== sources.length) {
    reasons.push("Every source record must include a valid HTTPS URL, title, publisher, access date, and supported claim.");
  }

  const validSourceUrls = new Set(validSources.map((source) => {
    try { return new URL(source.url).href; } catch { return ""; }
  }));
  if (validSourceUrls.size < 2) {
    reasons.push("At least two distinct, complete source records are required.");
  }
  const claimMap = Array.isArray(metadata.claim_source_map) ? metadata.claim_source_map : [];
  const validClaims = claimMap.filter((entry) =>
    entry &&
    typeof entry.claim === "string" &&
    entry.claim.trim() &&
    Array.isArray(entry.source_urls) &&
    entry.source_urls.length > 0 &&
    entry.source_urls.every((url) => {
      try { return validSourceUrls.has(new URL(url).href); } catch { return false; }
    })
  );
  if (validClaims.length < 3) {
    reasons.push("At least three material claims must be mapped to the supplied source records.");
  }

  const affiliateLinks = Array.isArray(metadata.affiliate_links) ? metadata.affiliate_links : [];
  if (affiliateLinks.some((url) => !isHttpsUrl(url))) {
    reasons.push("Every declared affiliate URL must use HTTPS.");
  }
  const declaredAffiliateUrls = new Set(affiliateLinks.map((value) => {
    try { return new URL(String(value)).href; } catch { return ""; }
  }));
  const contentUrls = String(article.content || "").match(/https?:\\/\\/[^\\s<>)\\]]+/g) || [];
  const likelyAffiliateUrls = contentUrls.filter((value) => {
    try {
      const url = new URL(value.replace(/[.,;:!?]+$/, ""));
      const host = url.hostname.toLowerCase();
      return url.protocol === "https:" && (
        host === "try.activecampaign.com" ||
        host === "try.getresponsetoday.com" ||
        (host === "systeme.io" && url.searchParams.has("sa"))
      );
    } catch {
      return false;
    }
  });
  if (likelyAffiliateUrls.some((value) => {
    try { return !declaredAffiliateUrls.has(new URL(value.replace(/[.,;:!?]+$/, "")).href); }
    catch { return true; }
  })) {
    reasons.push("Every known affiliate/referral URL in the article must be declared in metadata.affiliate_links.");
  }
  if (affiliateLinks.length > 0 && article.affiliate_disclosure !== true) {
    reasons.push("Affiliate disclosure must be enabled when affiliate links are present.");
  }

  if (metadata.hands_on_testing === true &&
      (!Array.isArray(metadata.test_evidence) || metadata.test_evidence.length === 0)) {
    reasons.push("Hands-on testing claims require documented test evidence.");
  }

  return { allowed: reasons.length === 0, reasons };
}

module.exports = { validatePublication };
