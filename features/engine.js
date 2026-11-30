(function(root){
  "use strict";
  function words(value){return String(value||"").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g," ").trim().split(/\\s+/).filter(Boolean);}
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
    }).filter(item=>item.score>0).sort((a,b)=>b.score-a.score||a.tool.name.localeCompare(b.tool.name)).slice(0,Math.max(1,limit||12)).map(item=>({ ...item.tool, relevance:item.score }));
  }
  function compareCatalogTools(firstSlug,secondSlug,catalog){
    if(!firstSlug||!secondSlug)throw new Error("Choose two software products to compare.");
    if(firstSlug===secondSlug)throw new Error("Choose two different software products.");
    const items=catalog||[];
    const first=items.find(item=>item.slug===firstSlug),second=items.find(item=>item.slug===secondSlug);
    if(!first||!second)throw new Error("One or both products are not in the available catalog.");
    return {first,second,rows:[
      {label:"Category",first:first.cat||first.category||"Not listed",second:second.cat||second.category||"Not listed"},
      {label:"Starting price in legacy catalog (USD/month)",first:first.priceFree?"Free plan listed":(Number.isFinite(first.price)?"$"+first.price:"Not listed"),second:second.priceFree?"Free plan listed":(Number.isFinite(second.price)?"$"+second.price:"Not listed")},
      {label:"Best for",first:first.bestFor||"Not listed",second:second.bestFor||"Not listed"},
      {label:"Overview",first:first.desc||"Not listed",second:second.desc||"Not listed"},
      {label:"Pros",first:(first.pros||[]).join(" · ")||"Not listed",second:(second.pros||[]).join(" · ")||"Not listed"},
      {label:"Cons",first:(first.cons||[]).join(" · ")||"Not listed",second:(second.cons||[]).join(" · ")||"Not listed"},
      {label:"Alternatives",first:(first.alternatives||[]).join(", ")||"Not listed",second:(second.alternatives||[]).join(", ")||"Not listed"}
    ],sources:[{label:first.name+" pricing",url:first.pricingLink||first.affiliateUrl},{label:second.name+" pricing",url:second.pricingLink||second.affiliateUrl}]};
  }
  const api={searchCatalog,compareCatalogTools};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.BENITEZHFeatureEngine=api;
})(typeof globalThis!=="undefined"?globalThis:this);
