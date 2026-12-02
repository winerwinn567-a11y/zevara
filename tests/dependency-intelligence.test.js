const test=require("node:test");
const assert=require("node:assert/strict");
const {normalizeGraph,analyzeOutage,analyzeGraph}=require("../features/dependency-intelligence.js");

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
  assert.equal(result.blastRadiusScore,92);\n  assert.match(result.scoreMethod,/36 points per direct dependent/);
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
