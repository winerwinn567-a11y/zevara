"use strict";
(function(root,factory){
 const api=factory();
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 if(root)root.BENITEZHCostScenarios=api;
})(typeof globalThis!=="undefined"?globalThis:this,function(){
 const STORAGE_KEY="benitezh-cost-scenarios-v1",MAX_SCENARIOS=20,ALLOWED_MONTHS=[1,3,6,12,24,36,60];
 function createScenario(input,idFactory){
  const value=input&&typeof input==="object"?input:{};
  const name=String(value.name||"").trim();
  if(!name||name.length>48)throw new Error("Scenario name is required (up to 48 characters).");
  const months=Number(value.months),tax=Number(value.tax);
  if(!ALLOWED_MONTHS.includes(months))throw new Error("Choose a valid planning period.");
  if(!Number.isFinite(tax)||tax<0||tax>100)throw new Error("Tax estimate must be between 0 and 100 percent.");
  if(!Array.isArray(value.items)||value.items.length<1||value.items.length>50)throw new Error("A scenario must contain at least one tool (maximum 50).");
  const items=value.items.map(item=>{
   if(!item||typeof item!=="object")throw new Error("Scenario tool data is invalid.");
   if(typeof item.name!=="string"||!item.name.trim())throw new Error("Every saved tool needs a name.");
   const clean={};
   ["name","billingCycle","monthlyPrice","annualPrice","usageMonthly","setupFee","seats"].forEach(key=>{clean[key]=String(item[key]??"").slice(0,100);});
   return clean;
  });
  const total=Number(value.total),perSeat=Number(value.perSeat);
  if(!Number.isFinite(total)||total<0||!Number.isFinite(perSeat)||perSeat<0)throw new Error("Scenario estimate is invalid.");
  const createdAt=typeof value.createdAt==="string"&&!Number.isNaN(Date.parse(value.createdAt))?value.createdAt:new Date().toISOString();
  const id=typeof idFactory==="function"?String(idFactory()):"scenario-"+Math.random().toString(36).slice(2,11);
  return {id,name,months,tax,items,total,perSeat,createdAt};
 }
 function normalizeScenarios(value){
  if(!Array.isArray(value))return [];
  return value.slice(0,MAX_SCENARIOS).map(item=>{try{return createScenario(item,()=>String(item.id||"").trim()||"scenario-"+Math.random().toString(36).slice(2,11));}catch(_){return null;}}).filter(Boolean);
 }
 function upsertScenario(scenarios,scenario){
  const current=normalizeScenarios(scenarios),next=createScenario(scenario,()=>String(scenario.id||"").trim()||"scenario-"+Math.random().toString(36).slice(2,11));
  return [next,...current.filter(item=>item.id!==next.id)].slice(0,MAX_SCENARIOS);
 }
 function removeScenario(scenarios,id){return normalizeScenarios(scenarios).filter(item=>item.id!==String(id));}
 return {STORAGE_KEY,MAX_SCENARIOS,createScenario,normalizeScenarios,upsertScenario,removeScenario};
});
