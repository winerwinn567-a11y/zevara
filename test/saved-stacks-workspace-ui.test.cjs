"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const html=fs.readFileSync("saved-stacks/index.html","utf8");
const engine=fs.readFileSync("saved-stacks/workspace-engine.js","utf8");
const catalog=require("../saved-stacks/catalog.json");
test("Saved Stacks workspace uses a distinct asymmetric, colorful workspace composition",()=>{
 assert.match(html,/grid-template-columns:minmax\(0,1\.65fr\) minmax\(290px,\.75fr\)/);
 assert.match(html,/linear-gradient\(100deg,#8174d5,#a28be0 65%,#d69ab7\)/);
 assert.match(html,/Category constellation/);
});
test("Saved Stacks page preserves the existing browser storage key and loads retained catalog data",()=>{
 assert.match(engine,/zevara-decision-os-saved-stacks-v1/);
 assert.match(html,/fetch\("\/saved-stacks\/catalog\.json"/);
 assert.match(html,/window\.BENITEZHStacks\.createStack/);
 assert.ok(catalog.length >= 8);
 assert.ok(catalog.every(tool=>tool.verificationStatus==="official-source-checked" && tool.officialUrl));
 assert.ok(catalog.every(tool=>!["ActiveCampaign","Mailchimp","Notion","Figma","ChatGPT"].includes(tool.name)));
});
test("workspace offers stack creation, deletion and JSON export without touching chatbot code",()=>{
 assert.match(html,/id="save-stack"/);
 assert.match(html,/data-delete/);
 assert.match(html,/benitezh-saved-stacks\.json/);
 assert.doesNotMatch(html,/sendZevaraChat|chat-input/);
});
