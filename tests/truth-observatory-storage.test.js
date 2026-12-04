"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const O=require("../features/truth-observatory.js");

function memoryStorage(){
 const values=new Map();
 return {getItem:key=>values.has(key)?values.get(key):null,setItem:(key,value)=>values.set(key,String(value))};
}

test("records snapshots and compares a new capture with the previous snapshot for the same URL",()=>{
 const storage=memoryStorage();
 const first=O.recordSnapshot({url:"https://vendor.example/pricing",content:"Starter $10",capturedAt:"2026-12-01T00:00:00Z"},storage);
 const second=O.recordSnapshot({url:"https://vendor.example/pricing",content:"Starter $12",capturedAt:"2026-12-04T00:00:00Z"},storage);
 assert.equal(first.comparison,null);
 assert.equal(second.comparison.changed,true);
 assert.equal(second.comparison.requiresHumanReview,true);
 assert.equal(second.history.length,2);
 assert.equal(second.history[0].verified,false);
});

test("keeps separate histories for different URLs and bounds stored history",()=>{
 const storage=memoryStorage();
 O.recordSnapshot({url:"https://vendor.example/a",content:"A",capturedAt:"2026-12-01T00:00:00Z"},storage);
 O.recordSnapshot({url:"https://vendor.example/b",content:"B",capturedAt:"2026-12-02T00:00:00Z"},storage);
 const result=O.recordSnapshot({url:"https://vendor.example/a",content:"A",capturedAt:"2026-12-03T00:00:00Z"},storage);
 assert.equal(result.comparison.changed,false);
 assert.equal(result.history.length,3);
 assert.equal(O.readSnapshotHistory(storage).length,3);
});

test("rejects malformed stored history instead of trusting it",()=>{
 const storage=memoryStorage();
 storage.setItem("benitezh.truth-observatory.snapshots.v1","not-json");
 assert.deepEqual(O.readSnapshotHistory(storage),[]);
});

test("rejects snapshots with invalid URL or timestamps before storing",()=>{
 const storage=memoryStorage();
 assert.throws(()=>O.recordSnapshot({url:"http://vendor.example",content:"x"},storage),/HTTPS/);
 assert.equal(O.readSnapshotHistory(storage).length,0);
});

test("caps browser-local history at the latest 100 snapshots",()=>{
 const storage=memoryStorage();
 for(let i=0;i<105;i++){
  O.recordSnapshot({url:"https://vendor.example/pricing",content:"Plan "+i,capturedAt:new Date(Date.UTC(2026,0,1,0,0,i)).toISOString()},storage);
 }
 const history=O.readSnapshotHistory(storage);
 assert.equal(history.length,100);
 assert.equal(history.at(-1).fingerprint,O.fingerprintContent("Plan 104"));
});

test("drops malformed HTTPS URLs from browser storage",()=>{
 const storage=memoryStorage();
 storage.setItem("benitezh.truth-observatory.snapshots.v1",JSON.stringify([
  {url:"https://%zz",fingerprint:"1234abcd",capturedAt:"2026-12-01T00:00:00Z",contentLength:5,verified:false},
  {url:"https://vendor.example/pricing",fingerprint:"1234abcd",capturedAt:"2026-12-01T00:00:00Z",contentLength:5,verified:false}
 ]));
 assert.equal(O.readSnapshotHistory(storage).length,1);
});


test("retains a bounded source excerpt so reviewers can inspect captured evidence",()=>{
 const storage=memoryStorage();
 const source="Pricing page: Starter $10. "+"x".repeat(2000);
 const result=O.recordSnapshot({url:"https://vendor.example/pricing",content:source,capturedAt:"2026-12-04T00:00:00Z"},storage);
 assert.equal(result.snapshot.excerpt,source.slice(0,1200));
 assert.equal(result.snapshot.excerptTruncated,true);
 assert.equal(result.snapshot.fingerprint,O.fingerprintContent(source));
});

test("marks short source excerpts as complete",()=>{
 const snapshot=O.createSnapshot({url:"https://vendor.example/pricing",content:"Starter $10",capturedAt:"2026-12-04T00:00:00Z"});
 assert.equal(snapshot.excerpt,"Starter $10");
 assert.equal(snapshot.excerptTruncated,false);
});

test("does not trust malformed excerpts loaded from browser storage",()=>{
 const storage=memoryStorage();
 storage.setItem("benitezh.truth-observatory.snapshots.v1",JSON.stringify([
  {url:"https://vendor.example/pricing",fingerprint:"1234abcd",capturedAt:"2026-12-01T00:00:00Z",contentLength:5,verified:false,excerpt:7,excerptTruncated:false}
 ]));
 assert.equal(O.readSnapshotHistory(storage).length,0);
});


test("stores human review decisions separately from source verification",()=>{
 const storage=memoryStorage();
 const item={code:"source-content-changed",nodeId:"vendor-a",sourceUrl:"https://vendor.example/pricing",title:"Source content changed"};
 const result=O.recordReviewDecision(item,{decision:"reviewed",note:"Checked official pricing page."},storage,"2026-12-04T02:00:00Z");
 assert.equal(result.decision,"reviewed");
 assert.equal(result.note,"Checked official pricing page.");
 assert.equal(result.verified,false);
 assert.equal(O.readReviewDecisions(storage)[result.key].decision,"reviewed");
});

test("keeps review decisions distinct by evidence item and validates decision input",()=>{
 const storage=memoryStorage();
 const a={code:"source-content-changed",nodeId:"vendor-a",sourceUrl:"https://vendor.example/a",title:"A changed"};
 const b={code:"source-content-changed",nodeId:"vendor-a",sourceUrl:"https://vendor.example/b",title:"B changed"};
 O.recordReviewDecision(a,{decision:"reviewed"},storage,"2026-12-04T02:00:00Z");
 assert.equal(O.readReviewDecisions(storage)[O.reviewItemKey(b)],undefined);
 assert.throws(()=>O.recordReviewDecision(b,{decision:"approved"},storage),/decision/i);
});

test("supports reopening a previously reviewed item",()=>{
 const storage=memoryStorage();
 const item={code:"catalog-review",nodeId:"vendor-b",title:"Vendor review"};
 O.recordReviewDecision(item,{decision:"reviewed"},storage,"2026-12-04T02:00:00Z");
 const reopened=O.recordReviewDecision(item,{decision:"open"},storage,"2026-12-04T03:00:00Z");
 assert.equal(reopened.decision,"open");
 assert.equal(O.readReviewDecisions(storage)[reopened.key].decision,"open");
});


test("supports explicit review outcomes without changing verification state",()=>{
 const storage=memoryStorage();
 const item={code:"catalog-review",nodeId:"vendor-c",title:"Vendor evidence"};
 for(const decision of ["needs-correction","source-unavailable"]){
  const result=O.recordReviewDecision(item,{decision,note:"Follow-up required"},storage,"2026-12-04T04:00:00Z");
  assert.equal(result.decision,decision);
  assert.equal(result.verified,false);
  assert.equal(O.readReviewDecisions(storage)[result.key].verified,false);
 }
});

test("rejects unsupported review outcomes and oversized notes",()=>{
 const storage=memoryStorage();
 const item={code:"catalog-review",nodeId:"vendor-d",title:"Vendor evidence"};
 assert.throws(()=>O.recordReviewDecision(item,{decision:"approved"},storage),/decision/i);
 assert.throws(()=>O.recordReviewDecision(item,{decision:"reviewed",note:"x".repeat(501)},storage),/500/);
 assert.deepEqual(O.readReviewDecisions(storage),{});
});


test("keeps a bounded local audit trail when review outcomes change",()=>{
 const storage=memoryStorage();
 const item={code:"catalog-review",nodeId:"vendor-history",title:"Vendor evidence"};
 O.recordReviewDecision(item,{decision:"needs-correction",note:"Pricing mismatch"},storage,"2026-12-04T05:00:00Z");
 O.recordReviewDecision(item,{decision:"reviewed",note:"Corrected pricing checked"},storage,"2026-12-04T06:00:00Z");
 const saved=O.readReviewDecisions(storage)[O.reviewItemKey(item)];
 assert.equal(saved.history.length,2);
 assert.equal(saved.history[0].decision,"needs-correction");
 assert.equal(saved.history[1].previousDecision,"needs-correction");
 assert.equal(saved.history[1].decision,"reviewed");
 assert.equal(saved.history[1].note,"Corrected pricing checked");
 assert.equal(saved.verified,false);
});

test("limits each local review audit trail to the latest 50 events",()=>{
 const storage=memoryStorage();
 const item={code:"catalog-review",nodeId:"vendor-history-limit",title:"Vendor evidence"};
 for(let i=0;i<55;i++){
  O.recordReviewDecision(item,{decision:i%2?"reviewed":"needs-correction",note:"event "+i},storage,new Date(Date.UTC(2026,11,4,0,0,i)).toISOString());
 }
 const saved=O.readReviewDecisions(storage)[O.reviewItemKey(item)];
 assert.equal(saved.history.length,50);
 assert.equal(saved.history[0].note,"event 5");
 assert.equal(saved.history.at(-1).note,"event 54");
});


test("turns scheduled monitor changes into named human review queue items",()=>{
 const queue=O.buildReviewQueue({changes:[{
  changed:true,url:"https://vendor.example/pricing",nodeId:"vendor-a",
  title:"Vendor A · Official pricing source changed",
  detail:"Scheduled source monitor detected a change. Human review required."
 }]});
 assert.equal(queue.items.length,1);
 assert.equal(queue.items[0].title,"Vendor A · Official pricing source changed");
 assert.equal(queue.items[0].sourceUrl,"https://vendor.example/pricing");
 assert.equal(queue.items[0].verified,false);
});


test("preserves source URLs on scheduled retrieval failure review alerts",()=>{
 const queue=O.buildReviewQueue({alerts:[{
  code:"source-fetch-failed",nodeId:"vendor-a",
  sourceUrl:"https://vendor.example/pricing",
  title:"Vendor A · Scheduled check failed",
  detail:"HTTP 403"
 }]});
 assert.equal(queue.items[0].sourceUrl,"https://vendor.example/pricing");
 assert.equal(queue.items[0].verified,false);
});


test("requires an audit note when dismissing a review item and keeps it unverified",()=>{
 const storage=memoryStorage();
 const item={code:"catalog-review",nodeId:"vendor-dismiss",title:"Vendor evidence"};
 assert.throws(()=>O.recordReviewDecision(item,{decision:"dismissed"},storage,"2026-12-04T07:00:00Z"),/note/i);
 const result=O.recordReviewDecision(item,{decision:"dismissed",note:"Not applicable: source is a duplicate."},storage,"2026-12-04T07:01:00Z");
 assert.equal(result.decision,"dismissed");
 assert.equal(result.note,"Not applicable: source is a duplicate.");
 assert.equal(result.verified,false);
 assert.equal(O.readReviewDecisions(storage)[result.key].decision,"dismissed");
 assert.equal(O.readReviewDecisions(storage)[result.key].verified,false);
});
