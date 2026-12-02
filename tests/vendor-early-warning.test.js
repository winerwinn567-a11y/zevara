const test=require("node:test");
const assert=require("node:assert/strict");
const {assessVendorSignal,filterSignals}=require("../features/vendor-early-warning.js");

const signal={vendor:"Acme",title:"API v1 retirement",category:"API",effectiveDate:"2027-03-01",sourceUrl:"https://acme.example/changelog",evidenceStatus:"vendor-confirmed",severity:"high",affectedUsers:80,workaround:"Move integrations to API v2",notes:"Existing automation may stop working."};

test("scores a confirmed high-severity change with broad exposure as urgent",()=>{
 const result=assessVendorSignal(signal);
 assert.equal(result.evidenceStatus,"vendor-confirmed");
 assert.equal(result.riskBand,"critical");
 assert.equal(result.recommendedAction,"Act now");
 assert.ok(result.score>=80);
});

test("reduces confidence-weighted urgency for unverified reports",()=>{
 const confirmed=assessVendorSignal(signal),unverified=assessVendorSignal({...signal,evidenceStatus:"unverified"});
 assert.ok(unverified.score<confirmed.score);
 assert.equal(unverified.riskBand,"unverified");
 assert.equal(unverified.recommendedAction,"Verify evidence");
});

test("uses proximity to effective date to raise urgency",()=>{
 const moderate={...signal,severity:"medium",affectedUsers:20};
 const distant=assessVendorSignal({...moderate,effectiveDate:"2028-12-01"},{today:"2026-12-03"});
 const soon=assessVendorSignal({...moderate,effectiveDate:"2026-12-10"},{today:"2026-12-03"});
 assert.ok(soon.score>distant.score);
});

test("validates source, dates, severity and bounded exposure",()=>{
 assert.throws(()=>assessVendorSignal({...signal,sourceUrl:"http://acme.example"}),/HTTPS/i);
 assert.throws(()=>assessVendorSignal({...signal,effectiveDate:"2027-02-30"}),/date/i);
 assert.throws(()=>assessVendorSignal({...signal,severity:"extreme"}),/severity/i);
 assert.throws(()=>assessVendorSignal({...signal,affectedUsers:1000001}),/affected users/i);
});

test("filters and ranks alerts without mutating the source records",()=>{
 const rows=[signal,{...signal,title:"Minor UI update",category:"Product",severity:"low",evidenceStatus:"vendor-confirmed",affectedUsers:2,workaround:"No action required"}];
 const result=filterSignals(rows,{query:"API"});
 assert.equal(result.length,1);
 assert.equal(result[0].title,signal.title);
 assert.equal(rows.length,2);
});

test("rejects missing vendor and source attribution",()=>{
 assert.throws(()=>assessVendorSignal({...signal,vendor:" "}),/vendor/i);
 assert.throws(()=>assessVendorSignal({...signal,sourceUrl:""}),/source/i);
});
