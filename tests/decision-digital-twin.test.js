const test=require("node:test");
const assert=require("node:assert/strict");
const {simulateDecision,compareScenarios}=require("../features/decision-digital-twin.js");

const vendor={id:"alpha",name:"Alpha",startingSeats:10,pricePerSeatMonthly:20,fixedMonthly:100,addOnMonthly:50,annualSeatGrowthPct:20,annualPriceIncreasePct:5,setupCost:500,migrationCost:300,trainingCostPerSeat:10,implementationHours:4,hourlyRate:50};

test("calculates a transparent 12-month baseline including one-time costs",()=>{
  const result=simulateDecision({vendor,months:12,scenario:"base"});
  assert.equal(result.months,12);
  assert.equal(result.startingSeats,10);
  assert.equal(result.endingSeats,10);
  assert.equal(result.oneTimeCost,1100);
  assert.equal(result.subscriptionCost,4200);
  assert.equal(result.totalCost,5300);
});

test("applies seat growth and price increases at annual boundaries only",()=>{
  const result=simulateDecision({vendor,months:24,scenario:"base"});
  assert.equal(result.endingSeats,12);
  assert.equal(result.subscriptionCost,9024);
  assert.equal(result.totalCost,10124);
});

test("compares low, base and high growth scenarios with explicit multipliers",()=>{
  const results=compareScenarios({vendors:[vendor],months:36});
  assert.deepEqual(results.map(x=>x.scenario),["low","base","high"]);
  assert.ok(results[0].totalCost<results[1].totalCost);
  assert.ok(results[1].totalCost<results[2].totalCost);
});

test("validates period, required vendor data and bounded assumptions",()=>{
  assert.throws(()=>simulateDecision({vendor,months:0}),/period/i);
  assert.throws(()=>simulateDecision({vendor:{...vendor,name:" "},months:12}),/name/i);
  assert.throws(()=>simulateDecision({vendor:{...vendor,annualPriceIncreasePct:250},months:12}),/price increase/i);
});

test("compares multiple vendors and ranks by total cost without mutating inputs",()=>{
  const second={...vendor,id:"beta",name:"Beta",pricePerSeatMonthly:10};
  const input=[vendor,second];
  const result=compareScenarios({vendors:input,months:12,scenario:"base"});
  assert.equal(result.vendors[0].vendorId,"beta");
  assert.equal(input[0].pricePerSeatMonthly,20);
});

test("rejects more than eight vendor candidates",()=>{
  const vendors=Array.from({length:9},(_,i)=>({...vendor,id:String(i),name:"Vendor "+i}));
  assert.throws(()=>compareScenarios({vendors,months:12}),/8 vendors/i);
});
