const test=require("node:test");const assert=require("node:assert/strict");const radar=require("../features/market-trend-radar.js");
test("validates dated market signals and HTTPS evidence",()=>{const item=radar.validateSignal({category:"CRM",signal:"Several vendors are adding AI assistants",signalType:"product",observedOn:"2026-12-01",sourceUrl:"https://vendor.example/news",confidence:"medium",notes:"Vendor announcement"});assert.equal(item.category,"CRM");assert.equal(item.reviewStatus,"User-recorded signal — not independently verified");});
test("rejects non-HTTPS and missing source URLs",()=>{assert.throws(()=>radar.validateSignal({category:"CRM",signal:"Signal",signalType:"pricing",observedOn:"2026-12-01",sourceUrl:"http://example.com",confidence:"low"}),/HTTPS/);});
test("rejects impossible dates and unsupported signal types",()=>{assert.throws(()=>radar.validateSignal({category:"CRM",signal:"Signal",signalType:"other",observedOn:"2026-02-30",sourceUrl:"https://example.com",confidence:"low"}),/date|type/i);});
test("filters by category and signal type without inventing trends",()=>{const data=[{category:"CRM",signalType:"pricing"},{category:"Project Management",signalType:"product"}];assert.deepEqual(radar.filterSignals(data,{category:"CRM",signalType:"pricing"}),[data[0]]);});
test("CSV escapes cells and includes manual-review disclaimer",()=>{const csv=radar.toCsv([{category:"CRM, sales",signal:"Plan changed",signalType:"pricing",observedOn:"2026-12-01",sourceUrl:"https://example.com",confidence:"low",reviewStatus:"User-recorded signal — not independently verified"}]);assert.match(csv,/\"CRM, sales\"/);assert.match(csv,/not independently verified/i);});

test("Future Radar exposes dated momentum comparisons with a clear non-forecast disclaimer",()=>{
 const fs=require("node:fs"),path=require("node:path");
 const page=fs.readFileSync(path.join(__dirname,"../market-trend-radar/index.html"),"utf8");
 assert.match(page,/<h1>Future Radar/i);
 assert.ok(page.includes('id="momentum-summary"'));
 assert.match(page,/not a forecast/i);
 assert.match(page,/previous 30-day period/i);
 const hub=fs.readFileSync(path.join(__dirname,"../features/index.html"),"utf8");
 assert.match(hub,/\["market-trend-radar","Pricing & Market Intelligence","Future Radar"/);
});
