"use strict";
(function(root,factory){
 const api=factory();
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 if(root)root.BENITEZHTrustReport=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
 const STATUSES=["verified","needs_review","outdated","discontinued","unconfirmed"];
 function isHttps(value){try{return typeof value==="string"&&new URL(value).protocol==="https:"&&Boolean(new URL(value).hostname)}catch(_){return false}}
 function isDate(value){if(typeof value!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const p=value.split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2]}
 function countValidSources(record){return record&&Array.isArray(record.sources)?record.sources.filter(source=>source&&isHttps(source.url)&&isDate(source.checkedAt)).length:0;}
 function buildTrustSummary(records){
  const list=Array.isArray(records)?records:[];
  const summary={total:list.length,verified:0,needsReview:0,outdated:0,discontinued:0,unconfirmed:0,unknownStatus:0,officialUrlCount:0,pricingUrlCount:0,sourceBackedCount:0,priceVerifiedCount:0};
  list.forEach(record=>{
   const status=record&&record.verificationStatus;
   if(status==="verified")summary.verified++;
   else if(status==="needs_review")summary.needsReview++;
   else if(status==="outdated")summary.outdated++;
   else if(status==="discontinued")summary.discontinued++;
   else if(status==="unconfirmed")summary.unconfirmed++;
   else summary.unknownStatus++;
   if(record&&isHttps(record.officialWebsiteUrl))summary.officialUrlCount++;
   if(record&&isHttps(record.pricingUrl))summary.pricingUrlCount++;
   if(countValidSources(record)>0)summary.sourceBackedCount++;
   if(record&&record.priceVerificationStatus==="verified")summary.priceVerifiedCount++;
  });
  return summary;
 }
 function filterTrustRecords(records,options){
  const opts=options||{},status=opts.status||"all",query=String(opts.query||"").trim().toLowerCase();
  return (Array.isArray(records)?records:[]).filter(record=>{
   const current=record&&record.verificationStatus||"unknown";
   if(status==="unknown"&&STATUSES.includes(current))return false;
   if(status!=="all"&&status!=="unknown"&&current!==status)return false;
   if(!query)return true;
   return [record&&record.name,record&&record.slug,record&&(record.category||record.cat)].some(value=>String(value||"").toLowerCase().includes(query));
  });
 }
 function buildEvidenceGapReport(records){
  const list=Array.isArray(records)?records:[];
  const report={missingOfficialWebsite:0,missingPricingReference:0,missingDatedSources:0,priceNotVerified:0,needsAttention:0};
  list.forEach(record=>{
   const missingOfficial=!record||!isHttps(record.officialWebsiteUrl);
   const missingPricing=!record||!isHttps(record.pricingUrl);
   const missingSources=countValidSources(record)===0;
   const priceNotVerified=!record||record.priceVerificationStatus!=="verified";
   if(missingOfficial)report.missingOfficialWebsite++;
   if(missingPricing)report.missingPricingReference++;
   if(missingSources)report.missingDatedSources++;
   if(priceNotVerified)report.priceNotVerified++;
   if(missingOfficial||missingPricing||missingSources||priceNotVerified)report.needsAttention++;
  });
  return report;
 }
 return {STATUSES,countValidSources,buildTrustSummary,filterTrustRecords,buildEvidenceGapReport};
});
