(function(root){
"use strict";
const EXPORT_STATES=["confirmed","unknown","manual-confirmed"];
const INTEGRATION_STATES=["confirmed","needs-review","unknown"];
const FORMATS=["CSV","JSON","XML","XLSX","PDF","API","Database dump","Proprietary","Unknown","Other"];
function dateValue(value,label){
 const s=String(value||"").trim();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw new Error("Enter a valid "+label+" date.");
 const d=new Date(s+"T00:00:00Z");
 if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==s)throw new Error("Enter a valid "+label+" date.");
 return s;
}
function httpsOrNull(value,label){
 if(!value)return null;
 let u;try{u=new URL(String(value));}catch(e){throw new Error(label+" must be an HTTPS URL.");}
 if(u.protocol!=="https:")throw new Error(label+" must be an HTTPS URL.");
 return u.href;
}
function buildMigrationPlan(input,options){
 const x=input||{},o=options||{};
 const currentVendor=String(x.currentVendor||"").trim(),targetVendor=String(x.targetVendor||"").trim();
 if(!currentVendor)throw new Error("Current vendor is required.");
 if(!targetVendor)throw new Error("Target vendor is required.");
 if(currentVendor.toLowerCase()===targetVendor.toLowerCase())throw new Error("Choose a different target vendor.");
 if(!Array.isArray(x.assets)||x.assets.length===0||x.assets.length>40)throw new Error("Add at least one data asset (up to 40).");
 if(!Array.isArray(x.integrations||[])||(x.integrations||[]).length>60)throw new Error("Integrations must be a list of up to 60 items.");
 const assets=x.assets.map((a,i)=>{
  const name=String(a&&a.name||"").trim();
  if(!name)throw new Error("Every data asset needs a name.");
  const exportStatus=String(a.exportStatus||"unknown");
  if(!EXPORT_STATES.includes(exportStatus))throw new Error("Choose a valid export status for "+name+".");
  const format=String(a.format||"Unknown").trim();
  if(!FORMATS.includes(format))throw new Error("Choose a valid data format for "+name+".");
  const evidenceUrl=httpsOrNull(a.evidenceUrl,"Evidence URL for "+name);
  if(exportStatus==="confirmed"&&!evidenceUrl)throw new Error("Confirmed export capability for "+name+" requires an HTTPS evidence URL.");
  return {name,format,exportStatus,evidenceUrl,volume:String(a.volume||"Not provided").trim().slice(0,120),priority:String(a.priority||"normal").trim().toLowerCase()==="critical"?"critical":"normal"};
 });
 const integrations=(x.integrations||[]).map((v)=>{
  const name=String(v&&v.name||"").trim(),connectedSystem=String(v&&v.connectedSystem||"").trim(),status=String(v&&v.status||"unknown");
  if(!name||!connectedSystem)throw new Error("Each integration needs a name and connected system.");
  if(!INTEGRATION_STATES.includes(status))throw new Error("Choose a valid integration status.");
  return {name,connectedSystem,status};
 });
 const c=x.constraints||{},downtimeHours=Number(c.downtimeHours??0),rollbackWindowHours=Number(c.rollbackWindowHours??0);
 if(!Number.isFinite(downtimeHours)||downtimeHours<0||downtimeHours>720)throw new Error("Downtime must be between 0 and 720 hours.");
 if(!Number.isFinite(rollbackWindowHours)||rollbackWindowHours<0||rollbackWindowHours>720)throw new Error("Rollback window must be between 0 and 720 hours.");
 const today=dateValue(o.today||new Date().toISOString().slice(0,10),"today");
 const deadlineDate=c.deadlineDate?dateValue(c.deadlineDate,"deadline"):"";
 const unknownAssets=assets.filter(a=>a.exportStatus==="unknown").length;
 const unverifiedAssets=assets.filter(a=>a.exportStatus!=="confirmed").length;
 const unknownIntegrations=integrations.filter(v=>v.status!=="confirmed").length;
 const proprietaryAssets=assets.filter(a=>["Proprietary","Unknown","Other"].includes(a.format)).length;
 const evidenceAssets=assets.filter(a=>a.evidenceUrl).length;
 const riskFlags=[];
 assets.forEach(a=>{
  if(a.exportStatus==="unknown")riskFlags.push({severity:a.priority==="critical"?"high":"medium",title:a.name+" export path is unknown",detail:"Confirm whether the vendor can export this asset, in which format, and with what limits before scheduling cutover."});
  else if(a.exportStatus==="manual-confirmed")riskFlags.push({severity:"medium",title:a.name+" relies on a manual confirmation",detail:"Retain the vendor response or export sample and test a complete restore before migration."});
  if(["Proprietary","Unknown","Other"].includes(a.format))riskFlags.push({severity:"medium",title:a.name+" format may create portability work",detail:"Inspect the actual export file and map fields, attachments, metadata, and relationships."});
 });
 integrations.forEach(v=>{if(v.status!=="confirmed")riskFlags.push({severity:"medium",title:v.name+" integration needs validation",detail:"Recreate credentials and connection settings in the target environment, then test data flow with the connected system: "+v.connectedSystem+"."});});
 if(downtimeHours===0)riskFlags.push({severity:"medium",title:"Zero downtime allowance",detail:"A zero-hour window requires a tested parallel-run or synchronization approach; feasibility is not established by this plan."});
 const score=Math.min(100,Math.max(0,unknownAssets*18+unverifiedAssets*8+unknownIntegrations*7+proprietaryAssets*8+(assets.length?Math.round((assets.length-evidenceAssets)/assets.length*12):0)+(downtimeHours===0?8:0)));
 const confidence=unknownAssets===0&&unverifiedAssets===0&&unknownIntegrations===0&&evidenceAssets===assets.length?"strong":"partial";
 const stages=[
  {id:"inventory",title:"1. Inventory and ownership",tasks:["Confirm data owners, systems of record, retention duties, and access permissions.","List records, files, attachments, metadata, automations, and audit history.","Record baseline counts and representative samples before export."]},
  {id:"portability",title:"2. Prove data portability",tasks:["Obtain written vendor confirmation for each export path and any limits or fees.","Export a small sample; inspect encoding, fields, relationships, attachments, and timestamps.","Document API rate limits, pagination, retention, and deletion requirements where applicable."]},
  {id:"target",title:"3. Prepare the target",tasks:["Map source fields to target fields and document transformations.","Rebuild users, roles, permissions, integrations, and automations.","Test imports in a non-production workspace and reconcile record counts."]},
  {id:"cutover",title:"4. Controlled cutover",tasks:["Freeze or synchronize writes according to the tested runbook.","Run final export/import and reconcile records, files, permissions, and workflows.","Obtain owner sign-off before switching users and integrations."]},
  {id:"rollback",title:"5. Validate and preserve rollback",tasks:["Keep the source environment and verified backup available through the agreed rollback window.","Test critical workflows, access controls, notifications, and downstream integrations.","Define rollback triggers, decision owner, restoration steps, and the point after which rollback is no longer safe."]}
 ];
 const daysRemaining=deadlineDate?Math.ceil((Date.parse(deadlineDate+"T00:00:00Z")-Date.parse(today+"T00:00:00Z"))/86400000):null;
 return {currentVendor,targetVendor,assets,integrations,constraints:{downtimeHours,rollbackWindowHours,deadlineDate},portability:{totalAssets:assets.length,confirmedAssets:assets.length-unverifiedAssets,unknownAssets,unverifiedAssets,evidenceAssets},integrationReview:{total:integrations.length,needsReview:unknownIntegrations},lockInRiskScore:score,lockInRiskBand:score>=65?"high":score>=30?"medium":"lower",confidence,daysRemaining,risks:riskFlags,stages,methodology:"This is a planning aid based only on information entered by the user. It does not verify vendor export, API, deletion, or import capabilities. A confirmed status requires a user-supplied HTTPS evidence URL; independently test exports and imports with the vendors before committing to a migration."};
}
const api={EXPORT_STATES,INTEGRATION_STATES,FORMATS,buildMigrationPlan};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.BENITEZHMigrationIntelligence=api;
})(typeof globalThis!=="undefined"?globalThis:this);
