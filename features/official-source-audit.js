"use strict";

function safeHttpsUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password) return null;
    if (url.hostname === "localhost" || url.hostname.endsWith(".localhost") || url.hostname.endsWith(".local")) return null;
    url.hash = "";
    return url.toString();
  } catch {
    return null;
  }
}

function normalizedHost(value) {
  try { return new URL(value).hostname.toLowerCase().replace(/^www\./, ""); }
  catch { return ""; }
}

function isSameOfficialHost(candidate, homepage) {
  const a = normalizedHost(candidate);
  const b = normalizedHost(homepage);
  return Boolean(a && b && (a === b || a.endsWith("." + b)));
}

function buildSourceTargets(item) {
  const homepage = safeHttpsUrl(item && (item.officialWebsiteUrl || item.website));
  const rawCandidates = [
    ["pricing", item && item.pricingUrl],
    ["pricing", item && item.pricingLink],
    ["features", item && item.featuresUrl],
    ["features", item && item.featuresLink]
  ];
  const pricing = [];
  const features = [];
  const rejectedCandidates = [];
  for (const [kind, raw] of rawCandidates) {
    if (!raw) continue;
    const url = safeHttpsUrl(raw);
    if (!url) {
      rejectedCandidates.push({ kind, candidate: String(raw), reason: "unsafe_or_non_https" });
      continue;
    }
    if (!homepage || !isSameOfficialHost(url, homepage)) {
      if (kind === "pricing") pricing.push({ url, trust: "catalog_candidate_domain_review_required" });
      else rejectedCandidates.push({ kind, candidate: url, reason: "official_domain_not_confirmed" });
      continue;
    }
    (kind === "pricing" ? pricing : features).push({ url, trust: "catalog_candidate_same_official_host" });
  }
  return {
    homepage: homepage ? { url: homepage, trust: "catalog_official_homepage_field" } : null,
    pricing,
    features,
    rejectedCandidates
  };
}


function buildCommonPricingPathCandidates(homepageUrl, max = 4) {
  const homepage = safeHttpsUrl(homepageUrl);
  if (!homepage || !Number.isInteger(max) || max < 1) return [];
  const paths = ["/pricing", "/plans", "/billing", "/pricing-plans", "/plans-pricing"];
  return paths.slice(0, max).map(path => {
    try { return safeHttpsUrl(new URL(path, homepage).toString()); } catch { return null; }
  }).filter(Boolean);
}

function decodeHtml(value) {
  return String(value || "")
    .replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">").replace(/&#x2f;/gi, "/");
}

function extractPricingLinks(html, baseUrl, max = 3) {
  const base = safeHttpsUrl(baseUrl);
  if (!base || typeof html !== "string" || !Number.isInteger(max) || max < 1) return [];
  const found = [];
  const seen = new Set();
  const anchorPattern = /<a\b([^>]*?)>([\s\S]*?)<\/a\s*>/gi;
  let match;
  while ((match = anchorPattern.exec(html)) !== null && found.length < max * 4) {
    const attrs = match[1];
    const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
    if (!hrefMatch) continue;
    const rawHref = decodeHtml(hrefMatch[1] || hrefMatch[2] || hrefMatch[3] || "").trim();
    const label = decodeHtml(match[2].replace(/<[^>]*>/g, " ")).toLowerCase();
    let url;
    try { url = safeHttpsUrl(new URL(rawHref, base).toString()); } catch { url = null; }
    if (!url || !isSameOfficialHost(url, base)) continue;
    const pathAndQuery = (new URL(url).pathname + " " + new URL(url).search).toLowerCase();
    if (!/(pricing|price|plans?|billing|subscription|料金|precios|tarifs|preise)/i.test(pathAndQuery + " " + label)) continue;
    if (seen.has(url)) continue;
    seen.add(url);
    found.push(url);
    if (found.length >= max) break;
  }
  return found;
}


function extractPricingSignals(text, max = 30) {
  if (typeof text !== "string" || !Number.isInteger(max) || max < 1) return [];
  const rules = [
    ["price", /(?:\b(?:USD|EUR|GBP|CAD|AUD|NZD|INR|SGD|JPY|CHF)\s*\$?\s*\d[\d,.]*(?:\s*(?:\/|per\s+)(?:month|mo|year|yr|user|seat))?|[$€£¥]\s*\d[\d,.]*(?:\s*(?:\/|per\s+)(?:month|mo|year|yr|user|seat))?)/gi],
    ["free_plan", /\b(?:free\s+(?:plan|tier|forever|version|edition)|free\s+of\s+charge)\b/gi],
    ["free_trial", /\b(?:free\s+trial|\d+[- ]day\s+trial|trial\s+for\s+\d+\s+days|try\s+(?:it\s+)?free)\b/gi],
    ["usage_limit", /\b\d[\d,.]*\s*(?:users?|seats?|contacts?|subscribers?|emails?|credits?|tokens?|requests?|runs?|executions?|minutes?|GB|TB|projects?|workspaces?|records?)\b/gi],
    ["billing_interval", /\b(?:monthly|per\s+month|\/month|annually|annual(?:ly)?|yearly|per\s+year|billed\s+(?:monthly|annually|yearly)|quarterly)\b/gi],
    ["custom_quote", /\b(?:contact\s+sales|custom\s+(?:pricing|quote|plan)|request\s+(?:a\s+)?quote|talk\s+to\s+sales)\b/gi]
  ];
  const signals = [];
  const seen = new Set();
  const perTypeLimit = Math.max(1, Math.ceil(max / rules.length));
  for (const [type, regex] of rules) {
    let match;
    let typeCount = 0;
    while ((match = regex.exec(text)) !== null && signals.length < max && typeCount < perTypeLimit) {
      const normalized = match[0].replace(/\s+/g, " ").trim();
      const key = type + ":" + normalized.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      const start = Math.max(0, match.index - 100);
      const end = Math.min(text.length, match.index + normalized.length + 120);
      signals.push({
        type,
        match: normalized,
        context: text.slice(start, end).replace(/\s+/g, " ").trim(),
        verified: false,
        reviewState: "candidate_needs_review"
      });
      typeCount += 1;
      if (signals.length >= max) break;
    }
    if (signals.length >= max) break;
  }
  return signals;
}


function extractStructuredPricingSignals(html, max = 30) {
  if (typeof html !== "string" || !Number.isInteger(max) || max < 1) return [];
  const signals = [];
  const scripts = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
  let scriptMatch;
  let blocks = 0;
  while ((scriptMatch = scripts.exec(html)) !== null && signals.length < max && blocks < 20) {
    if (!/\btype\s*=\s*["']application\/ld\+json["']/i.test(scriptMatch[1])) continue;
    blocks += 1;
    let root;
    try { root = JSON.parse(scriptMatch[2].trim()); } catch { continue; }
    const stack = [{ value: root, depth: 0 }];
    const seen = new Set();
    let visited = 0;
    while (stack.length && signals.length < max && visited < 1000) {
      const current = stack.pop();
      const value = current.value;
      if (!value || typeof value !== "object" || seen.has(value) || current.depth > 12) continue;
      seen.add(value);
      visited += 1;
      if (Array.isArray(value)) {
        for (let i = value.length - 1; i >= 0 && stack.length < 1000; i -= 1) stack.push({ value: value[i], depth: current.depth + 1 });
        continue;
      }
      const rawType = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
      const types = rawType.filter(type => typeof type === "string").map(type => type.split(/[\/#]/).pop().toLowerCase());
      const isOffer = types.some(type => ["offer", "aggregateoffer", "pricespecification"].includes(type));
      if (isOffer) {
        const name = typeof value.name === "string" ? value.name.slice(0, 120) : null;
        const priceFields = [
          ["price", value.price],
          ["lowPrice", value.lowPrice],
          ["highPrice", value.highPrice]
        ].filter(([, amount]) => (typeof amount === "number" && Number.isFinite(amount)) ||
          (typeof amount === "string" && /^\d+(?:[.,]\d+)?$/.test(amount.trim())));
        const currency = typeof value.priceCurrency === "string" && /^[A-Z]{3}$/.test(value.priceCurrency)
          ? value.priceCurrency : null;
        for (const [field, amount] of priceFields) {
          if (signals.length >= max) break;
          const normalizedAmount = String(amount).trim();
          const match = currency ? normalizedAmount + " " + currency : normalizedAmount;
          const context = JSON.stringify({
            type: rawType,
            name,
            priceField: field,
            price: amount,
            priceCurrency: currency,
            priceValidUntil: value.priceValidUntil || null,
            availability: value.availability || null
          }).slice(0, 600);
          signals.push({
            type: field === "price" ? "structured_price" : "structured_price_range",
            match,
            context,
            verified: false,
            reviewState: "candidate_needs_review",
            evidenceFormat: "schema_org_json_ld"
          });
        }
      }
      for (const [key, child] of Object.entries(value)) {
        if (child && typeof child === "object" && stack.length < 1000) stack.push({ value: child, depth: current.depth + 1 });
      }
    }
  }
  return signals;
}


function extractMetaPricingSignals(html, max = 20) {
  if (typeof html !== "string" || !Number.isInteger(max) || max < 1) return [];
  const metas = [];
  const pattern = /<meta\b([^>]*)>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null && metas.length < 500) {
    const attrs = {};
    const attrPattern = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;
    let attr;
    while ((attr = attrPattern.exec(match[1])) !== null) {
      attrs[attr[1].toLowerCase()] = decodeHtml(attr[2] || attr[3] || attr[4] || "").trim();
    }
    const key = String(attrs.property || attrs.name || attrs.itemprop || "").toLowerCase();
    const value = attrs.content || attrs.value || "";
    if (!key || !value) continue;
    if (/(?:product:price:amount|og:price:amount|price:amount|itemprop:price|^price$)/.test(key)) {
      metas.push({ kind: "price", key, value });
    } else if (/(?:product:price:currency|og:price:currency|price:currency|itemprop:pricecurrency|^currency$)/.test(key)) {
      metas.push({ kind: "currency", key, value });
    }
  }
  const currencies = metas.filter(item => item.kind === "currency" && /^[A-Z]{3}$/.test(item.value));
  const prices = metas.filter(item => item.kind === "price" && /^\d+(?:[.,]\d+)?$/.test(item.value));
  const signals = [];
  const seen = new Set();
  for (const price of prices) {
    if (signals.length >= max) break;
    const currency = currencies[0] || null;
    const matchText = currency ? price.value + " " + currency.value : price.value;
    const key = matchText.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    const context = JSON.stringify(currency
      ? { price: price.value, currency: currency.value, priceSourceKey: price.key, currencySourceKey: currency.key }
      : { price: price.value, priceSourceKey: price.key });
    signals.push({
      type: "meta_price",
      match: matchText,
      context,
      verified: false,
      reviewState: "candidate_needs_review",
      evidenceFormat: "html_meta"
    });
  }
  return signals;
}

function summarizeSourceAudit(items) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array");
  const pages = items.flatMap(item => Array.isArray(item.pages) ? item.pages : []);
  const signals = pages.flatMap(page => Array.isArray(page.pricingSignals) ? page.pricingSignals : []);
  const signalCounts = {};
  for (const signal of signals) signalCounts[signal.type] = (signalCounts[signal.type] || 0) + 1;
  const count = predicate => items.filter(predicate).length;
  return {
    schemaVersion: "1.0",
    purpose: "Live access audit of vendor-owned source candidates. Reachability, page metadata and extracted links are not verification of pricing claims.",
    summary: {
      catalogCount: items.length,
      homepageReachableCount: count(item => item.pages.some(page => page.kind === "homepage" && page.status === "http_ok_html")),
      pricingPageReachableCount: count(item => item.pages.some(page => page.kind.startsWith("pricing") && page.status === "http_ok_html")),
      homepageOnlyCount: count(item => item.pages.some(page => page.kind === "homepage" && page.status === "http_ok_html") && !item.pages.some(page => page.kind.startsWith("pricing") && page.status === "http_ok_html")),
      noReachablePageCount: count(item => !item.pages.some(page => page.status === "http_ok_html")),
      fetchErrorPageCount: pages.filter(page => page.status === "fetch_error" || page.status === "timeout" || page.status === "dns_error").length,
      nonHtmlPageCount: pages.filter(page => page.status === "non_html").length,
      externalRedirectCount: pages.filter(page => page.status === "redirect_external").length,
      discoveredPricingLinkCount: items.reduce((sum, item) => sum + (item.discoveredPricingLinks || []).length, 0),
      pricingSignalVendorCount: count(item => item.pages.some(page => Array.isArray(page.pricingSignals) && page.pricingSignals.length > 0)),
      pricingSignalCount: signals.length,
      pricingSignalCounts: signalCounts,
      sourceClaimsVerified: false
    },
    items
  };
}

module.exports = { safeHttpsUrl, isSameOfficialHost, buildSourceTargets, extractPricingLinks, extractPricingSignals, extractStructuredPricingSignals, extractMetaPricingSignals, buildCommonPricingPathCandidates, summarizeSourceAudit };
