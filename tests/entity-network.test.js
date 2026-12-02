const test=require("node:test");
const assert=require("node:assert/strict");
const {buildEntityNetwork}=require("../features/evidence-graph.js");
const sample={
 entities:[
  {id:"vendor-a",type:"vendor",name:"Vendor A",url:"https://vendor-a.example"},
  {id:"product-a",type:"product",name:"Product A"},
  {id:"category-crm",type:"category",name:"CRM"},
  {id:"product-b",type:"product",name:"Product B"}
 ],
 relations:[
  {id:"r1",from:"vendor-a",to:"product-a",type:"offers",note:"Listed in the vendor catalogue"},
  {id:"r2",from:"product-a",to:"category-crm",type:"belongs-to"},
  {id:"r3",from:"product-a",to:"product-b",type:"integrates-with",status:"user-reported"}
 ]
};
test("builds a typed vendor, product, category and integration network",()=>{
 const graph=buildEntityNetwork(sample);
 assert.equal(graph.metrics.entities,4);
 assert.equal(graph.metrics.relations,3);
 assert.equal(graph.metrics.byType.vendor,1);
 assert.equal(graph.metrics.byType.product,2);
 assert.equal(graph.entities.find(x=>x.id==="vendor-a").verified,false);
 assert.equal(graph.relations[2].status,"user-reported");
});
test("rejects unsupported entity types and relation types",()=>{
 assert.throws(()=>buildEntityNetwork({entities:[{id:"x",type:"person",name:"X"}],relations:[]}),/entity type/i);
 assert.throws(()=>buildEntityNetwork({entities:sample.entities,relations:[{id:"r",from:"vendor-a",to:"product-a",type:"owns"}]}),/relation type/i);
});
test("rejects dangling, self-referential and duplicate relationships",()=>{
 assert.throws(()=>buildEntityNetwork({entities:sample.entities,relations:[{id:"r",from:"vendor-a",to:"missing",type:"offers"}]}),/does not exist/i);
 assert.throws(()=>buildEntityNetwork({entities:sample.entities,relations:[{id:"r",from:"vendor-a",to:"vendor-a",type:"offers"}]}),/itself/i);
 assert.throws(()=>buildEntityNetwork({entities:sample.entities,relations:[{id:"r",from:"vendor-a",to:"product-a",type:"offers"},{id:"r2",from:"vendor-a",to:"product-a",type:"offers"}]}),/duplicate/i);
});
test("validates entity IDs, names, optional HTTPS URLs and graph limits",()=>{
 assert.throws(()=>buildEntityNetwork({entities:[{id:"x",type:"vendor",name:"X",url:"http://bad.example"}],relations:[]}),/HTTPS/i);
 assert.throws(()=>buildEntityNetwork({entities:[{id:"x",type:"vendor",name:"X"},{id:"x",type:"product",name:"Y"}],relations:[]}),/unique/i);
 assert.throws(()=>buildEntityNetwork({entities:Array.from({length:301},(_,i)=>({id:"e"+i,type:"vendor",name:"Vendor "+i})),relations:[]}),/up to 300 entities/i);
});
test("does not mutate input and never claims entities are verified",()=>{
 const input=JSON.parse(JSON.stringify(sample)),before=JSON.stringify(input);
 const graph=buildEntityNetwork(input);
 assert.equal(JSON.stringify(input),before);
 assert.ok(graph.entities.every(x=>x.verified===false));
 assert.match(graph.methodology,/not independently verified/i);
});

test("connects software entities to existing claims so source evidence can be traced through the network",()=>{
 const input={...sample,claims:[{id:"claim-1",text:"Product A supports SSO"}],claimLinks:[{id:"cl1",entityId:"product-a",claimId:"claim-1",relation:"about"}]};
 const graph=buildEntityNetwork(input);
 assert.equal(graph.claimLinks.length,1);
 assert.equal(graph.metrics.claimLinks,1);
 assert.equal(graph.claimLinks[0].claimId,"claim-1");
});
test("rejects claim links with missing entities or claims",()=>{
 assert.throws(()=>buildEntityNetwork({entities:sample.entities,relations:[],claims:[{id:"c",text:"Claim"}],claimLinks:[{id:"x",entityId:"missing",claimId:"c",relation:"about"}]}),/entity does not exist/i);
 assert.throws(()=>buildEntityNetwork({entities:sample.entities,relations:[],claims:[],claimLinks:[{id:"x",entityId:"product-a",claimId:"missing",relation:"about"}]}),/claim does not exist/i);
});
