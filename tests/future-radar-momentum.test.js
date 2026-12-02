const test=require("node:test");
const assert=require("node:assert/strict");
const {summarizeMomentum}=require("../features/market-trend-radar.js");

const rows=[
 {category:"CRM",signalType:"pricing",observedOn:"2026-12-01"},
 {category:"CRM",signalType:"product",observedOn:"2026-11-20"},
 {category:"CRM",signalType:"pricing",observedOn:"2026-11-10"},
 {category:"CRM",signalType:"product",observedOn:"2026-10-20"},
 {category:"Analytics",signalType:"product",observedOn:"2026-10-15"},
 {category:"Automation",signalType:"funding",observedOn:"2026-11-30"},
 {category:"Unknown date",signalType:"other",observedOn:"not-a-date"}
];

test("compares recent category signal activity with the immediately preceding equal window",()=>{
 const result=summarizeMomentum(rows,{today:"2026-12-03",windowDays:30});
 const crm=result.categories.find(x=>x.category==="CRM");
 assert.equal(crm.currentCount,3);
 assert.equal(crm.previousCount,1);
 assert.equal(crm.change,2);
 assert.equal(crm.direction,"rising");
 assert.equal(result.windowDays,30);
});

test("labels newly observed and cooling categories without calling them forecasts",()=>{
 const result=summarizeMomentum(rows,{today:"2026-12-03",windowDays:30});
 assert.equal(result.categories.find(x=>x.category==="Automation").direction,"newly-observed");
 assert.equal(result.categories.find(x=>x.category==="Analytics").direction,"cooling");
 assert.match(result.methodology,/not a forecast/i);
});

test("does not mutate source records and ignores malformed observation dates",()=>{
 const before=JSON.stringify(rows);
 const result=summarizeMomentum(rows,{today:"2026-12-03",windowDays:30});
 assert.equal(result.categories.some(x=>x.category==="Unknown date"),false);
 assert.equal(JSON.stringify(rows),before);
});

test("validates the analysis date and a bounded integer comparison window",()=>{
 assert.throws(()=>summarizeMomentum(rows,{today:"2026-02-30",windowDays:30}),/today/i);
 assert.throws(()=>summarizeMomentum(rows,{today:"2026-12-03",windowDays:0}),/window/i);
 assert.throws(()=>summarizeMomentum(rows,{today:"2026-12-03",windowDays:400}),/window/i);
 assert.throws(()=>summarizeMomentum(rows,{today:"2026-12-03",windowDays:1.5}),/window/i);
});
