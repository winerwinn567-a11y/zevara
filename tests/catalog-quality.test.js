const test=require("node:test");
const assert=require("node:assert/strict");
const {auditCatalogQuality}=require("../features/catalog-quality.js");
const sample=[
 {id:1,name:"Alpha CRM",slug:"alpha-crm",cat:"CRM",desc:"Sales pipeline software",officialWebsiteUrl:"https://alpha.example/",affiliate:true,affiliateUrl:"https://partner.example/a",verificationStatus:"verified",verifiedAt:"2026-11-01",sources:[{url:"https://alpha.example/docs",checkedAt:"2026-11-01"}]},
 {id:2,name:"Beta Mail",slug:"beta-mail",category:"Email Marketing",desc:"Email platform",officialWebsiteUrl:"https://beta.example/",affiliate:false,verificationStatus:"needs_review",sources:[]},
 {id:3,name:"Beta Mail Duplicate",slug:"beta-mail",cat:"Email Marketing",desc:"",officialWebsiteUrl:"http://bad.example/",affiliate:true,affiliateUrl:"javascript:alert(1)",verificationStatus:"verified",verifiedAt:null,sources:[]},
 {id:4,name:"No Official URL",slug:"no-official",cat:"Productivity",desc:"A tool",officialWebsiteUrl:"",affiliate:false,verificationStatus:"needs_review",sources:[]}
];
test("audits catalog completeness and link format without claiming URL reachability",()=>{
 const report=auditCatalogQuality(sample);
 assert.equal(report.metrics.total,4);
 assert.equal(report.metrics.officialUrlValid,2);
 assert.equal(report.metrics.missingOfficialUrl,1);
 assert.equal(report.metrics.invalidOfficialUrl,1);
 assert.equal(report.metrics.missingDescription,1);
 assert.equal(report.metrics.duplicateSlugs,1);
 assert.equal(report.metrics.invalidAffiliateUrl,1);
 assert.ok(report.issues.some(x=>x.code==="verified-without-evidence"));
 assert.match(report.methodology,/does not visit URLs, test whether websites are reachable/i);
});
test("reports categories, severity and actionable record-level findings",()=>{
 const report=auditCatalogQuality(sample);
 assert.ok(report.categories.some(x=>x.name==="CRM"&&x.count===1));
 assert.ok(report.issues.every(x=>x.recordName&&x.recommendedAction));
 assert.ok(report.issues.some(x=>x.severity==="high"));
 assert.ok(report.issues.some(x=>x.severity==="medium"));
});
test("handles an empty catalog and rejects invalid payloads or oversized input",()=>{
 assert.equal(auditCatalogQuality([]).metrics.total,0);
 assert.throws(()=>auditCatalogQuality({}),/array/i);
 assert.throws(()=>auditCatalogQuality(Array.from({length:5001},(_,i)=>({id:i,name:"Tool "+i}))),/5,000/i);
});
test("does not mutate source catalog records",()=>{
 const copy=JSON.stringify(sample);
 auditCatalogQuality(sample);
 assert.equal(JSON.stringify(sample),copy);
});

test("catalog quality workspace loads the catalog, exposes findings filters, and exports review data",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../catalog-quality/index.html"),"utf8");
 for(const id of ["metrics","categories","search","severity","export","issues"])assert.ok(page.includes('id="'+id+'"'),"missing "+id);
 assert.match(page,/auditCatalogQuality/);
 assert.match(page,/no vendor websites were contacted/i);
 assert.match(page,/Needs manual review/);
 for(const label of ["Verified with dated evidence","Missing best-for","Missing pros","Missing cons","Missing alternatives","Missing pricing URLs","Invalid pricing URLs","Pricing URL coverage","Alternatives coverage","No dated sources","Unverified prices","Verified prices"])assert.ok(page.includes(label),"missing metric "+label);
 assert.match(page,/m\.pricesUnverified/);
 assert.match(page,/m\.verifiedWithoutEvidence/);
 assert.match(page,/m\.recordsWithoutSources/);
 assert.ok(page.includes("report.categories.slice(0,20)"));
});
test("capability directory links to the catalog quality audit",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../features/index.html"),"utf8");
 assert.match(page,/catalog-quality-audit/);
 assert.match(page,/\/catalog-quality\//);
 assert.match(page,/Thirty-five connected capabilities/);
});


test("counts a verified price only when a dated official pricing source matches the pricing URL",()=>{
 const verified={
  id:10,name:"Price-backed Tool",slug:"price-backed-tool",cat:"CRM",desc:"A sales platform",
  officialWebsiteUrl:"https://vendor.example/",pricingUrl:"https://vendor.example/pricing",
  price:19,priceVerificationStatus:"verified",verificationStatus:"needs_review",
  sources:[{url:"https://vendor.example/pricing",checkedAt:"2026-12-05",kind:"official_pricing_page"}]
 };
 const report=auditCatalogQuality([verified]);
 assert.equal(report.metrics.pricesVerified,1);
 assert.equal(report.metrics.pricesUnverified,0);
 assert.equal(report.metrics.verifiedPriceWithoutEvidence,0);
});

test("rejects verified price labels without a matching dated official pricing source",()=>{
 const cases=[
  {price:19,pricingUrl:"https://vendor.example/pricing",sources:[{url:"https://vendor.example/product",checkedAt:"2026-12-05",kind:"official_product_page"}]},
  {price:19,pricingUrl:"https://vendor.example/pricing",sources:[{url:"https://other.example/pricing",checkedAt:"2026-12-05",kind:"official_pricing_page"}]},
  {price:19,pricingUrl:"https://vendor.example/pricing",sources:[{url:"https://vendor.example/pricing",checkedAt:"",kind:"official_pricing_page"}]},
  {price:19,pricingUrl:"",sources:[{url:"https://vendor.example/pricing",checkedAt:"2026-12-05",kind:"official_pricing_page"}]},
  {price:null,pricingUrl:"https://vendor.example/pricing",sources:[{url:"https://vendor.example/pricing",checkedAt:"2026-12-05",kind:"official_pricing_page"}]}
 ];
 for(const item of cases){
  const report=auditCatalogQuality([{
   id:11,name:"Unsupported Price",slug:"unsupported-price",cat:"CRM",desc:"A sales platform",
   officialWebsiteUrl:"https://vendor.example/",priceVerificationStatus:"verified",verificationStatus:"needs_review",
   ...item
  }]);
  assert.equal(report.metrics.pricesVerified,0);
  assert.equal(report.metrics.pricesUnverified,1);
  assert.equal(report.metrics.verifiedPriceWithoutEvidence,1);
  assert.ok(report.issues.some(issue=>issue.code==="verified-price-without-evidence"&&issue.severity==="high"));
 }
});

test("accepts a zero-cost verified price only with matching dated official pricing evidence",()=>{
 const report=auditCatalogQuality([{
  id:12,name:"Free Tool",slug:"free-tool",cat:"CRM",desc:"A sales platform",
  officialWebsiteUrl:"https://vendor.example/",pricingUrl:"https://vendor.example/plans",
  price:0,priceFree:true,priceVerificationStatus:"verified",verificationStatus:"needs_review",
  sources:[{url:"https://vendor.example/plans",checkedAt:"2026-12-05",kind:"official_plans_page"}]
 }]);
 assert.equal(report.metrics.pricesVerified,1);
 assert.equal(report.metrics.verifiedPriceWithoutEvidence,0);
});

test("catalog quality workspace surfaces unsupported verified-price claims",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../catalog-quality/index.html"),"utf8");
 assert.match(page,/m\.verifiedPriceWithoutEvidence/);
 assert.ok(page.includes("Verified prices missing evidence"));
});


test("current 1,250-record catalog does not count legacy unverified prices as verified",()=>{
 const catalog=require("../features/catalog.json");
 const report=auditCatalogQuality(catalog);
 const populatedPrices=catalog.filter(record=>record.price!==null&&record.price!==undefined&&record.price!=="").length;
 assert.equal(catalog.length,1250);
 assert.equal(report.metrics.pricesVerified,0);
 assert.equal(report.metrics.pricesUnverified,populatedPrices);
 assert.equal(report.metrics.verifiedPriceWithoutEvidence,0);
});


test("accepts an exact official pricing URL even when legacy source kind is generic product-page metadata",()=>{
 const report=auditCatalogQuality([{
  id:13,name:"Legacy Kind Tool",slug:"legacy-kind-tool",cat:"CRM",desc:"A sales platform",
  officialWebsiteUrl:"https://vendor.example/",pricingUrl:"https://vendor.example/pricing",
  price:29,priceVerificationStatus:"verified",verificationStatus:"needs_review",
  sources:[{url:"https://vendor.example/pricing",checkedAt:"2026-12-05",kind:"official_product_page"}]
 }]);
 assert.equal(report.metrics.pricesVerified,1);
 assert.equal(report.metrics.verifiedPriceWithoutEvidence,0);
});


test("recognizes exact pricing and plans URL paths without accepting unrelated paths",()=>{
 const {isPricingPath}=require("../features/catalog-quality.js");
 assert.equal(isPricingPath("https://vendor.example/pricing"),true);
 assert.equal(isPricingPath("https://vendor.example/plans"),true);
 assert.equal(isPricingPath("https://vendor.example/pricing/annual"),true);
 assert.equal(isPricingPath("https://vendor.example/product"),false);
 assert.equal(isPricingPath("https://vendor.example/pricing-guide"),false);
 assert.equal(isPricingPath("http://vendor.example/pricing"),false);
});


test("reports pricing URL and alternative coverage without inventing missing product data",()=>{
 const report=auditCatalogQuality([
  {id:21,name:"Pricing Ready",slug:"pricing-ready",cat:"CRM",desc:"CRM tool",officialWebsiteUrl:"https://vendor.example/",pricingUrl:"https://vendor.example/pricing",alternatives:["Other CRM"],sources:[]},
  {id:22,name:"Pricing Unknown",slug:"pricing-unknown",cat:"CRM",desc:"CRM tool",officialWebsiteUrl:"https://vendor2.example/",pricingUrl:"",alternatives:[],sources:[]},
  {id:23,name:"Invalid Pricing URL",slug:"invalid-pricing-url",cat:"CRM",desc:"CRM tool",officialWebsiteUrl:"https://vendor3.example/",pricingUrl:"http://vendor3.example/pricing",alternatives:[],sources:[]}
 ]);
 assert.equal(report.metrics.pricingUrlPresent,1);
 assert.equal(report.metrics.missingPricingUrl,1);
 assert.equal(report.metrics.invalidPricingUrl,1);
 assert.equal(report.metrics.missingAlternatives,2);
 assert.ok(report.issues.some(issue=>issue.code==="missing-pricing-url"&&issue.recordId==="22"));
 assert.ok(report.issues.some(issue=>issue.code==="invalid-pricing-url"&&issue.recordId==="23"));
 assert.ok(report.issues.filter(issue=>issue.code==="missing-alternatives").length===2);
});


test("records current official pricing-page evidence for the first researched tool batch",()=>{
 const catalog=require("../features/catalog.json");
 const expected=[
  [52,"Claude","https://claude.com/pricing"],
  [53,"Miro","https://miro.com/pricing/"],
  [54,"OpenRouter","https://openrouter.ai/pricing"],
  [55,"Lovable","https://lovable.dev/pricing"],
  [57,"n8n","https://n8n.io/pricing/"],
  [58,"Perplexity","https://www.perplexity.ai/pro"],
  [61,"Grok","https://grok.com/help/account-and-billing/pricing"]
 ];
 for(const [id,name,url] of expected){
  const record=catalog.find(item=>item.id===id);
  assert.ok(record, "missing catalog record "+id);
  assert.equal(record.name,name);
  assert.equal(record.pricingUrl,url);
  assert.equal(record.pricingLink,url);
  assert.ok(record.sources.some(source=>source.url===url&&source.kind==="official_pricing_page"&&source.checkedAt==="2026-12-06"),name+" missing dated official pricing evidence");
  assert.equal(record.priceVerificationStatus,"unverified",name+" price must remain unverified until plan, billing period, currency and region are normalized");
 }
});


test("records current official pricing references for the second researched tool batch",()=>{
 const catalog=require("../features/catalog.json");
 const expected=[
  [63,"Mistral Le Chat","https://mistral.ai/pricing/"],
  [64,"Microsoft Power BI","https://www.microsoft.com/en-us/microsoft-fabric/features/power-bi/pricing"],
  [65,"Tableau","https://www.tableau.com/pricing"],
  [66,"Linear","https://linear.app/pricing"],
  [67,"Cursor","https://prod.cursor.com/help/account-and-billing/pricing"],
  [69,"Framer","https://www.framer.com/pricing"],
  [70,"Squarespace","https://www.squarespace.com/pricing"],
  [71,"Discord","https://support.discord.com/hc/en-us/articles/115000435108-What-are-Nitro-Nitro-Basic"]
 ];
 for(const [id,name,url] of expected){
  const record=catalog.find(item=>item.id===id);
  assert.ok(record, "missing catalog record "+id);
  assert.equal(record.name,name);
  assert.equal(record.pricingUrl,url);
  assert.equal(record.pricingLink,url);
  assert.ok(record.sources.some(source=>source.url===url&&source.kind==="official_pricing_page"&&source.checkedAt==="2026-12-06"),name+" missing dated official pricing evidence");
  assert.equal(record.priceVerificationStatus,"unverified",name+" price must remain unverified until plan, billing period, currency and region are normalized");
 }
});


test("records current official pricing references for the third researched tool batch",()=>{
 const catalog=require("../features/catalog.json");
 const expected=[
  [73,"Jira","https://www.atlassian.com/en/software/jira/pricing"],
  [74,"Confluence","https://www.atlassian.com/en/software/confluence/pricing"],
  [76,"BambooHR","https://www.bamboohr.com/pricing/"],
  [78,"Close","https://close.com/pricing"],
  [79,"Copper","https://www.copper.com/pricing"],
  [80,"Attio","https://attio.com/pricing"]
 ];
 for(const [id,name,url] of expected){
  const record=catalog.find(item=>item.id===id);
  assert.ok(record, "missing catalog record "+id);
  assert.equal(record.name,name);
  assert.equal(record.pricingUrl,url);
  assert.equal(record.pricingLink,url);
  assert.ok(record.sources.some(source=>source.url===url&&source.kind==="official_pricing_page"&&source.checkedAt==="2026-12-06"),name+" missing dated official pricing evidence");
  assert.equal(record.priceVerificationStatus,"unverified",name+" price must remain unverified until plan, billing period, currency and region are normalized");
 }
});


test("records web-checked official pricing pages for the fourth researched tool batch",()=>{
 const catalog=require("../features/catalog.json");
 const expected=[
  [81,"folk","https://www.folk.app/pricing"],
  [88,"Wrike","https://www.wrike.com/price/"],
  [90,"Teamwork","https://www.teamwork.com/pricing/"]
 ];
 for(const [id,name,url] of expected){
  const record=catalog.find(item=>item.id===id);
  assert.ok(record, "missing catalog record "+id);
  assert.equal(record.name,name);
  assert.equal(record.pricingUrl,url);
  assert.equal(record.pricingLink,url);
  assert.ok(record.sources.some(source=>source.url===url&&source.kind==="official_pricing_page"&&source.checkedAt==="2026-12-06"),name+" missing dated official pricing evidence");
  assert.equal(record.priceVerificationStatus,"unverified",name+" price must remain unverified until plan, billing period, currency and region are normalized");
 }
});


test("stores evidence-backed pros, cons and review links for researched tools",()=>{
 const catalog=require("../features/catalog.json");
 const expected=[
  {id:81,name:"folk",pros:3,cons:3,alternatives:["Attio","Pipedrive","Zoho CRM","Copper","HubSpot CRM","Airtable"],g2:"https://www.g2.com/products/folk-folk/reviews",capterra:"https://www.capterra.com/p/251534/folk/"},
  {id:88,name:"Wrike",pros:3,cons:3,alternatives:["ClickUp","monday.com","Asana","Smartsheet","Trello"],g2:"https://vendor.g2.com/vendors/wrike-inc/wrike",capterra:"https://www.capterra.com/p/76113/Wrike/"},
  {id:90,name:"Teamwork",pros:3,cons:3,alternatives:["Asana","Basecamp","Trello","Jira","ClickUp"],g2:"https://www.g2.com/products/teamwork-com/reviews",capterra:"https://www.capterra.com/p/120390/Teamwork-Projects/"}
 ];
 for(const item of expected){
  const record=catalog.find(x=>x.id===item.id);
  assert.ok(record,"missing "+item.name);
  assert.equal(record.name,item.name);
  assert.equal(record.pros.length,item.pros);
  assert.equal(record.cons.length,item.cons);
  assert.deepEqual(record.alternatives,item.alternatives);
  assert.equal(record.g2Link,item.g2);
  assert.equal(record.capterraLink,item.capterra);
  assert.ok(record.sources.some(s=>s.url===item.g2&&s.kind==="independent_review"&&s.checkedAt==="2026-12-06"));
  assert.ok(record.sources.some(s=>s.url===item.capterra&&s.kind==="independent_review"&&s.checkedAt==="2026-12-06"));
  assert.equal(record.verificationStatus,"needs_review");
 }
});


test("records web-checked official pricing references for the fifth researched tool batch",()=>{
 const catalog=require("../features/catalog.json");
 const expected=[
  [82,"Omnisend","https://www.omnisend.com/pricing/"],
  [85,"Tidio","https://help.tidio.com/articles/pricing/"],
  [87,"Basecamp","https://basecamp.com/pricing"]
 ];
 for(const [id,name,url] of expected){
  const record=catalog.find(item=>item.id===id);
  assert.ok(record, "missing catalog record "+id);
  assert.equal(record.name,name);
  assert.equal(record.pricingUrl,url);
  assert.equal(record.pricingLink,url);
  assert.ok(record.sources.some(source=>source.url===url&&source.kind==="official_pricing_page"&&source.checkedAt==="2026-12-06"),name+" missing dated official pricing evidence");
  assert.equal(record.priceVerificationStatus,"unverified",name+" price must remain unverified until plan, billing period, currency and region are normalized");
 }
});
