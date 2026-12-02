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
