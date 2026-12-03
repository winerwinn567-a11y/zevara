(function(root){
  "use strict";

  const STOP_WORDS = new Set(["the","and","for","with","from","that","this","your","you","are","into","tool","tools","software","platform","team","teams","business","use","using","to","of","in","a","an","or","my","our","we","need","want"]);
  function words(value){
    return String(value||"").toLowerCase().normalize("NFKD")
      .replace(/[^a-z0-9]+/g," ").trim().split(/\s+/)
      .filter(word=>word.length>2&&!STOP_WORDS.has(word));
  }
  function phrases(value){
    const list=Array.isArray(value)?value:String(value||"").split(/[,;\n]+/);
    return [...new Set(list.map(item=>String(item||"").trim()).filter(Boolean))].slice(0,8);
  }
  function httpsUrl(value){
    if(typeof value!=="string"||!value.trim())return null;
    try{const url=new URL(value);return url.protocol==="https:"?url.href:null;}catch(_){return null;}
  }
  function resolveOfficialWebsite(tool){
    if(!tool)return null;
    // Only explicitly designated official-site fields are eligible.
    // Affiliate, pricing, feature, and tracking URLs must never be substituted.
    const candidate=tool.officialWebsiteUrl||tool.officialUrl||tool.websiteUrl;
    const safe=httpsUrl(candidate);
    if(!safe)return null;
    try{return new URL(safe).origin+"/";}catch(_){return null;}
  }
  function evaluateDecision(input,catalog){
    const options=input||{};
    const goal=String(options.goal||"").trim();
    if(!goal)throw new Error("Enter the decision goal first.");
    const shortlist=[...new Set(Array.isArray(options.shortlist)?options.shortlist:[])];
    if(shortlist.length<2||shortlist.length>5)throw new Error("Choose two to five products for your shortlist.");
    const items=Array.isArray(catalog)?catalog:[];
    const selected=shortlist.map(slug=>items.find(item=>item&&item.slug===slug));
    if(selected.some(item=>!item))throw new Error("One or more selected products are not in the catalog.");
    const goalTerms=words(goal);
    const priorityPhrases=phrases(options.priorities);
    const concernPhrases=phrases(options.concerns);
    const requirementPhrases=phrases(options.requirements);
    const ranking=selected.map(tool=>{
      const fields={
        name:words(tool.name),
        category:words(tool.cat||tool.category),
        bestFor:words(tool.bestFor),
        description:words(tool.desc||tool.description),
        strengths:words((Array.isArray(tool.pros)?tool.pros:[]).join(" "))
      };
      const positive=new Set([...fields.name,...fields.category,...fields.bestFor,...fields.description,...fields.strengths]);
      const goalMatches=goalTerms.filter(term=>positive.has(term));
      let score=0;
      goalMatches.forEach(term=>{
        if(fields.name.includes(term))score+=6;
        else if(fields.bestFor.includes(term))score+=5;
        else if(fields.category.includes(term))score+=4;
        else if(fields.description.includes(term))score+=3;
        else if(fields.strengths.includes(term))score+=2;
      });
      const reasons=[];
      if(goalMatches.length)reasons.push("Goal overlap: "+goalMatches.join(", "));
      const priorityMatches=[];
      priorityPhrases.forEach(phrase=>{
        const terms=words(phrase),matched=terms.filter(term=>positive.has(term));
        if(matched.length){
          score+=4+matched.length*2;
          priorityMatches.push({phrase,matched});
          reasons.push("Priority match for “"+phrase+"”: "+matched.join(", "));
        }
      });
      const tradeOffs=[];
      const limitations=words((Array.isArray(tool.cons)?tool.cons:[]).join(" "));
      concernPhrases.forEach(phrase=>{
        const terms=words(phrase),matched=terms.filter(term=>limitations.includes(term));
        if(matched.length){
          score-=matched.length*3;
          tradeOffs.push({concern:phrase,matched});
          reasons.push("Listed trade-off related to “"+phrase+"”: "+matched.join(", "));
        }
      });
      const requirements=requirementPhrases.map(phrase=>{
        const terms=words(phrase),matched=terms.filter(term=>positive.has(term));
        return {phrase,status:terms.length>0&&matched.length===terms.length?"listed":"not-evidenced",matched};
      });
      const evidenceFields=[
        Boolean(tool.cat||tool.category),Boolean(tool.bestFor),Boolean(tool.desc||tool.description),
        Array.isArray(tool.pros)&&tool.pros.length>0,Array.isArray(tool.cons)&&tool.cons.length>0
      ];
      const evidenceCoverage=evidenceFields.filter(Boolean).length;
      const sourceEvidence=(Array.isArray(tool.sources)?tool.sources:[]).map(source=>{
        const url=source&&httpsUrl(source.url);
        if(!url)return null;
        return {
          url,
          kind:typeof source.kind==="string"?source.kind.slice(0,80):"source",
          checkedAt:typeof source.checkedAt==="string"?source.checkedAt.slice(0,40):""
        };
      }).filter(Boolean);
      if(!reasons.length)reasons.push("No clear match was found in the current catalog fields.");
      return {
        tool,score,goalMatches,priorityMatches,tradeOffs,requirements,evidenceCoverage,sourceEvidence,
        officialWebsiteUrl:resolveOfficialWebsite(tool),reasons
      };
    }).sort((a,b)=>b.score-a.score||String(a.tool.name||"").localeCompare(String(b.tool.name||"")));

    const top=ranking[0],runnerUp=ranking[1];
    let status="close-call",winner=null;
    const verificationReasons=[];
    const recordsNeedVerification=selected.some(tool=>tool.verificationStatus!=="verified");
    const requirementsNeedVerification=Boolean(top&&requirementPhrases.length&&top.requirements.some(item=>item.status!=="listed"));
    if(!top||top.score<=0||top.evidenceCoverage<3)status="insufficient-evidence";
    else if(recordsNeedVerification){
      status="needs-verification";
      verificationReasons.push("One or more shortlisted catalog records are marked for source verification.");
    }
    if(top&&requirementsNeedVerification){
      status="needs-verification";
      verificationReasons.push("At least one must-have requirement is not evidenced in the top-ranked catalog record.");
    }
    if(status==="close-call"){
      const gap=top.score-(runnerUp?runnerUp.score:0);
      const margin=Math.max(4,Math.ceil(Math.max(top.score,1)*0.2));
      if(gap>=margin){status="leading-fit";winner=top.tool;}
    }
    return {
      goal,priorities:priorityPhrases,concerns:concernPhrases,requirements:requirementPhrases,
      status,winner,verificationReasons,ranking,
      methodology:"Transparent catalog matching: goal terms are weighted by field (name 6, best-for 5, category 4, description 3, listed strengths 2); each matched priority adds 4 plus 2 per matching term; a concern found in listed limitations subtracts 3 per matching term. Missing information is not treated as proof that a product lacks a capability. Prices, ratings, affiliate status, and unsupported claims are not used."
    };
  }

  function createDecisionDNA(input){
    const options=input||{};
    const uniquePhrases=value=>{
      const seen=new Set();
      return phrases(value).filter(item=>{const key=item.toLocaleLowerCase();if(seen.has(key))return false;seen.add(key);return true;});
    };
    const profile={
      schemaVersion:1,
      priorities:uniquePhrases(options.priorities),
      concerns:uniquePhrases(options.concerns),
      requirements:uniquePhrases(options.requirements),
      updatedAt:new Date().toISOString()
    };
    if(!profile.priorities.length&&!profile.concerns.length&&!profile.requirements.length)throw new Error("Add at least one preference before saving Decision DNA.");
    return profile;
  }
  function applyDecisionDNA(input,profile){
    if(!profile||profile.schemaVersion!==1)throw new Error("Unsupported Decision DNA profile version.");
    for(const key of ["priorities","concerns","requirements"]){
      if(!Array.isArray(profile[key])||profile[key].some(value=>typeof value!=="string"||!value.trim()))throw new Error("Invalid Decision DNA profile.");
    }
    const current={...(input||{})};
    for(const key of ["priorities","concerns","requirements"]){
      const existing=phrases(current[key]);
      current[key]=existing.length?existing:profile[key].slice(0,8);
    }
    return current;
  }
  const api={evaluateDecision,resolveOfficialWebsite,createDecisionDNA,applyDecisionDNA};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.BENITEZHDecisionEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this);
