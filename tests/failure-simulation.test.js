const test=require("node:test");
const assert=require("node:assert/strict");
const {simulateFailureScenarios}=require("../features/decision-digital-twin.js");

const scenarios=[
  {id:"outage",name:"Service outage",likelihoodPct:20,impactCost:10000,mitigationEffectivenessPct:50},
  {id:"migration",name:"Migration delay",likelihoodPct:10,impactCost:20000,mitigationEffectivenessPct:25}
];

test("calculates user-entered gross and residual exposure after mitigation",()=>{
  const result=simulateFailureScenarios({scenarios});
  const outage=result.scenarios.find(item=>item.id==="outage");
  assert.equal(outage.grossExposure,2000);
  assert.equal(outage.residualImpactCost,5000);
  assert.equal(outage.residualExposure,1000);
  assert.equal(result.totalGrossExposure,4000);
  assert.equal(result.totalResidualExposure,2500);
});

test("ranks scenarios by residual exposure without mutating inputs",()=>{
  const before=JSON.stringify(scenarios);
  const result=simulateFailureScenarios({scenarios});
  assert.equal(result.scenarios[0].id,"migration");
  assert.equal(JSON.stringify(scenarios),before);
});

test("handles zero likelihood and complete mitigation without inventing exposure",()=>{
  const result=simulateFailureScenarios({scenarios:[
    {name:"No likelihood",likelihoodPct:0,impactCost:1000,mitigationEffectivenessPct:0},
    {name:"Fully mitigated",likelihoodPct:100,impactCost:1000,mitigationEffectivenessPct:100}
  ]});
  assert.equal(result.scenarios.find(item=>item.name==="No likelihood").grossExposure,0);
  assert.equal(result.totalGrossExposure,1000);
  assert.equal(result.totalResidualExposure,0);
});

test("requires one to twelve named scenarios and bounded numeric assumptions",()=>{
  assert.throws(()=>simulateFailureScenarios({scenarios:[]}),/one to twelve/i);
  assert.throws(()=>simulateFailureScenarios({scenarios:Array.from({length:13},(_,i)=>({name:"Risk "+i,likelihoodPct:1,impactCost:1}))}),/one to twelve/i);
  assert.throws(()=>simulateFailureScenarios({scenarios:[{name:" ",likelihoodPct:20,impactCost:100}]}),/name/i);
  assert.throws(()=>simulateFailureScenarios({scenarios:[{name:"Risk",likelihoodPct:101,impactCost:100}]}),/likelihood/i);
  assert.throws(()=>simulateFailureScenarios({scenarios:[{name:"Risk",likelihoodPct:20,impactCost:-1}]}),/impact cost/i);
  assert.throws(()=>simulateFailureScenarios({scenarios:[{name:"Risk",likelihoodPct:20,impactCost:100,mitigationEffectivenessPct:101}]}),/mitigation effectiveness/i);
});
