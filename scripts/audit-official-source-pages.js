"use strict";

const fs = require("node:fs");
const path = require("node:path");
const {
  buildSourceTargets, extractPricingLinks, extractPricingSignals, extractStructuredPricingSignals, extractMetaPricingSignals, buildCommonPricingPathCandidates, safeHttpsUrl, isSameOfficialHost, summarizeSourceAudit
} = require("../features/official-source-audit.js");

const MAX_BODY_BYTES = 700_000;
const TIMEOUT_MS = 18_000;

function readLimitedBody(response, limit = MAX_BODY_BYTES) {
  return (async () => {
    if (!response.body || typeof response.body.getReader !== "function") {
      const text = await response.text();
      return Buffer.byteLength(text, "utf8") > limit ? null : text;
    }
    const reader = response.body.getReader();
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel();
        return null;
      }
      chunks.push(Buffer.from(value));
    }
    return Buffer.concat(chunks).toString("utf8");
  })();
}

function parsePageMetadata(html, url) {
  const title = (html.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i) || [])[1] || null;
  const description = (html.match(/<meta\b[^>]*name\s*=\s*["']description["'][^>]*content\s*=\s*["']([^"']*)["'][^>]*>/i) || [])[1] || null;
  const canonicalRaw = (html.match(/<link\b[^>]*rel\s*=\s*["']canonical["'][^>]*href\s*=\s*["']([^"']+)["'][^>]*>/i) || [])[1] || null;
  let canonicalUrl = null;
  try { canonicalUrl = canonicalRaw ? safeHttpsUrl(new URL(canonicalRaw, url).toString()) : null; } catch {}
  const visibleText = html
    .replace(/<script\b[\s\S]*?<\/script\s*>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style\s*>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
  return {
    title: title ? title.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 300) : null,
    description: description ? description.slice(0, 500) : null,
    canonicalUrl,
    textSample: visibleText.slice(0, 6000)
  };
}

async function fetchOfficialPage(url, kind, trust, fetchImpl = fetch) {
  const safeUrl = safeHttpsUrl(url);
  if (!safeUrl) return { url: String(url || ""), kind, trust, status: "unsafe_url" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    let response = await fetchImpl(safeUrl, {
      method: "GET",
      redirect: "manual",
      signal: controller.signal,
      headers: { "user-agent": "BENITEZH-Official-Source-Audit/1.0 (+https://benitezh.vercel.app)", "accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.1" }
    });
    let finalUrl = safeUrl;
    if ([301,302,303,307,308].includes(response.status)) {
      const location = response.headers.get("location");
      let redirected;
      try { redirected = location ? safeHttpsUrl(new URL(location, safeUrl).toString()) : null; } catch {}
      if (!redirected) return { url: safeUrl, kind, trust, status: "invalid_redirect", httpStatus: response.status };
      if (!isSameOfficialHost(redirected, safeUrl)) return { url: safeUrl, kind, trust, status: "redirect_external", httpStatus: response.status, redirectUrl: redirected };
      finalUrl = redirected;
      response = await fetchImpl(finalUrl, {
        method: "GET", redirect: "manual", signal: controller.signal,
        headers: { "user-agent": "BENITEZH-Official-Source-Audit/1.0 (+https://benitezh.vercel.app)", "accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.1" }
      });
    }
    const contentType = response.headers.get("content-type") || "";
    if (!response.ok) return { url: safeUrl, finalUrl, kind, trust, status: "http_error", httpStatus: response.status, contentType };
    if (!/text\/html|application\/xhtml\+xml/i.test(contentType)) return { url: safeUrl, finalUrl, kind, trust, status: "non_html", httpStatus: response.status, contentType };
    const html = await readLimitedBody(response);
    if (html === null) return { url: safeUrl, finalUrl, kind, trust, status: "body_too_large", httpStatus: response.status, contentType };
    const metadata = parsePageMetadata(html, finalUrl);
    return {
      url: safeUrl, finalUrl, kind, trust, status: "http_ok_html",
      httpStatus: response.status, contentType,
      ...metadata,
      pricingSignals: kind.startsWith("pricing") ? [...extractPricingSignals(metadata.textSample), ...extractStructuredPricingSignals(html), ...extractMetaPricingSignals(html)] : [],
      discoveredPricingLinks: kind === "homepage" ? extractPricingLinks(html, finalUrl, 3) : []
    };
  } catch (error) {
    return { url: safeUrl, kind, trust, status: error && error.name === "AbortError" ? "timeout" : "fetch_error", error: String(error && error.message || error).slice(0, 240) };
  } finally {
    clearTimeout(timer);
  }
}

async function mapLimit(items, limit, mapper) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      results[index] = await mapper(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

async function auditCatalog({ catalog, batches = [], fetchImpl = fetch, concurrency = 10 } = {}) {
  if (!Array.isArray(catalog)) throw new TypeError("catalog must be an array");
  const profiles = new Map();
  for (const batch of batches) {
    const records = batch && batch.data && Array.isArray(batch.data.records) ? batch.data.records : [];
    for (const record of records) if (record && Number.isInteger(record.catalogId) && record.profile) profiles.set(record.catalogId, record.profile);
  }
  let completed = 0;
  const items = await mapLimit(catalog, concurrency, async item => {
    const profile = profiles.get(item.id);
    const targets = buildSourceTargets({
      ...item,
      pricingUrl: (profile && profile.pricing && profile.pricing.pricingPageUrl) || item.pricingUrl || item.pricingLink
    });
    const pages = [];
    if (targets.homepage) pages.push(await fetchOfficialPage(targets.homepage.url, "homepage", targets.homepage.trust, fetchImpl));
    const pricingTargets = targets.pricing.slice(0, 2);
    for (const target of pricingTargets) {
      if (!pages.some(page => page.url === target.url)) pages.push(await fetchOfficialPage(target.url, "pricing", target.trust, fetchImpl));
    }
    const homepagePage = pages.find(page => page.kind === "homepage" && page.status === "http_ok_html");
    const discoveredPricingLinks = homepagePage ? homepagePage.discoveredPricingLinks || [] : [];
    if (!pages.some(page => page.kind.startsWith("pricing") && page.status === "http_ok_html")) {
      for (const url of discoveredPricingLinks.slice(0, 2)) {
        if (pages.some(page => page.url === url)) continue;
        pages.push(await fetchOfficialPage(url, "pricing_discovered", "same_official_host_link_from_homepage", fetchImpl));
      }
    }
    if (!pages.some(page => page.kind.startsWith("pricing") && page.status === "http_ok_html") && targets.homepage) {
      for (const url of buildCommonPricingPathCandidates(targets.homepage.url, 4)) {
        if (pages.some(page => page.url === url)) continue;
        const page = await fetchOfficialPage(url, "pricing_probed", "same_official_host_common_path_probe", fetchImpl);
        pages.push(page);
        if (page.status === "http_ok_html") break;
      }
    }
    const result = {
      catalogId: item.id,
      name: item.name || null,
      category: item.cat || item.category || null,
      officialHomepageUrl: targets.homepage && targets.homepage.url || null,
      catalogPricingCandidates: targets.pricing,
      rejectedCandidates: targets.rejectedCandidates,
      discoveredPricingLinks,
      pages
    };
    completed += 1;
    if (completed % 25 === 0 || completed === catalog.length) {
      const reachable = result.pages.filter(page => page.status === "http_ok_html").length;
      console.log(`[D1.6 source audit] ${completed}/${catalog.length} tools processed; ${reachable} reachable pages for latest tool.`);
    }
    return result;
  });
  return {
    ...summarizeSourceAudit(items),
    generatedAt: new Date().toISOString(),
    rules: [
      "Only HTTPS vendor homepage URLs and catalog-declared pricing URLs are fetched.",
      "Pricing links discovered from a homepage are retained only when they remain on the same official host or its subdomains.",
      "External redirects are not followed.",
      "Page reachability, titles, descriptions and text samples do not by themselves verify prices, trials, limits or plan availability.",
      "No values are inferred from the legacy catalog price fields."
    ]
  };
}

function runCli() {
  const root = path.resolve(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const batchDir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(batchDir, file), "utf8"))
  }));
  return auditCatalog({ catalog, batches }).then(report => {
    const output = path.join(root, "reports/d1-6-official-source-audit.json");
    fs.writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
    console.log(JSON.stringify({ output: path.relative(root, output), ...report.summary }, null, 2));
  });
}

if (require.main === module) runCli().catch(error => { console.error(error); process.exitCode = 1; });
module.exports = { auditCatalog, fetchOfficialPage, parsePageMetadata, runCli };
