"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const P=require("../features/price-observatory.js");
const quote={vendor:"Acme",product:"CRM",plan:"Pro",comparisonGroup:"small-business-crm",country:"US",currency:"USD",billingPeriod:"monthly",amount:20,seats:5,pricingBasis:"per-seat",observedAt:"2026-12-01",sourceUrl:"https://acme.example/pricing",officialHost:"acme.example"};

test("builds chronological price history only for the same vendor plan and commercial terms",()=>{
 const history=P.getPriceHistory([
  {...quote,amount:24,observedAt:"2026-12-03"},
  {...quote,amount:20,observedAt:"2026-12-01"},
  {...quote,vendor:"Beta",amount:10,observedAt:"2026-12-02"},
  {...quote,billingPeriod:"yearly",amount:120,observedAt:"2026-12-04"},
  {...quote,country:"GB",amount:10,observedAt:"2026-12-02"}
 ],quote);
 assert.equal(history.observations.length,2);
 assert.equal(history.observations[0].observedAt,"2026-12-01");
 assert.equal(history.observations[1].observedAt,"2026-12-03");
 assert.equal(history.latestChange.amountDifference,20);
 assert.equal(history.latestChange.percentChange,20);
 assert.equal(history.observations.every(q=>q.verified===false),true);
});

test("does not report a percentage change from a zero baseline",()=>{
 const history=P.getPriceHistory([{...quote,amount:0,observedAt:"2026-12-01"},{...quote,amount:10,observedAt:"2026-12-02"}],quote);
 assert.equal(history.latestChange.percentChange,null);
 assert.equal(history.latestChange.amountDifference,50);
});

test("returns no price-change claim when only one matching observation exists",()=>{
 const history=P.getPriceHistory([quote,{...quote,vendor:"Different"}],quote);
 assert.equal(history.observations.length,1);
 assert.equal(history.latestChange,null);
});

test("does not infer chronological movement from two prices recorded on the same date",()=>{
 const history=P.getPriceHistory([{...quote,amount:20,observedAt:"2026-12-02"},{...quote,amount:30,observedAt:"2026-12-02",sourceUrl:"https://acme.example/other"}],quote);
 assert.equal(history.observations.length,2);
 assert.equal(history.latestChange,null);
});
