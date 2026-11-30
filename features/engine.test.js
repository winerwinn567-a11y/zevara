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
 assert.ok(result.rows.some(row=>row.label==="Pros"));
});
test("comparison rejects the same product twice",()=>{
 assert.throws(()=>compareCatalogTools("mailchimp","mailchimp",catalog),/different/);
});
test("comparison rejects unknown products",()=>{
 assert.throws(()=>compareCatalogTools("missing","mailchimp",catalog),/not in the available catalog/);
});
