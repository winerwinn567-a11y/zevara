"use strict";

function httpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname ? url.href : null;
  } catch (_) {
    return null;
  }
}


function getVendorFaviconUrl(item) {
  const website = httpsUrl(item && (item.officialWebsiteUrl || item.officialUrl || item.websiteUrl));
  if (!website) return null;
  try {
    return new URL("/favicon.ico", website).href;
  } catch (_) {
    return null;
  }
}

function getEvidenceSummary(item) {
  const sources = Array.isArray(item && item.sources) ? item.sources : [];
  const dates = sources
    .map((source) => source && source.checkedAt)
    .filter((value) => typeof value === "string" && /^\\d{4}-\\d{2}-\\d{2}$/.test(value))
    .sort();
  const status = item && item.verificationStatus === "verified"
    ? "verified"
    : item && item.verificationStatus === "needs_review"
      ? "needs_review"
      : "unconfirmed";
  return {
    status,
    sourceCount: sources.filter((source) => httpsUrl(source && source.url)).length,
    latestCheckedAt: dates.length ? dates[dates.length - 1] : null
  };
}

function listText(value) {
  if (!Array.isArray(value)) return "Not listed in the catalog.";
  const entries = value.map((item) => String(item || "").trim()).filter(Boolean);
  return entries.length ? entries.join(" · ") : "Not listed in the catalog.";
}

function buildComparisonMatrix(slugs, catalog) {
  if (!Array.isArray(slugs) || slugs.length < 2 || slugs.length > 5) {
    throw new Error("Choose two to five software tools to compare.");
  }
  if (new Set(slugs).size !== slugs.length) {
    throw new Error("Choose different software tools for the comparison.");
  }
  const items = Array.isArray(catalog) ? catalog : [];
  const tools = slugs.map((slug) => items.find((item) => item && item.slug === slug));
  if (tools.some((item) => !item)) {
    throw new Error("One or more selected tools are not in the catalog.");
  }

  const normalizedTools = tools.map((item) => {
    const officialWebsiteUrl = httpsUrl(item.officialWebsiteUrl || item.officialUrl || item.websiteUrl);
    const pricingUrl = httpsUrl(item.pricingUrl || item.pricingLink);
    const sources = Array.isArray(item.sources)
      ? item.sources.map((source) => ({
          title: String(source && (source.title || source.label) || "Source").trim(),
          url: httpsUrl(source && source.url),
          checkedAt: typeof (source && source.checkedAt) === "string" ? source.checkedAt : null
        })).filter((source) => source.url)
      : [];
    return {
      ...item,
      officialWebsiteUrl,
      pricingUrl,
      verificationStatus: String(item.verificationStatus || "unconfirmed"),
      sources
    };
  });

  const rows = [
    { key: "category", label: "Category", values: tools.map((item) => ({ value: item.category || item.cat || "Not listed in the catalog.", sourceUrl: null })) },
    { key: "bestFor", label: "Best for", values: tools.map((item) => ({ value: item.bestFor || "Not listed in the catalog.", sourceUrl: null })) },
    { key: "description", label: "Overview", values: tools.map((item) => ({ value: item.description || item.desc || "Not listed in the catalog.", sourceUrl: null })) },
    { key: "strengths", label: "Listed strengths", values: tools.map((item) => ({ value: listText(item.pros), sourceUrl: null })) },
    { key: "limitations", label: "Listed limitations", values: tools.map((item) => ({ value: listText(item.cons), sourceUrl: null })) },
    {
      key: "pricing",
      label: "Pricing",
      values: tools.map((item) => {
        const pricingUrl = httpsUrl(item.pricingUrl || item.pricingLink);
        const verified = item.priceVerificationStatus === "verified" && pricingUrl && typeof item.price === "string" && item.price.trim();
        return verified
          ? { value: item.price.trim(), sourceUrl: pricingUrl, status: "verified" }
          : { value: "Pricing not verified. Check the vendor's official pricing page.", sourceUrl: null, status: "unverified" };
      })
    },
    { key: "dataStatus", label: "Catalog verification status", values: tools.map((item) => ({ value: item.verificationStatus || "unconfirmed", sourceUrl: null })) }
  ];

  return { tools: normalizedTools, rows };
}

if (typeof module !== "undefined" && module.exports) module.exports = { buildComparisonMatrix, httpsUrl, getEvidenceSummary, getVendorFaviconUrl };
if (typeof window !== "undefined") window.BENITEZHComparisonMatrix = { buildComparisonMatrix, httpsUrl, getEvidenceSummary, getVendorFaviconUrl };
