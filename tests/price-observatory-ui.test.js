"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const page=fs.readFileSync(require("node:path").join(__dirname,"../price-tracker/index.html"),"utf8");

test("Price Observatory loads its quote engine and keeps quote capture in the existing tracker page",()=>{
 assert.match(page,/features\/price-observatory\.js/);
 assert.match(page,/id="price-observatory"/);
 assert.match(page,/benitezh\.price-observatory\.quotes\.v1/);
});

test("Price Observatory surfaces Truth Observatory page changes without calling them price changes",()=>{
 assert.match(page,/truth-observatory-monitor\.json/);
 assert.match(page,/page-text changes—not confirmed price changes/i);
 assert.match(page,/does not identify which changed or certify a price/i);
});
