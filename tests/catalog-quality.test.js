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
 assert.ok(page.includes("report.categories.slice(0,20)"));
});
test("capability directory links to the catalog quality audit",()=>{
 const fs=require("node:fs");
 const page=fs.readFileSync(require.resolve("../features/index.html"),"utf8");
 assert.match(page,/catalog-quality-audit/);
 assert.match(page,/\/catalog-quality\//);
 assert.match(page,/Thirty-five connected capabilities/);
});


test("accepts valid ISO calendar dates in catalog quality evidence",()=>{
 const {isDate}=require("../features/catalog-quality.js");
 assert.equal(isDate("2026-12-02"),true);
 assert.equal(isDate("2024-02-29"),true);
 assert.equal(isDate("2025-02-29"),false);
});
test("does not flag valid dated source evidence as invalid or missing",()=>{
 const report=auditCatalogQuality([{
  id:99,name:"Verified Example",slug:"verified-example",category:"Productivity",
  desc:"A verified example product",officialWebsiteUrl:"https://example.com/",
  verificationStatus:"verified",verifiedAt:"2026-12-02",
  sources:[{url:"https://example.com/docs",checkedAt:"2026-12-02"}]
 }]);
 assert.equal(report.metrics.invalidSources,0);
 assert.equal(report.metrics.verifiedWithoutEvidence,0);
 assert.equal(report.issues.some(issue=>issue.code==="invalid-source-record"),false);
 assert.equal(report.issues.some(issue=>issue.code==="verified-without-evidence"),false);
});
