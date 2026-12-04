"use strict";

(function(root) {
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function requiredText(value, label, maxLength) {
    const result = String(value == null ? "" : value).trim();
    if (!result) throw new Error(label + " is required.");
    if (maxLength && result.length > maxLength) {
      throw new Error(label + " must be " + maxLength + " characters or fewer.");
    }
    return result;
  }

  function validDate(value) {
    const date = String(value || "");
    const match = date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match || new Date(Date.UTC(+match[1], +match[2] - 1, +match[3])).toISOString().slice(0, 10) !== date) {
      throw new Error("A valid observed date is required.");
    }
    return date;
  }

  function normalizeHost(value) {
    if (!value) return "";
    const input = String(value).trim().toLowerCase();
    let parsed;
    try {
      parsed = new URL(input.includes("://") ? input : "https://" + input);
    } catch (_) {
      throw new Error("Official host must be a hostname only, or a clean HTTPS origin.");
    }
    const hostname = parsed.hostname.toLowerCase();
    const validHostname = /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
    if (
      parsed.protocol !== "https:" ||
      parsed.username ||
      parsed.password ||
      parsed.port ||
      parsed.pathname !== "/" ||
      parsed.search ||
      parsed.hash ||
      !validHostname.test(hostname)
    ) {
      throw new Error("Official host must be a hostname only, or a clean HTTPS origin.");
    }
    return hostname.replace(/^www\./, "");
  }

  // Shared ceiling for the app and the database check constraint. 9e9 with six
  // decimals keeps every scaled amount inside Number.MAX_SAFE_INTEGER.
  const MAX_AMOUNT = 9000000000;

  function normalizeQuote(input) {
    const x = input || {};
    const vendor = requiredText(x.vendor, "Vendor", 160);
    const product = requiredText(x.product, "Product", 160);
    const plan = requiredText(x.plan, "Plan", 160);
    const comparisonGroup = requiredText(x.comparisonGroup, "Comparison group", 120);
    const country = requiredText(x.country, "Country code").toUpperCase();
    if (!/^[A-Z]{2}$/.test(country)) throw new Error("Country must be a two-letter ISO code.");
    const currency = String(x.currency || "USD").trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(currency)) throw new Error("Currency must be a three-letter ISO code.");
    const billingPeriod = String(x.billingPeriod || "").trim().toLowerCase();
    if (!["monthly", "yearly"].includes(billingPeriod)) throw new Error("Billing period must be monthly or yearly.");
    const amount = Number(x.amount);
    if (x.amount === "" || x.amount == null || !Number.isFinite(amount) || amount < 0) {
      throw new Error("Quote amount must be a non-negative number.");
    }
    const scaledAmount = amount * 1000000;
    const roundedScaledAmount = Math.round(scaledAmount);
    if (amount > MAX_AMOUNT || !Number.isSafeInteger(roundedScaledAmount)) {
      throw new Error("Quote amount exceeds the maximum supported value of 9,000,000,000.");
    }
    if (Math.abs(scaledAmount - roundedScaledAmount) > 1e-5) {
      throw new Error("Quote amount must use no more than six decimal places.");
    }
    const seats = Number(x.seats);
    if (!Number.isInteger(seats) || seats < 1 || seats > 100000) throw new Error("Seats must be a positive whole number.");
    const pricingBasis = String(x.pricingBasis || "").trim().toLowerCase();
    if (!["per-seat", "account-total"].includes(pricingBasis)) throw new Error("Pricing basis must be per-seat or account-total.");
    const sourceUrl = requiredText(x.sourceUrl, "Source URL", 500);
    let parsed;
    try { parsed = new URL(sourceUrl); } catch (_) { throw new Error("Source URL must be a valid HTTPS URL."); }
    if (parsed.protocol !== "https:" || !parsed.hostname || parsed.username || parsed.password) {
      throw new Error("Source URL must be a valid HTTPS URL without embedded credentials.");
    }
    if (parsed.href.length > 500) throw new Error("Source URL must be 500 characters or fewer.");
    const officialHost = normalizeHost(x.officialHost);
    const sourceHost = parsed.hostname.toLowerCase().replace(/^www\./, "");
    const monthlyTotal = (billingPeriod === "yearly" ? amount / 12 : amount) * (pricingBasis === "per-seat" ? seats : 1);
    return {
      id: JSON.stringify([vendor, product, plan, comparisonGroup, country, currency, billingPeriod, seats, pricingBasis, validDate(x.observedAt), amount, parsed.href]),
      vendor, product, plan, comparisonGroup, country, currency, billingPeriod, amount, seats,
      pricingBasis, observedAt: validDate(x.observedAt), sourceUrl: parsed.href,
      sourceHost, officialHost: officialHost || null,
      sourceHostMatchesOfficial: Boolean(officialHost && sourceHost === officialHost),
      monthlyTotal, monthlyPerSeat: monthlyTotal / seats,
      evidenceStatus: "user-recorded-unverified",
      verified: false
    };
  }

  function comparisonKey(q) {
    return JSON.stringify([q.comparisonGroup.toLowerCase(), q.country, q.currency, q.seats, q.pricingBasis]);
  }

  function compareQuotes(rows, selectedGroupKey) {
    const normalized = (Array.isArray(rows) ? rows : []).map(normalizeQuote);
    const groups = new Map();
    normalized.forEach(q => {
      const key = comparisonKey(q);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(q);
    });
    const availableGroups = Array.from(groups.entries()).map(([key, items]) => ({
      key,
      comparisonGroup: items[0].comparisonGroup,
      country: items[0].country,
      currency: items[0].currency,
      seats: items[0].seats,
      pricingBasis: items[0].pricingBasis,
      count: items.length
    })).sort((a, b) => a.comparisonGroup.localeCompare(b.comparisonGroup) || a.country.localeCompare(b.country) || a.currency.localeCompare(b.currency) || a.seats-b.seats || a.pricingBasis.localeCompare(b.pricingBasis));
    const methodology = "Only quotes matching comparison group, country, currency, seat count and pricing basis are compared. Yearly amounts are shown as monthly equivalents; taxes, discounts, usage and contract terms may differ.";
    if (!normalized.length) return { comparable: [], excluded: [], availableGroups, methodology };
    if (availableGroups.length > 1 && !selectedGroupKey) {
      return { comparable: [], excluded: normalized.map(q => ({ ...q, excludedReason: "Choose one comparison group before comparing incompatible quotes." })), availableGroups, ambiguous: true, methodology: "Multiple commercial groups are present. Select the exact group to avoid a misleading comparison." };
    }
    const selectedKey = selectedGroupKey || availableGroups[0].key;
    const selected = groups.get(selectedKey);
    if (!selected) throw new Error("Choose a valid comparison group from the saved quotes.");
    const comparable = selected.slice().sort((a, b) => a.monthlyTotal - b.monthlyTotal || a.vendor.localeCompare(b.vendor));
    const excluded = normalized.filter(q => comparisonKey(q) !== selectedKey).map(q => ({
      ...q,
      excludedReason: "Not directly comparable: country, currency, comparison group, seat count or pricing basis differs."
    }));
    return {
      comparable,
      excluded,
      ambiguous: false,
      availableGroups,
      comparisonBasis: {
        comparisonGroup: selected[0].comparisonGroup,
        country: selected[0].country,
        currency: selected[0].currency,
        seats: selected[0].seats,
        pricingBasis: selected[0].pricingBasis
      },
      methodology
    };
  }

  function getPriceHistory(rows, reference) {
    const target = normalizeQuote(reference);
    const observations = (Array.isArray(rows) ? rows : [])
      .map(normalizeQuote)
      .filter(q =>
        q.vendor.toLowerCase() === target.vendor.toLowerCase() &&
        q.product.toLowerCase() === target.product.toLowerCase() &&
        q.plan.toLowerCase() === target.plan.toLowerCase() &&
        q.billingPeriod === target.billingPeriod &&
        q.comparisonGroup.toLowerCase() === target.comparisonGroup.toLowerCase() &&
        q.country === target.country &&
        q.currency === target.currency &&
        q.seats === target.seats &&
        q.pricingBasis === target.pricingBasis
      )
      .sort((a, b) => a.observedAt.localeCompare(b.observedAt) || a.id.localeCompare(b.id));
    let latestChange = null;
    if (observations.length > 1 && observations[observations.length - 2].observedAt !== observations[observations.length - 1].observedAt) {
      const previous = observations[observations.length - 2];
      const latest = observations[observations.length - 1];
      const amountDifference = latest.monthlyTotal - previous.monthlyTotal;
      latestChange = {
        from: previous.observedAt,
        to: latest.observedAt,
        previousMonthlyTotal: previous.monthlyTotal,
        latestMonthlyTotal: latest.monthlyTotal,
        amountDifference,
        percentChange: previous.monthlyTotal === 0 ? null : (amountDifference / previous.monthlyTotal) * 100,
        currency: latest.currency,
        verified: false
      };
    }
    return { observations, latestChange, verified: false };
  }

  function mergeQuotes(existing, incoming) {
    if (!Array.isArray(existing) || !Array.isArray(incoming)) throw new Error("Quotes to merge must be arrays.");
    const unique = new Map();
    existing.concat(incoming).forEach(row => {
      const quote = normalizeQuote(row);
      if (!unique.has(quote.id)) unique.set(quote.id, quote);
    });
    if (unique.size > 1000) throw new Error("Price Observatory can store at most 1000 quotes.");
    return [...unique.values()];
  }

  function exportBackup(rows, exportedAt = new Date().toISOString()) {
    if (!Array.isArray(rows) || rows.length > 1000) throw new Error("Backup can contain at most 1000 quotes.");
    const quotes = rows.map(normalizeQuote);
    const timestamp = new Date(exportedAt);
    if (!Number.isFinite(timestamp.getTime())) throw new Error("Backup export timestamp must be valid.");
    return { schema: "benitezh-price-observatory", version: 1, exportedAt: timestamp.toISOString(), quotes };
  }

  function importBackup(input) {
    if (!input || input.schema !== "benitezh-price-observatory") throw new Error("This is not a BENITEZH Price Observatory backup.");
    if (input.version !== 1) throw new Error("Unsupported Price Observatory backup version.");
    if (!Array.isArray(input.quotes) || input.quotes.length > 1000) throw new Error("Backup must contain no more than 1000 quotes.");
    const unique = new Map();
    input.quotes.forEach(row => {
      const quote = normalizeQuote(row);
      if (!unique.has(quote.id)) unique.set(quote.id, quote);
    });
    return [...unique.values()];
  }

  // The cloud table caps quote_key at 1200 characters. The key is a JSON string,
  // so quote marks in names are escaped and can roughly double their length.
  const CLOUD_KEY_MAX_LENGTH = 1200;
  function cloudSyncable(quote) {
    return Boolean(quote) && typeof quote.id === "string" && quote.id.length <= CLOUD_KEY_MAX_LENGTH;
  }
  function assertCloudSyncable(quote) {
    if (!cloudSyncable(quote)) {
      throw new Error("This quote is too long to sync to your account. Shorten the vendor, product, plan or comparison group name, or remove quote marks from them.");
    }
  }

  const api = { escapeHtml, MAX_AMOUNT, normalizeQuote, compareQuotes, getPriceHistory, mergeQuotes, exportBackup, importBackup, CLOUD_KEY_MAX_LENGTH, cloudSyncable, assertCloudSyncable };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.BENITEZHPriceObservatory = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
