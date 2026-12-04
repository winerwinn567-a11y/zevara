"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const O=require("../features/truth-observatory.js");

test("fingerprints normalized source snapshots deterministically",()=>{
 assert.equal(O.fingerprintContent("  Price  $10 \n per month "),O.fingerprintContent("Price $10 per month"));
 assert.notEqual(O.fingerprintContent("Price $10"),O.fingerprintContent("Price $20"));
});

test("detects meaningful source changes without claiming what changed semantically",()=>{
 const result=O.compareSnapshots(
  {url:"https://vendor.example/pricing",content:"Plan costs $10",capturedAt:"2026-12-01T00:00:00Z"},
  {url:"https://vendor.example/pricing",content:"Plan costs $12",capturedAt:"2026-12-04T00:00:00Z"}
 );
 assert.equal(result.changed,true);
 assert.equal(result.changeType,"content-changed");
 assert.equal(result.previousFingerprint,O.fingerprintContent("Plan costs $10"));
 assert.equal(result.currentFingerprint,O.fingerprintContent("Plan costs $12"));
 assert.equal(result.semanticConclusion,null);
});

test("does not flag unchanged content and rejects mismatched source URLs",()=>{
 const a={url:"https://vendor.example/pricing",content:"Same",capturedAt:"2026-12-01T00:00:00Z"};
 assert.equal(O.compareSnapshots(a,{...a,capturedAt:"2026-12-04T00:00:00Z"}).changed,false);
 assert.throws(()=>O.compareSnapshots(a,{...a,url:"https://vendor.example/terms"}),/same source URL/i);
});

test("creates review queue from evidence graph alerts with priority and no automatic verification",()=>{
 const graph={claims:[
  {id:"c1",text:"Price is $10",status:"not-reviewed",verified:false,evidence:[]},
  {id:"c2",text:"Feature exists",status:"manually-supported",verified:false,evidence:[
   {id:"s1",title:"Official docs",url:"https://vendor.example/docs",type:"official",checkedAt:"2025-01-01",relation:"supports"},
   {id:"s2",title:"Independent review",url:"https://review.example/a",type:"independent",checkedAt:"2025-01-02",relation:"contradicts"}
  ]}
 ],alerts:[
  {code:"orphan-claim",severity:"high",nodeId:"c1",title:"Claim has no linked source",detail:"Attach sources."},
  {code:"conflicting-evidence",severity:"high",nodeId:"c2",title:"Conflicting evidence",detail:"Review conflict."}
 ]};
 const q=O.buildReviewQueue(graph,{today:"2026-12-04",staleAfterDays:90});
 assert.ok(q.items.some(x=>x.code==="orphan-claim"));
 assert.ok(q.items.some(x=>x.code==="conflicting-evidence"));
 assert.ok(q.items.some(x=>x.code==="stale-source"));
 assert.ok(q.items.every(x=>x.status==="needs-human-review"));
 assert.equal(q.metrics.highPriority,q.items.filter(x=>x.priority==="high").length);
 assert.equal(q.metrics.verifiedClaims,0);
});

test("review queue handles empty input and rejects invalid freshness windows",()=>{
 assert.deepEqual(O.buildReviewQueue(null,{today:"2026-12-04"}).items,[]);
 assert.throws(()=>O.buildReviewQueue({}, {today:"2026-12-04",staleAfterDays:0}),/1–3,650/);
});

test("source snapshot validation requires HTTPS and bounded content",()=>{
 assert.throws(()=>O.createSnapshot({url:"http://bad.example",content:"x"}),/HTTPS/);
 assert.throws(()=>O.createSnapshot({url:"https://ok.example",content:"x".repeat(100001)}),/100,000/);
 const s=O.createSnapshot({url:"https://ok.example/pricing",content:"Price $10",capturedAt:"2026-12-04T00:00:00Z"});
 assert.equal(s.verified,false);
 assert.equal(s.captureMethod,"user-or-integrated-fetch");
});
