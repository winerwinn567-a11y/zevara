const test=require("node:test");
const assert=require("node:assert/strict");
const {buildEntityNetwork,queryEntityNetwork}=require("../features/evidence-graph.js");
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
