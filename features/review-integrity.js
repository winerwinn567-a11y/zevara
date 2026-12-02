(function(root){
"use strict";
function normalizeReview(input){
 input=input||{};
 const product=String(input.product||"").trim(),title=String(input.title||"").trim(),body=String(input.body||"").trim();
 if(!product)throw new Error("Product name is required.");
 if(!title&&!body)throw new Error("A title or review text is required.");
 const rating=Number(input.rating);
 if(!Number.isInteger(rating)||rating<1||rating>5)throw new Error("Rating must be an integer from 1 to 5.");
 const sourceUrl=String(input.sourceUrl||"").trim();
 const safeSource=sourceUrl&&/^https:\/\//i.test(sourceUrl)?sourceUrl:"";
 const purchaseEvidence=input.purchaseEvidence==="self-reported"?"self-reported":"none";
 const evidenceStatus=safeSource?"Source linked — not purchase verified":purchaseEvidence==="self-reported"?"Purchase evidence self-reported — not independently verified":"Unverified — no supporting evidence supplied";
 return {id:String(input.id||"").trim()||[product,rating,title,body].join("|"),product,rating,title,body,sourceUrl:safeSource,purchaseEvidence,evidenceStatus,verified:false,createdAt:String(input.createdAt||new Date().toISOString().slice(0,10))};
}
function reviewSignals(reviews){
 const rows=(Array.isArray(reviews)?reviews:[]).map(normalizeReview),seen=new Map(),signals=[];
 rows.forEach(r=>{const key=(r.product+" "+r.title+" "+r.body).toLowerCase().replace(/[^a-z0-9]+/g," ").trim();if(key.length<16)return;if(seen.has(key)){signals.push({type:"duplicate-text",reviewIds:[seen.get(key),r.id],action:"review-needed",message:"Similar review text appears more than once. Check context before publishing."});}else seen.set(key,r.id);});
 return signals;
}
const api={normalizeReview,reviewSignals};if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.BENITEZHReviewIntegrity=api;
})(typeof globalThis!=="undefined"?globalThis:this);
