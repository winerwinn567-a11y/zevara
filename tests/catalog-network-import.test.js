const test=require("node:test");
const assert=require("node:assert/strict");
const {importCatalogEntities}=require("../features/evidence-graph.js");
const catalog=[
 {id:1,name:"Alpha CRM",slug:"alpha-crm",category:"CRM",officialWebsiteUrl:"https://alpha.example/",verificationStatus:"needs_review"},
 {id:2,name:"Beta Mail",slug:"beta-mail",category:"Email Marketing",officialWebsiteUrl:"https://beta.example/"},
 {id:3,name:"Alpha CRM",slug:"alpha-crm",category:"CRM",officialWebsiteUrl:"https://alpha.example/"},
 {id:4,name:"No Category",slug:"no-category",category:"",officialWebsiteUrl:"https://no-category.example/"},
 {id:5,name:"Bad URL",slug:"bad-url",category:"CRM",officialWebsiteUrl:"http://bad.example/"}
];
test("imports catalog tools as unverified product nodes and links only their recorded categories",()=>{
 const result=importCatalogEntities(catalog,{entities:[],relations:[],claimLinks:[]});
 assert.equal(result.addedProducts,4);
 assert.equal(result.addedCategories,2);
 assert.equal(result.addedRelations,3);
 const product=result.entities.find(e=>e.id==="catalog-product-alpha-crm");
 assert.equal(product.type,"product");
 assert.equal(product.url,"https://alpha.example/");
 assert.equal(product.verified,false);
 assert.equal(product.provenance,"catalog-import");
 assert.equal(result.relations.find(r=>r.from===product.id).type,"belongs-to");
 assert.ok(!result.entities.some(e=>e.type==="vendor"));
});
test("re-import is idempotent and does not overwrite user-created entities",()=>{
 const existing={entities:[{id:"catalog-product-alpha-crm",type:"product",name:"My edited Alpha",url:"",description:"",verified:false,provenance:"user-entered"}],relations:[],claimLinks:[]};
 const result=importCatalogEntities(catalog,existing);
 assert.equal(result.addedProducts,3);
 assert.equal(result.entities.find(e=>e.id==="catalog-product-alpha-crm").name,"My edited Alpha");
 assert.equal(result.addedRelations,3);
});
test("does not invent categories or accept non-HTTPS official URLs",()=>{
 const result=importCatalogEntities(catalog,{entities:[],relations:[],claimLinks:[]});
 assert.ok(!result.entities.some(e=>e.name==="Uncategorized"));
 assert.equal(result.entities.find(e=>e.id==="catalog-product-bad-url").url,"");
 assert.equal(result.methodology.includes("not independently verified"),true);
});
test("validates catalog payload and enforces network capacity",()=>{
 assert.throws(()=>importCatalogEntities({},{}),/array/i);
 const huge=Array.from({length:2001},(_,i)=>({id:i,name:"Tool "+i,slug:"tool-"+i,category:"CRM"}));
 assert.throws(()=>importCatalogEntities(huge,{entities:[],relations:[],claimLinks:[]}),/capacity/i);
});
