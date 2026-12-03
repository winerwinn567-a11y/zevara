(function(root) {
  "use strict";

  function validDate(value, label) {
    const date = String(value || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(label + " must use YYYY-MM-DD.");
    const parsed = new Date(date + "T00:00:00Z");
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
      throw new Error(label + " must be a valid calendar date.");
    }
    return date;
  }

  function httpsUrl(value, label) {
    let parsed;
    try { parsed = new URL(String(value || "").trim()); }
    catch (_) { throw new Error(label + " must be a valid HTTPS URL."); }
    if (parsed.protocol !== "https:" || !parsed.hostname) throw new Error(label + " must use HTTPS.");
    return parsed.href;
  }

  function ageInDays(date, asOf) {
    const start = Date.parse(date + "T00:00:00Z");
    const end = Date.parse(asOf + "T00:00:00Z");
    return Math.floor((end - start) / 86400000);
  }

  function buildPortfolioBrief(input, options) {
    const data = input || {};
    const opts = options || {};
    const asOf = validDate(opts.asOf || new Date().toISOString().slice(0, 10), "As-of date");
    const staleAfterDays = opts.staleAfterDays === undefined ? 90 : Number(opts.staleAfterDays);
    if (!Number.isInteger(staleAfterDays) || staleAfterDays < 1 || staleAfterDays > 3650) {
      throw new Error("Stale review window must be a whole number from 1 to 3,650 days.");
    }

    const sources = Array.isArray(data.sources) ? data.sources : [];
    const changes = Array.isArray(data.changes) ? data.changes : [];
    const prices = Array.isArray(data.prices) ? data.prices : [];
    const vendors = new Set();
    const items = [];
    let staleSources = 0, unknownSources = 0, highImpactChanges = 0;

    sources.forEach(function(source) {
      const vendor = String(source.vendor || "").trim();
      if (!vendor) throw new Error("Every source record needs a vendor name.");
      vendors.add(vendor);
      const sourceUrl = httpsUrl(source.sourceUrl, "Source URL");
      const checkedAt = String(source.checkedAt || "").trim();
      if (!checkedAt || !/^\d{4}-\d{2}-\d{2}$/.test(checkedAt) ||
          Number.isNaN(Date.parse(checkedAt + "T00:00:00Z")) ||
          new Date(checkedAt + "T00:00:00Z").toISOString().slice(0, 10) !== checkedAt) {
        unknownSources += 1;
        items.push({ kind: "source-unknown", vendor, title: String(source.label || "Source review date missing"), sourceUrl, priority: 35, status: "unknown", recommendation: "Record a valid review date and inspect the source." });
        return;
      }
      const ageDays = ageInDays(checkedAt, asOf);
      if (ageDays < 0) {
        unknownSources += 1;
        items.push({ kind: "source-unknown", vendor, title: String(source.label || "Source review date is in the future"), sourceUrl, priority: 35, status: "unknown", ageDays, recommendation: "Check the recorded date; future review dates are not treated as fresh." });
      } else if (ageDays > staleAfterDays) {
        staleSources += 1;
        items.push({ kind: "source-stale", vendor, title: String(source.label || "Source review is stale"), sourceUrl, checkedAt, ageDays, priority: 75, status: "stale", recommendation: "Revisit the original source and record a new review date." });
      }
    });

    changes.forEach(function(change) {
      const vendor = String(change.vendor || "").trim();
      if (!vendor) throw new Error("Every vendor change needs a vendor name.");
      vendors.add(vendor);
      const date = validDate(change.date, "Change date");
      const impact = String(change.impact || "").trim().toLowerCase();
      const weights = { high: 90, medium: 65, low: 40 };
      if (!Object.prototype.hasOwnProperty.call(weights, impact)) throw new Error("Change impact must be low, medium, or high.");
      const sourceUrl = httpsUrl(change.url, "Change source URL");
      if (impact === "high") highImpactChanges += 1;
      items.push({ kind: "vendor-change", vendor, title: String(change.title || "Vendor change"), category: String(change.category || "Other"), date, sourceUrl, impact, priority: weights[impact], recommendation: impact === "high" ? "Review operational impact and assign an owner." : impact === "medium" ? "Assess whether workflows or costs are affected." : "Keep the change in the routine review queue." });
    });

    const groupedPrices = new Map();
    prices.forEach(function(price) {
      const product = String(price.product || "").trim();
      const plan = String(price.plan || "").trim();
      const currency = String(price.currency || "USD").trim().toUpperCase();
      if (!product || !plan) throw new Error("Every price observation needs a product and plan.");
      if (!/^[A-Z]{3}$/.test(currency)) throw new Error("Price currency must be a three-letter code.");
      const amount = Number(price.price);
      if (price.price === "" || price.price === null || price.price === undefined || !Number.isFinite(amount) || amount < 0) {
        throw new Error("Price must be a non-negative number.");
      }
      const date = validDate(price.date, "Price observation date");
      const sourceUrl = httpsUrl(price.source, "Price source URL");
      vendors.add(product);
      const key = [product.toLowerCase(), plan.toLowerCase(), currency].join("|");
      if (!groupedPrices.has(key)) groupedPrices.set(key, []);
      groupedPrices.get(key).push({ product, plan, currency, price: amount, date, sourceUrl });
    });

    let priceIncreases = 0, priceDecreases = 0;
    groupedPrices.forEach(function(observations) {
      observations.sort(function(a, b) { return a.date.localeCompare(b.date); });
      if (observations.length < 2) return;
      const previous = observations[observations.length - 2];
      const latest = observations[observations.length - 1];
      if (latest.date === previous.date || latest.price === previous.price) return;
      const increase = latest.price > previous.price;
      if (increase) priceIncreases += 1; else priceDecreases += 1;
      const delta = latest.price - previous.price;
      items.push({
        kind: increase ? "price-increase" : "price-decrease",
        vendor: latest.product,
        title: latest.plan + " price " + (increase ? "increased" : "decreased"),
        plan: latest.plan,
        currency: latest.currency,
        previousPrice: previous.price,
        latestPrice: latest.price,
        change: delta,
        changePercent: previous.price === 0 ? null : delta / previous.price * 100,
        previousDate: previous.date,
        date: latest.date,
        sourceUrl: latest.sourceUrl,
        priority: increase ? 55 : 25,
        recommendation: increase ? "Recheck the current plan terms and assess budget impact." : "Confirm that plan scope and billing terms are comparable before updating forecasts."
      });
    });

    items.sort(function(a, b) {
      return b.priority - a.priority || a.vendor.localeCompare(b.vendor) || a.title.localeCompare(b.title);
    });

    return {
      asOf,
      staleAfterDays,
      summary: {
        vendorsTracked: vendors.size,
        sourcesReviewed: sources.length,
        staleSources,
        unknownSources,
        highImpactChanges,
        priceIncreases,
        priceDecreases,
        actionableItems: items.length
      },
      items
    };
  }

  const api = { buildPortfolioBrief };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BENITEZHAutonomousSaaSIntelligence = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
