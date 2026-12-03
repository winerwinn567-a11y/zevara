"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const page=fs.readFileSync(path.join(__dirname,"..","decision-tools","index.html"),"utf8");
const engine=fs.readFileSync(path.join(__dirname,"..","features","decision-tools.js"),"utf8");

test("Switching Cost Analyzer captures transition costs often missed by a basic estimate",()=>{
 for(const id of ["dataTransfer","contractExit","overlap","migration","training","downtime","other"]) assert.ok(page.includes('id="'+id+'"'),"Missing cost input: "+id);
});

test("Switching Cost Analyzer compares current and replacement monthly costs",()=>{
 assert.ok(page.includes('id="currentMonthlyCost"'));
 assert.ok(page.includes('id="replacementMonthlyCost"'));
 assert.match(page,/Estimated monthly savings/);
 assert.match(page,/Estimated monthly cost increase/);
});

test("switching result displays a conditional payback statement and user-entered estimate disclaimer",()=>{
 assert.match(page,/paybackStatus/);
 assert.match(engine,/does not guarantee future savings/i);
 assert.match(page,/currency code \(3 letters\)/i);
});
