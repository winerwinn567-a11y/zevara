"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const T=require("../features/decision-tools.js");

test("switching estimate totals explicit cost inputs",()=>{
 const r=T.estimateSwitchingCost({migration:1200,training:300,downtime:200,other:100});
 assert.equal(r.total,1800);
 assert.equal(r.items.length,7);
});
test("switching estimate rejects negative or nonnumeric values",()=>{
 assert.throws(()=>T.estimateSwitchingCost({migration:-1}),/non-negative/);
 assert.throws(()=>T.estimateSwitchingCost({training:"abc"}),/valid number/);
});
test("plan recommendation uses only user-entered plan data and shows fit reasons",()=>{
 const r=T.recommendPlan({budget:100,required:["SSO","API"],plans:[
 {name:"Basic",monthly:40,features:["API"]},
 {name:"Pro",monthly:90,features:["API","SSO"]},
 {name:"Enterprise",monthly:180,features:["API","SSO"]}
 ]});
 assert.equal(r.recommended.name,"Pro");
 assert.deepEqual(r.missingFeatures,[]);
});
test("workflow builder preserves user steps and reports empty workflow",()=>{
 assert.deepEqual(T.buildWorkflow(["Capture lead","Qualify lead"]).steps,["Capture lead","Qualify lead"]);
 assert.equal(T.buildWorkflow(["Capture lead"]).stepDetails[0].capabilityPrompt,"What software capability is needed for this step?");
 assert.throws(()=>T.buildWorkflow([]),/at least one/);
});
test("decision report includes criteria, evidence and risks without inventing scores",()=>{
 const r=T.createDecisionReport({title:"CRM selection",options:["A","B"],criteria:["Cost"],evidence:["Official pricing pages checked"],risks:["Migration effort unknown"]});
 assert.equal(r.title,"CRM selection");
 assert.equal(r.options.length,2);
 assert.equal(r.evidence[0],"Official pricing pages checked");
 assert.equal(r.risks[0],"Migration effort unknown");
});


test("switching cost includes data transfer, contract exit and overlapping subscriptions",()=> {
 const r=T.estimateSwitchingCost({
  migration:1200,dataTransfer:300,training:300,downtime:200,
  contractExit:500,overlap:400,other:100,
  currentMonthlyCost:500,replacementMonthlyCost:300,currency:"USD"
 });
 assert.equal(r.total,3000);
 assert.equal(r.items.length,7);
 assert.equal(r.monthlySavings,200);
 assert.equal(r.paybackMonths,15);
 assert.equal(r.currency,"USD");
});

test("does not claim a payback period when replacement costs do not create savings",()=> {
 const r=T.estimateSwitchingCost({migration:1000,currentMonthlyCost:200,replacementMonthlyCost:250});
 assert.equal(r.monthlySavings,-50);
 assert.equal(r.paybackMonths,null);
 assert.equal(r.paybackStatus,"No positive monthly savings from the entered costs.");
});

test("requires a three-letter currency code for switching estimates",()=> {
 assert.throws(()=>T.estimateSwitchingCost({currency:"US"}),/three-letter currency/i);
 assert.throws(()=>T.estimateSwitchingCost({currency:"<script>"}),/three-letter currency/i);
});
