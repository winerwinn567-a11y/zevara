"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const I=require("../features/integration-map.js");
test("normalizes allowed integration types without claiming verification",()=>{
 const r=I.normalizeRecord({source:"Alpha",target:"Beta",type:"native",status:"user-reported",sourceUrl:"https://alpha.example/integrations",notes:"Available on paid plan"});
 assert.equal(r.type,"native");assert.equal(r.status,"user-reported");assert.equal(r.verified,false);
});
test("rejects unsafe or non-HTTPS evidence URLs",()=>{
 assert.throws(()=>I.normalizeRecord({source:"A",target:"B",type:"api",sourceUrl:"javascript:alert(1)"}),/https/i);
 assert.throws(()=>I.normalizeRecord({source:"A",target:"B",type:"api",sourceUrl:"http://example.com"}),/https/i);
});
test("rejects unknown connection types and empty product names",()=>{
 assert.throws(()=>I.normalizeRecord({source:"A",target:"B",type:"magic"}),/type/i);
 assert.throws(()=>I.normalizeRecord({source:" ",target:"B",type:"manual"}),/names/i);
});
test("does not allow a user supplied record to claim independently verified",()=>{
 assert.throws(()=>I.normalizeRecord({source:"A",target:"B",type:"api",status:"verified"}),/status/i);
});
test("exports records with clear evidence status",()=>{
 const r=I.normalizeRecord({source:"A",target:"B",type:"third-party",sourceUrl:"https://connector.example"});
 assert.match(I.toCsv([r]),/User-reported — not independently verified/);
});
