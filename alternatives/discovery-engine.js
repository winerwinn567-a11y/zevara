"use strict";
(function(root,factory){const api=factory();if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.BENITEZHDiscoveryEngine=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
  function findAlternatives(catalog, selectedName) {
    const tools=Array.isArray(catalog)?catalog:[];
    const source=tools.find(t=>String(t.name||"").toLowerCase()===String(selectedName||"").trim().toLowerCase())||null;
    if(!source)return {sourceTool:null,matches:[],mode:"not-found"};
    const byName=new Map(tools.map(t=>[String(t.name||"").toLowerCase(),t]));
    const listed=(Array.isArray(source.alternatives)?source.alternatives:[])
      .map(name=>byName.get(String(name).toLowerCase()))
      .filter(t=>t&&t.name!==source.name&&t.affiliateUrl&&t.cat===source.cat);
    const unique=Array.from(new Map(listed.map(t=>[t.name.toLowerCase(),t])).values());
    if(unique.length)return {sourceTool:source,matches:unique.map((tool,index)=>({tool,relationship:"listed-alternative",position:index+1})),mode:"curated"};
    const peers=tools.filter(t=>t.name!==source.name&&t.cat===source.cat&&t.affiliateUrl)
      .map(tool=>({tool,relationship:"category-discovery",position:0}))
      .sort((a,b)=>String(a.tool.name).localeCompare(String(b.tool.name)))
      .slice(0,6).map((item,index)=>({...item,position:index+1}));
    return {sourceTool:source,matches:peers,mode:"category"};
  }
  return {findAlternatives};
});
