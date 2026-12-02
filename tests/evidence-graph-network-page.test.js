const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const page=fs.readFileSync(require.resolve("../evidence-graph/index.html"),"utf8");
test("Evidence Graph page exposes the typed software network without replacing claim evidence",()=>{
 for(const id of ["entity-form","network-link-form","claim-network-form","network-view","network-metrics"])assert.ok(page.includes('id="'+id+'"'),"missing "+id);
 assert.match(page,/Add a claim/);
 assert.match(page,/Add a source/);
 assert.match(page,/Connect claim to source/);
 assert.match(page,/api\.buildEntityNetwork\(data\)/);
});
test("network UI distinguishes recorded relationships from verified facts",()=>{
 assert.match(page,/not automatically verified/i);
 assert.match(page,/source linked \(not authenticated\)/i);
 assert.match(page,/user-entered/i);
});
test("network workspace keeps new records compatible with legacy local graph data",()=>{
 assert.match(page,/entities:Array\.isArray\(v\.entities\)\?v\.entities:\[\]/);
 assert.match(page,/relations:Array\.isArray\(v\.relations\)\?v\.relations:\[\]/);
 assert.match(page,/claimLinks=data\.claimLinks\|\|\[\]/);
});

test("inline network page script contains real line breaks rather than escaped newline tokens",()=>{
 const script=page.match(/<script>([\\s\\S]*?)<\\/script>/);
 assert.ok(script,"inline page script must exist");
 assert.ok(!script[1].includes("\\nfunction analyzeNetwork"),"escaped newline would break the browser script");
});
