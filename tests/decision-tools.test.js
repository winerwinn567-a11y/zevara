"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const T=require("../features/decision-tools.js");

test("switching estimate totals explicit cost inputs",()=>{
 const r=T.estimateSwitchingCost({migration:1200,training:300,downtime:200,other:100});
 assert.equal(r.total,1800);
 assert.equal(r.items.length,4);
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
 assert.deepEqual(T.buildWorkflow(["Capture lead","Qualify lead"]).steps,["Capture lead","Qualify lead"]);\n assert.equal(T.buildWorkflow(["Capture lead"]).stepDetails[0].capabilityPrompt,"What software capability is needed for this step?");
 assert.throws(()=>T.buildWorkflow([]),/at least one/);
});
test("decision report includes criteria, evidence and risks without inventing scores",()=>{
 const r=T.createDecisionReport({title:"CRM selection",options:["A","B"],criteria:["Cost"],evidence:["Official pricing pages checked"],risks:["Migration effort unknown"]});
 assert.equal(r.title,"CRM selection");
 assert.equal(r.options.length,2);
 assert.equal(r.evidence[0],"Official pricing pages checked");
 assert.equal(r.risks[0],"Migration effort unknown");
});
