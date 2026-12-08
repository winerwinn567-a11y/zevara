"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const page=fs.readFileSync(path.join(__dirname,"..","trust-center","index.html"),"utf8");

test("Trust Center loads Truth Observatory and renders a human review queue",()=>{
 assert.match(page,/features\/truth-observatory\.js/);
 assert.match(page,/Truth Observatory · Review Queue/);
 assert.match(page,/renderReviewQueue\(catalog\)/);
 assert.match(page,/does not interpret the meaning of a change or certify any claim/i);
});

test("Truth Observatory review queue is visibly connected to current catalog records",()=>{
 assert.match(page,/id="review-total"/);
 assert.match(page,/id="review-items"/);
 assert.match(page,/record\.sources/);
 assert.match(page,/record\.pricingUrl/);
 assert.match(page,/record\.verificationStatus/);
});

test("Trust Center provides a manual snapshot capture and local comparison workflow",()=>{
 assert.match(page,/id="snapshot-form"/);
 assert.match(page,/id="snapshot-url"/);
 assert.match(page,/id="snapshot-content"/);
 assert.match(page,/observatory\.recordSnapshot/);
 assert.match(page,/observatory\.readSnapshotHistory/);
 assert.match(page,/does not automatically visit the URL/i);
 assert.match(page,/not synced across devices/i);
});

test("routes changed browser snapshots into the human evidence review queue",()=>{
 assert.match(page,/sourceNodeByUrl/);
 assert.match(page,/observatory\.readSnapshotHistory\(\)/);
 assert.match(page,/observatory\.compareSnapshots\(previous,current\)/);
 assert.match(page,/buildReviewQueue\(\{alerts,sources,changes\}/);
});

test("Trust Center inline JavaScript parses without syntax errors",()=>{
 const scripts=[...page.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)]
  .map(match=>match[1]).filter(source=>source.trim());
 assert.ok(scripts.length>0);
 scripts.forEach((source,index)=>assert.doesNotThrow(()=>new vm.Script(source,{filename:"trust-center-inline-"+index+".js"})));
});

test("Trust Center script tags are separated by real newlines, not literal escape text",()=>{
 assert.doesNotMatch(page,/<\/script>\\n<script/);
 assert.doesNotMatch(page,/renderSummary\([^;]+;\\n\s*renderReviewQueue/);
});


test("Trust Center exposes persistent human review and reopen actions",()=>{
 assert.match(page,/observatory\.readReviewDecisions\(\)/);
 assert.match(page,/observatory\.recordReviewDecision/);
 assert.match(page,/data-review-save/);
 assert.match(page,/class="review-decision"/);
 assert.match(page,/needs-correction/);
 assert.match(page,/source-unavailable/);
 assert.match(page,/Save review outcome/);
 assert.match(page,/not proof that the claim is true/i);
});


test("Trust Center exposes the timestamp and bounded local audit-trail count",()=>{
 assert.match(page,/decision\.history/);
 assert.match(page,/Last updated:/);
 assert.match(page,/local audit event/);
});


test("Trust Center loads the scheduled monitor feed and exposes it as human review work",()=>{
 assert.match(page,/truth-observatory-monitor\.json/);
 assert.match(page,/monitorReport\.changes/);
 assert.match(page,/Scheduled monitor detected a source-text change/);
 assert.match(page,/Latest published monitoring report/);
 assert.match(page,/does not interpret the meaning of a change or certify any claim/);
});


test("scheduled source change cards include the official source link and review excerpts",()=>{
 assert.match(page,/Open source/);
 assert.match(page,/previousExcerpt/);
 assert.match(page,/currentExcerpt/);
});


test("Trust Center surfaces recovered official sources without treating recovery as verification",()=>{
 assert.match(page,/monitorReport\.recoveries/);
 assert.match(page,/Source retrieval recovered/);
 assert.match(page,/recoveredAt/);
 assert.match(page,/not evidence that the vendor claim is verified/i);
});


test("Trust Center displays persistent monitor event history without implying verification",()=>{
 assert.match(page,/monitorReport\.events/);
 assert.match(page,/Persistent source event history/);
 assert.match(page,/Showing up to 100 of the latest 500 retained events/);
 assert.match(page,/none verifies a vendor claim/i);
});


test("persistent event history container is mounted inside the Trust Center review panel",()=>{
 assert.match(page,/<div class="event-history" id="monitor-history"/);
 assert.match(page,/\.event-history\s*\{/);
 assert.match(page,/renderMonitorHistory\(\)/);
});


test("scheduled monitor persists the bounded event log only through the reviewed proposal branch",()=>{
 // Updated for the reviewed-PR design: the baseline and report reach main via a pull request, never a direct push.
 const workflow=fs.readFileSync(path.join(__dirname,"..",".github","workflows","truth-observatory-monitor.yml"),"utf8");
 const script=fs.readFileSync(path.join(__dirname,"..","scripts","truth-observatory-monitor.cjs"),"utf8");
 assert.match(workflow,/source-monitor-state\.json/);
 assert.match(workflow,/truth-observatory\/report/);
 assert.match(script,/events: state\.events/);
 assert.match(workflow,/truth-observatory-monitor\.json/);
});


test("scheduled monitor stages the state file as an artifact and proposes it from a separate job",()=>{
 // Updated for the reviewed-PR design: the collect job uploads the state; the propose job downloads and applies it.
 const workflow=fs.readFileSync(path.join(__dirname,"..",".github","workflows","truth-observatory-monitor.yml"),"utf8");
 assert.match(workflow,/upload-artifact@v4/);
 assert.match(workflow,/download-artifact@v4/);
 assert.match(workflow,/^\s*\.truth-observatory\/source-monitor-state\.json\s*$/m);
 assert.doesNotMatch(workflow,/git push[^\n]*\bmain\b/);
});


test("Trust Center labels imported legacy source baselines distinctly",()=>{
 assert.match(page,/baseline-imported/);
 assert.match(page,/Existing baseline imported/);
});
