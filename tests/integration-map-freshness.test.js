"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const I=require("../features/integration-map.js");

test("stores an explicit evidence review date separately from record creation",()=>{
 const r=I.normalizeRecord({source:"Alpha",target:"Beta",type:"native",status:"source-linked",sourceUrl:"https://alpha.example/integrations",checkedAt:"2026-11-20"});
 assert.equal(r.checkedAt,"2026-11-20");
 assert.equal(r.verified,false);
});

test("rejects invalid calendar dates for evidence review",()=>{
 assert.throws(()=>I.normalizeRecord({source:"Alpha",target:"Beta",type:"api",checkedAt:"2026-02-30"}),/date/i);
});

test("classifies evidence review dates as current, stale, undated or future",()=>{
 const now=new Date("2026-12-03T12:00:00Z");
 assert.equal(I.classifyEvidenceReview("2026-12-03",now).state,"current");
 assert.equal(I.classifyEvidenceReview("2026-09-03",now).state,"stale");
 assert.equal(I.classifyEvidenceReview("",now).state,"undated");
 assert.equal(I.classifyEvidenceReview("2026-12-04",now).state,"future-date");
});

test("uses a configurable review window and rejects invalid window sizes",()=>{
 const now=new Date("2026-12-03T12:00:00Z");
 assert.equal(I.classifyEvidenceReview("2026-11-03",now,30).state,"current");
 assert.equal(I.classifyEvidenceReview("2026-11-02",now,30).state,"stale");
 assert.throws(()=>I.classifyEvidenceReview("2026-12-01",now,0),/window/i);
});
