"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const P = require("../features/price-observatory.js");

const base = {
  vendor: "Acme",
  product: "CRM",
  plan: "Pro",
  comparisonGroup: "small-business-crm",
  country: "US",
  currency: "USD",
  billingPeriod: "yearly",
  amount: 120,
  seats: 5,
  pricingBasis: "account-total",
  observedAt: "2026-12-01",
  sourceUrl: "https://acme.example/pricing",
  officialHost: "acme.example"
};

test("normalizes a dated quote and keeps source evidence explicitly unverified", () => {
  const q = P.normalizeQuote(base);
  assert.equal(q.monthlyTotal, 10);
  assert.equal(q.monthlyPerSeat, 2);
  assert.equal(q.sourceHostMatchesOfficial, true);
  assert.equal(q.verified, false);
  assert.equal(q.evidenceStatus, "user-recorded-unverified");
});

test("rejects non-HTTPS sources, invalid countries, currencies, and billing periods", () => {
  assert.throws(() => P.normalizeQuote({...base, sourceUrl:"http://acme.example/pricing"}), /HTTPS/i);
  assert.throws(() => P.normalizeQuote({...base, country:"USA"}), /country/i);
  assert.throws(() => P.normalizeQuote({...base, currency:"US"}), /currency/i);
  assert.throws(() => P.normalizeQuote({...base, billingPeriod:"quarterly"}), /billing period/i);
});

test("does not call a host official when it differs from the supplied official host", () => {
  const q = P.normalizeQuote({...base, sourceUrl:"https://pricing-aggregator.example/acme"});
  assert.equal(q.sourceHostMatchesOfficial, false);
  assert.equal(q.verified, false);
});

test("compares only quotes with matching country, currency, comparison group, seat count and pricing basis", () => {
  const quotes = [
    base,
    {...base, vendor:"Beta", amount:180, billingPeriod:"yearly"},
    {...base, vendor:"Other country", country:"GB", amount:60},
    {...base, vendor:"Other currency", currency:"EUR", amount:60},
    {...base, vendor:"Different seats", seats:10, amount:240},
    {...base, vendor:"Different basis", pricingBasis:"per-seat", amount:20}
  ];
  const result = P.compareQuotes(quotes, JSON.stringify(["small-business-crm","US","USD",5,"account-total"]));
  assert.equal(result.comparable.length, 2);
  assert.deepEqual(result.comparable.map(q=>q.vendor), ["Acme","Beta"]);
  assert.equal(result.comparable[0].monthlyTotal, 10);
  assert.equal(result.comparable[1].monthlyTotal, 15);
  assert.equal(result.excluded.length, 4);
});

test("normalizes per-seat quotes without confusing them with account totals", () => {
  const q = P.normalizeQuote({...base, amount:24, billingPeriod:"monthly", pricingBasis:"per-seat"});
  assert.equal(q.monthlyTotal, 120);
  assert.equal(q.monthlyPerSeat, 24);
});

test("requires positive integer seats and valid calendar dates", () => {
  assert.throws(() => P.normalizeQuote({...base, seats:0}), /seats/i);
  assert.throws(() => P.normalizeQuote({...base, seats:1.5}), /seats/i);
  assert.throws(() => P.normalizeQuote({...base, observedAt:"2026-02-30"}), /date/i);
});

test("does not silently choose between equally sized, incompatible comparison groups", () => {
  const groupA = {...base, vendor:"A", comparisonGroup:"crm"};
  const groupB = {...base, vendor:"B", comparisonGroup:"project-management"};
  const result = P.compareQuotes([groupA, groupB]);
  assert.equal(result.ambiguous, true);
  assert.equal(result.comparable.length, 0);
  assert.equal(result.excluded.length, 2);
});

test("keeps distinct billing terms as distinct quote records", () => {
  const annual = P.normalizeQuote(base);
  const perSeat = P.normalizeQuote({...base, pricingBasis:"per-seat"});
  assert.notEqual(annual.id, perSeat.id);
});

test("does not trust imported IDs when creating canonical quote identity",()=>{
 const normal=P.normalizeQuote(base);
 const forged=P.normalizeQuote({...base,id:"attacker-controlled-id"});
 assert.equal(forged.id,normal.id);
});

test("requires an explicit comparison-group choice when saved quotes span multiple commercial groups",()=>{
 const quotes=[{...base,vendor:"Acme"},{...base,vendor:"Beta",comparisonGroup:"project-management"},{...base,vendor:"Gamma",comparisonGroup:"project-management"}];
 const pending=P.compareQuotes(quotes);
 assert.equal(pending.ambiguous,true);
 assert.equal(pending.comparable.length,0);
 assert.equal(pending.availableGroups.length,2);
 const selected=P.compareQuotes(quotes,JSON.stringify(["project-management","US","USD",5,"account-total"]));
 assert.equal(selected.ambiguous,false);
 assert.deepEqual(selected.comparable.map(q=>q.vendor),["Beta","Gamma"]);
});

test("canonical quote and comparison keys do not collide when user text contains delimiters",()=>{
 const a=P.normalizeQuote({...base,vendor:"A|B",product:"C"});
 const b=P.normalizeQuote({...base,vendor:"A",product:"B|C"});
 assert.notEqual(a.id,b.id);
 const left={...base,comparisonGroup:"crm|US"};
 const right={...base,comparisonGroup:"crm",country:"US"};
 const result=P.compareQuotes([left,right]);
 assert.equal(result.ambiguous,true);
 assert.equal(result.availableGroups.length,2);
});

test("accepts only a hostname or a clean HTTPS origin for the optional official host",()=>{
 assert.equal(P.normalizeQuote({...base,officialHost:"www.acme.example"}).officialHost,"acme.example");
 assert.equal(P.normalizeQuote({...base,officialHost:"https://www.acme.example/"}).officialHost,"acme.example");
 assert.throws(()=>P.normalizeQuote({...base,officialHost:"https://acme.example/pricing"}),/hostname only/i);
 assert.throws(()=>P.normalizeQuote({...base,officialHost:"https://user@acme.example"}),/hostname only/i);
 assert.throws(()=>P.normalizeQuote({...base,officialHost:"acme.example:8443"}),/hostname only/i);
});

test("HTML-escapes apostrophes in recorded source URLs before inserting them into quoted attributes",()=>{
 const hostile="https://acme.example/' onmouseover='alert(1)";
 const quote=P.normalizeQuote({...base,sourceUrl:hostile});
 assert.equal(quote.sourceUrl,hostile.replace(" ","%20"));
 assert.equal(P.escapeHtml(quote.sourceUrl),"https://acme.example/&#39;%20onmouseover=&#39;alert(1)");
 assert.match(P.escapeHtml("' autofocus onfocus='alert(1)"),/^&#39;.*&#39;alert\(1\)$/);
});

test("keeps six-decimal quote precision and rejects values outside the cloud numeric range", () => {
  assert.equal(P.normalizeQuote({...base, amount: 12.345678}).amount, 12.345678);
  assert.throws(() => P.normalizeQuote({...base, amount: 12.3456789}), /six decimal places/i);
  assert.throws(() => P.normalizeQuote({...base, amount: 9007199254.741}), /maximum supported/i);
  assert.throws(() => P.normalizeQuote({...base, vendor: "V".repeat(161)}), /vendor.*160/i);
  assert.throws(() => P.normalizeQuote({...base, product: "P".repeat(161)}), /product.*160/i);
  assert.throws(() => P.normalizeQuote({...base, plan: "P".repeat(161)}), /plan.*160/i);
  assert.throws(() => P.normalizeQuote({...base, comparisonGroup: "G".repeat(121)}), /comparison group.*120/i);
  assert.throws(() => P.normalizeQuote({...base, sourceUrl: "https://acme.example/" + "x".repeat(600)}), /source URL.*500/i);
});
