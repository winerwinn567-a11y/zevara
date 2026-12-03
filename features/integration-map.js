(function(root){
"use strict";
const TYPES=["native","api","third-party","manual","unknown"];
const STATUSES=["user-reported","source-linked","needs-check"];
const STATUS_LABELS={"user-reported":"User-reported — not independently verified","source-linked":"Source linked — not independently verified","needs-check":"Needs confirmation"};
function normalizeRecord(input){
 input=input||{};
 const source=String(input.source||"").trim(),target=String(input.target||"").trim(),type=String(input.type||"").trim(),status=String(input.status||"user-reported").trim();
 if(!source||!target||source.length>100||target.length>100)throw new Error("Enter both software names (up to 100 characters).");
 if(source.toLowerCase()===target.toLowerCase())throw new Error("Choose two different software products.");
 if(!TYPES.includes(type))throw new Error("Choose a valid connection type.");
 if(!STATUSES.includes(status))throw new Error("Choose a supported evidence status; verified status is not available.");
 const raw=String(input.sourceUrl||"").trim();let sourceUrl="";
 if(raw){let url;try{url=new URL(raw);}catch(_){throw new Error("Evidence URL must be a valid HTTPS URL.");}if(url.protocol!=="https:"||!url.hostname)throw new Error("Evidence URL must use HTTPS.");sourceUrl=url.href;}
 const notes=String(input.notes||"").trim();if(notes.length>1200)throw new Error("Notes must be 1,200 characters or fewer.");
 const checkedAt=String(input.checkedAt||"").trim();if(checkedAt&&!validDate(checkedAt))throw new Error("Evidence review date must be a valid calendar date in YYYY-MM-DD format.");
 return {id:input.id||("im-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8)),source,target,type,status,sourceUrl,notes,checkedAt,evidenceStatus:STATUS_LABELS[status],verified:false,createdAt:new Date().toISOString()};
}
function validDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+"T00:00:00Z");return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value;}
function classifyEvidenceReview(checkedAt,now,maxAgeDays){
 now=now instanceof Date?now:new Date(now||Date.now());maxAgeDays=maxAgeDays===undefined?90:Number(maxAgeDays);
 if(!Number.isInteger(maxAgeDays)||maxAgeDays<1||maxAgeDays>3650)throw new Error("Review window must be a whole number from 1 to 3,650 days.");
 if(Number.isNaN(now.getTime()))throw new Error("Current date is invalid.");
 if(!checkedAt)return {state:"undated",label:"No review date",ageDays:null};
 if(!validDate(checkedAt))throw new Error("Evidence review date must be a valid calendar date in YYYY-MM-DD format.");
 const today=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate()),day=Date.UTC(Number(checkedAt.slice(0,4)),Number(checkedAt.slice(5,7))-1,Number(checkedAt.slice(8,10))),ageDays=Math.floor((today-day)/86400000);
 if(ageDays<0)return {state:"future-date",label:"Review date is in the future",ageDays};
 if(ageDays>maxAgeDays)return {state:"stale",label:"Review may be stale ("+ageDays+" days old)",ageDays};
 return {state:"current",label:"Reviewed within "+maxAgeDays+" days",ageDays};
}

function assessCompatibility(input,options){
 const record=input||{},opts=options||{};
 const asOf=opts.asOf||new Date().toISOString().slice(0,10),staleAfterDays=opts.staleAfterDays===undefined?90:Number(opts.staleAfterDays);
 if(!validDate(asOf))throw new Error("As-of date must be a valid YYYY-MM-DD date.");
 if(!Number.isInteger(staleAfterDays)||staleAfterDays<1||staleAfterDays>3650)throw new Error("Review window must be a whole number from 1 to 3,650 days.");
 const source=String(record.source||"").trim(),target=String(record.target||"").trim();
 if(!source||!target)throw new Error("Both software names are required.");
 if(source.toLowerCase()===target.toLowerCase())throw new Error("Choose two different software products.");
 const direction=String(record.direction||"unknown");
 const syncMode=String(record.syncMode||"unknown");
 const planAccess=String(record.planAccess||"unknown");
 const directions=["one-way","two-way","unknown"];
 const syncModes=["real-time","near-real-time","scheduled","manual","unknown"];
 const planAccessValues=["included","upgrade-required","not-included","unknown"];
 if(!directions.includes(direction))throw new Error("Invalid connection direction.");
 if(!syncModes.includes(syncMode))throw new Error("Invalid synchronization mode.");
 if(!planAccessValues.includes(planAccess))throw new Error("Invalid plan access value.");
 if(record.connectionAvailable!==undefined&&typeof record.connectionAvailable!=="boolean")throw new Error("Connection availability must be true, false, or unknown.");
 const required=Array.isArray(record.requiredCapabilities)?record.requiredCapabilities.map(x=>String(x).trim()).filter(Boolean):[];
 const available=Array.isArray(record.availableCapabilities)?record.availableCapabilities.map(x=>String(x).trim()):[];
 const unsupported=Array.isArray(record.unsupportedCapabilities)?record.unsupportedCapabilities.map(x=>String(x).trim()):[];
 const capabilityGaps=required.filter(cap=>unsupported.includes(cap)).map(cap=>({capability:cap,status:"explicitly-unsupported"}));
 required.filter(cap=>!unsupported.includes(cap)&&!available.includes(cap)).forEach(cap=>capabilityGaps.push({capability:cap,status:"not-evidenced"}));
 const unknownFields=[];
 if(!TYPES.includes(record.type)||record.type==="unknown")unknownFields.push("connection method");
 if(record.connectionAvailable===undefined)unknownFields.push("connection availability");
 if(direction==="unknown")unknownFields.push("connection direction");
 if(syncMode==="unknown")unknownFields.push("synchronization mode");
 if(planAccess==="unknown")unknownFields.push("plan access");
 if(required.some(cap=>!available.includes(cap)&&!unsupported.includes(cap)))unknownFields.push("required capability evidence");
 let sourceUrl="";
 try{const parsed=new URL(String(record.sourceUrl||""));if(parsed.protocol==="https:"&&parsed.hostname)sourceUrl=parsed.href;}catch(_){}
 let evidenceReview={state:"undated",label:"No dated HTTPS evidence",ageDays:null};
 if(sourceUrl&&validDate(String(record.checkedAt||""))){
  evidenceReview=classifyEvidenceReview(record.checkedAt,new Date(asOf+"T00:00:00Z"),staleAfterDays);
 }else unknownFields.push("dated HTTPS evidence");
 let assessmentStatus="unknown";
 if(record.connectionAvailable===false||planAccess==="not-included"||capabilityGaps.some(gap=>gap.status==="explicitly-unsupported"))assessmentStatus="blocked";
 else if(evidenceReview.state==="stale")assessmentStatus="stale";
 else if(planAccess==="upgrade-required"||record.type==="manual"||syncMode==="manual")assessmentStatus="conditional";
 else if(evidenceReview.state==="current"&&unknownFields.length===0&&record.connectionAvailable===true)assessmentStatus="documented";
 return {
  source,target,type:TYPES.includes(record.type)?record.type:"unknown",
  direction,syncMode,planAccess,assessmentStatus,
  connectionAvailable:record.connectionAvailable===true?true:record.connectionAvailable===false?false:null,
  capabilityCoverage:required.filter(cap=>available.includes(cap)).length,
  capabilityGaps,unknownFields:[...new Set(unknownFields)],
  sourceUrl:sourceUrl||null,checkedAt:validDate(String(record.checkedAt||""))?record.checkedAt:null,
  evidenceReview,independentlyVerified:false,
  note:"Assessment is based only on user-supplied fields and evidence links. It does not test live connections, validate vendor entitlements, or independently verify integration behavior."
 };
}
function buildCompatibilityPortfolio(records){
 const items=Array.isArray(records)?records:[];
 const byStatus={documented:0,conditional:0,blocked:0,stale:0,unknown:0};
 items.forEach(item=>{
  if(!item||!Object.prototype.hasOwnProperty.call(byStatus,item.assessmentStatus))throw new Error("Portfolio contains an invalid compatibility assessment.");
  byStatus[item.assessmentStatus]++;
 });
 return {totalConnections:items.length,byStatus,independentlyVerified:0,note:"Counts summarize supplied records only; BENITEZH has not independently tested or verified these connections."};
}

function csvCell(value){return '"'+String(value??"").replace(/"/g,'""')+'"';}
function toCsv(records){
 if(!Array.isArray(records)||!records.length)return "";
 const cols=["source","target","type","status","evidenceStatus","sourceUrl","checkedAt","notes","createdAt"];
 return [cols.map(csvCell).join(","),...records.map(r=>cols.map(k=>csvCell(r[k])).join(","))].join("\r\n");
}
const api={normalizeRecord,toCsv,classifyEvidenceReview,assessCompatibility,buildCompatibilityPortfolio,TYPES,STATUS_LABELS};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.BENITEZHIntegrationMap=api;
})(typeof globalThis!=="undefined"?globalThis:this);