const test=require("node:test");const assert=require("node:assert/strict");const {buildRenewalPlan,summarizeRenewalPortfolio}=require("../features/renewal-planner.js");
test("calculates renewal and notice deadline from contract term",()=>{const r=buildRenewalPlan({startDate:"2026-01-31",termMonths:1,noticeDays:14,asOf:"2026-02-01"});assert.equal(r.renewalDate,"2026-02-28");assert.equal(r.cancellationDeadline,"2026-02-14");assert.equal(r.daysUntilRenewal,27);});
test("handles leap-year month end correctly",()=>{const r=buildRenewalPlan({startDate:"2024-01-31",termMonths:1,noticeDays:0,asOf:"2024-02-01"});assert.equal(r.renewalDate,"2024-02-29");});
test("reports notice deadline already passed",()=>{const r=buildRenewalPlan({startDate:"2026-01-01",termMonths:12,noticeDays:30,asOf:"2026-12-15"});assert.equal(r.status,"Notice deadline passed");});
test("rejects invalid dates and contract inputs",()=>{assert.throws(()=>buildRenewalPlan({startDate:"2026-02-30",termMonths:1,noticeDays:1,asOf:"2026-01-01"}),/date/i);assert.throws(()=>buildRenewalPlan({startDate:"2026-01-01",termMonths:0,noticeDays:1,asOf:"2026-01-01"}),/term/i);});
test("keeps a zero-day notice period valid",()=>{const r=buildRenewalPlan({startDate:"2026-01-01",termMonths:1,noticeDays:0,asOf:"2026-01-02"});assert.equal(r.cancellationDeadline,r.renewalDate);});

test("summarizes a renewal portfolio by deadline window and currency",()=>{
 const result=summarizeRenewalPortfolio([
  {name:"Legacy CRM",startDate:"2025-11-01",termMonths:2,noticeDays:30,cost:"100",currency:"USD"},
  {name:"New Email",startDate:"2025-12-01",termMonths:2,noticeDays:30,cost:"50",currency:"USD"},
  {name:"Analytics",startDate:"2025-12-01",termMonths:1,noticeDays:0,cost:"40",currency:"GBP"},
  {name:"No Cost Record",startDate:"2025-12-01",termMonths:12,noticeDays:30,cost:"",currency:"USD"}
 ],"2026-01-01");
 assert.equal(result.totalContracts,4);
 assert.equal(result.overdue,1);
 assert.equal(result.dueWithin30Days,2);
 assert.equal(result.dueWithin60Days,2);
 assert.equal(result.spendByCurrency.USD,150);
 assert.equal(result.spendByCurrency.GBP,40);
 assert.equal(result.annualizedSpendByCurrency.USD,1800);
 assert.equal(result.records[0].name,"Legacy CRM");
 assert.equal(result.records[0].daysUntilDeadline,-30);
});
test("keeps portfolio currency totals separate and excludes blank costs",()=>{
 const result=summarizeRenewalPortfolio([
  {name:"USD",startDate:"2026-01-01",termMonths:12,noticeDays:0,cost:"12",currency:"USD"},
  {name:"EUR",startDate:"2026-01-01",termMonths:12,noticeDays:0,cost:"7",currency:"EUR"},
  {name:"Unknown",startDate:"2026-01-01",termMonths:12,noticeDays:0,cost:"",currency:"USD"}
 ],"2026-01-01");
 assert.deepEqual(result.spendByCurrency,{EUR:7,USD:12});
 assert.deepEqual(result.annualizedSpendByCurrency,{EUR:84,USD:144});
});
test("rejects invalid portfolio dates, costs, and non-array inputs",()=>{
 assert.throws(()=>summarizeRenewalPortfolio(null,"2026-01-01"),/array/i);
 assert.throws(()=>summarizeRenewalPortfolio([{name:"Bad",startDate:"2026-01-01",termMonths:1,noticeDays:0,cost:"-1"}],"2026-01-01"),/cost/i);
 assert.throws(()=>summarizeRenewalPortfolio([],"2026-02-30"),/date/i);
});

test("renewal planner page exposes portfolio totals and deadline dashboard",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../renewal-planner/index.html"),"utf8");
 assert.ok(page.includes('id="portfolio-summary"'));
 assert.match(page,/summarizeRenewalPortfolio/);
 assert.match(page,/Currency totals are kept separate/);
});
