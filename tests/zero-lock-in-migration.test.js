const test=require("node:test");
const assert=require("node:assert/strict");
const {buildMigrationPlan}=require("../features/zero-lock-in-migration.js");

const base={
 currentVendor:"CurrentCRM",
 targetVendor:"NextCRM",
 assets:[
  {name:"Contacts",format:"CSV",exportStatus:"confirmed",evidenceUrl:"https://current.example/export",volume:"12,000 records"},
  {name:"Email templates",format:"Unknown",exportStatus:"unknown",evidenceUrl:""}
 ],
 integrations:[
  {name:"Billing sync",connectedSystem:"Stripe",status:"needs-review"},
  {name:"Lead routing",connectedSystem:"Make",status:"confirmed"}
 ],
 constraints:{downtimeHours:4,rollbackWindowHours:48,deadlineDate:"2027-02-01"}
};

test("creates staged migration plan and flags unknown portability evidence",()=>{
 const result=buildMigrationPlan(base,{today:"2026-12-03"});
 assert.equal(result.currentVendor,"CurrentCRM");
 assert.equal(result.targetVendor,"NextCRM");
 assert.equal(result.assets.length,2);
 assert.equal(result.portability.unknownAssets,1);
 assert.ok(result.risks.some(x=>/Email templates/.test(x.title)));
 assert.ok(result.stages.some(x=>x.id==="rollback"));
 assert.equal(result.confidence,"partial");
});

test("reduces lock-in risk when every asset has confirmed export evidence and integrations are reviewed",()=>{
 const complete={...base,assets:base.assets.map(x=>({...x,format:"CSV",exportStatus:"confirmed",evidenceUrl:"https://current.example/export"})),integrations:base.integrations.map(x=>({...x,status:"confirmed"}))};
 const a=buildMigrationPlan(base,{today:"2026-12-03"});
 const b=buildMigrationPlan(complete,{today:"2026-12-03"});
 assert.ok(b.lockInRiskScore<a.lockInRiskScore);
 assert.equal(b.confidence,"strong");
});

test("does not claim vendor capabilities from missing evidence",()=>{
 const result=buildMigrationPlan({...base,assets:[{name:"Customer data",format:"",exportStatus:"unknown"}]},{today:"2026-12-03"});
 assert.equal(result.assets[0].exportStatus,"unknown");
 assert.equal(result.assets[0].evidenceUrl,null);
 assert.match(result.methodology,/does not verify/i);
});

test("validates vendor names, asset records, evidence URLs and migration constraints",()=>{
 assert.throws(()=>buildMigrationPlan({...base,currentVendor:" "}),/current vendor/i);
 assert.throws(()=>buildMigrationPlan({...base,assets:[]}),/at least one data asset/i);
 assert.throws(()=>buildMigrationPlan({...base,assets:[{name:"Contacts",format:"CSV",exportStatus:"confirmed",evidenceUrl:"http://bad.example"}]}),/HTTPS/i);
 assert.throws(()=>buildMigrationPlan({...base,constraints:{downtimeHours:-1}}),/downtime/i);
});

test("validates dates and integration review states",()=>{
 assert.throws(()=>buildMigrationPlan({...base,constraints:{deadlineDate:"2027-02-30"}},{today:"2026-12-03"}),/date/i);
 assert.throws(()=>buildMigrationPlan({...base,integrations:[{name:"Sync",connectedSystem:"CRM",status:"maybe"}]}),/integration status/i);
});

test("does not mutate submitted migration inventory",()=>{
 const input=JSON.parse(JSON.stringify(base));
 const before=JSON.stringify(input);
 buildMigrationPlan(input,{today:"2026-12-03"});
 assert.equal(JSON.stringify(input),before);
});
