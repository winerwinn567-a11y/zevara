(function(root){
 "use strict";
 function amount(value,label){
  if(value===undefined||value===null||value==="")return 0;
  const n=Number(value);
  if(!Number.isFinite(n))throw new Error(label+" must be a valid number.");
  if(n<0)throw new Error(label+" must be non-negative.");
  return n;
 }
 function estimateSwitchingCost(input){
  input=input||{};
  const labels=[
   ["migration","Migration and setup"],["dataTransfer","Data export and transfer"],
   ["training","Training"],["downtime","Downtime and lost productivity"],
   ["contractExit","Contract exit and cancellation"],["overlap","Overlapping subscriptions"],
   ["other","Other costs"]
  ];
  const items=labels.map(([key,label])=>({key,label,value:amount(input[key],label)}));
  const total=items.reduce((sum,x)=>sum+x.value,0);
  const currentMonthlyCost=amount(input.currentMonthlyCost,"Current monthly software cost");
  const replacementMonthlyCost=amount(input.replacementMonthlyCost,"Replacement monthly software cost");
  const monthlySavings=Math.round((currentMonthlyCost-replacementMonthlyCost)*100)/100;
  const currency=String(input.currency||"USD").trim().toUpperCase();
  if(!/^[A-Z]{3}$/.test(currency))throw new Error("Enter a valid three-letter currency code.");
  const paybackMonths=monthlySavings>0?Math.round((total/monthlySavings)*100)/100:null;
  const paybackStatus=monthlySavings>0
   ?(total===0?"No transition cost; break-even is immediate.":"Estimated break-even after "+paybackMonths+" months.")
   :"No positive monthly savings from the entered costs.";
  return {items,total,currency,currentMonthlyCost,replacementMonthlyCost,monthlySavings,paybackMonths,paybackStatus,note:"Estimate based only on the costs and monthly prices you entered. It excludes costs you have not identified and does not guarantee future savings."};
 }
 function recommendPlan(input){
  input=input||{};
  const budget=amount(input.budget,"Budget");
  const required=Array.isArray(input.required)?input.required.map(x=>String(x).trim()).filter(Boolean):[];
  const plans=Array.isArray(input.plans)?input.plans:[];
  if(!plans.length)throw new Error("Add at least one plan with a name and monthly price.");
  const evaluated=plans.map((p,index)=>{
   const features=Array.isArray(p.features)?p.features.map(x=>String(x).toLowerCase()):[];
   const missing=required.filter(x=>!features.includes(x.toLowerCase()));
   const price=amount(p.monthly,"Plan monthly price");
   return {name:String(p.name||("Plan "+(index+1))),monthly:price,missingFeatures:missing,withinBudget:price<=budget,featureCoverage:required.length-missing.length};
  });
  evaluated.sort((a,b)=>(a.missingFeatures.length-b.missingFeatures.length)||(Number(b.withinBudget)-Number(a.withinBudget))||(a.monthly-b.monthly));
  const recommended=evaluated.find(p=>p.missingFeatures.length===0&&p.withinBudget)||null;
  return {recommended,plans:evaluated,required,budget,missingFeatures:recommended?recommended.missingFeatures:required,note:recommended?"Selected from the plan details you entered: it covers all listed requirements and is within budget.":"No entered plan covers every requirement within budget. Review the trade-offs below; no vendor plan data was independently verified."};
 }
 function buildWorkflow(steps){
  const clean=(Array.isArray(steps)?steps:[]).map(x=>String(x||"").trim()).filter(Boolean);
  if(!clean.length)throw new Error("Add at least one workflow step.");
  return {steps:clean,stepDetails:clean.map((step,index)=>({number:index+1,label:step,capabilityPrompt:"What software capability is needed for this step?",ownerPrompt:"Who is responsible for this step?"})),note:"Workflow outline generated from your inputs. It does not imply that specific vendors or integrations have been verified."};
 }
 function createDecisionReport(input){
  input=input||{};
  const title=String(input.title||"").trim();
  if(!title)throw new Error("Add a decision title.");
  const list=k=>(Array.isArray(input[k])?input[k]:[]).map(x=>String(x||"").trim()).filter(Boolean);
  return {title,options:list("options"),criteria:list("criteria"),evidence:list("evidence"),risks:list("risks"),nextSteps:list("nextSteps"),createdAt:new Date().toISOString(),note:"This report contains user-provided information. It does not independently validate claims, prices, or vendor statements."};
 }
 const api={estimateSwitchingCost,recommendPlan,buildWorkflow,createDecisionReport};
 if(typeof module!=="undefined"&&module.exports)module.exports=api;
 if(root)root.BENITEZHDecisionTools=api;
})(typeof globalThis!=="undefined"?globalThis:this);
