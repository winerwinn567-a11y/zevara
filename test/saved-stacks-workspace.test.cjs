"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const engine=require("../saved-stacks/workspace-engine.js");
const catalog=[
 {id:"notion",name:"Notion",category:"Productivity",price:10,logo:"N"},
 {id:"figma",name:"Figma",category:"Design",price:15,logo:"F"},
 {id:"linear",name:"Linear",category:"Project Management",price:8,logo:"L"}
];
test("creates a stack using the legacy Saved Stacks storage shape",()=>{
 const stack=engine.createStack(catalog,["notion","figma"],"Product launch","2026-12-01");
 assert.equal(stack.label,"Product launch");
 assert.deepEqual(stack.tools.map(t=>t.id),["notion","figma"]);
 assert.equal(stack.total,25);
 assert.equal(stack.savedAt,"2026-12-01");
});
test("rejects empty and duplicate tool selections",()=>{
 assert.throws(()=>engine.createStack(catalog,[],"Empty","today"),/at least one/i);
 assert.throws(()=>engine.createStack(catalog,["notion","notion"],"Duplicate","today"),/duplicate/i);
});
test("ignores unknown catalog ids rather than storing phantom tools",()=>{
 assert.throws(()=>engine.createStack(catalog,["notion","missing"],"Bad","today"),/not found/i);
});
test("calculates stack insights without treating missing prices as zero certainty",()=>{
 const result=engine.analyzeStack([{id:"a",price:10,category:"Productivity"},{id:"b",category:"Productivity"},{id:"c",price:20,category:"Design"}]);
 assert.equal(result.toolCount,3);
 assert.equal(result.knownMonthlyTotal,30);
 assert.equal(result.unpricedCount,1);
 assert.equal(result.categoryCount,2);
});
test("keeps a stack export free of affiliate ranking or fabricated scores",()=>{
 const result=engine.analyzeStack([{id:"a",price:12,affiliate:true,category:"CRM"}]);
 assert.equal(result.knownMonthlyTotal,12);
 assert.equal("score" in result,false);
});

test("workspace route shares the legacy local storage key and is reachable from the legacy view",()=>{
 const fs=require("node:fs");
 const path=require("node:path");
 const engine=fs.readFileSync(path.join(__dirname,"../saved-stacks/workspace-engine.js"),"utf8");
 const legacy=fs.readFileSync(path.join(__dirname,"../index.html"),"utf8");
 assert.match(engine,/zevara-decision-os-saved-stacks-v1/);
 assert.match(legacy,/<a href="\/saved-stacks\/"/);
});
