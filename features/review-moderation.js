(function(root){"use strict";
function validDate(value){if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return false;const d=new Date(value+"T00:00:00Z");return !Number.isNaN(d.getTime())&&d.toISOString().slice(0,10)===value;}
function analyzeReviews(reviews){
 const rows=Array.isArray(reviews)?reviews:[];if(!rows.length)throw new Error("Provide at least one review.");
 const normalized=rows.map((r,i)=>{const text=String(r&&r.text||"").trim();const date=String(r&&r.date||"").trim();if(!text||text.length>10000)throw new Error("Each review needs text up to 10,000 characters.");if(!validDate(date))throw new Error("Each review needs a valid date.");const rating=Number(r.rating);if(!Number.isInteger(rating)||rating<1||rating>5)throw new Error("Ratings must be integers from 1 to 5.");const clean=text.toLowerCase().replace(/https?:\/\/\S+/g," ").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ");return {text,date,rating,clean,index:i};});
 const flags=[],counts=new Map();normalized.forEach(r=>{if(r.clean.length>=12)counts.set(r.clean,(counts.get(r.clean)||0)+1);});
 const repeated=[...counts.values()].reduce((n,c)=>n+(c>1?c:0),0);if(repeated>=2)flags.push("Repeated or near-identical review text appears in the submitted sample.");
 const byDate=new Map();normalized.forEach(r=>byDate.set(r.date,(byDate.get(r.date)||0)+1));if([...byDate.values()].some(c=>c>=3))flags.push("A same-day review cluster appears in this sample; check whether the timing has a legitimate explanation.");
 const short=normalized.filter(r=>r.clean.length>0&&r.clean.split(" ").length<=3).length;if(short>=3&&short/normalized.length>=.5)flags.push("Many reviews are unusually short; consider reviewing their context and usefulness.");
 const extreme=normalized.filter(r=>r.rating===5).length;if(normalized.length>=5&&extreme/normalized.length>=.9)flags.push("Ratings are heavily concentrated at the highest score; compare against a broader, balanced sample.");
 return {reviewCount:normalized.length,flags,verdict:flags.length?"Needs human review":"No heuristic flags in this sample",disclaimer:"These simple text and timing heuristics are not proof of fraud, manipulation, or reviewer identity. Sample selection, platform rules, and context matter; review manually before taking action."};
}
const api={analyzeReviews};if(typeof module!=="undefined"&&module.exports)module.exports=api;root.BENITEZHReviewModeration=api;
})(typeof globalThis!=="undefined"?globalThis:this);