"use strict";
(function(root,factory){const api=factory();if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.BENITEZHStacks=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
 const STORAGE_KEY="zevara-decision-os-saved-stacks-v1";
 function createStack(catalog,ids,label,savedAt){
  if(!Array.isArray(ids)||ids.length===0)throw new Error("Choose at least one tool");
  if(new Set(ids).size!==ids.length)throw new Error("Duplicate tools are not allowed");
  const byId=new Map((Array.isArray(catalog)?catalog:[]).map(t=>[t.id,t]));
  const tools=ids.map(id=>byId.get(id));
  if(tools.some(t=>!t))throw new Error("A selected tool was not found in the catalog");
  return {id:Math.random().toString(36).slice(2),tools,total:tools.reduce((sum,t)=>sum+(Number.isFinite(Number(t.price))?Number(t.price):0),0),savedAt,label:String(label||"").trim()||"My Stack"};
 }
 function analyzeStack(tools){
  const list=Array.isArray(tools)?tools:[];
  const known=list.filter(t=>t.price!==null&&t.price!==undefined&&t.price!==""&&Number.isFinite(Number(t.price)));
  return {toolCount:list.length,knownMonthlyTotal:known.reduce((s,t)=>s+Number(t.price),0),unpricedCount:list.length-known.length,categoryCount:new Set(list.map(t=>t.category||t.cat).filter(Boolean)).size};
 }
 return {STORAGE_KEY,createStack,analyzeStack};
});
