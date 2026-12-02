(function(root){
"use strict";
const TYPES=["product","pricing","funding","acquisition","policy","market-entry","other"];
const CONFIDENCE=["low","medium","high"];
function validDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(String(value||"")))return false;const d=new Date(value+"T00:00:00Z");return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value;}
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
function toCsv(items){const columns=["category","signal","signalType","observedOn","sourceUrl","confidence","reviewStatus","notes"];const cell=value=>{let s=String(value==null?"":value);if(/^[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';};return [columns.map(cell).join(","),...(items||[]).map(x=>columns.map(k=>cell(x[k])).join(","))].join("\r\n");}
function summarizeMomentum(items,options){
 const o=options||{},today=String(o.today||new Date().toISOString().slice(0,10)),windowDays=o.windowDays===undefined?30:Number(o.windowDays);
 if(!validDate(today))throw new Error("Enter a valid today date.");
 if(!Number.isInteger(windowDays)||windowDays<7||windowDays>365)throw new Error("Comparison window must be a whole number from 7 to 365 days.");
 const day=86400000,todayMs=Date.parse(today+"T00:00:00Z");
 const currentStart=todayMs-(windowDays-1)*day,previousStart=currentStart-windowDays*day,previousEnd=currentStart-day;
 const grouped=new Map();
 (Array.isArray(items)?items:[]).forEach(item=>{
  if(!item||!validDate(item.observedOn))return;
  const category=String(item.category||"").trim();if(!category)return;
  const key=category.toLocaleLowerCase();
  if(!grouped.has(key))grouped.set(key,{category,currentCount:0,previousCount:0});
  const bucket=grouped.get(key),date=Date.parse(item.observedOn+"T00:00:00Z");
  if(date>=currentStart&&date<=todayMs)bucket.currentCount++;
  else if(date>=previousStart&&date<=previousEnd)bucket.previousCount++;
 });
 const categories=[...grouped.values()].filter(x=>x.currentCount||x.previousCount).map(x=>{
  const change=x.currentCount-x.previousCount;
  const direction=x.currentCount===0?"cooling":x.previousCount===0?"newly-observed":change>0?"rising":change<0?"cooling":"steady";
  return {...x,change,direction};
 }).sort((a,b)=>b.currentCount-a.currentCount||b.change-a.change||a.category.localeCompare(b.category));
 const currentTotal=categories.reduce((sum,x)=>sum+x.currentCount,0),previousTotal=categories.reduce((sum,x)=>sum+x.previousCount,0);
 return {today,windowDays,currentStart:new Date(currentStart).toISOString().slice(0,10),previousStart:new Date(previousStart).toISOString().slice(0,10),previousEnd:new Date(previousEnd).toISOString().slice(0,10),currentTotal,previousTotal,change:currentTotal-previousTotal,categories,methodology:"Compares user-recorded, date-valid signals in two equal windows. Activity counts are descriptive only—not a forecast, market share estimate, or proof of market direction. Records may be incomplete, duplicated, or unverified."};
}
const api={TYPES,CONFIDENCE,validateSignal,filterSignals,toCsv,summarizeMomentum};if(typeof module!=="undefined"&&module.exports)module.exports=api;root.BENITEZHMarketTrendRadar=api;
})(typeof globalThis!=="undefined"?globalThis:this);