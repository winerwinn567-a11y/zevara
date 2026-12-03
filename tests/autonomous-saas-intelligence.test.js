const test = require("node:test");
const assert = require("node:assert/strict");
const { buildPortfolioBrief } = require("../features/autonomous-saas-intelligence.js");

const asOf = "2026-12-03";
const base = {
  sources: [
    { vendor: "Acme", label: "Pricing page", sourceUrl: "https://acme.example/pricing", checkedAt: "2026-12-01", status: "reviewed" },
    { vendor: "Northstar", label: "Security page", sourceUrl: "https://northstar.example/security", checkedAt: "2026-08-01", status: "reviewed" }
  ],
  changes: [
    { vendor: "Acme", title: "API v1 retirement", category: "API", date: "2026-12-02", url: "https://acme.example/changelog", impact: "high" }
  ],
  prices: [
    { product: "Acme", plan: "Pro", price: 20, currency: "USD", date: "2026-11-01", source: "https://acme.example/pricing" },
    { product: "Acme", plan: "Pro", price: 25, currency: "USD", date: "2026-12-01", source: "https://acme.example/pricing" }
  ]
};

test("builds a portfolio brief from supplied evidence without inventing observations", () => {
  const brief = buildPortfolioBrief(base, { asOf, staleAfterDays: 90 });
  assert.equal(brief.asOf, asOf);
  assert.equal(brief.summary.vendorsTracked, 2);
  assert.equal(brief.summary.staleSources, 1);
  assert.equal(brief.summary.highImpactChanges, 1);
  assert.equal(brief.summary.priceIncreases, 1);
  assert.ok(brief.items.some(item => item.kind === "source-stale" && item.vendor === "Northstar"));
  assert.ok(brief.items.some(item => item.kind === "vendor-change" && item.vendor === "Acme"));
  assert.ok(brief.items.some(item => item.kind === "price-increase" && item.vendor === "Acme"));
});

test("does not compare prices across currencies or unrelated plans", () => {
  const brief = buildPortfolioBrief({
    sources: [],
    changes: [],
    prices: [
      { product: "Acme", plan: "Pro", price: 20, currency: "USD", date: "2026-11-01", source: "https://acme.example/pricing" },
      { product: "Acme", plan: "Pro", price: 30, currency: "EUR", date: "2026-12-01", source: "https://acme.example/pricing" },
      { product: "Acme", plan: "Team", price: 40, currency: "USD", date: "2026-12-01", source: "https://acme.example/pricing" }
    ]
  }, { asOf });
  assert.equal(brief.summary.priceIncreases, 0);
});

test("flags missing and invalid source dates as unknown rather than fresh", () => {
  const brief = buildPortfolioBrief({
    sources: [
      { vendor: "Acme", label: "Pricing", sourceUrl: "https://acme.example/pricing", checkedAt: "", status: "reviewed" },
      { vendor: "Beta", label: "Security", sourceUrl: "https://beta.example/security", checkedAt: "not-a-date", status: "reviewed" }
    ]
  }, { asOf });
  assert.equal(brief.summary.unknownSources, 2);
  assert.equal(brief.summary.staleSources, 0);
});

test("rejects invalid as-of dates and unsafe source URLs", () => {
  assert.throws(() => buildPortfolioBrief({}, { asOf: "2026-02-30" }), /as-of date/i);
  assert.throws(() => buildPortfolioBrief({ sources: [{ vendor: "Acme", sourceUrl: "http://acme.example", checkedAt: "2026-12-01" }] }, { asOf }), /HTTPS/i);
});

test("returns deterministic priority ordering and does not mutate inputs", () => {
  const input = structuredClone(base);
  const before = structuredClone(input);
  const first = buildPortfolioBrief(input, { asOf });
  const second = buildPortfolioBrief(input, { asOf });
  assert.deepEqual(first, second);
  assert.deepEqual(input, before);
  assert.ok(first.items.every((item, index, all) => index === 0 || all[index - 1].priority >= item.priority));
});

test("reports price decreases separately and omits zero-baseline percentage", () => {
  const brief = buildPortfolioBrief({
    prices: [
      { product: "Zero", plan: "Free", price: 0, currency: "USD", date: "2026-11-01", source: "https://zero.example/pricing" },
      { product: "Zero", plan: "Free", price: 0, currency: "USD", date: "2026-12-01", source: "https://zero.example/pricing" },
      { product: "Acme", plan: "Pro", price: 30, currency: "USD", date: "2026-11-01", source: "https://acme.example/pricing" },
      { product: "Acme", plan: "Pro", price: 25, currency: "USD", date: "2026-12-01", source: "https://acme.example/pricing" }
    ]
  }, { asOf });
  assert.equal(brief.summary.priceDecreases, 1);
  assert.equal(brief.summary.priceIncreases, 0);
  assert.ok(brief.items.some(item => item.kind === "price-decrease" && item.vendor === "Acme"));
});
