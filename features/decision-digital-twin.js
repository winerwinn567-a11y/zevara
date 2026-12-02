(function(root){
  "use strict";
  const PERIODS=[6,12,24,36];
  const SCENARIOS={low:0.5,base:1,high:1.5};
  const LIMITS={startingSeats:100000,price:1000000,cost:100000000,hours:100000};
  function number(value,label,min,max){
    const n=Number(value);
    if(!Number.isFinite(n)||n<min||n>max)throw new Error(label+" must be between "+min+" and "+max+".");
    return n;
  }
  function normalizeVendor(vendor){
    if(!vendor||typeof vendor!=="object")throw new Error("Vendor assumptions are required.");
    const name=String(vendor.name||"").trim().slice(0,80);
    if(!name)throw new Error("Vendor name is required.");
    return {
      id:String(vendor.id||name.toLowerCase().replace(/[^a-z0-9]+/g,"-")).slice(0,80),
      name,
      startingSeats:number(vendor.startingSeats,"Starting seats",1,LIMITS.startingSeats),
      pricePerSeatMonthly:number(vendor.pricePerSeatMonthly,"Monthly price per seat",0,LIMITS.price),
      fixedMonthly:number(vendor.fixedMonthly??0,"Fixed monthly fee",0,LIMITS.cost),
      addOnMonthly:number(vendor.addOnMonthly??0,"Monthly add-on cost",0,LIMITS.cost),
      annualSeatGrowthPct:number(vendor.annualSeatGrowthPct??0,"Annual seat growth",0,100),
      annualPriceIncreasePct:number(vendor.annualPriceIncreasePct??0,"Annual price increase",0,100),
      setupCost:number(vendor.setupCost??0,"Setup cost",0,LIMITS.cost),
      migrationCost:number(vendor.migrationCost??0,"Migration cost",0,LIMITS.cost),
      trainingCostPerSeat:number(vendor.trainingCostPerSeat??0,"Training cost per seat",0,LIMITS.cost),
      implementationHours:number(vendor.implementationHours??0,"Implementation hours",0,LIMITS.hours),
      hourlyRate:number(vendor.hourlyRate??0,"Hourly rate",0,LIMITS.price)
    };
  }
  function money(value){return Math.round((value+Number.EPSILON)*100)/100;}
  function simulateDecision(input){
    const vendor=normalizeVendor(input&&input.vendor);
    const months=Number(input&&input.months);
    if(!PERIODS.includes(months))throw new Error("Planning period must be 6, 12, 24 or 36 months.");
    const scenario=input&&input.scenario||"base";
    if(!Object.prototype.hasOwnProperty.call(SCENARIOS,scenario))throw new Error("Choose a low, base or high growth scenario.");
    const growthMultiplier=SCENARIOS[scenario];
    let subscriptionCost=0,endingSeats=vendor.startingSeats;
    for(let month=1;month<=months;month++){
      const completedYears=Math.floor((month-1)/12);
      endingSeats=Math.ceil(vendor.startingSeats*Math.pow(1+(vendor.annualSeatGrowthPct*growthMultiplier/100),completedYears));
      const priceFactor=Math.pow(1+vendor.annualPriceIncreasePct/100,completedYears);
      subscriptionCost+=endingSeats*vendor.pricePerSeatMonthly*priceFactor+vendor.fixedMonthly+vendor.addOnMonthly;
    }
    const oneTimeCost=vendor.setupCost+vendor.migrationCost+(vendor.trainingCostPerSeat*vendor.startingSeats)+(vendor.implementationHours*vendor.hourlyRate);
    const totalCost=money(subscriptionCost+oneTimeCost);
    const averageMonthlyCost=money(totalCost/months);
    return {vendorId:vendor.id,vendorName:vendor.name,months,scenario,startingSeats:vendor.startingSeats,endingSeats,subscriptionCost:money(subscriptionCost),oneTimeCost:money(oneTimeCost),totalCost,averageMonthlyCost,costPerStartingSeatPerMonth:money(totalCost/(vendor.startingSeats*months)),assumptions:{annualSeatGrowthPct:vendor.annualSeatGrowthPct,scenarioGrowthMultiplier:growthMultiplier,annualPriceIncreasePct:vendor.annualPriceIncreasePct,priceIncreaseCompoundsAnnually:true,seatGrowthAppliedAtAnniversary:true}};
  }
  function compareScenarios(input){
    const vendors=Array.isArray(input&&input.vendors)?input.vendors:[];
    if(!vendors.length)throw new Error("Add at least one vendor to compare.");
    if(vendors.length>8)throw new Error("Compare no more than 8 vendors at a time.");
    const months=Number(input.months);
    const scenario=input.scenario||"base";
    const results=vendors.map(vendor=>simulateDecision({vendor,months,scenario})).sort((a,b)=>a.totalCost-b.totalCost||a.vendorName.localeCompare(b.vendorName));
    return {months,scenario,vendors:results,lowestCostVendorId:results[0].vendorId,highestCostVendorId:results[results.length-1].vendorId};
  }
  function simulateFailureScenarios(input){
    const scenarios=Array.isArray(input&&input.scenarios)?input.scenarios:[];
    if(scenarios.length<1||scenarios.length>12)throw new Error("Add one to twelve failure scenarios.");
    const results=scenarios.map((scenario,index)=>{
      if(!scenario||typeof scenario!=="object")throw new Error("Each failure scenario must be an object.");
      const name=String(scenario.name||"").trim().slice(0,100);
      if(!name)throw new Error("Failure scenario name is required.");
      const likelihoodPct=number(scenario.likelihoodPct,"Likelihood",0,100);
      const impactCost=number(scenario.impactCost,"Impact cost",0,LIMITS.cost);
      const mitigationEffectivenessPct=number(scenario.mitigationEffectivenessPct??0,"Mitigation effectiveness",0,100);
      const grossExposure=money(impactCost*likelihoodPct/100);
      const residualImpactCost=money(impactCost*(1-mitigationEffectivenessPct/100));
      const residualExposure=money(residualImpactCost*likelihoodPct/100);
      return {id:String(scenario.id||("risk-"+(index+1))).slice(0,80),name,likelihoodPct,impactCost,mitigationEffectivenessPct,grossExposure,residualImpactCost,residualExposure,exposureReduction:money(grossExposure-residualExposure)};
    }).sort((a,b)=>b.residualExposure-a.residualExposure||a.name.localeCompare(b.name));
    return {scenarios:results,totalGrossExposure:money(results.reduce((sum,item)=>sum+item.grossExposure,0)),totalResidualExposure:money(results.reduce((sum,item)=>sum+item.residualExposure,0)),scenarioCount:results.length,methodology:"User-entered likelihood and cost impact are multiplied to estimate planning exposure. Mitigation effectiveness is an assumption applied to impact, not likelihood. These are scenario estimates, not forecasts or verified probabilities."};
  }
  const api={PERIODS,SCENARIOS,normalizeVendor,simulateDecision,compareScenarios,simulateFailureScenarios};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.BENITEZHDecisionDigitalTwin=api;
})(typeof globalThis!=="undefined"?globalThis:this);
