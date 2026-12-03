(function(root){
"use strict";
const CATEGORIES=["Pricing","Product","API","Integrations","Security","Privacy","Policy & Terms","Availability","Ownership","Other"];
const EVIDENCE=["vendor-confirmed","independently-confirmed","unverified"];
const SEVERITY={low:20,medium:45,high:70};
function validDate(value,label){
 const s=String(value||"").trim();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw new Error("Enter a valid "+label+" date.");
 const d=new Date(s+"T00:00:00Z");
 if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==s)throw new Error("Enter a valid "+label+" date.");
 return s;
}
function classifyEffectiveTiming(effectiveDate,today){
 const current=validDate(today||new Date().toISOString().slice(0,10),"today");
 if(!effectiveDate)return {state:"unknown",daysUntil:null,label:"Effective date not recorded"};
 const effective=validDate(effectiveDate,"effective date");
 const daysUntil=Math.round((Date.parse(effective+"T00:00:00Z")-Date.parse(current+"T00:00:00Z"))/86400000);
 if(daysUntil<0)return {state:"overdue",daysUntil,label:"Effective date passed "+Math.abs(daysUntil)+" day"+(Math.abs(daysUntil)===1?"":"s")+" ago"};
 if(daysUntil===0)return {state:"due-today",daysUntil,label:"Effective today"};
 if(daysUntil<=30)return {state:"due-soon",daysUntil,label:"Effective in "+daysUntil+" days"};
 return {state:"scheduled",daysUntil,label:"Effective in "+daysUntil+" days"};
}
function assessVendorSignal(input,options){
 const x=input||{},o=options||{};
 const vendor=String(x.vendor||"").trim(),title=String(x.title||"").trim(),category=String(x.category||"").trim();
 if(!vendor)throw new Error("Vendor name is required.");
 if(!title)throw new Error("Signal title is required.");
 if(!CATEGORIES.includes(category))throw new Error("Choose a valid signal category.");
 let url;try{url=new URL(String(x.sourceUrl||""));}catch(e){throw new Error("A source URL is required and must use HTTPS.");}
 if(url.protocol!=="https:")throw new Error("Source URL must use HTTPS.");
 const evidenceStatus=String(x.evidenceStatus||"").trim();
 if(!EVIDENCE.includes(evidenceStatus))throw new Error("Choose a valid evidence status.");
 const severity=String(x.severity||"").trim().toLowerCase();
 if(!Object.prototype.hasOwnProperty.call(SEVERITY,severity))throw new Error("Choose a valid severity.");
 const affectedUsers=Number(x.affectedUsers??0);
 if(!Number.isFinite(affectedUsers)||affectedUsers<0||affectedUsers>1000000)throw new Error("Affected users must be between 0 and 1,000,000.");
 const effectiveDate=x.effectiveDate?validDate(x.effectiveDate,"effective"):"";
 const recordedDate=validDate(x.recordedDate||o.today||new Date().toISOString().slice(0,10),"recorded");
 const today=validDate(o.today||new Date().toISOString().slice(0,10),"today");
 const timing=classifyEffectiveTiming(effectiveDate,today),daysUntil=timing.daysUntil;
 const exposure=affectedUsers===0?0:affectedUsers<=10?5:affectedUsers<=50?10:affectedUsers<=100?20:affectedUsers<=500?25:30;
 const timeScore=daysUntil===null?0:daysUntil<=0?15:daysUntil<=14?15:daysUntil<=30?12:daysUntil<=90?8:daysUntil<=180?4:0;
 let score=Math.min(100,Math.max(0,SEVERITY[severity]+exposure+timeScore+(evidenceStatus==="vendor-confirmed"?15:evidenceStatus==="independently-confirmed"?10:-20)));
 const riskBand=evidenceStatus==="unverified"?"unverified":score>=80?"critical":score>=60?"high":score>=35?"medium":"low";
 const recommendedAction=evidenceStatus==="unverified"?"Verify evidence":riskBand==="critical"?"Act now":riskBand==="high"?"Prepare mitigation":riskBand==="medium"?"Assess impact":"Monitor";
 return {vendor,title,category,effectiveDate,recordedDate,sourceUrl:url.href,evidenceStatus,severity,affectedUsers,timingState:timing.state,timingLabel:timing.label,workaround:String(x.workaround||"").trim().slice(0,600),notes:String(x.notes||"").trim().slice(0,1000),daysUntil,score,riskBand,recommendedAction};
}
function filterSignals(rows,filters){
 const f=filters||{},q=String(f.query||"").trim().toLowerCase();
 return rows.map((x,i)=>({x,i})).filter(({x})=>(!q||[x.vendor,x.title,x.category,x.notes,x.workaround].join(" ").toLowerCase().includes(q))&&(!f.riskBand||x.riskBand===f.riskBand)&&(!f.evidenceStatus||x.evidenceStatus===f.evidenceStatus)).sort((a,b)=>b.x.score-a.x.score||a.i-b.i).map(({x})=>x);
}
const api={CATEGORIES,EVIDENCE,SEVERITY,classifyEffectiveTiming,assessVendorSignal,filterSignals};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.BENITEZHVendorEarlyWarning=api;
})(typeof globalThis!=="undefined"?globalThis:this);