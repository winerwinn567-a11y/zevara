const test=require("node:test");
const assert=require("node:assert/strict");
const {buildEvidenceGraph}=require("../features/evidence-graph.js");
const base={
 claims:[
  {id:"c1",text:"Plan includes 10 seats",subject:"Product A",status:"not-reviewed"},
  {id:"c2",text:"Data export is available",subject:"Product A",status:"manually-supported"}
 ],
 sources:[
  {id:"s1",title:"Official pricing page",url:"https://vendor.example/pricing",type:"official",checkedAt:"2026-11-20"},
  {id:"s2",title:"Independent review",url:"https://review.example/product",type:"independent",checkedAt:"2026-11-25"}
 ],
 links:[
  {claimId:"c1",sourceId:"s1",relation:"supports",note:"Pricing table lists the seat limit."},
  {claimId:"c1",sourceId:"s2",relation:"contradicts",note:"Review says limit differs."},
  {claimId:"c2",sourceId:"s1",relation:"context",note:"Export docs are linked from pricing."}
 ]
};

test("builds connected claim-source graph and exposes conflicting evidence",()=>{
 const g=buildEvidenceGraph(base,{today:"2026-12-03",staleAfterDays:90});
 assert.equal(g.metrics.claims,2);
 assert.equal(g.metrics.sources,2);
 assert.equal(g.metrics.linkedClaims,2);
 assert.equal(g.metrics.orphanClaims,0);
 assert.equal(g.metrics.conflicts,1);
 assert.equal(g.claims[0].evidence.length,2);
 assert.equal(g.claims[0].evidence[0].relation,"supports");
 assert.equal(g.claims[0].evidence[1].relation,"contradicts");
});

test("flags orphan claims, unused sources, and stale source checks",()=>{
 const input={claims:[{id:"c1",text:"Unlinked claim",status:"not-reviewed"}],sources:[{id:"s1",title:"Old source",url:"https://old.example",type:"news",checkedAt:"2025-01-01"}],links:[]};
 const g=buildEvidenceGraph(input,{today:"2026-12-03",staleAfterDays:90});
 assert.equal(g.metrics.orphanClaims,1);
 assert.equal(g.metrics.unusedSources,1);
 assert.equal(g.metrics.staleSources,1);
 assert.ok(g.alerts.some(a=>a.code==="orphan-claim"));
 assert.ok(g.alerts.some(a=>a.code==="stale-source"));
});

test("does not turn manual review labels into automated truth or confidence scores",()=>{
 const g=buildEvidenceGraph(base,{today:"2026-12-03"});
 assert.equal(g.claims[1].status,"manually-supported");
 assert.equal(g.claims[1].verified,false);
 assert.equal(g.claims[1].truthScore,null);
 assert.match(g.methodology,/does not determine whether a claim is true/i);
});

test("rejects invalid records, unsupported relations, unsafe URLs, and dangling links",()=>{
 assert.throws(()=>buildEvidenceGraph({claims:[{id:"",text:"Claim"}],sources:[],links:[]}),/claim ID/i);
 assert.throws(()=>buildEvidenceGraph({claims:[],sources:[{id:"s",title:"Source",url:"http://bad.example",type:"official"}],links:[]}),/HTTPS/i);
 assert.throws(()=>buildEvidenceGraph({claims:[],sources:[],links:[{claimId:"missing",sourceId:"missing",relation:"supports"}]}),/does not exist/i);
 assert.throws(()=>buildEvidenceGraph({claims:[{id:"c",text:"Claim"}],sources:[{id:"s",title:"Source",url:"https://example.com",type:"official"}],links:[{claimId:"c",sourceId:"s",relation:"proves"}]}),/relation/i);
});

test("requires unique node IDs and caps graph size",()=>{
 assert.throws(()=>buildEvidenceGraph({claims:[{id:"c",text:"A"},{id:"c",text:"B"}],sources:[],links:[]}),/unique/i);
 assert.throws(()=>buildEvidenceGraph({claims:Array.from({length:101},(_,i)=>({id:"c"+i,text:"Claim "+i})),sources:[],links:[]}),/up to 100 claims/i);
});

test("does not mutate source graph input",()=>{
 const input=JSON.parse(JSON.stringify(base)),before=JSON.stringify(input);
 buildEvidenceGraph(input,{today:"2026-12-03"});
 assert.equal(JSON.stringify(input),before);
});
