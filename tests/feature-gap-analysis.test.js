"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {analyzeFeatureGap}=require("../features/gap-analysis.js");

test("splits catalog-listed strengths into shared and one-sided items",()=>{
 const result=analyzeFeatureGap(
  {slug:"alpha",name:"Alpha",pros:["Automation","API","Automation"],cons:["Limited reports"]},
  {slug:"beta",name:"Beta",pros:["API","Templates"],cons:["No mobile app"]}
 );
 assert.deepEqual(result.sharedStrengths,["API"]);
 assert.deepEqual(result.onlyFirst,["Automation"]);
 assert.deepEqual(result.onlySecond,["Templates"]);
 assert.deepEqual(result.firstLimitations,["Limited reports"]);
 assert.deepEqual(result.secondLimitations,["No mobile app"]);
});

test("rejects missing or identical products",()=>{
 assert.throws(()=>analyzeFeatureGap(null,{slug:"b"}),/Choose two/);
 assert.throws(()=>analyzeFeatureGap({slug:"a"},{slug:"a"}),/different products/);
});

test("treats absent catalog lists as empty rather than verified gaps",()=>{
 const result=analyzeFeatureGap({slug:"a",name:"A"},{slug:"b",name:"B"});
 assert.deepEqual(result.sharedStrengths,[]);
 assert.deepEqual(result.onlyFirst,[]);
 assert.deepEqual(result.onlySecond,[]);
 assert.equal(result.evidenceNote.includes("not listed"),true);
});
