"use strict";

function safeHttpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password) return null;
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

function isSameOfficialDomain(candidate, homepage) {
  const candidateUrl = safeHttpsUrl(candidate);
  const homepageUrl = safeHttpsUrl(homepage);
  if (!candidateUrl || !homepageUrl) return false;
  const candidateHost = new URL(candidateUrl).hostname.toLowerCase();
  const officialHost = new URL(homepageUrl).hostname.toLowerCase().replace(/^www\./, "");
  const normalizedCandidate = candidateHost.replace(/^www\./, "");
  return normalizedCandidate === officialHost || normalizedCandidate.endsWith("." + officialHost);
}

function buildCatalogSourceDiscoveryQueue({ catalog, batches } = {}) {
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
      if (profiles.has(record.catalogId)) {
        const previousFile = profiles.get(record.catalogId).file || "<unknown batch>";
        const currentFile = batch.file || "<unknown batch>";
        throw new Error("duplicate profile for catalog ID " + record.catalogId + " in " + previousFile + " and " + currentFile);
      }
      profiles.set(record.catalogId, { file: batch.file || null, profile: record.profile || null });
    }
  }

  const catalogIdSet = new Set(ids);
  for (const id of profiles.keys()) {
    if (!catalogIdSet.has(id)) throw new Error("profile ID outside catalog: " + id);
  }

  const items = catalog.map(item => {
    const match = profiles.get(item.id);
    const profile = match && match.profile;
    const homepage = safeHttpsUrl(item.officialWebsiteUrl || item.website);
    const rawPricingUrl = item.pricingUrl || item.pricingLink || null;
    const pricingCandidateUrl = homepage && isSameOfficialDomain(rawPricingUrl, homepage)
      ? safeHttpsUrl(rawPricingUrl)
      : null;
    const evidence = profile && Array.isArray(profile.evidence) ? profile.evidence : [];
    const primaryEvidenceUrls = [...new Set(evidence
      .filter(source => source && source.evidenceLevel === "primary" && safeHttpsUrl(source.url))
      .map(source => safeHttpsUrl(source.url)))].sort();

    return {
      catalogId: item.id,
      name: item.name || null,
      category: item.cat || item.category || null,
      officialHomepageUrl: homepage,
      pricingCandidateUrl,
      pricingCandidateStatus: pricingCandidateUrl ? "candidate_only_not_verified"
        : rawPricingUrl ? "needs_manual_source_discovery" : "not_found",
      candidateIsEvidence: false,
      profileStatus: profile && profile.reviewState || (match ? "profile_missing_review_state" : "not_started"),
      sourceBatch: match && match.file || null,
      primaryEvidenceUrls,
      evidenceUrlCount: primaryEvidenceUrls.length,
      nextAction: pricingCandidateUrl
        ? "fetch_candidate_then_review_page_identity_and_extract_claims"
        : "discover_vendor_owned_pricing_or_product_documentation"
    };
  });

  const withHomepage = items.filter(item => item.officialHomepageUrl).length;
  const withPricingCandidate = items.filter(item => item.pricingCandidateUrl).length;
  const withPrimaryEvidence = items.filter(item => item.evidenceUrlCount > 0).length;
  const profiled = items.filter(item => item.profileStatus !== "not_started").length;

  return {
    schemaVersion: "1.0",
    generatedAt: new Date().toISOString().slice(0, 10),
    purpose: "Full-catalog official-source discovery work queue. Candidate URLs are leads only and never count as evidence until fetched and reviewed.",
    rules: [
      "Only HTTPS URLs on the catalog item's official vendor domain or its subdomains are retained as pricing candidates.",
      "Catalog URLs are discovery leads, not evidence and not proof that a page exists or is current.",
      "Only existing primary profile evidence URLs are listed as evidence references; this queue does not independently re-verify them.",
      "Do not infer pricing, free tiers, trials, usage limits, currencies, billing periods, or regional terms.",
      "Unresolved or off-domain source URLs require manual identity review before use."
    ],
    summary: {
      catalogCount: items.length,
      profiledCount: profiled,
      notStartedCount: items.length - profiled,
      withOfficialHomepageCount: withHomepage,
      withPricingCandidateCount: withPricingCandidate,
      withoutPricingCandidateCount: items.length - withPricingCandidate,
      withPrimaryEvidenceCount: withPrimaryEvidence,
      candidateUrlsAreEvidence: false
    },
    items
  };
}

module.exports = { buildCatalogSourceDiscoveryQueue, isSameOfficialDomain, safeHttpsUrl };
