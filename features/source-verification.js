(function(root){"use strict";
const STATUSES=["supported","contradicted","insufficient","outdated","opinion","not-checked"];
const LABELS={supported:"Manually reviewed — not independently verified",contradicted:"Manually reviewed — not independently verified",insufficient:"Evidence insufficient",outdated:"Potentially outdated — check current source",opinion:"Opinion / interpretation","not-checked":"Not reviewed"};
const SOURCE_TYPES=["official","independent","research","news","user-generated","other"];
function normalize(input){input=input||{};const claim=String(input.claim||"").trim(),sourceUrl=String(input.sourceUrl||"").trim(),reviewStatus=String(input.reviewStatus||"not-checked").trim(),sourceType=String(input.sourceType||"other").trim(),checkedAt=String(input.checkedAt||"").trim(),publishedAt=String(input.publishedAt||"").trim(),reason=String(input.reason||"").trim();
if(!claim||claim.length>2000)throw new Error("Claim is required and must be 2,000 characters or fewer.");
let url;try{url=new URL(sourceUrl);}catch(_){throw new Error("Source URL must be a valid HTTPS URL.");}if(url.protocol!=="https:"||!url.hostname)throw new Error("Source URL must use HTTPS.");
if(!STATUSES.includes(reviewStatus))throw new Error("Choose a valid review status; automated verified status is not supported.");
if(!SOURCE_TYPES.includes(sourceType))throw new Error("Choose a valid source type.");
function validDate(v,label){if(!v)return"";if(!/^\d{4}-\d{2}-\d{2}$/.test(v))throw new Error(label+" must use YYYY-MM-DD.");const d=new Date(v+"T00:00:00Z");if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==v)throw new Error(label+" is not a valid date.");return v;}
if(reason.length>2000)throw new Error("Review notes must be 2,000 characters or fewer.");
return {id:input.id||("sv-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8)),claim,sourceUrl:url.href,reviewStatus,reviewLabel:LABELS[reviewStatus],sourceType,checkedAt:validDate(checkedAt,"Checked date"),publishedAt:validDate(publishedAt,"Published date"),reason,verified:false,createdAt:new Date().toISOString()};}
function cell(v){return '"'+String(v??"").replace(/"/g,'""')+'"';}
function toCsv(rows){if(!Array.isArray(rows)||!rows.length)return"";const cols=["claim","sourceUrl","sourceType","publishedAt","checkedAt","reviewStatus","reviewLabel","reason","createdAt"];return [cols.map(cell).join(","),...rows.map(r=>cols.map(k=>cell(r[k])).join(","))].join(String.fromCharCode(13,10));}
const api={normalize,toCsv,STATUSES,LABELS,SOURCE_TYPES};if(typeof module!=="undefined"&&module.exports)module.exports=api;root.BENITEZHSourceVerification=api;
})(typeof globalThis!=="undefined"?globalThis:this);