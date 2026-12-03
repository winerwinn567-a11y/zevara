(function(root){"use strict";
function parseDate(s){if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))throw new Error("Enter dates in YYYY-MM-DD format.");const d=new Date(s+"T00:00:00Z");if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==s)throw new Error("Enter a valid calendar date.");return d;}
function fmt(d){return d.toISOString().slice(0,10);}
function addMonthsClamped(date,months){const y=date.getUTCFullYear(),m=date.getUTCMonth()+months,day=date.getUTCDate();const first=new Date(Date.UTC(y,m,1));const last=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();return new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth(),Math.min(day,last)));}
function buildRenewalPlan(input){const start=parseDate(input.startDate),asOf=parseDate(input.asOf);const term=Number(input.termMonths),notice=Number(input.noticeDays);if(!Number.isInteger(term)||term<1||term>60)throw new Error("Contract term must be 1–60 months.");if(!Number.isInteger(notice)||notice<0||notice>365)throw new Error("Notice period must be 0–365 days.");const renewal=addMonthsClamped(start,term),deadline=new Date(renewal.getTime()-notice*86400000),daysUntilRenewal=Math.round((renewal-asOf)/86400000),daysUntilDeadline=Math.round((deadline-asOf)/86400000);return {renewalDate:fmt(renewal),cancellationDeadline:fmt(deadline),daysUntilRenewal,daysUntilDeadline,status:daysUntilDeadline<0?"Notice deadline passed":daysUntilDeadline===0?"Notice deadline is today":"Upcoming deadline",disclaimer:"Planning estimate only. Contract language, time zones, auto-renewal terms, business-day rules, and vendor policies may change the actual deadline. Confirm directly with the provider and your signed agreement."};}
function summarizeRenewalPortfolio(items,asOf){
 if(!Array.isArray(items))throw new Error("Contract portfolio must be an array.");
 parseDate(asOf);
 const records=items.map((item,index)=>{
  if(!item||typeof item!=="object")throw new Error("Every contract record must be an object.");
  const name=String(item.name||"").trim();
  if(!name)throw new Error("Every contract needs a vendor or product name.");
  const plan=buildRenewalPlan({...item,asOf});
  let monthlyCost=null;
  if(item.cost!==undefined&&item.cost!==null&&item.cost!==""){
   monthlyCost=Number(item.cost);
   if(!Number.isFinite(monthlyCost)||monthlyCost<0)throw new Error("Monthly cost must be a non-negative number.");
  }
  const currency=String(item.currency||"USD").trim().toUpperCase();
  if(!/^[A-Z]{3}$/.test(currency))throw new Error("Use a three-letter currency code for each contract cost.");
  return{index,name,currency,monthlyCost,...plan};
 });
 records.sort((a,b)=>a.daysUntilDeadline-b.daysUntilDeadline||a.name.localeCompare(b.name));
 const spend={};
 records.forEach(record=>{if(record.monthlyCost!==null)spend[record.currency]=(spend[record.currency]||0)+record.monthlyCost;});
 const spendByCurrency=Object.fromEntries(Object.keys(spend).sort().map(code=>[code,Number(spend[code].toFixed(2))]));
 const annualizedSpendByCurrency=Object.fromEntries(Object.keys(spendByCurrency).map(code=>[code,Number((spendByCurrency[code]*12).toFixed(2))]));
 const overdue=records.filter(record=>record.daysUntilDeadline<0).length;
 const dueWithin30Days=records.filter(record=>record.daysUntilDeadline>=0&&record.daysUntilDeadline<=30).length;
 const dueWithin60Days=records.filter(record=>record.daysUntilDeadline>=0&&record.daysUntilDeadline<=60).length;
 const dueWithin90Days=records.filter(record=>record.daysUntilDeadline>=0&&record.daysUntilDeadline<=90).length;
 return{totalContracts:records.length,overdue,dueWithin30Days,dueWithin60Days,dueWithin90Days,spendByCurrency,annualizedSpendByCurrency,nextDeadline:records.find(record=>record.daysUntilDeadline>=0)||null,records,asOf,disclaimer:"Portfolio totals use only costs and contract terms entered by you. Costs are grouped by currency and are not converted. Deadline estimates do not interpret signed contracts or account for vendor-specific time zones and business-day rules."};
}
const api={buildRenewalPlan,summarizeRenewalPortfolio};if(typeof module!=="undefined"&&module.exports)module.exports=api;root.BENITEZHRenewalPlanner=api;
})(typeof globalThis!=="undefined"?globalThis:this);