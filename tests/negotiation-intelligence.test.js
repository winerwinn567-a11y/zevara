const test=require("node:test");
const assert=require("node:assert/strict");
const {buildNegotiationBrief}=require("../features/negotiation-intelligence.js");

const base={
 vendor:"Acme CRM",plan:"Business",currency:"USD",billingPeriod:"annual",
 currentAnnualSpend:12000,quotedAnnualSpend:15000,seats:20,unusedSeats:3,
 targetReductionPercent:10,maxAcceptableIncreasePercent:5,
 renewalDate:"2027-01-15",alternatives:["Alternative CRM"],evidenceUrls:["https://vendor.example/pricing"]
};

test("calculates renewal increase, target, walk-away ceiling, and seat leverage",()=>{
 const r=buildNegotiationBrief(base);
 assert.equal(r.increase.amount,3000);
 assert.equal(r.increase.percent,25);
 assert.equal(r.targets.openingAnnualPrice,13500);
 assert.equal(r.targets.walkAwayAnnualPrice,12600);
 assert.equal(r.targets.targetAboveWalkAway,true);
 assert.match(r.targetGuidance,/above your walk-away ceiling/i);
 assert.equal(r.potentialAnnualSavingsVsQuote,1500);
 assert.equal(r.seatOptimization.unusedSeats,3);
 assert.equal(r.seatOptimization.utilizationPercent,85);
});

test("keeps the result grounded in entered values and labels user-supplied evidence",()=>{
 const r=buildNegotiationBrief(base);
 assert.equal(r.evidence.status,"user-supplied links; not independently verified");
 assert.match(r.methodology,/does not fetch or verify/i);
 assert.equal(r.alternatives[0],"Alternative CRM");
});

test("builds a usable negotiation email without invented market claims",()=>{
 const r=buildNegotiationBrief(base);
 assert.match(r.emailDraft,/15,000/);
 assert.match(r.emailDraft,/13,500/);
 assert.match(r.emailDraft,/unused seats/i);
 assert.doesNotMatch(r.emailDraft,/market average|industry benchmark/i);
});

test("supports zero unused seats and zero target reduction",()=>{
 const r=buildNegotiationBrief({...base,unusedSeats:0,targetReductionPercent:0});
 assert.equal(r.targets.openingAnnualPrice,15000);
 assert.equal(r.seatOptimization.utilizationPercent,100);
});

test("validates required vendor, positive spend, seats, percentages, dates, and HTTPS evidence",()=>{
 assert.throws(()=>buildNegotiationBrief({...base,vendor:" "}),/vendor/i);
 assert.throws(()=>buildNegotiationBrief({...base,currentAnnualSpend:0}),/current annual spend/i);
 assert.throws(()=>buildNegotiationBrief({...base,seats:0}),/seats/i);
 assert.throws(()=>buildNegotiationBrief({...base,unusedSeats:21}),/unused seats/i);
 assert.throws(()=>buildNegotiationBrief({...base,targetReductionPercent:101}),/target reduction/i);
 assert.throws(()=>buildNegotiationBrief({...base,maxAcceptableIncreasePercent:-1}),/acceptable increase/i);
 assert.throws(()=>buildNegotiationBrief({...base,renewalDate:"2027-02-30"}),/date/i);
 assert.throws(()=>buildNegotiationBrief({...base,evidenceUrls:["http://vendor.example"]}),/HTTPS/i);
});

test("rejects invalid currency and billing periods",()=>{
 assert.throws(()=>buildNegotiationBrief({...base,currency:"US"}),/currency/i);
 assert.throws(()=>buildNegotiationBrief({...base,billingPeriod:"weekly"}),/billing period/i);
});

test("does not mutate user input",()=>{
 const input=JSON.parse(JSON.stringify(base)),before=JSON.stringify(input);
 buildNegotiationBrief(input);
 assert.equal(JSON.stringify(input),before);
});
