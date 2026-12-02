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
 return {id:input.id||("im-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8)),source,target,type,status,sourceUrl,notes,evidenceStatus:STATUS_LABELS[status],verified:false,createdAt:new Date().toISOString()};
}
function csvCell(value){return '"'+String(value??"").replace(/"/g,'""')+'"';}
function toCsv(records){
 if(!Array.isArray(records)||!records.length)return "";
 const cols=["source","target","type","status","evidenceStatus","sourceUrl","notes","createdAt"];
 return [cols.map(csvCell).join(","),...records.map(r=>cols.map(k=>csvCell(r[k])).join(","))].join("\r\n");
}
const api={normalizeRecord,toCsv,TYPES,STATUS_LABELS};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.BENITEZHIntegrationMap=api;
})(typeof globalThis!=="undefined"?globalThis:this);