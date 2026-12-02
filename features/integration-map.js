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
function validDate(value){if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(value))return false;const d=new Date(value+"T00:00:00Z");return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value;}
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
function csvCell(value){return '"'+String(value??"").replace(/"/g,'""')+'"';}
function toCsv(records){
 if(!Array.isArray(records)||!records.length)return "";
 const cols=["source","target","type","status","evidenceStatus","sourceUrl","checkedAt","notes","createdAt"];
 return [cols.map(csvCell).join(","),...records.map(r=>cols.map(k=>csvCell(r[k])).join(","))].join("\r\n");
}
const api={normalizeRecord,toCsv,classifyEvidenceReview,TYPES,STATUS_LABELS};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.BENITEZHIntegrationMap=api;
})(typeof globalThis!=="undefined"?globalThis:this);