(function(root){
"use strict";
const STOP=new Set(["the","and","for","with","from","that","this","your","you","are","into","tool","tools","software","platform","team","teams","business","use","using","to","of","in","a","an","or","my","our","we","need","want","best","good"]);
function words(value){return String(value||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g," ").trim().split(/\s+/).filter(x=>x.length>2&&!STOP.has(x));}
function officialUrl(tool){
 const candidate=tool&&(tool.officialWebsiteUrl||tool.officialUrl||tool.websiteUrl);
 if(typeof candidate!=="string")return null;
 const safe=candidate.trim();return /^https:\/\/[a-z0-9](?:[a-z0-9.-]*[a-z0-9])?(?::\\d{1,5})?(?:[/?#][^\\s]*)?$/i.test(safe)?safe:null;
}
function priceOf(tool){
 const value=tool&&tool.price;
 return value!==null&&value!==undefined&&value!==""&&Number.isFinite(Number(value))&&Number(value)>=0?Number(value):null;
}
function architectStack(input,catalog){
 const x=input||{},items=Array.isArray(catalog)?catalog:[];
 const goal=String(x.goal||"").trim();
 if(!goal)throw new Error("Enter the stack goal first.");
 const categories=[...new Set((Array.isArray(x.categories)?x.categories:[]).map(v=>String(v||"").trim()).filter(Boolean))];
 if(!categories.length||categories.length>8)throw new Error("Choose one to eight software categories.");
 const available=new Set(items.map(t=>String(t.cat||t.category||"").trim()).filter(Boolean));
 const invalid=categories.filter(c=>!available.has(c));
 if(invalid.length)throw new Error("Unknown catalog category: "+invalid.join(", "));
 const budget=x.budget===undefined||x.budget===null||x.budget===""?null:Number(x.budget);
 if(budget!==null&&(!Number.isFinite(budget)||budget<0||budget>10000000))throw new Error("Budget must be between 0 and 10,000,000.");
 const teamSize=x.teamSize===undefined||x.teamSize===null||x.teamSize===""?null:Number(x.teamSize);
 if(teamSize!==null&&(!Number.isInteger(teamSize)||teamSize<1||teamSize>1000000))throw new Error("Team size must be a whole number between 1 and 1,000,000.");
 const mode=["best-fit","lowest-cost"].includes(x.mode)?x.mode:"best-fit";
 const existing=new Set((Array.isArray(x.existingTools)?x.existingTools:[]).map(v=>String(v||"").trim().toLowerCase()).filter(Boolean));
 const excludedExistingTools=[...new Set(items.filter(t=>existing.has(String(t.slug||"").toLowerCase())||existing.has(String(t.name||"").toLowerCase())).map(t=>String(t.slug||t.name)))];
 const goalTerms=[...new Set(words(goal))],needTerms=[...new Set(words(x.priorities||""))],avoidTerms=[...new Set(words(x.concerns||""))];
 const recommendations=[],unfilledCategories=[],used=new Set();
 for(const category of categories){
  const candidates=items.filter(t=>String(t.cat||t.category||"").trim()===category&&!used.has(t.slug)&&!existing.has(String(t.slug||"").toLowerCase())&&!existing.has(String(t.name||"").toLowerCase())&&officialUrl(t));
  const ranked=candidates.map(tool=>{
   const name=words(tool.name),best=words(tool.bestFor),desc=words(tool.desc||tool.description),pros=words(Array.isArray(tool.pros)?tool.pros.join(" "):""),cons=words(Array.isArray(tool.cons)?tool.cons.join(" "):""),all=new Set([...name,...best,...desc,...pros]);
   let score=0,goalPoints=0,priorityPoints=0,concernPenalty=0,teamContextPoints=0;const reasons=[];
   for(const term of goalTerms){if(name.includes(term)){score+=6;goalPoints+=6;reasons.push("Product-name match: "+term);}else if(best.includes(term)){score+=5;goalPoints+=5;reasons.push("Best-for match: "+term);}else if(desc.includes(term)){score+=3;goalPoints+=3;reasons.push("Description match: "+term);}else if(pros.includes(term)){score+=2;goalPoints+=2;reasons.push("Listed strength match: "+term);}}
   const priorityMatches=needTerms.filter(term=>all.has(term));if(priorityMatches.length){score+=priorityMatches.length*4;priorityPoints+=priorityMatches.length*4;reasons.push("Priority matches: "+priorityMatches.join(", "));}
   const concernMatches=avoidTerms.filter(term=>cons.includes(term));if(concernMatches.length){score-=concernMatches.length*3;concernPenalty+=concernMatches.length*3;reasons.push("Potential trade-offs to review: "+concernMatches.join(", "));}
   if(teamSize!==null){const sizeHints=teamSize<=10?["small","smb","startup","solo"]:teamSize<=50?["growing","mid-sized","medium"]:["enterprise","large","global"];const sizeMatches=sizeHints.filter(term=>best.includes(term));if(sizeMatches.length){score+=2;teamContextPoints+=2;reasons.push("Team-size context: "+sizeMatches.join(", "));}}
   const price=priceOf(tool);
   if(!reasons.length)reasons.push("Category match only; the catalog contains limited evidence for your stated goal.");
   const evidenceFields=[Boolean(tool.bestFor),Boolean(tool.desc||tool.description),Array.isArray(tool.pros)&&tool.pros.length>0,Array.isArray(tool.cons)&&tool.cons.length>0];
   const evidenceCoverage=evidenceFields.filter(Boolean).length;
   return {tool,score,price,reasons,evidenceCoverage,matchBreakdown:{goalPoints,priorityPoints,concernPenalty,teamContextPoints,totalPoints:score},officialWebsiteUrl:officialUrl(tool),priceStatus:price===null?"unknown":(tool.priceVerificationStatus||"unverified")};
  });
  ranked.sort((a,b)=>mode==="lowest-cost"&&a.price!==null&&b.price!==null?a.price-b.price||b.score-a.score:mode==="lowest-cost"&&a.price!==null?-1:mode==="lowest-cost"&&b.price!==null?1:b.score-a.score||String(a.tool.name).localeCompare(String(b.tool.name)));
  const best=ranked[0];
  if(!best){unfilledCategories.push(category);continue;}
  used.add(best.tool.slug);
  recommendations.push({category,tool:best.tool,score:best.score,matchBreakdown:best.matchBreakdown,reasons:best.reasons,evidenceCoverage:best.evidenceCoverage,officialWebsiteUrl:best.officialWebsiteUrl,listedMonthlyPrice:best.price,priceStatus:best.priceStatus,verificationStatus:best.tool.verificationStatus||"not-stated"});
 }
 const unknownPriceCount=recommendations.filter(r=>r.listedMonthlyPrice===null).length;
 const estimatedListedMonthlyTotal=unknownPriceCount||recommendations.length===0?null:recommendations.reduce((sum,r)=>sum+r.listedMonthlyPrice,0);
 const budgetStatus=budget===null?"not-set":unknownPriceCount||recommendations.length===0?"cannot-confirm":estimatedListedMonthlyTotal>budget?"over-budget":"within-budget";
 return {goal,categories,teamSize,budget,mode,recommendations,unfilledCategories,excludedExistingTools,unknownPriceCount,estimatedListedMonthlyTotal,budgetStatus,methodology:"One catalog-listed product is selected per requested category. Match points are a transparent text-matching heuristic, not a probability or verified accuracy score. Matching uses product name, best-for text, description, listed strengths, and user priorities; stated concerns reduce the score. Lowest-cost mode ranks products with known listed prices first, but prices may be unverified. Only HTTPS official-site fields are linked. Missing information is not treated as proof of a missing capability, and no integration compatibility is inferred."};
}
const api={architectStack,officialUrl,priceOf,words};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.BENITEZHStackArchitect=api;
})(typeof globalThis!=="undefined"?globalThis:this);