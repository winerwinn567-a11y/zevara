(function(root){
 "use strict";
 function cleanList(value){
  if(!Array.isArray(value))return [];
  const seen=new Set(),out=[];
  value.forEach(item=>{
   const text=String(item||"").trim();
   const key=text.toLocaleLowerCase();
   if(text&&!seen.has(key)){seen.add(key);out.push(text);}
  });
  return out;
 }
 function analyzeFeatureGap(first,second){
  if(!first||!second||!first.slug||!second.slug)throw new Error("Choose two products from the catalog.");
  if(first.slug===second.slug)throw new Error("Choose two different products.");
  const a=cleanList(first.pros),b=cleanList(second.pros);
  const ak=new Set(a.map(x=>x.toLocaleLowerCase())),bk=new Set(b.map(x=>x.toLocaleLowerCase()));
  return {
   first:first,second:second,
   sharedStrengths:a.filter(x=>bk.has(x.toLocaleLowerCase())),
   onlyFirst:a.filter(x=>!bk.has(x.toLocaleLowerCase())),
   onlySecond:b.filter(x=>!ak.has(x.toLocaleLowerCase())),
   firstLimitations:cleanList(first.cons),
   secondLimitations:cleanList(second.cons),
   evidenceNote:"These are strengths and limitations listed in BENITEZH's catalog, not a verified feature-by-feature audit. A missing catalog entry means “not listed,” not that the product lacks the capability."
  };
 }
 const api={analyzeFeatureGap};
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 if(root)root.BENITEZHGapAnalysis=api;
})(typeof globalThis!=="undefined"?globalThis:this);
