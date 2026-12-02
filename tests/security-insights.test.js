"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const S=require("../features/security-insights.js");
test("scores only explicit yes answers and keeps unknown separate",()=>{
 const r=S.assess([{id:"mfa",weight:3},{id:"backup",weight:2},{id:"dpa",weight:1}],{mfa:"yes",backup:"unknown",dpa:"no"});
 assert.equal(r.score,50);assert.equal(r.answered,2);assert.equal(r.unknown,1);
});
test("returns no assurance claim when no controls were answered",()=>{
 const r=S.assess([{id:"a",weight:1}],{});
 assert.equal(r.score,null);assert.equal(r.level,"Not assessed");
});
test("rejects malformed control weights and answer values",()=>{
 assert.throws(()=>S.assess([{id:"a",weight:-1}],{a:"yes"}),/weight/i);
 assert.throws(()=>S.assess([{id:"a",weight:1}],{a:"maybe"}),/answer/i);
});
test("prioritizes unanswered and failed high-weight controls",()=>{
 const r=S.assess([{id:"mfa",weight:5},{id:"policy",weight:2}],{mfa:"no",policy:"unknown"});
 assert.equal(r.priority[0].id,"mfa");
});
