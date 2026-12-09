"use strict";

const crypto = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");
const net = require("node:net");

const MAX_SOURCES = 30;
const MONITORED_SOURCE_KINDS = Object.freeze([
  "official_pricing_reference", "official_us_pricing_page", "official_regional_pricing_page",
  "official_localized_pricing_page", "official_consumer_pricing_page", "official_plans_page",
  "official_pricing_page"
]);
const MAX_RESPONSE_BYTES = 2 * 1024 * 1024;
const MAX_EXCERPT_CHARS = 1200;
const MAX_REDIRECTS = 3;

function isAllowedSourceUrl(value) {
  try {
    const url = new URL(String(value || ""));
    if (url.protocol !== "https:" || !url.hostname || url.username || url.password) return false;
    const host = url.hostname.toLowerCase().replace(/^\[|\]$/g, "");
    if (host === "localhost" || host.endsWith(".localhost") || host.endsWith(".local")) return false;
    // Monitor only named public hosts from the catalog; reject every IP literal.
    // This avoids private, loopback, link-local, and IPv4-mapped IPv6 targets.
    if (net.isIP(host)) return false;
    return true;
  } catch (_) { return false; }
}

function selectMonitorSources(catalog, limit = MAX_SOURCES) {
  const selected = new Map();
  (Array.isArray(catalog) ? catalog : []).forEach(record => {
    (Array.isArray(record && record.sources) ? record.sources : []).forEach(source => {
      if (!source || !MONITORED_SOURCE_KINDS.includes(source.kind) || !isAllowedSourceUrl(source.url)) return;
      const url = new URL(source.url).href;
      const candidate = {
        url, kind: source.kind,
        vendor: String(record.name || "Unknown vendor").slice(0, 120),
        slug: String(record.slug || "").slice(0, 120)
      };
      const previous = selected.get(url);
      if (!previous || MONITORED_SOURCE_KINDS.indexOf(candidate.kind) < MONITORED_SOURCE_KINDS.indexOf(previous.kind)) selected.set(url, candidate);
    });
  });
  return [...selected.values()].sort((a, b) => MONITORED_SOURCE_KINDS.indexOf(a.kind) - MONITORED_SOURCE_KINDS.indexOf(b.kind) || a.vendor.localeCompare(b.vendor)).slice(0, Math.max(0, Math.min(MAX_SOURCES, Number(limit) || MAX_SOURCES)));
}

function extractReadableText(html) {
  return String(html || "")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|noscript|svg|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Math.min(0x10ffff, Number(code))))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Math.min(0x10ffff, parseInt(code, 16))))
    .replace(/\s+/g, " ").trim();
}

async function readLimitedBody(response, maxBytes = MAX_RESPONSE_BYTES) {
  if (!response.body || typeof response.body.getReader !== "function") {
    const text = await response.text();
    if (Buffer.byteLength(text, "utf8") > maxBytes) throw new Error("Source response exceeded the 2 MB limit.");
    return text;
  }
  const reader = response.body.getReader();
  const chunks = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel();
        throw new Error("Source response exceeded the 2 MB limit.");
      }
      chunks.push(Buffer.from(value));
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function fetchSource(url, fetchImpl) {
  let current = new URL(url);
  for (let redirects = 0; redirects <= MAX_REDIRECTS; redirects++) {
    if (!isAllowedSourceUrl(current.href)) throw new Error("Unsafe source URL or redirect was blocked.");
    const response = await fetchImpl(current.href, {
      method: "GET", redirect: "manual",
      headers: { "user-agent": "BENITEZH-Truth-Observatory/1.0 (+https://benitezh.vercel.app/trust-center/)", "accept": "text/html,text/plain,application/xhtml+xml" },
      signal: AbortSignal.timeout(15000)
    });
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get("location");
      if (!location || redirects === MAX_REDIRECTS) throw new Error("Source redirect limit reached.");
      const next = new URL(location, current);
      if (next.hostname.toLowerCase() !== current.hostname.toLowerCase()) throw new Error("Cross-host redirect blocked for safety.");
      current = next;
      continue;
    }
    if (!response.ok) throw new Error("Source returned HTTP " + response.status + ".");
    const contentType = String(response.headers.get("content-type") || "").toLowerCase();
    if (contentType && !/(text\/html|text\/plain|application\/xhtml\+xml)/.test(contentType)) {
      throw new Error("Unsupported source content type: " + contentType.split(";")[0]);
    }
    const body = await readLimitedBody(response);
    const text = extractReadableText(body);
    if (!text) throw new Error("Source returned no readable text.");
    return text;
  }
  throw new Error("Source redirect limit reached.");
}

async function monitorSources(options) {
  const opts = options || {};
  const now = new Date(opts.now || new Date().toISOString()).toISOString();
  const fetchImpl = opts.fetchImpl || globalThis.fetch;
  if (typeof fetchImpl !== "function") throw new Error("Fetch is not available in this Node runtime.");
  const legacyEventHistory = Boolean(opts.state && opts.state.schemaVersion === 1 && opts.state.sources && !Array.isArray(opts.state.events));
  const state = opts.state && opts.state.schemaVersion === 1 && opts.state.sources
    ? { schemaVersion: 1, lastRunAt: opts.state.lastRunAt || null, sources: { ...opts.state.sources }, events: Array.isArray(opts.state.events) ? opts.state.events.slice(-500) : [] }
    : { schemaVersion: 1, lastRunAt: null, sources: {}, events: [] };
  // Capture legacy baselines before the fetch loop overwrites state.sources, so the
  // migrated events carry the original snapshot date instead of the current run's date.
  const priorBaselines = legacyEventHistory
    ? Object.values(state.sources).filter(item => item && item.checkedAt && item.url).map(item => ({ ...item }))
    : [];
  const sources = [], changes = [], failures = [], newSources = [], recoveries = [];
  for (const source of selectMonitorSources(opts.catalog, opts.limit)) {
    try {
      const readable = await fetchSource(source.url, fetchImpl);
      const sha256 = crypto.createHash("sha256").update(readable, "utf8").digest("hex");
      const previous = state.sources[source.url];
      const excerpt = readable.slice(0, MAX_EXCERPT_CHARS);
      if (previous && previous.lastError) {
        recoveries.push({
          vendor: source.vendor, slug: source.slug, url: source.url,
          recoveredAt: now, previousError: String(previous.lastError).slice(0, 240),
          verified: false, requiresHumanReview: false
        });
      }
      const current = {
        vendor: source.vendor, slug: source.slug, url: source.url,
        sha256, checkedAt: now, contentLength: readable.length,
        excerpt, excerptTruncated: readable.length > MAX_EXCERPT_CHARS,
        captureMethod: "scheduled-official-pricing-fetch",
        verified: false
      };
      if (!previous) newSources.push({ vendor: source.vendor, slug: source.slug, url: source.url, firstCheckedAt: now });
      if (previous && previous.sha256 && previous.sha256 !== sha256) {
        changes.push({
          vendor: source.vendor, slug: source.slug, url: source.url,
          previousSha256: previous.sha256, currentSha256: sha256,
          previousExcerpt: String(previous.excerpt || "").slice(0, MAX_EXCERPT_CHARS),
          currentExcerpt: excerpt, changedAt: now, verified: false,
          requiresHumanReview: true
        });
      }
      state.sources[source.url] = current;
      sources.push(current);
    } catch (error) {
      failures.push({ vendor: source.vendor, slug: source.slug, url: source.url, checkedAt: now, error: String(error && error.message || error).slice(0, 240) });
      const previous = state.sources[source.url];
      state.sources[source.url] = previous
        ? { ...previous, lastAttemptAt: now, lastError: String(error && error.message || error).slice(0, 240), verified: false }
        : { vendor: source.vendor, slug: source.slug, url: source.url, lastAttemptAt: now, lastError: String(error && error.message || error).slice(0, 240), verified: false };
    }
  }
  const addEvent = (type, item, detail, occurredAt) => {
    const event = {
      type, vendor: item.vendor, slug: item.slug, url: item.url,
      occurredAt: occurredAt || item.changedAt || item.checkedAt || item.firstCheckedAt || item.recoveredAt || now,
      detail: String(detail || "").slice(0, 300),
      verified: false
    };
    event.id = crypto.createHash("sha256").update(JSON.stringify(event)).digest("hex");
    state.events.push(event);
  };
  if (legacyEventHistory) {
    priorBaselines.forEach(item => {
      addEvent(
        "baseline-imported",
        item,
        "Existing source baseline imported into persistent history; original snapshot date: " + String(item.checkedAt).slice(0, 10) + ".",
        item.checkedAt
      );
    });
  }
  newSources.forEach(item => addEvent("source-added", item, "First successful official-source snapshot recorded."));
  changes.forEach(item => addEvent("source-changed", item, "Source text fingerprint changed; human review required."));
  failures.forEach(item => addEvent("source-failed", item, item.error));
  recoveries.forEach(item => addEvent("source-recovered", item, "Source retrieval succeeded again; this is not claim verification."));
  state.events = state.events.slice(-500);
  state.lastRunAt = now;
  const report = {
    schemaVersion: 1, generatedAt: now,
    monitor: { method: "Scheduled fetch of catalogued official pricing references and official pricing pages", interval: "daily", maximumSources: MAX_SOURCES, sourceKinds: MONITORED_SOURCE_KINDS },
    sources, changes, failures, newSources, recoveries, events: state.events,
    summary: { attempted: sources.length + failures.length, monitored: sources.length, changed: changes.length, failed: failures.length, newlyTracked: newSources.length, recovered: recoveries.length, verified: 0 }
  };
  const published = opts.publishedReport || {};
  const previousKinds = JSON.stringify(published.monitor && published.monitor.sourceKinds || []);
  const currentKinds = JSON.stringify(report.monitor.sourceKinds);
  const coverageChanged = Number(published.summary && published.summary.attempted || 0) !== report.summary.attempted ||
    previousKinds !== currentKinds;
  report.coverageChanged = coverageChanged;
  report.historyInitialized = legacyEventHistory;
  report.publish = Boolean(legacyEventHistory || changes.length || failures.length || newSources.length || recoveries.length || coverageChanged);
  return { state, report, publish: report.publish };
}

async function main() {
  const root = path.resolve(__dirname, "..");
  const catalog = JSON.parse(await fs.readFile(path.join(root, "features/catalog.json"), "utf8"));
  let state = { schemaVersion: 1, sources: {} };
  let publishedReport = {};
  try { state = JSON.parse(await fs.readFile(path.join(root, ".truth-observatory/source-monitor-state.json"), "utf8")); } catch (_) {}
  try { publishedReport = JSON.parse(await fs.readFile(path.join(root, "features/truth-observatory-monitor.json"), "utf8")); } catch (_) {}
  const { state: nextState, report } = await monitorSources({ catalog, state, publishedReport });
  const directory = path.join(root, ".truth-observatory");
  await fs.mkdir(directory, { recursive: true });
  await fs.writeFile(path.join(directory, "source-monitor-state.json"), JSON.stringify(nextState, null, 2) + "\n");
  await fs.writeFile(path.join(root, "features/truth-observatory-monitor.json"), JSON.stringify(report, null, 2) + "\n");
  const issueLines = [
    "# Truth Observatory — scheduled source monitor",
    "",
    "Run: " + report.generatedAt,
    "",
    "Checked " + report.summary.monitored + " official pricing sources; detected " + report.summary.changed + " change(s); " + report.summary.failed + " fetch failure(s).",
    "",
    "A detected change is a request for human review, not proof that pricing or product claims changed in meaning.",
    "",
    ...report.changes.flatMap(change => [
      "## " + change.vendor,
      "",
      "Source: " + change.url,
      "",
      "Previous excerpt: " + (change.previousExcerpt || "(not retained)"),
      "",
      "Current excerpt: " + change.currentExcerpt,
      "",
      "Previous SHA-256: " + change.previousSha256,
      "",
      "Current SHA-256: " + change.currentSha256,
      ""
    ]),
    ...(report.recoveries.length ? ["## Recovered sources", "", ...report.recoveries.map(item => "- " + item.vendor + " — " + item.url + " (previous error: " + item.previousError + ")")] : []),
    ...(report.failures.length ? ["## Fetch failures", "", ...report.failures.map(item => "- " + item.vendor + " — " + item.url + ": " + item.error)] : [])
  ];
  await fs.writeFile(path.join(directory, "last-run.md"), issueLines.join("\n") + "\n");
  if (process.env.GITHUB_STEP_SUMMARY) await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, issueLines.join("\n") + "\n");
  if (process.env.GITHUB_OUTPUT) {
    await fs.appendFile(process.env.GITHUB_OUTPUT, "changed=" + (report.changes.length ? "true" : "false") + "\n");
    await fs.appendFile(process.env.GITHUB_OUTPUT, "publish=" + (report.publish ? "true" : "false") + "\n");
  }
  process.stdout.write(JSON.stringify(report.summary) + "\n");
}

module.exports = { isAllowedSourceUrl, selectMonitorSources, extractReadableText, fetchSource, monitorSources, MONITORED_SOURCE_KINDS };
if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
