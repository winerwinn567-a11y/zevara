(function(root){
"use strict";
function assess(controls,answers){
 if(!Array.isArray(controls))throw new Error("Controls must be an array.");
 answers=answers||{};
 let total=0,earned=0,answered=0,unknown=0;const priority=[];
 for(const c of controls){
  if(!c||typeof c.id!=="string"||!c.id.trim()||!Number.isFinite(c.weight)||c.weight<=0)throw new Error("Each control needs an id and positive weight.");
  const answer=answers[c.id]||"unknown";
  if(!["yes","no","unknown"].includes(answer))throw new Error("Invalid answer for "+c.id+".");
  total+=c.weight;
  if(answer==="yes"){earned+=c.weight;answered++;}
  else {if(answer==="no")answered++;else unknown++;priority.push({id:c.id,weight:c.weight,answer});}
 }
 priority.sort((a,b)=>b.weight-a.weight||(a.answer==="no"?-1:1));
 const score=answered>0&&total?Math.round(earned/total*100):null;
 let level="Not assessed";
 if(answered>0){level=score>=85?"Stronger self-reported controls":score>=60?"Some controls need attention":"Priority improvements needed";}
 return {score,level,answered,unknown,total:controls.length,priority};
}
const api={assess};if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.BENITEZHSecurityInsights=api;
})(typeof globalThis!=="undefined"?globalThis:this);
