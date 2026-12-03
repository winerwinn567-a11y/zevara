(function(root){
  "use strict";
  const MAX_NODES=100,MAX_EDGES=500;
  function clean(value,max){return String(value==null?"":value).trim().slice(0,max);}
  function normalizeGraph(input){
    const rawNodes=Array.isArray(input&&input.nodes)?input.nodes:[];
    const rawEdges=Array.isArray(input&&input.edges)?input.edges:[];
    if(rawNodes.length>MAX_NODES)throw new Error("A graph can contain at most 100 systems.");
    if(rawEdges.length>MAX_EDGES)throw new Error("A graph can contain at most 500 dependency links.");
    const seen=new Set();
    const nodes=rawNodes.map((node,index)=>{
      const id=clean(node&&node.id,64),name=clean(node&&node.name,100);
      if(!id||!name)throw new Error("Every system needs an ID and a name.");
      if(seen.has(id))throw new Error("Duplicate system ID: "+id+".");
      seen.add(id);
      const raw=Number(node.criticality);
      const criticality=Number.isFinite(raw)?Math.max(1,Math.min(5,Math.round(raw))):3;
      return {id,name,criticality,kind:clean(node.kind||"SaaS",40)||"SaaS"};
    });
    const edgeSet=new Set();
    const edges=rawEdges.map(edge=>{
      const from=clean(edge&&edge.from,64),to=clean(edge&&edge.to,64);
      if(!seen.has(from)||!seen.has(to))throw new Error("A dependency link points to an unknown system.");
      if(from===to)throw new Error("A system cannot depend on itself.");
      const key=from+"->"+to;
      if(edgeSet.has(key))throw new Error("Duplicate dependency link: "+key+".");
      edgeSet.add(key);
      return {from,to};
    });
    return {nodes,edges};
  }
  function assertGraph(graph){
    if(!graph||!Array.isArray(graph.nodes)||!Array.isArray(graph.edges))throw new Error("A valid dependency graph is required.");
  }
  function analyzeOutage(graph,nodeId){
    assertGraph(graph);
    const source=graph.nodes.find(node=>node.id===nodeId);
    if(!source)throw new Error("Choose a system that exists in this dependency map.");
    const reverse=new Map(graph.nodes.map(node=>[node.id,[]]));
    graph.edges.forEach(edge=>reverse.get(edge.to).push(edge.from));
    const queue=[{id:source.id,depth:0}],visited=new Set([source.id]),impacted=[];
    while(queue.length){
      const current=queue.shift();
      (reverse.get(current.id)||[]).forEach(dependentId=>{
        if(visited.has(dependentId))return;
        visited.add(dependentId);
        const depth=current.depth+1,node=graph.nodes.find(item=>item.id===dependentId);
        impacted.push({...node,depth});
        queue.push({id:dependentId,depth});
      });
    }
    impacted.sort((a,b)=>a.depth-b.depth||a.name.localeCompare(b.name));
    const directDependents=impacted.filter(item=>item.depth===1).length;
    const indirectDependents=impacted.length-directDependents;
    const score=Math.min(100,directDependents*36+indirectDependents*10+source.criticality*4);
    const riskBand=score>=80?"critical":score>=60?"high":score>=30?"moderate":"low";
    return {source,impacted,totalImpacted:impacted.length,directDependents,indirectDependents,maxDepth:impacted.reduce((max,item)=>Math.max(max,item.depth),0),blastRadiusScore:score,riskBand,scoreMethod:"36 points per direct dependent, 10 per indirect dependent, and 4 times the selected system criticality; capped at 100."};
  }
  function buildRecoveryPlan(graph){
    assertGraph(graph);
    const normalized=normalizeGraph(graph);
    const byId=new Map(normalized.nodes.map(node=>[node.id,node]));
    const prerequisites=new Map(normalized.nodes.map(node=>[node.id,[]]));
    const dependents=new Map(normalized.nodes.map(node=>[node.id,[]]));
    normalized.edges.forEach(edge=>{
      prerequisites.get(edge.from).push(edge.to);
      dependents.get(edge.to).push(edge.from);
    });
    const remaining=new Map(Array.from(prerequisites,([id,items])=>[id,items.length]));
    const ready=normalized.nodes.filter(node=>remaining.get(node.id)===0);
    const priority=(a,b)=>b.criticality-a.criticality||a.name.localeCompare(b.name)||a.id.localeCompare(b.id);
    ready.sort(priority);
    const sequence=[];
    while(ready.length){
      const node=ready.shift();
      sequence.push({
        ...node,
        step:sequence.length+1,
        prerequisiteIds:prerequisites.get(node.id).slice(),
        prerequisiteNames:prerequisites.get(node.id).map(id=>byId.get(id).name)
      });
      (dependents.get(node.id)||[]).forEach(dependentId=>{
        remaining.set(dependentId,remaining.get(dependentId)-1);
        if(remaining.get(dependentId)===0){
          ready.push(byId.get(dependentId));
          ready.sort(priority);
        }
      });
    }
    const sequenced=new Set(sequence.map(node=>node.id));
    const unresolved=normalized.nodes.filter(node=>!sequenced.has(node.id)).map(node=>{
      const unresolvedPrerequisiteIds=prerequisites.get(node.id).filter(id=>!sequenced.has(id));
      return {
        ...node,
        unresolvedPrerequisiteIds,
        unresolvedPrerequisiteNames:unresolvedPrerequisiteIds.map(id=>byId.get(id).name)
      };
    }).sort(priority);
    const cyclesDetected=analyzeGraph(normalized).hasCycles;
    return {
      sequence,
      unresolved,
      cyclesDetected,
      method:"A system is sequenced only after all of its recorded dependencies. Among systems that are ready at the same time, higher recorded criticality is listed first; names break ties alphabetically.",
      disclaimer:"Planning aid only. This order follows the dependency links and criticality values entered in this browser; it does not confirm technical recovery readiness, vendor restoration times, or business priorities."
    };
  }
  function analyzeGraph(graph){
    assertGraph(graph);
    const dependents=new Map(graph.nodes.map(node=>[node.id,[]]));
    graph.edges.forEach(edge=>dependents.get(edge.to).push(edge.from));
    const concentrationRisks=graph.nodes.map(node=>({id:node.id,name:node.name,dependentCount:dependents.get(node.id).length,criticality:node.criticality}))
      .filter(item=>item.dependentCount>=2)
      .sort((a,b)=>b.dependentCount-a.dependentCount||b.criticality-a.criticality||a.name.localeCompare(b.name));
    const adjacency=new Map(graph.nodes.map(node=>[node.id,[]]));
    graph.edges.forEach(edge=>adjacency.get(edge.from).push(edge.to));
    const visiting=new Set(),visited=new Set();let hasCycles=false;
    function visit(id){
      if(visiting.has(id)){hasCycles=true;return;}
      if(visited.has(id))return;
      visiting.add(id);
      (adjacency.get(id)||[]).forEach(visit);
      visiting.delete(id);visited.add(id);
    }
    graph.nodes.forEach(node=>visit(node.id));
    return {systemCount:graph.nodes.length,dependencyCount:graph.edges.length,concentrationRisks,hasCycles};
  }
  const api={normalizeGraph,analyzeOutage,analyzeGraph,buildRecoveryPlan};
  if(typeof module!=="undefined"&&module.exports)module.exports=api;
  root.BENITEZHDependencyIntelligence=api;
})(typeof globalThis!=="undefined"?globalThis:this);
