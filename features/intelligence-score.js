(function(root){"use strict";
function calculateScore(criteria){
 const rows=Array.isArray(criteria)?criteria:[];if(!rows.length||rows.length>30)throw new Error("Add between 1 and 30 criteria.");
 const seen=new Set();let ratedWeight=0,totalWeight=0,weighted=0;
 const normalizedWeights=rows.map(row=>{const name=String(row.criterion||"").trim(),weight=Number(row.weight);if(!name||name.length>100)throw new Error("Each criterion needs a name up to 100 characters.");const key=name.toLowerCase();if(seen.has(key))throw new Error("Criterion names must be unique.");seen.add(key);if(!Number.isInteger(weight)||weight<1||weight>5)throw new Error("Each weight must be an integer from 1 to 5.");totalWeight+=weight;const unknown=row.rating===null||row.rating===undefined||row.rating==="";if(!unknown){const rating=Number(row.rating);if(!Number.isInteger(rating)||rating<1||rating>5)throw new Error("Ratings must be 1 to 5, or left unknown.");weighted+=rating*weight;ratedWeight+=weight;}return {criterion:name,weight,weightPercent:0,rating:unknown?null:Number(row.rating)};});
 normalizedWeights.forEach(row=>row.weightPercent=Math.round(row.weight/totalWeight*10000)/100);
 const score=ratedWeight?Math.round(weighted/(ratedWeight*5)*10000)/100:null;
 return {score,maxScore:5,coverage:Math.round(ratedWeight/totalWeight*10000)/100,ratedWeight,totalWeight,normalizedWeights,disclaimer:"This is a user-entered, criteria-weighted score—not a BENITEZH editorial rating, vendor audit, or independently verified assessment."};
}
const api={calculateScore};if(typeof module!=="undefined"&&module.exports)module.exports=api;root.BENITEZHIntelligenceScore=api;
})(typeof globalThis!=="undefined"?globalThis:this);