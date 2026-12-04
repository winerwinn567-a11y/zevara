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
