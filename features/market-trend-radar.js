(function(root){
"use strict";
const TYPES=["product","pricing","funding","acquisition","policy","market-entry","other"];
const CONFIDENCE=["low","medium","high"];
function validDate(value){if(!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(value||"")))return false;const d=new Date(value+"T00:00:00Z");return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value;}
function validateSignal(input){
 const x=input||{},category=String(x.category||"").trim(),signal=String(x.signal||"").trim(),sourceUrl=String(x.sourceUrl||"").trim(),signalType=String(x.signalType||"").trim(),observedOn=String(x.observedOn||"").trim(),confidence=String(x.confidence||"").trim(),notes=String(x.notes||"").trim();
 if(!category||category.length>100)throw new Error("Enter a category (up to 100 characters).");
 if(!signal||signal.length>2000)throw new Error("Enter a signal (up to 2,000 characters).");
 if(!/^https:\/\//i.test(sourceUrl))throw new Error("Evidence URL must use HTTPS.");
 try{const u=new URL(sourceUrl);if(!u.hostname)throw new Error();}catch(e){throw new Error("Enter a valid HTTPS evidence URL.");}
 if(!TYPES.includes(signalType))throw new Error("Choose a supported signal type.");
 if(!validDate(observedOn))throw new Error("Enter a valid observed date.");
 if(!CONFIDENCE.includes(confidence))throw new Error("Choose a confidence level.");
 if(notes.length>2000)throw new Error("Notes must be 2,000 characters or fewer.");
 return {id:String(x.id||("signal-"+Date.now()+"-"+Math.random().toString(36).slice(2,8))),category,signal,signalType,observedOn,sourceUrl,confidence,notes,createdAt:String(x.createdAt||new Date().toISOString()),reviewStatus:"User-recorded signal — not independently verified"};
}
function filterSignals(items,filters){const f=filters||{};return (Array.isArray(items)?items:[]).filter(x=>(!f.category||String(x.category).toLowerCase()===String(f.category).toLowerCase())&&(!f.signalType||x.signalType===f.signalType)&&(!f.query||[x.category,x.signal,x.notes].join(" ").toLowerCase().includes(String(f.query).toLowerCase()))).sort((a,b)=>String(b.observedOn).localeCompare(String(a.observedOn)));}
function toCsv(items){const columns=["category","signal","signalType","observedOn","sourceUrl","confidence","reviewStatus","notes"];const cell=value=>{let s=String(value==null?"":value);if(/^[=+@\\-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};return [columns.map(cell).join(","),...(items||[]).map(x=>columns.map(k=>cell(x[k])).join(","))].join("\\r\\n");}
const api={TYPES,CONFIDENCE,validateSignal,filterSignals,toCsv};if(typeof module!=="undefined"&&module.exports)module.exports=api;root.BENITEZHMarketTrendRadar=api;
})(typeof globalThis!=="undefined"?globalThis:this);