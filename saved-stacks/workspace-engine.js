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
 function importWorkspace(payload,catalog,currentStacks){
  if(!payload||typeof payload!=="object"||payload.format!=="BENITEZH Saved Stacks"||payload.version!==1)throw new Error("Unsupported workspace export. Please choose a BENITEZH Saved Stacks version 1 JSON file.");
  if(!Array.isArray(payload.stacks))throw new Error("Invalid workspace export: stacks must be a list.");
  if(payload.stacks.length>100)throw new Error("Workspace import is limited to 100 stacks per file.");
  const byId=new Map((Array.isArray(catalog)?catalog:[]).filter(t=>t&&t.id!==undefined&&t.id!==null).map(t=>[String(t.id),t]));
  const existing=Array.isArray(currentStacks)?currentStacks:[];
  const usedIds=new Set(existing.filter(s=>s&&s.id!==undefined&&s.id!==null).map(s=>String(s.id)));
  const imported=[];let skippedCount=0;
  function newId(){let id;do{id="imported-"+Math.random().toString(36).slice(2,11);}while(usedIds.has(id));return id;}
  payload.stacks.forEach(stack=>{
   if(!stack||typeof stack!=="object"||!Array.isArray(stack.tools)||stack.tools.length<1||stack.tools.length>50){skippedCount++;return;}
   const toolIds=stack.tools.map(tool=>tool&&tool.id!==undefined&&tool.id!==null?String(tool.id):"");
   if(toolIds.some(id=>!id)||new Set(toolIds).size!==toolIds.length){skippedCount++;return;}
   const tools=toolIds.map(id=>byId.get(id));
   if(tools.some(tool=>!tool)){skippedCount++;return;}
   let id=stack.id===undefined||stack.id===null?"":String(stack.id).trim();
   if(!id||usedIds.has(id))id=newId();
   usedIds.add(id);
   const label=String(stack.label||"Imported stack").trim().slice(0,48)||"Imported stack";
   const savedAt=typeof stack.savedAt==="string"&&stack.savedAt.length<=40?stack.savedAt:"Imported";
   const total=tools.reduce((sum,tool)=>sum+(tool.price!==null&&tool.price!==undefined&&tool.price!==""&&Number.isFinite(Number(tool.price))?Number(tool.price):0),0);
   imported.push({id,label,savedAt,tools,total});
  });
  return {stacks:imported.concat(existing),importedCount:imported.length,skippedCount};
 }
 return {STORAGE_KEY,createStack,analyzeStack,importWorkspace};
});
