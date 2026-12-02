"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {architectStack}=require("../features/stack-architect.js");
const catalog=[
 {name:"SmallCRM",slug:"smallcrm",cat:"CRM",bestFor:"CRM for small teams",desc:"Sales customer management",pros:["Easy automation"],cons:["Limited reporting"],price:10,officialWebsiteUrl:"https://smallcrm.example/"},
 {name:"EnterpriseCRM",slug:"enterprisecrm",cat:"CRM",bestFor:"CRM for enterprise teams",desc:"Sales customer management",pros:["Advanced automation"],cons:[],price:40,officialWebsiteUrl:"https://enterprisecrm.example/"}
];
test("exposes a transparent match-points breakdown without presenting it as verified accuracy",()=>{
 const result=architectStack({goal:"small sales automation",categories:["CRM"],teamSize:5,priorities:"automation",concerns:"reporting"},catalog);
 const rec=result.recommendations[0];
 assert.equal(rec.matchBreakdown.goalPoints,10);
 assert.equal(rec.matchBreakdown.priorityPoints,4);
 assert.equal(rec.matchBreakdown.concernPenalty,3);
 assert.equal(rec.matchBreakdown.teamContextPoints,2);
 assert.equal(rec.matchBreakdown.totalPoints,rec.score);
 assert.match(result.methodology,/match points are not a probability or verified accuracy/i);
});
test("does not award match points for terms absent from the catalog fields",()=>{
 const result=architectStack({goal:"unrelated concept",categories:["CRM"]},catalog);
 assert.equal(result.recommendations[0].matchBreakdown.goalPoints,0);
 assert.equal(result.recommendations[0].matchBreakdown.priorityPoints,0);
});
