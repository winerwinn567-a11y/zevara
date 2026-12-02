(function(root){
 "use strict";
 function normalizeObservation(input){
  input=input||{};
  const product=String(input.product||"").trim(),plan=String(input.plan||"").trim(),source=String(input.source||"").trim();
  if(!product)throw new Error("Product name is required.");
  if(!plan)throw new Error("Plan name is required.");
  if(!source)throw new Error("Source URL or reference is required.");
  const price=Number(input.price);
  if(input.price===undefined||input.price===null||input.price===""||!Number.isFinite(price))throw new Error("Price must be a valid number.");
  if(price<0)throw new Error("Price must be non-negative.");
  const date=String(input.date||"");
  const parts=date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if(!parts||new Date(Date.UTC(Number(parts[1]),Number(parts[2])-1,Number(parts[3]))).toISOString().slice(0,10)!==date)throw new Error("A valid calendar date is required.");
  const currency=String(input.currency||"USD").trim().toUpperCase();
  if(!/^[A-Z]{3}$/.test(currency))throw new Error("Currency must be a three-letter code.");
  return {id:String(input.id||"").trim()||[product,plan,date,price,currency].join("|"),product,plan,price,currency,date,source,notes:String(input.notes||"").trim()};
 }
 function summarizeHistory(rows,product,plan,currency){
  const observations=(Array.isArray(rows)?rows:[]).map(r=>normalizeObservation(r)).filter(r=>r.product.toLowerCase()===String(product||"").trim().toLowerCase()&&r.plan.toLowerCase()===String(plan||"").trim().toLowerCase()&&r.currency===String(currency||"USD").toUpperCase()).sort((a,b)=>a.date.localeCompare(b.date));
  if(!observations.length)return {observations,firstPrice:null,latestPrice:null,change:null,changePercent:null};
  const firstPrice=observations[0].price,latestPrice=observations[observations.length-1].price,change=latestPrice-firstPrice,previous=observations.length>1?observations[observations.length-2]:null,latestChange=previous?latestPrice-previous.price:null;
  return {observations,firstPrice,latestPrice,change,changePercent:firstPrice===0?null:change/firstPrice*100,previousPrice:previous?previous.price:null,previousDate:previous?previous.date:null,latestDate:observations[observations.length-1].date,latestChange,latestChangePercent:!previous||previous.price===0?null:latestChange/previous.price*100,lowestPrice:Math.min(...observations.map(r=>r.price)),highestPrice:Math.max(...observations.map(r=>r.price))};
 }
 function exportHistory(rows){return (Array.isArray(rows)?rows:[]).map(normalizeObservation).sort((a,b)=>a.date.localeCompare(b.date));}
 const api={normalizeObservation,summarizeHistory,exportHistory};
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 if(root)root.BENITEZHPriceTracker=api;
})(typeof globalThis!=="undefined"?globalThis:this);
