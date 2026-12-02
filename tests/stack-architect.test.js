const test=require("node:test");
const assert=require("node:assert/strict");
const {architectStack}=require("../features/stack-architect.js");

const catalog=[
 {id:1,name:"MailPilot",slug:"mailpilot",cat:"Email Marketing",bestFor:"Email automation for small teams",desc:"Email campaigns and workflow automation",pros:["Simple automation","Good templates"],cons:["Limited reporting"],price:10,officialWebsiteUrl:"https://mailpilot.example/"},
 {id:2,name:"CampaignPro",slug:"campaignpro",cat:"Email Marketing",bestFor:"Advanced enterprise email marketing",desc:"Complex campaigns for large teams",pros:["Advanced segmentation"],cons:["Steep learning curve"],price:45,officialWebsiteUrl:"https://campaignpro.example/"},
 {id:3,name:"TaskNest",slug:"tasknest",cat:"Project Management",bestFor:"Simple project planning for small teams",desc:"Manage tasks, projects and team workload",pros:["Easy to use"],cons:[],price:8,officialWebsiteUrl:"https://tasknest.example/"},
 {id:4,name:"FlowBoard",slug:"flowboard",cat:"Project Management",bestFor:"Enterprise portfolio planning",desc:"Advanced project management",pros:["Portfolio views"],cons:[],price:null,officialWebsiteUrl:"https://flowboard.example/"},
 {id:5,name:"NoSite",slug:"nosite",cat:"CRM",bestFor:"Sales CRM",desc:"Customer relationship management",pros:[],cons:[],price:0,officialWebsiteUrl:"http://nosite.example/"}
];

test("builds one ranked recommendation per requested category and explains fit",()=>{
 const result=architectStack({goal:"simple email automation and project planning",categories:["Email Marketing","Project Management"],teamSize:5,budget:30,mode:"best-fit"},catalog);
 assert.equal(result.recommendations.length,2);
 assert.deepEqual(result.recommendations.map(x=>x.category),["Email Marketing","Project Management"]);
 assert.equal(result.recommendations[0].tool.slug,"mailpilot");
 assert.ok(result.recommendations[0].reasons.length>0);
 assert.equal(result.estimatedListedMonthlyTotal,18);
});

test("excludes existing tools to reduce duplicate subscriptions",()=>{
 const result=architectStack({goal:"email campaigns",categories:["Email Marketing"],existingTools:["mailpilot"]},catalog);
 assert.equal(result.recommendations[0].tool.slug,"campaignpro");
 assert.deepEqual(result.excludedExistingTools,["mailpilot"]);
});

test("keeps unknown prices separate and never invents a total",()=>{
 const result=architectStack({goal:"project management",categories:["Project Management"],mode:"lowest-cost"},catalog);
 assert.equal(result.recommendations[0].tool.slug,"tasknest");
 assert.equal(result.unknownPriceCount,0);
 const unknown=architectStack({goal:"enterprise portfolio",categories:["Project Management"],existingTools:["tasknest"],mode:"best-fit"},catalog);
 assert.equal(unknown.recommendations[0].tool.slug,"flowboard");
 assert.equal(unknown.unknownPriceCount,1);
 assert.equal(unknown.estimatedListedMonthlyTotal,null);
});

test("reports when the listed starting prices exceed the user's budget",()=>{
 const result=architectStack({goal:"advanced email marketing",categories:["Email Marketing"],budget:20},catalog);
 assert.equal(result.budgetStatus,"over-budget");
});

test("rejects invalid categories, budgets and empty goals",()=>{
 assert.throws(()=>architectStack({goal:"",categories:["CRM"]},catalog),/goal/i);
 assert.throws(()=>architectStack({goal:"sales",categories:["Unknown"]},catalog),/categor/i);
 assert.throws(()=>architectStack({goal:"sales",categories:["CRM"],budget:-1},catalog),/budget/i);
 assert.throws(()=>architectStack({goal:"sales",categories:[]},catalog),/category/i);
});

test("does not recommend products without a valid HTTPS official website",()=>{
 const result=architectStack({goal:"CRM sales",categories:["CRM"]},catalog);
 assert.equal(result.recommendations.length,0);
 assert.deepEqual(result.unfilledCategories,["CRM"]);
});

test("uses team-size context when the catalog states a suitable audience",()=>{
 const teamCatalog=[
  {name:"SmallCRM",slug:"smallcrm",cat:"CRM",bestFor:"CRM for small teams",desc:"Sales customer management",pros:[],cons:[],price:10,officialWebsiteUrl:"https://smallcrm.example/"},
  {name:"EnterpriseCRM",slug:"enterprisecrm",cat:"CRM",bestFor:"CRM for enterprise teams",desc:"Sales customer management",pros:[],cons:[],price:10,officialWebsiteUrl:"https://enterprisecrm.example/"}
 ];
 const result=architectStack({goal:"sales customer management",categories:["CRM"],teamSize:5},teamCatalog);
 assert.equal(result.recommendations[0].tool.slug,"smallcrm");
 assert.ok(result.recommendations[0].reasons.some(x=>x.includes("Team-size context")));
});
