const test=require("node:test");
const assert=require("node:assert/strict");
const {buildEntityNetwork,queryEntityNetwork,queryEntityNeighborhood,queryEntityImpact}=require("../features/evidence-graph.js");
const graph=buildEntityNetwork({
 entities:[
  {id:"v1",type:"vendor",name:"Acme Systems",description:"Business software publisher"},
  {id:"p1",type:"product",name:"Acme CRM",description:"Customer relationship management"},
  {id:"p2",type:"product",name:"Bright Mail",description:"Email marketing platform"},
  {id:"c1",type:"category",name:"CRM"},
  {id:"i1",type:"integration",name:"Zapier Connector"}
 ],
 relations:[
  {id:"r1",from:"v1",to:"p1",type:"offers"},
  {id:"r2",from:"p1",to:"c1",type:"belongs-to"},
  {id:"r3",from:"p1",to:"i1",type:"integrates-with"}
 ],
 claims:[{id:"claim-1",text:"Acme CRM supports SSO"}],
 claimLinks:[{id:"cl1",entityId:"p1",claimId:"claim-1",relation:"about"}]
});
test("searches network entities across name, description, and URL without mutating the graph",()=>{
 const result=queryEntityNetwork(graph,{query:"customer relationship"});
 assert.deepEqual(result.entities.map(x=>x.id),["p1"]);
 assert.equal(result.metrics.entities,1);
 assert.equal(graph.entities.length,5);
});
test("filters by entity type and retains only relationships inside the filtered result",()=>{
 const result=queryEntityNetwork(graph,{type:"product"});
 assert.deepEqual(result.entities.map(x=>x.id),["p1","p2"]);
 assert.deepEqual(result.relations.map(x=>x.id),[]);
 assert.equal(result.claimLinks.length,1);
});
test("sorts alphabetically and by relationship count",()=>{
 assert.deepEqual(queryEntityNetwork(graph,{sort:"name-asc"}).entities.map(x=>x.name),["Acme CRM","Acme Systems","Bright Mail","CRM","Zapier Connector"]);
 assert.deepEqual(queryEntityNetwork(graph,{sort:"connections-desc"}).entities.slice(0,2).map(x=>x.id),["p1","v1"]);
});
test("rejects unsupported entity filters and sort orders",()=>{
 assert.throws(()=>queryEntityNetwork(graph,{type:"claim"}),/entity type/i);
 assert.throws(()=>queryEntityNetwork(graph,{sort:"random"}),/sort/i);
});
test("page exposes usable search, type filter, sort, and result count controls",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../evidence-graph/index.html"),"utf8");
 for(const id of ["network-search","network-type-filter","network-sort","network-result-count"])assert.ok(page.includes('id="'+id+'"'),"missing "+id);
 assert.match(page,/queryEntityNetwork/);
});

test("expands a one-hop neighborhood around an entity in both relationship directions",()=>{
 const result=queryEntityNeighborhood(graph,{entityId:"p1",depth:1});
 assert.deepEqual(result.entities.map(x=>x.id).sort(),["c1","i1","p1","v1"]);
 assert.deepEqual(result.relations.map(x=>x.id).sort(),["r1","r2","r3"]);
 assert.equal(result.claimLinks.length,1);
 assert.equal(result.center.id,"p1");
});
test("expands two hops, includes only traversed relationships, and leaves source graph untouched",()=>{
 const extended=buildEntityNetwork({
  entities:graph.entities.concat([{id:"p3",type:"product",name:"Orbit Docs"}]),
  relations:graph.relations.concat([{id:"r4",from:"c1",to:"p3",type:"belongs-to"}]),
  claims:[{id:"claim-1",text:"Acme CRM supports SSO"}],claimLinks:graph.claimLinks
 });
 const result=queryEntityNeighborhood(extended,{entityId:"p1",depth:2});
 assert.ok(result.entities.some(x=>x.id==="p3"));
 assert.ok(result.relations.some(x=>x.id==="r4"));
 assert.equal(extended.entities.length,6);
});
test("rejects missing center entities and unsupported neighborhood depths",()=>{
 assert.throws(()=>queryEntityNeighborhood(graph,{entityId:"missing",depth:1}),/entity/i);
 assert.throws(()=>queryEntityNeighborhood(graph,{entityId:"p1",depth:3}),/depth/i);
});
test("page exposes neighborhood selection and depth controls",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../evidence-graph/index.html"),"utf8");
 for(const id of ["network-neighborhood-entity","network-neighborhood-depth","network-neighborhood-open","network-neighborhood-view"])assert.ok(page.includes('id="'+id+'"'),"missing "+id);
 assert.match(page,/queryEntityNeighborhood/);
});

test("traces downstream impact only along recorded outgoing relationships",()=>{
 const result=queryEntityImpact(graph,{entityId:"v1",depth:2});
 assert.deepEqual(result.entities.map(x=>x.id).sort(),["c1","i1","p1","v1"]);
 assert.deepEqual(result.relations.map(x=>x.id).sort(),["r1","r2","r3"]);
 assert.equal(result.impactedEntities.length,3);
 assert.equal(result.impactedByType.product,1);
 assert.equal(result.impactedByType.category,1);
 assert.equal(result.impactedByType.integration,1);
 assert.equal(result.distances.p1,1);
 assert.equal(result.distances.c1,2);
});
test("does not traverse reverse or unrelated relationships as downstream impact",()=>{
 const result=queryEntityImpact(graph,{entityId:"c1",depth:3});
 assert.deepEqual(result.entities.map(x=>x.id),["c1"]);
 assert.equal(result.relations.length,0);
});
test("bounds impact depth and rejects unknown origins",()=>{
 assert.throws(()=>queryEntityImpact(graph,{entityId:"missing",depth:1}),/entity/i);
 assert.throws(()=>queryEntityImpact(graph,{entityId:"v1",depth:4}),/depth/i);
});
test("page exposes directed impact path controls and explicit methodology",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../evidence-graph/index.html"),"utf8");
 for(const id of ["network-impact-origin","network-impact-depth","network-impact-run","network-impact-view"])assert.ok(page.includes('id="'+id+'"'),"missing "+id);
 assert.match(page,/queryEntityImpact/);
 assert.match(page,/recorded outgoing relationships/);
});
