const test=require("node:test");
const assert=require("node:assert/strict");
const {createDecisionDNA,applyDecisionDNA}=require("../features/decision-engine.js");

test("creates a reusable DNA profile from explicit decision criteria only",()=>{
 const dna=createDecisionDNA({priorities:"Automation, easy setup, automation",concerns:["complex setup","vendor lock-in"],requirements:"SSO, data export"});
 assert.equal(dna.schemaVersion,1);
 assert.deepEqual(dna.priorities,["Automation","easy setup"]);
 assert.deepEqual(dna.concerns,["complex setup","vendor lock-in"]);
 assert.deepEqual(dna.requirements,["SSO","data export"]);
 assert.equal(dna.goal,undefined);
});

test("requires at least one reusable preference",()=>{
 assert.throws(()=>createDecisionDNA({}),/at least one preference/i);
});

test("applies saved DNA only to blank fields and preserves current user choices",()=>{
 const dna=createDecisionDNA({priorities:"Automation, easy setup",concerns:"vendor lock-in",requirements:"SSO"});
 const result=applyDecisionDNA({goal:"Find a CRM",priorities:"API access",concerns:"",requirements:["SOC 2"]},dna);
 assert.equal(result.goal,"Find a CRM");
 assert.deepEqual(result.priorities,["API access"]);
 assert.deepEqual(result.concerns,["vendor lock-in"]);
 assert.deepEqual(result.requirements,["SOC 2"]);
});

test("does not mutate the saved profile or supplied decision input",()=>{
 const dna=createDecisionDNA({priorities:"automation",concerns:"complex setup"});
 const input={priorities:"",concerns:""};
 const before=JSON.stringify({dna,input});
 applyDecisionDNA(input,dna);
 assert.equal(JSON.stringify({dna,input}),before);
});

test("rejects unsupported or malformed saved DNA profiles",()=>{
 assert.throws(()=>applyDecisionDNA({}, {schemaVersion:99,priorities:["automation"]}),/unsupported/i);
 assert.throws(()=>applyDecisionDNA({}, {schemaVersion:1,priorities:"automation"}),/invalid/i);
});
