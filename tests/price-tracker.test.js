"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const P=require("../features/price-tracker.js");

test("normalizes observations and requires product, plan, price, date and source",()=>{
 const r=P.normalizeObservation({product:" Acme CRM ",plan:" Pro ",price:"29",currency:"usd",date:"2026-11-30",source:"https://vendor.example/pricing"});
 assert.equal(r.product,"Acme CRM");assert.equal(r.price,29);assert.equal(r.currency,"USD");
 assert.throws(()=>P.normalizeObservation({product:"",plan:"Pro",price:20,date:"2026-11-30",source:"source"}),/product/i);
});
test("rejects negative prices and invalid calendar dates",()=>{
 assert.throws(()=>P.normalizeObservation({product:"A",plan:"Pro",price:-1,date:"2026-11-30",source:"x"}),/non-negative/);
 assert.throws(()=>P.normalizeObservation({product:"A",plan:"Pro",price:1,date:"2026-02-30",source:"x"}),/date/i);
});
test("sorts history chronologically and calculates change only for matching product plan currency",()=>{
 const rows=[
 {product:"A",plan:"Pro",price:30,currency:"USD",date:"2026-02-01",source:"https://vendor.example/pricing"},
 {product:"A",plan:"Pro",price:20,currency:"USD",date:"2026-01-01",source:"https://vendor.example/pricing"},
 {product:"A",plan:"Basic",price:10,currency:"USD",date:"2026-01-01",source:"https://vendor.example/pricing"}
 ];
 const r=P.summarizeHistory(rows,"A","Pro","USD");
 assert.equal(r.observations.length,2);assert.equal(r.firstPrice,20);assert.equal(r.latestPrice,30);assert.equal(r.change,10);assert.equal(r.changePercent,50);
});
test("does not compare unlike currencies or invent missing history",()=>{
 assert.equal(P.summarizeHistory([{product:"A",plan:"Pro",price:20,currency:"EUR",date:"2026-01-01",source:"https://vendor.example/pricing"}],"A","Pro","USD").observations.length,0);
 assert.equal(P.summarizeHistory([],"A","Pro","USD").change,null);
});
test("escapes no data and creates deterministic export payload",()=>{
 const r=P.exportHistory([{product:"A",plan:"Pro",price:12,currency:"USD",date:"2026-01-01",source:"https://x.test"}]);
 assert.equal(r.length,1);assert.equal(r[0].price,12);
});

test("reports the latest interval separately from the full-history change",()=>{
 const rows=[
  {product:"A",plan:"Pro",price:20,currency:"USD",date:"2026-01-01",source:"https://vendor.example/pricing"},
  {product:"A",plan:"Pro",price:30,currency:"USD",date:"2026-02-01",source:"https://vendor.example/pricing"},
  {product:"A",plan:"Pro",price:27,currency:"USD",date:"2026-03-01",source:"https://vendor.example/pricing"}
 ];
 const r=P.summarizeHistory(rows,"A","Pro","USD");
 assert.equal(r.latestChange,-3);
 assert.equal(r.latestChangePercent,-10);
 assert.equal(r.previousPrice,30);
 assert.equal(r.previousDate,"2026-02-01");
 assert.equal(r.lowestPrice,20);
 assert.equal(r.highestPrice,30);
 assert.equal(r.latestDate,"2026-03-01");
});
test("does not invent interval changes when there is only one observation or the previous price is zero",()=>{
 const one=P.summarizeHistory([{product:"A",plan:"Pro",price:5,currency:"USD",date:"2026-01-01",source:"https://vendor.example/pricing"}],"A","Pro","USD");
 assert.equal(one.latestChange,null);
 const zero=P.summarizeHistory([
  {product:"A",plan:"Pro",price:0,currency:"USD",date:"2026-01-01",source:"https://vendor.example/pricing"},
  {product:"A",plan:"Pro",price:5,currency:"USD",date:"2026-02-01",source:"https://vendor.example/pricing"}
 ],"A","Pro","USD");
 assert.equal(zero.latestChange,5);
 assert.equal(zero.latestChangePercent,null);
});
