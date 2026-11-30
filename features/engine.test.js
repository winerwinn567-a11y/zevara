const test=require("node:test");
const assert=require("node:assert/strict");
const {searchCatalog,compareCatalogTools}=require("./engine.js");
const catalog=[
 {name:"ActiveCampaign",slug:"activecampaign",cat:"Email Marketing",price:9,priceFree:false,bestFor:"SMB automation",desc:"Email marketing and CRM automation",pros:["Powerful automation"],cons:["Learning curve"],alternatives:["Mailchimp"],pricingLink:"https://www.activecampaign.com/pricing"},
 {name:"Mailchimp",slug:"mailchimp",cat:"Email Marketing",price:13,priceFree:true,bestFor:"Beginners",desc:"Email campaigns and templates",pros:["Easy to use"],cons:["Limited automation"],alternatives:["Brevo"],pricingLink:"https://mailchimp.com/pricing"}
];
test("search finds relevant tools and ranks name matches first",()=>{
 const results=searchCatalog("ActiveCampaign email marketing",catalog);
 assert.equal(results[0].slug,"activecampaign");
 assert.ok(results[0].relevance>0);
});
test("search returns no results for an unrelated query",()=>{
 assert.deepEqual(searchCatalog("quantum spaceship",catalog),[]);
});
test("comparison returns transparent rows for two distinct catalog products",()=>{
 const result=compareCatalogTools("activecampaign","mailchimp",catalog);
 assert.equal(result.first.name,"ActiveCampaign");
 assert.equal(result.second.name,"Mailchimp");
 assert.ok(result.rows.some(row=>row.label==="Listed strengths (not independently verified)"));
});
test("comparison rejects the same product twice",()=>{
 assert.throws(()=>compareCatalogTools("mailchimp","mailchimp",catalog),/different/);
});
test("comparison rejects unknown products",()=>{
 assert.throws(()=>compareCatalogTools("missing","mailchimp",catalog),/not in the available catalog/);
});

test("comparison never presents stale legacy prices as current facts",()=>{
 const result=compareCatalogTools("activecampaign","mailchimp",catalog);
 assert.equal(result.rows.some(row=>/price/i.test(row.label)),false);
 assert.equal(result.sources.length,0);
});
test("alternatives returns explicitly related products before same-category suggestions",()=>{
 const items=[
  ...catalog,
  {name:"Brevo",slug:"brevo",cat:"Email Marketing",bestFor:"Small teams",desc:"Email tools",alternatives:[]},
  {name:"Figma",slug:"figma",cat:"Design",bestFor:"Design teams",desc:"Design platform",alternatives:[]}
 ];
 const result=require("./engine.js").findAlternatives("activecampaign",items,10);
 assert.equal(result[0].slug,"mailchimp");
 assert.ok(result.some(item=>item.slug==="brevo"));
 assert.equal(result.some(item=>item.slug==="figma"),false);
});
test("matcher uses stated needs and priority to surface relevant catalog records",()=>{
 const result=require("./engine.js").recommendTools({need:"email marketing",priority:"automation"},catalog,5);
 assert.equal(result[0].tool.slug,"activecampaign");
 assert.ok(result[0].reasons.length>0);
});
test("matcher returns no false match when the catalog has no relevant record",()=>{
 assert.deepEqual(require("./engine.js").recommendTools({need:"quantum spaceship",priority:"telepathy"},catalog,5),[]);
});
