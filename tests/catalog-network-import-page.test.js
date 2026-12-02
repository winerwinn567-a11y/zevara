const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const page=fs.readFileSync(require.resolve("../evidence-graph/index.html"),"utf8");
test("network page provides an explicit catalog import action and transparent result",()=>{
 assert.match(page,/id="import-catalog"/);
 assert.match(page,/fetch\("\/features\/catalog\.json"/);
 assert.match(page,/not completed:/);
 assert.match(page,/no integrations were inferred/i);
 assert.match(page,/catalog entries remain unverified/i);
});
test("catalog import is user-triggered and preserves existing graph records",()=>{
 assert.match(page,/addEventListener\("click",async\(\)=>/);
 assert.match(page,/entities:imported\.entities,relations:imported\.relations,claimLinks:imported\.claimLinks/);
 assert.match(page,/save\(\);refresh\(\)/);
});
