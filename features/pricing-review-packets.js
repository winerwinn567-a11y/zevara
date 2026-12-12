"use strict";

function buildPricingReviewPackets({ catalog, audit } = {}) {
  if (!Array.isArray(catalog)) throw new TypeError("catalog must be an array");
  if (!audit || !Array.isArray(audit.items)) throw new TypeError("audit.items must be an array");
  const ids = catalog.map(item => item && item.id);
  if (ids.some(id => !Number.isInteger(id))) throw new TypeError("every catalog item must have an integer ID");
  if (new Set(ids).size !== ids.length) throw new Error("duplicate catalog ID");
  const byId = new Map();
  for (const item of audit.items) {
    if (!item || !Number.isInteger(item.catalogId)) throw new TypeError("every audit item must have an integer catalogId");
    if (byId.has(item.catalogId)) throw new Error("duplicate audit ID " + item.catalogId);
    byId.set(item.catalogId, item);
  }
  const catalogIds = new Set(ids);
  for (const id of byId.keys()) if (!catalogIds.has(id)) throw new Error("audit ID outside catalog: " + id);

  const packets = catalog.map(item => {
    const audited = byId.get(item.id) || null;
    const pages = audited && Array.isArray(audited.pages) ? audited.pages : [];
    const pricingPages = pages.filter(page => page && typeof page.kind === "string" &&
      page.kind.startsWith("pricing") && page.status === "http_ok_html");
    const claims = [];
    const seen = new Set();
    for (const page of pricingPages) {
      for (const signal of Array.isArray(page.pricingSignals) ? page.pricingSignals : []) {
        if (!signal || typeof signal.type !== "string" || typeof signal.match !== "string") continue;
        if (signal.verified !== false || signal.reviewState !== "candidate_needs_review") {
          throw new Error("pricing signals must remain unverified for catalog ID " + item.id);
        }
        const key = [signal.type, signal.match.toLowerCase(), page.finalUrl || page.url].join("|");
        if (seen.has(key)) continue;
        seen.add(key);
        claims.push({
          claimType: signal.type,
          observedText: signal.match,
          context: signal.context || null,
          sourceUrl: page.finalUrl || page.url,
          sourcePageKind: page.kind,
          sourceTrust: page.trust || "not_assessed",
          sourceHttpStatus: page.httpStatus || null,
          verified: false,
          reviewState: "needs_independent_review",
          numericPrice: null,
          currency: null,
          billingInterval: null,
          planName: null,
          region: null
        });
      }
    }
    const reachablePricing = pricingPages.length > 0;
    const hasCandidates = claims.length > 0;
    return {
      catalogId: item.id,
      name: item.name || null,
      category: item.cat || item.category || null,
      officialHomepageUrl: audited && audited.officialHomepageUrl || null,
      pricingReviewState: hasCandidates ? "needs_claim_review"
        : reachablePricing ? "pricing_source_reachable_no_signal"
        : "needs_source_discovery",
      reachablePricingPageCount: pricingPages.length,
      pricingPageCandidates: pricingPages.map(page => ({
        url: page.finalUrl || page.url,
        pageKind: page.kind,
        trust: page.trust || "not_assessed"
      })),
      claims
    };
  });
  const count = state => packets.filter(packet => packet.pricingReviewState === state).length;
  const claimTypes = {};
  for (const packet of packets) for (const claim of packet.claims) {
    claimTypes[claim.claimType] = (claimTypes[claim.claimType] || 0) + 1;
  }
  return {
    schemaVersion: "1.0",
    generatedAt: new Date().toISOString(),
    purpose: "Per-catalog pricing review queue. Extracted text is a candidate only; no price, plan, interval, free tier, trial, limit or regional value is verified or populated.",
    summary: {
      catalogCount: packets.length,
      uniqueCatalogIds: new Set(packets.map(packet => packet.catalogId)).size,
      needsClaimReview: count("needs_claim_review"),
      pricingSourceReachableNoSignal: count("pricing_source_reachable_no_signal"),
      needsSourceDiscovery: count("needs_source_discovery"),
      claimCandidateCount: packets.reduce((sum, packet) => sum + packet.claims.length, 0),
      claimTypeCounts: claimTypes,
      verifiedClaimCount: 0
    },
    packets
  };
}

module.exports = { buildPricingReviewPackets };
