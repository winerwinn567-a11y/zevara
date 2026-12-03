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

 function importWorkspace(payload,catalog,existingStacks){
  if(!payload||payload.format!=="BENITEZH Saved Stacks"||payload.version!==1)throw new Error("Unsupported workspace export");
  if(!Array.isArray(payload.stacks))throw new Error("Invalid workspace export");
  if(payload.stacks.length>100)throw new Error("Workspace export cannot contain more than 100 stacks");
  const byId=new Map((Array.isArray(catalog)?catalog:[]).map(t=>[String(t.id),t]));
  const current=Array.isArray(existingStacks)?existingStacks.slice():[];
  const used=new Set(current.map(s=>String(s&&s.id||"")));
  const imported=[];let skippedCount=0;
  for(const raw of payload.stacks){
   if(!raw||typeof raw!=="object"||!Array.isArray(raw.tools)||raw.tools.length===0||raw.tools.length>50){skippedCount++;continue;}
   const ids=raw.tools.map(t=>t&&String(t.id||""));
   if(ids.some(id=>!id)||new Set(ids).size!==ids.length||ids.some(id=>!byId.has(id))){skippedCount++;continue;}
   const tools=ids.map(id=>byId.get(id));
   let id=String(raw.id||"").slice(0,80);
   if(!id||used.has(id)){do{id=Math.random().toString(36).slice(2)+Math.random().toString(36).slice(2)}while(used.has(id));}
   used.add(id);
   const total=tools.reduce((sum,t)=>sum+(t.price!==null&&t.price!==undefined&&t.price!==""&&Number.isFinite(Number(t.price))?Number(t.price):0),0);
   imported.push({id,label:String(raw.label||"Imported stack").slice(0,48),savedAt:String(raw.savedAt||"Imported").slice(0,40),tools,total});
  }
  return {stacks:imported.concat(current),importedCount:imported.length,skippedCount};
 }
 return {STORAGE_KEY,createStack,analyzeStack,importWorkspace};
});
