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
 assert.match(page,/page-text changes and retrieval failures—not confirmed price changes/i);
 assert.match(page,/does not identify which changed or certify a price/i);
});

test("Price Observatory provides JSON backup export and restore with a bounded file size",()=>{
 assert.match(page,/id="po-export"/);
 assert.match(page,/id="po-import"/);
 assert.match(page,/accept="application\/json,\.json"/);
 assert.match(page,/file\.size>2\*1024\*1024/);
 assert.match(page,/api\.importBackup/);
});

test("Price Observatory exposes same-plan dated history with unverified evidence labels",()=>{
 assert.match(page,/id="po-history-select"/);
 assert.match(page,/id="po-history"/);
 assert.match(page,/api\.getPriceHistory/);
 assert.match(page,/History only compares the same vendor/);
 assert.match(page,/Evidence<\/th>/);
});

test("Price Observatory provides a user-confirmed delete action for one selected quote",()=>{
 assert.match(page,/id="po-delete"/);
 assert.match(page,/window\.confirm\(/);
 assert.match(page,/rows\.splice\(Number\(selected\),1\)/);
});

test("storage corruption and browser quota errors are surfaced without silently replacing saved quote data",()=>{
 assert.match(page,/let storageReadError=null/);
 assert.match(page,/Saved quote data is not a valid list/);
 assert.match(page,/Saved data could not be read safely/);
 assert.match(page,/Browser storage could not save these quotes/);
 assert.match(page,/catch\(error\)\{\$\("po-message"\)\.textContent=error\.message;\}/);
});

test("corrupt local quote storage blocks comparison, history, and empty backup export",()=>{
 assert.match(page,/Saved data unavailable/);
 assert.match(page,/No empty backup was created/);
 assert.match(page,/history is unavailable until it is recovered/);
 assert.match(page,/Comparison unavailable: saved quote data could not be read/);
});

test("comparison UI offers exact commercial-group selection rather than auto-picking a majority",()=>{
 assert.match(page,/id="po-group-filter"/);
 assert.match(page,/api\.compareQuotes\(rows\)/);
 assert.match(page,/Choose the exact comparison group above before comparing/);
 assert.match(page,/api\.compareQuotes\(load\(\),\$\("po-group-filter"\)\.value\|\|undefined\)/);
});

test("helper copy explains that multiple pricing groups require deliberate selection",()=>{
 assert.match(page,/Use the comparison-group selector when more than one commercial group is saved/);
 assert.doesNotMatch(page,/compare the largest like-for-like group/);
});

test("Price Observatory HTML rendering uses a shared escaper that encodes apostrophes in quoted links",()=>{
 assert.match(page,/const esc=api\.escapeHtml/);
 assert.match(page,/esc\(q\.sourceUrl\)/);
 assert.match(page,/esc\(safeLink\(x\.url\)\)/);
});
