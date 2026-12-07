(function(root){
  "use strict";
  function words(value){return String(value||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g," ").trim().split(/\s+/).filter(Boolean);}
  // Function-first hybrid ranking.
  // Signals per query word (best field wins): exact name; head of the description (the product's main function,
  // medium-high weight); primary category (strong); raw category (strong only when the primary category agrees,
  // otherwise weak, so an accidental word in a category name cannot beat the product's function); use case (bestFor);
  // description elsewhere (medium-low); pros and alternatives (low). Generic words count at 0.3.
  // AI-powered / AI-native / AI-enabled / AI-driven / AI-first / AI-assisted describe a feature or positioning and are
  // removed from the head before matching: they do not make a product an AI tool. A bare AI in the head does.
  // Gate: exact name, whole phrase, a specific word in name / category / primary category / use case / head, two or
  // more specific words in strong fields, or an all-generic query. Description-only single-word mentions are dropped.
  const STOP=new Set(["a","an","and","the","of","for","to","in","on","with","by","or","my","our","your","best","top"]);
  // "management" alone is too generic to prove project-management relevance (audit B3); the whole phrase still counts.
  const GENERIC=new Set(["tool","tools","software","platform","app","apps","solution","solutions","management"]);
  const FIELD_WEIGHT={name:12,primary:10,head:7,bestFor:6,description:3,pros:1.5,alternatives:1};
  const RAW_CATEGORY_WEIGHT=5;
  const PHRASE_BONUS={name:60,category:40,bestFor:30,head:20,description:10,portfolio:20};
  // Admission uses the raw category, name, use case and head only. The primary category is a scoring signal and
  // cannot admit a product alone (a mapping error such as Stripe -> Finance & Accounting must not add a result).
  const HIGH_VALUE=["name","category","bestFor","head"];
  // Words that are often used as a modifier in category names ("Procurement & Purchasing Automation", "AI Presentation
  // Software"). For these a category match alone does not admit a product: the function must appear in the name, use
  // case or head (audit B1 and B4). Other category words keep admitting as before (e.g. "CRM", "Analytics").
  const CATEGORY_NEEDS_FUNCTION=new Set(["automation","ai"]);
  // Context that makes an "automation" word a workflow or integration claim (audit B4). In the head (the product's
  // main function) workflow words count. In the use case only connection words count: "automating ... workflows" there
  // often names the object of a vertical feature ("clinical documentation and care workflows").
  const HEAD_CONTEXT=new Set(["connect","connects","connecting","connected","integrate","integrates","integrating","integration","integrations","workflow","workflows","process","builder","orchestrating","orchestration","sync","syncing"]);
  const USE_CONTEXT=new Set(["connect","connects","connecting","integrate","integrates","integrating","integration","integrations","sync","syncing"]);
  function hasContext(list,context){
    if(list.some(w=>context.has(w)))return true;
    return context===USE_CONTEXT&&(" "+list.join(" ")+" ").includes(" no code ");
  }
  function automationAdmitted(fields){
    if(fields.name.includes("automation"))return true;
    const headHasAutomation=fields.head.includes("automation");
    const useHasAutomation=fields.bestFor.includes("automation");
    if(headHasAutomation&&(hasContext(fields.head,HEAD_CONTEXT)||hasContext(fields.bestFor,USE_CONTEXT)))return true;
    return useHasAutomation&&hasContext(fields.bestFor,USE_CONTEXT);
  }
  const ADMIT=["name","bestFor","head"];
  // Project-management function (audit 2026-12-07). A product is a project-management tool when project, product or
  // work management is the function its category, head or use case names, as a phrase. "task management" is not an
  // admission route: it describes personal task lists and planners (Todoist, TickTick, Sunsama, Akiflow), which are
  // reviewed as RELATED. A phrase preceded by an industry word (Construction Project Management) is a vertical, not
  // the general function. A head is cut at connecting words, so a feature list ("combining project management") is not
  // the main function.
  const PM_HEAD_STOP=/[.;:,]|\s(?:combining|connecting|including|plus|with|for|built|that|to|from|in|across|using)\s/i;
  const PM_VERTICAL=new Set(["construction","residential","commercial","legal","restaurant","professional","field","service","services","agency","contractor","contractors","building","healthcare","hospitality","real","estate"]);
  // The function word ("project", "product" or "work") followed by up to three words and "management", as in
  // "project management", "project and knowledge management", "work management". Returns the index of the function
  // word, or -1.
  // Words between the function word and "management" must not name another function ("project time management"
  // is time tracking). "Planning" and "scheduling" end a project-planning function (Gantt tools).
  const PM_NON_FUNCTION=new Set(["time","tracking","billing","invoicing","budget","budgeting","expense","expenses","resource","resources","resourcing","people","hr","payroll","attendance","workforce","timesheet","timesheets"]);
  const PM_END=new Set(["management","planning","scheduling"]);
  function pmFunctionIndex(list){
    for(let i=0;i<list.length;i++){
      if(!["project","product","work"].includes(list[i]))continue;
      for(let j=i+1;j<=Math.min(list.length-1,i+3);j++){
        const between=list.slice(i+1,j);
        if(between.some(w=>PM_NON_FUNCTION.has(w)))break;
        if(list[j]==="management"||list[i]==="project")if(PM_END.has(list[j]))return i;
        if(["project","product","work"].includes(list[j]))break;
      }
    }
    return -1;
  }
  function pmFunctionAdmits(list){
    const at=pmFunctionIndex(list);
    if(at<0)return false;
    return !list.slice(0,at).some(w=>PM_VERTICAL.has(w));
  }
  function pmFunctionField(tool,useMain){
    const categoryWords=words(tool.cat||tool.category);
    if(pmFunctionAdmits(categoryWords))return "category";
    const headWords=words(String(tool.desc||"").replace(AI_MODIFIER," ").split(PM_HEAD_STOP)[0]);
    if(pmFunctionAdmits(headWords))return "head";
    if(pmFunctionAdmits(words(useMain)))return "bestFor";
    if(pmPortfolioAdmits(tool))return "portfolio";
    return null;
  }
  // Portfolio rule (approved 2026-12-07): "portfolio management" in the raw category or a description sentence, with an
  // explicit project or program object in a sentence about a management function (manage, prioritise, govern,
  // allocate, resource, deliver, plan). Investment, financial, finance, asset or fund portfolio management never
  // qualifies. The word "portfolio" alone does not admit. Strategic wording alone does not admit either.
  const PORTFOLIO_PHRASE=/\bportfolio management\b/;
  const PORTFOLIO_OBJECT=/\b(?:projects?|programs?|project delivery)\b/;
  const PORTFOLIO_FUNCTION=/\b(?:manage|management|managing|prioriti[sz]\w*|govern\w*|governance|allocat\w*|resourc\w*|deliver\w*|oversee\w*|plan\w*)\b/;
  const PORTFOLIO_EXCLUDED=/\b(?:investment|investments|investor|investors|financial|finance|asset|assets|wealth|fund|funds)\b/;
  function pmPortfolioAdmits(tool){
    const cat=String(tool.cat||tool.category||"").toLowerCase();
    const sentences=String(tool.desc||"").toLowerCase().split(/[.!?;\n]+/).map(x=>x.trim()).filter(Boolean);
    const all=[cat,...sentences];
    const signal=all.filter(x=>PORTFOLIO_PHRASE.test(x));
    if(!signal.length)return false;
    if(signal.some(x=>PORTFOLIO_EXCLUDED.test(x)))return false;
    return all.some(x=>PORTFOLIO_OBJECT.test(x)&&PORTFOLIO_FUNCTION.test(x));
  }
  const STRONG=["name","category","bestFor","head","description"];
  const AI_MODIFIER=/\bai[- ](?:powered|native|enabled|driven|first|assisted)\b/gi;
  const HEAD_STOP=/[.;:,]|\s(?:with|for|built|that|to|from|in|across|using)\s/i;
  const SYNONYMS={accounting:["bookkeeping"],automation:["automating","automate"]}; // genuine function synonyms, head only
  const CONFIRM_BONUS=4; // function confirmed by two agreeing signals: head or function phrase, plus primary category
  // Function phrases separate workflow/integration automation from marketing, customer-service, professional-services
  // or generic automation. They count when they appear in the head or the raw category.
  const FUNCTION_PHRASES={automation:["workflow automation","automation and integration","integration and automation","integration automation","automation platform"]};
  // Resolved at call time: in the browser engine.js loads before category-intelligence.js.
  function categoryIntel(){
    if(typeof module!=="undefined"&&module.exports)return require("./category-intelligence.js");
    return (typeof globalThis!=="undefined"&&globalThis.BENITEZHCategoryIntelligence)||null;
  }
  // Automation qualified by a non-workflow function is not workflow automation (audit B4): professional services,
  // procurement, marketing, customer service, sales, email and expense automation. The phrase is replaced by one neutral
  // token in the catalog text only. The query is not rewritten: "email automation" still means email, and a product must
  // say workflow automation in its own text to be admitted for the word "automation".
  const NON_WORKFLOW_AUTOMATION=/\b(?:professional services|procurement|purchasing|marketing|customer service|customer support|sales|email|expense)\s+automation\b/gi;
  function fieldWords(value){return words(String(value||"").replace(NON_WORKFLOW_AUTOMATION," nonworkflowautomation "));}
  // A ".ai" name suffix is not an AI signal (audit B1). The name itself is kept; only the suffix is ignored.
  function nameWords(name){return words(String(name||"").replace(/\.ai\b/gi,""));}
  // A use case is split at a connection target ("connecting X to Y"). The function part is normal weight; the target
  // part names what is connected and only counts weakly (audit B2). Without a connection verb nothing is split.
  const CONNECT_VERB=/\b(?:connect|connects|connecting|integrate|integrates|integrating|sync|syncing|link|linking)\b/i;
  const CONNECT_TARGET=/\s(?:to|with|into|from)\s/i;
  function useCaseParts(text){
    const value=String(text||"");
    if(CONNECT_VERB.test(value)){const at=value.search(CONNECT_TARGET);if(at>=0)return [value.slice(0,at),value.slice(at)];}
    return [value,""];
  }
  function addSynonyms(list){Object.keys(SYNONYMS).forEach(key=>{if(SYNONYMS[key].some(s=>list.includes(s)))list.push(key);});return list;}
  function headOf(desc){
    const cleaned=String(desc||"").replace(AI_MODIFIER," ");
    return cleaned.split(HEAD_STOP)[0].split(/\s+/).filter(Boolean).slice(0,12).join(" ");
  }
  function primaryOf(tool){
    const CI=categoryIntel();
    if(!CI||typeof CI.mapPrimaryCategory!=="function")return null;
    try{return CI.mapPrimaryCategory(tool.cat||tool.category).primaryCategory||null;}catch(error){return null;}
  }
  function phraseIn(fieldWords,phraseWords){
    for(let i=0;i+phraseWords.length<=fieldWords.length;i++){
      let ok=true;
      for(let j=0;j<phraseWords.length;j++){if(fieldWords[i+j]!==phraseWords[j]){ok=false;break;}}
      if(ok)return true;
    }
    return false;
  }
  function searchCatalog(query,catalog,limit){
    const allWords=words(query); if(!allWords.length)return [];
    const unique=[...new Set(allWords)];
    const qTerms=unique.filter(t=>!STOP.has(t)).length?unique.filter(t=>!STOP.has(t)):unique;
    const specific=qTerms.filter(t=>!GENERIC.has(t));
    const phraseAll=allWords.filter(t=>!STOP.has(t)).length?allWords.filter(t=>!STOP.has(t)):allWords;
    // Same intent as "project management": trailing product nouns (tool, software, app...) are dropped first.
    const pmQuery=isProjectManagementIntent(query);
    const phrase=pmQuery?["project","management"]:phraseAll;
    const phraseIsSpecific=phrase.every(t=>!GENERIC.has(t));
    const coverageTerms=specific.length?specific:qTerms;
    // Project-management query (audit 2026-12-07): "project" alone describes features ("project costs", "project time"),
    // so only a management function phrase, or the name, admits a product.
    return (catalog||[]).map(tool=>{
      const headWords=addSynonyms(fieldWords(headOf(tool.desc)));
      const [useMain,useTail]=useCaseParts(tool.bestFor);
      const useWords=addSynonyms(fieldWords(useMain));
      const primaryLabel=primaryOf(tool);
      const fields={name:nameWords(tool.name),category:fieldWords(tool.cat||tool.category),primary:words(primaryLabel||""),head:headWords,bestFor:useWords,bestForTail:fieldWords(useTail),description:fieldWords(tool.desc),pros:fieldWords((tool.pros||[]).join(" ")),alternatives:fieldWords((tool.alternatives||[]).join(" "))};
      const primaryKnown=fields.primary.length>0;
      const exactName=fields.name.length>0&&fields.name.join(" ")===phrase.join(" ");
      const exactCategory=phrase.length>0&&fields.category.join(" ")===phrase.join(" ");
      const phraseFields=pmQuery?["name"]:(phraseIsSpecific?STRONG:HIGH_VALUE);
      const phraseField=phrase.length>1?phraseFields.find(f=>phraseIn(fields[f],phrase)):null;
      const phraseBonusKey=phraseField==="primary"?"category":phraseField;
      // "automation" in the head or use case admits only with workflow or integration context in the same fields
      // (audit B4: "webinar automation", "document automation" or "email marketing and automation" are features).
      const admitsTerm=(t)=>{
        if(t==="automation")return automationAdmitted(fields);
        if(pmQuery&&t==="project")return false; // the name route is exactName only (The Noun Project, audit 2026-12-07)
        return ADMIT.some(f=>fields[f].includes(t))||(!CATEGORY_NEEDS_FUNCTION.has(t)&&fields.category.includes(t));
      };
      // Whole-phrase matches in the category still admit (phraseField above).
      const specificHigh=specific.some(admitsTerm);
      const specificInStrong=specific.length>=2&&specific.every(t=>STRONG.some(f=>fields[f].includes(t)));
      const genericOnly=specific.length===0&&qTerms.every(t=>STRONG.some(f=>fields[f].includes(t)));
      // Project-management recall (decision 2026-12-07): for the query "project management", a product whose raw
      // category, head or use case names a management function (project, product, work or task management) is
      // admitted. The bare word "management" never admits anything; HR, property, contract and asset management stay out.
      const pmField=pmQuery?pmFunctionField(tool,useMain):null;
      if(!(exactName||phraseField||specificHigh||specificInStrong||genericOnly||pmField))return null;
      let score=0;
      if(exactName)score+=100;
      if(phraseField)score+=PHRASE_BONUS[phraseBonusKey];
      if(pmField)score+=PHRASE_BONUS[pmField];
      if(exactCategory)score+=10;
      let matched=0;
      qTerms.forEach(term=>{
        const primaryHit=fields.primary.includes(term),rawHit=fields.category.includes(term),headHit=fields.head.includes(term);
        let best=0;
        if(fields.name.includes(term))best=Math.max(best,FIELD_WEIGHT.name);
        if(primaryHit)best=Math.max(best,FIELD_WEIGHT.primary);
        else if(rawHit)best=Math.max(best,primaryKnown?RAW_CATEGORY_WEIGHT:FIELD_WEIGHT.primary);
        if(headHit)best=Math.max(best,FIELD_WEIGHT.head);
        ["bestFor","description","pros","alternatives"].forEach(f=>{if(fields[f].includes(term))best=Math.max(best,FIELD_WEIGHT[f]);});
        if(fields.bestForTail.includes(term))best=Math.max(best,FIELD_WEIGHT.description);
        const fnPhrase=(FUNCTION_PHRASES[term]||[]).some(p=>(" "+fields.head.join(" ")+" ").includes(" "+p+" ")||(" "+fields.category.join(" ")+" ").includes(" "+p+" "));
        if(best&&primaryKnown&&primaryHit&&(headHit||fnPhrase))best+=CONFIRM_BONUS;
        if(best){score+=best*(GENERIC.has(term)?0.3:1);}
        if(best&&coverageTerms.includes(term))matched++;
      });
      score+=10*(matched/coverageTerms.length);
      return {tool,score:Math.round(score*100)/100};
    }).filter(Boolean).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.tool.name.localeCompare(b.tool.name)).slice(0,Math.max(1,limit||12)).map(item=>({...item.tool,relevance:item.score}));
  }
  function compareCatalogTools(firstSlug,secondSlug,catalog){
    if(!firstSlug||!secondSlug)throw new Error("Choose two software products to compare.");
    if(firstSlug===secondSlug)throw new Error("Choose two different software products.");
    const items=catalog||[];
    const first=items.find(item=>item.slug===firstSlug),second=items.find(item=>item.slug===secondSlug);
    if(!first||!second)throw new Error("One or both products are not in the available catalog.");
    return {first,second,rows:[
      {label:"Category",first:first.cat||first.category||"Not listed",second:second.cat||second.category||"Not listed"},
      {label:"Best for (catalog description)",first:first.bestFor||"Not listed",second:second.bestFor||"Not listed"},
      {label:"Overview (legacy description)",first:first.desc||"Not listed",second:second.desc||"Not listed"},
      {label:"Listed strengths (not independently verified)",first:(first.pros||[]).join(" · ")||"Not listed",second:(second.pros||[]).join(" · ")||"Not listed"},
      {label:"Listed limitations (not independently verified)",first:(first.cons||[]).join(" · ")||"Not listed",second:(second.cons||[]).join(" · ")||"Not listed"}
    ],sources:[]};
  }
  function findAlternatives(slug,catalog,limit){
    const items=catalog||[],source=items.find(item=>item.slug===slug);
    if(!source)throw new Error("This product is not in the available catalog.");
    const explicit=(source.alternatives||[]).map(name=>items.find(item=>item.name.toLowerCase()===String(name).toLowerCase())).filter(Boolean);
    const seen=new Set([source.slug]);
    const result=[];
    explicit.forEach(item=>{if(!seen.has(item.slug)){seen.add(item.slug);result.push({...item,relationship:"Listed alternative in the catalog"});}});
    items.filter(item=>(item.cat||item.category)===(source.cat||source.category)&&!seen.has(item.slug)).sort((a,b)=>a.name.localeCompare(b.name)).forEach(item=>{seen.add(item.slug);result.push({...item,relationship:"Same catalog category"});});
    return result.slice(0,Math.max(1,limit||8));
  }
  function recommendTools(answers,catalog,limit){
    const need=String(answers&&answers.need||"").trim(),priority=String(answers&&answers.priority||"").trim();
    const query=[need,priority].filter(Boolean).join(" ");
    if(!query)return [];
    return searchCatalog(query,catalog,limit||8).map(tool=>{
      const reasons=[];
      if(words(tool.cat||tool.category).some(word=>words(need).includes(word)))reasons.push("Category overlaps with your stated need");
      if(words(tool.bestFor).some(word=>words(need+" "+priority).includes(word)))reasons.push("Catalog use-case text overlaps with your answers");
      if(words(tool.desc).some(word=>words(need+" "+priority).includes(word)))reasons.push("Catalog overview contains matching terms");
      if(!reasons.length)reasons.push("Relevant keywords were found in the catalog");
      return {tool,reasons};
    });
  }

  function personalizeCatalog(answers,catalog,limit){
    const preferences=answers||{},items=Array.isArray(catalog)?catalog:[];
    const category=String(preferences.category||"").trim().toLowerCase();
    const terms=words([preferences.need,preferences.team,preferences.priority].filter(Boolean).join(" "));
    if(!category&&!terms.length)return [];
    return items.map(tool=>{
      const toolCategory=String(tool.cat||tool.category||"").toLowerCase();
      const fields={
        name:words(tool.name),
        category:words(tool.cat||tool.category),
        bestFor:words(tool.bestFor),
        description:words(tool.desc),
        pros:words((tool.pros||[]).join(" "))
      };
      let score=0;const reasons=[];
      if(category&&toolCategory===category){score+=14;reasons.push("Matches your selected category");}
      const matched=new Set();
      terms.forEach(term=>{
        let points=0;
        if(fields.name.includes(term))points=6;
        else if(fields.bestFor.includes(term))points=5;
        else if(fields.category.includes(term))points=4;
        else if(fields.description.includes(term))points=3;
        else if(fields.pros.includes(term))points=2;
        if(points){score+=points;matched.add(term);}
      });
      if(matched.size){
        reasons.push("Matches "+matched.size+" of your preference keywords");
        if(fields.bestFor.some(term=>matched.has(term)))reasons.push("Its listed use case overlaps with your needs");
      }
      return {...tool,personalizationScore:score,personalizationReasons:reasons};
    }).filter(item=>item.personalizationScore>0)
      .sort((a,b)=>b.personalizationScore-a.personalizationScore||a.name.localeCompare(b.name))
      .slice(0,Math.max(1,limit||8));
  }
  function recommendRelatedTools(slug,catalog,limit){
    const items=Array.isArray(catalog)?catalog:[],source=items.find(item=>item.slug===slug);
    if(!source)return [];
    const sourceCategory=String(source.cat||source.category||"").trim().toLowerCase();
    const stop=new Set(["the","and","for","with","from","that","this","your","you","are","into","tool","tools","software","platform","team","teams","business","use","using","to","of","in","a","an","or"]);
    const terms=words([source.bestFor,source.desc,(source.pros||[]).join(" ")].join(" ")).filter(term=>term.length>2&&!stop.has(term));
    const explicit=new Set((source.alternatives||[]).map(name=>String(name).toLowerCase()));
    return items.filter(item=>item.slug!==slug).map(item=>{
      const reasons=[];let score=0;
      if(explicit.has(String(item.name||"").toLowerCase())){score+=100;reasons.push("Catalog-listed alternative");}
      const category=String(item.cat||item.category||"").trim().toLowerCase();
      if(sourceCategory&&category===sourceCategory){score+=12;reasons.push("Same catalog category");}
      const candidateTerms=new Set(words([item.bestFor,item.desc,(item.pros||[]).join(" ")].join(" ")));
      const shared=terms.filter(term=>candidateTerms.has(term));
      if(shared.length){score+=Math.min(shared.length,8)*3;reasons.push("Overlapping catalog use-case terms: "+shared.slice(0,4).join(", "));}
      return {tool:item,score,reasons};
    }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.tool.name.localeCompare(b.tool.name)).slice(0,Math.max(1,limit||6));
  }
  // The one relevance gate. Any other module that adds products to a query result (such as software-universe
  // relevantExpansion) must use this, so it can never admit a product the engine rejects.
  function admits(query,tool){return searchCatalog(query,[tool],1).length>0;}
  // Shared intent check for "project management" and its variants. Only trailing product nouns are removed;
  // any other word ("time", "construction") keeps the query on its own path.
  const PRODUCT_NOUNS=new Set(["tool","tools","software","app","apps","platform","solution","solutions"]);
  function isProjectManagementIntent(query){
    const words=String(query||"").toLowerCase().match(/[a-z0-9]+/g)||[];
    const kept=words.filter(t=>!STOP.has(t));
    while(kept.length>2&&PRODUCT_NOUNS.has(kept[kept.length-1]))kept.pop();
    return kept.length===2&&kept[0]==="project"&&kept[1]==="management";
  }
  const api={searchCatalog,admits,isProjectManagementIntent,compareCatalogTools,findAlternatives,recommendTools,personalizeCatalog,recommendRelatedTools};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.BENITEZHFeatureEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this);
