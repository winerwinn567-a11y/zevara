"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const R=require("../features/review-integrity.js");
test("labels a review as source-linked but not purchase-verified",()=>{
 const r=R.normalizeReview({product:"Acme",rating:5,title:"Useful",body:"Works for our team.",sourceUrl:"https://example.com/review-context",purchaseEvidence:"self-reported"});
 assert.equal(r.evidenceStatus,"Source linked — not purchase verified");
});
test("keeps reviews without evidence explicitly unverified",()=>{
 const r=R.normalizeReview({product:"Acme",rating:4,title:"Fine",body:"Good tool"});
 assert.equal(r.evidenceStatus,"Unverified — no supporting evidence supplied");
});
test("rejects invalid ratings and empty review text",()=>{
 assert.throws(()=>R.normalizeReview({product:"A",rating:6,title:"x",body:"y"}),/rating/i);
 assert.throws(()=>R.normalizeReview({product:"A",rating:3,title:"",body:""}),/title or review/i);
});
test("flags duplicate text patterns for moderation without calling them fraud",()=>{
 const r=R.reviewSignals([{id:"1",product:"Acme",body:"Amazing product for everyone",rating:5},{id:"2",product:"Acme",body:"Amazing product for everyone",rating:5}]);
 assert.ok(r.some(x=>x.type==="duplicate-text"));
 assert.ok(r.every(x=>x.action==="review-needed"));
});
test("never marks a review verified automatically",()=>{
 const r=R.normalizeReview({product:"Acme",rating:5,title:"Great",body:"Useful",sourceUrl:"https://example.com",purchaseEvidence:"self-reported"});
 assert.equal(r.verified,false);
});
