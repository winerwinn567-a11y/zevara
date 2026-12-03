const test=require("node:test");
const assert=require("node:assert/strict");
const {normalizeGraph,analyzeOutage,analyzeGraph,buildRecoveryPlan}=require("../features/dependency-intelligence.js");

test("normalizes nodes and directed dependency edges",()=>{
  const graph=normalizeGraph({nodes:[{id:"crm",name:"CRM",criticality:4},{id:"mail",name:"Email",criticality:3}],edges:[{from:"crm",to:"mail"}]});
  assert.equal(graph.nodes.length,2);
  assert.deepEqual(graph.edges,[{from:"crm",to:"mail"}]);
});

test("rejects duplicate node IDs, unknown endpoints, and self-dependencies",()=>{
  assert.throws(()=>normalizeGraph({nodes:[{id:"a",name:"A"},{id:"a",name:"Again"}],edges:[]}),/duplicate/i);
  assert.throws(()=>normalizeGraph({nodes:[{id:"a",name:"A"}],edges:[{from:"a",to:"missing"}]}),/unknown/i);
  assert.throws(()=>normalizeGraph({nodes:[{id:"a",name:"A"}],edges:[{from:"a",to:"a"}]}),/itself|self/i);
});

test("calculates multi-hop outage impact through reverse dependency paths",()=>{
  const graph=normalizeGraph({nodes:[{id:"store",name:"Store",criticality:5},{id:"pay",name:"Payments",criticality:4},{id:"crm",name:"CRM",criticality:2},{id:"mail",name:"Email",criticality:1}],edges:[{from:"pay",to:"store"},{from:"crm",to:"pay"},{from:"mail",to:"crm"}]});
  const result=analyzeOutage(graph,"store");
  assert.deepEqual(result.impacted.map(x=>x.id),["pay","crm","mail"]);
  assert.equal(result.totalImpacted,3);
  assert.equal(result.maxDepth,3);
});

test("reports direct dependents and a transparent blast-radius score",()=>{
  const graph=normalizeGraph({nodes:[{id:"core",name:"Core",criticality:5},{id:"a",name:"A",criticality:2},{id:"b",name:"B",criticality:3}],edges:[{from:"a",to:"core"},{from:"b",to:"core"}]});
  const result=analyzeOutage(graph,"core");
  assert.equal(result.directDependents,2);
  assert.equal(result.blastRadiusScore,92);
  assert.match(result.scoreMethod,/36 points per direct dependent/);
  assert.equal(result.riskBand,"critical");
});

test("detects dependency cycles without hiding valid graph analysis",()=>{
  const graph=normalizeGraph({nodes:[{id:"a",name:"A"},{id:"b",name:"B"},{id:"c",name:"C"}],edges:[{from:"a",to:"b"},{from:"b",to:"c"},{from:"c",to:"a"}]});
  assert.equal(analyzeGraph(graph).hasCycles,true);
});

test("identifies high fan-in dependencies as concentration risks",()=>{
  const graph=normalizeGraph({nodes:[{id:"core",name:"Core"},{id:"a",name:"A"},{id:"b",name:"B"},{id:"c",name:"C"}],edges:[{from:"a",to:"core"},{from:"b",to:"core"},{from:"c",to:"core"}]});
  assert.equal(analyzeGraph(graph).concentrationRisks[0].id,"core");
  assert.equal(analyzeGraph(graph).concentrationRisks[0].dependentCount,3);
});

test("builds a dependency-first recovery sequence with prerequisites",()=>{
 const graph=normalizeGraph({nodes:[
  {id:"store",name:"Storefront",criticality:5},
  {id:"pay",name:"Payments",criticality:4},
  {id:"identity",name:"Identity",criticality:5},
  {id:"crm",name:"CRM",criticality:3},
  {id:"mail",name:"Email",criticality:2}
 ],edges:[
  {from:"store",to:"pay"},{from:"store",to:"identity"},
  {from:"crm",to:"identity"},{from:"mail",to:"crm"}
 ]});
 const plan=buildRecoveryPlan(graph);
 assert.deepEqual(plan.sequence.map(item=>item.id),["identity","pay","store","crm","mail"]);
 assert.deepEqual(plan.sequence.find(item=>item.id==="store").prerequisiteIds,["pay","identity"]);
 assert.equal(plan.sequence.find(item=>item.id==="store").step,3);
 assert.equal(plan.unresolved.length,0);
 assert.equal(plan.cyclesDetected,false);
});
test("reports cycles and dependent systems blocked behind unresolved prerequisites",()=>{
 const graph=normalizeGraph({nodes:[
  {id:"a",name:"A"},{id:"b",name:"B"},{id:"c",name:"C"},{id:"d",name:"D"},{id:"free",name:"Independent"}
 ],edges:[{from:"a",to:"b"},{from:"b",to:"a"},{from:"c",to:"a"},{from:"d",to:"c"}]});
 const plan=buildRecoveryPlan(graph);
 assert.deepEqual(plan.sequence.map(item=>item.id),["free"]);
 assert.deepEqual(plan.unresolved.map(item=>item.id).sort(),["a","b","c","d"]);
 assert.equal(plan.cyclesDetected,true);
 assert.deepEqual(plan.unresolved.find(item=>item.id==="c").unresolvedPrerequisiteIds,["a"]);
});
test("rejects malformed dependency graphs before sequencing recovery",()=>{
 assert.throws(()=>buildRecoveryPlan(null),/graph/i);
 assert.throws(()=>buildRecoveryPlan({nodes:[],edges:[{from:"x",to:"y"}]}),/unknown/i);
});

test("dependency intelligence page exposes the recovery sequencer",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../dependency-intelligence/index.html"),"utf8");
 for(const id of ["recovery-plan","recovery-view"])assert.ok(page.includes('id="'+id+'"'),"missing "+id);
 assert.match(page,/buildRecoveryPlan/);
 assert.match(page,/dependencies first/);
});
