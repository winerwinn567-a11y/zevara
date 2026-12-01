(function(root){
  "use strict";
  function words(value){return String(value||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g," ").trim().split(/\s+/).filter(Boolean);}
  function searchCatalog(query,catalog,limit){
    const terms=words(query); if(!terms.length)return [];
    return (catalog||[]).map(tool=>{
      const fields={name:words(tool.name),category:words(tool.cat||tool.category),bestFor:words(tool.bestFor),description:words(tool.desc),pros:words((tool.pros||[]).join(" ")),alternatives:words((tool.alternatives||[]).join(" "))};
      let score=0;
      terms.forEach(term=>{
        if(fields.name.includes(term))score+=12;
        if(fields.category.includes(term))score+=5;
        if(fields.bestFor.includes(term))score+=4;
        if(fields.description.includes(term))score+=3;
        if(fields.pros.includes(term))score+=2;
        if(fields.alternatives.includes(term))score+=1;
      });
      return {tool,score};
    }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.tool.name.localeCompare(b.tool.name)).slice(0,Math.max(1,limit||12)).map(item=>({...item.tool,relevance:item.score}));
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
  const api={searchCatalog,compareCatalogTools,findAlternatives,recommendTools,personalizeCatalog,recommendRelatedTools};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.BENITEZHFeatureEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this);
