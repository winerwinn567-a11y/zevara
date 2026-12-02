(function(root){
"use strict";
const PERIODS=["monthly","annual"];
function validDate(value){
 const s=String(value||"").trim();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(s))throw new Error("Enter a valid renewal date.");
 const d=new Date(s+"T00:00:00Z");
 if(Number.isNaN(d.getTime())||d.toISOString().slice(0,10)!==s)throw new Error("Enter a valid renewal date.");
 return s;
}
function money(value,currency){
 return new Intl.NumberFormat("en-US",{style:"currency",currency,maximumFractionDigits:2}).format(value);
}
function buildNegotiationBrief(input){
 const x=input||{};
 const vendor=String(x.vendor||"").trim(),plan=String(x.plan||"").trim();
 if(!vendor)throw new Error("Vendor name is required.");
 let currency=String(x.currency||"USD").trim().toUpperCase();
 try{new Intl.NumberFormat("en-US",{style:"currency",currency}).format(1);}catch(e){throw new Error("Enter a valid three-letter currency code.");}
 if(!/^[A-Z]{3}$/.test(currency))throw new Error("Enter a valid three-letter currency code.");
 const billingPeriod=String(x.billingPeriod||"annual").toLowerCase();
 if(!PERIODS.includes(billingPeriod))throw new Error("Choose monthly or annual billing period.");
 const current=Number(x.currentAnnualSpend),quoted=Number(x.quotedAnnualSpend);
 if(!Number.isFinite(current)||current<=0)throw new Error("Current annual spend must be greater than zero.");
 if(!Number.isFinite(quoted)||quoted<=0)throw new Error("Quoted renewal price must be greater than zero.");
 const seats=Number(x.seats),unused=Number(x.unusedSeats);
 if(!Number.isInteger(seats)||seats<1||seats>100000)throw new Error("Seats must be a whole number from 1 to 100,000.");
 if(!Number.isInteger(unused)||unused<0||unused>seats)throw new Error("Unused seats must be between zero and total seats.");
 const reduction=Number(x.targetReductionPercent),maxIncrease=Number(x.maxAcceptableIncreasePercent);
 if(!Number.isFinite(reduction)||reduction<0||reduction>100)throw new Error("Target reduction must be between 0 and 100 percent.");
 if(!Number.isFinite(maxIncrease)||maxIncrease<0||maxIncrease>500)throw new Error("Maximum acceptable increase must be between 0 and 500 percent.");
 const renewalDate=validDate(x.renewalDate);
 const alternatives=Array.isArray(x.alternatives)?x.alternatives.map(v=>String(v||"").trim()).filter(Boolean).slice(0,10):[];
 const evidenceUrls=Array.isArray(x.evidenceUrls)?x.evidenceUrls.map(v=>String(v||"").trim()).filter(Boolean).slice(0,10):[];
 evidenceUrls.forEach(value=>{let u;try{u=new URL(value);}catch(e){throw new Error("Evidence links must be HTTPS URLs.");}if(u.protocol!=="https:")throw new Error("Evidence links must be HTTPS URLs.");});
 const opening=Math.round(quoted*(1-reduction/100)*100)/100;
 const walkAway=Math.round(current*(1+maxIncrease/100)*100)/100;
 const increaseAmount=Math.round((quoted-current)*100)/100;
 const increasePercent=Math.round((quoted-current)/current*10000)/100;
 const savings=Math.round((quoted-opening)*100)/100;
 const utilization=Math.round((seats-unused)/seats*10000)/100;
 const periodLabel=billingPeriod==="annual"?"annual":"annualized";
 const priceLabel=value=>money(value,currency);
 const targetAboveWalkAway=opening>walkAway;
 const targetGuidance=targetAboveWalkAway?"Your opening target is above your walk-away ceiling. Increase the requested reduction or raise your maximum acceptable increase before using this negotiation range.":"Your opening target is within your stated walk-away ceiling.";
 const seatNote=unused?("We currently have "+unused+" unused seats out of "+seats+". Please explain whether the renewal can be adjusted to our active-seat requirement or whether seats can be reduced before renewal."):"We have reviewed our seat allocation and currently report no unused seats.";
 const emailDraft="Subject: "+vendor+(plan?" "+plan:"")+" — renewal pricing discussion\n\nHello "+vendor+" team,\n\nWe are reviewing our upcoming renewal dated "+renewalDate+". Our current annual spend is "+priceLabel(current)+", while the quoted renewal is "+priceLabel(quoted)+", a change of "+priceLabel(increaseAmount)+" ("+increasePercent+"%).\n\n"+seatNote+"\n\nTo continue with the renewal, we would like to discuss an annual price of "+priceLabel(opening)+". Please share the available options, including any term, seat-count, or plan adjustments, and confirm all fees and conditions in writing.\n\nWe are also reviewing alternatives, so a clear and competitive proposal will help us make a timely decision.\n\nThank you,\n[Your name]";
 const negotiationPoints=[
  "Ask the vendor to itemize the quoted renewal and identify every price, seat, add-on, and fee change.",
  "Request a seat-count review and remove or reassign unused seats where the contract permits.",
  "Present the opening target of "+priceLabel(opening)+" as your requested outcome, not as a market benchmark.",
  "Ask for written options: same plan at a lower price, reduced seats, a lower tier, or a shorter commitment.",
  "Compare alternatives using verified feature, migration, support, and total-cost evidence before making a commitment."
 ];
 if(alternatives.length)negotiationPoints.push("Use the alternatives you listed ("+alternatives.join(", ")+") as options to evaluate; do not describe them as equivalent until their requirements are checked.");
 return {
  vendor,plan,currency,billingPeriod,renewalDate,
  spend:{currentAnnualSpend:current,quotedAnnualSpend:quoted},
  increase:{amount:increaseAmount,percent:increasePercent,direction:increaseAmount>0?"increase":increaseAmount<0?"decrease":"no change"},
  targets:{openingAnnualPrice:opening,walkAwayAnnualPrice:walkAway,requestedReductionPercent:reduction,maximumAcceptableIncreasePercent:maxIncrease,targetAboveWalkAway},
  targetGuidance,
  potentialAnnualSavingsVsQuote:savings,
  seatOptimization:{totalSeats:seats,unusedSeats:unused,activeSeats:seats-unused,utilizationPercent:utilization},
  alternatives,evidence:{links:evidenceUrls,status:evidenceUrls.length?"user-supplied links; not independently verified":"no evidence links supplied"},
  negotiationPoints,emailDraft,
  methodology:"Calculations use only the annualized spend, quote, seat counts, percentages, alternatives, and links entered by the user. The opening target is the quoted renewal reduced by the requested target percentage; the walk-away ceiling is current annual spend plus the user's maximum acceptable increase. This tool does not fetch or verify vendor prices, market benchmarks, contract terms, or competitor capabilities. Currency conversion, taxes, fees, and contract restrictions are not inferred."
 };
}
const api={buildNegotiationBrief};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
root.BENITEZHNegotiationIntelligence=api;
})(typeof globalThis!=="undefined"?globalThis:this);
