const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const page = fs.readFileSync(path.join(root, "decision-engine", "index.html"), "utf8");
const featureHub = fs.readFileSync(path.join(root, "features", "index.html"), "utf8");

test("AI Decision Engine has a dedicated, discoverable public route", () => {
  assert.ok(page.includes("<title>AI Decision Engine | BENITEZH</title>"));
  assert.ok(page.includes('href="https://benitezh.vercel.app/decision-engine/"'));
  assert.ok(featureHub.includes('"/decision-engine/"'));
});

test("decision workflow accepts a goal, a 2–5 product shortlist, priorities, concerns, and requirements", () => {
  for (const id of [
    "decision-goal", "tool-search", "tool-list", "selected-tools",
    "decision-priorities", "decision-concerns", "decision-requirements",
    "run-decision", "decision-results"
  ]) assert.ok(page.includes('id="' + id + '"'), "Missing decision control: " + id);
  assert.ok(page.includes("2–5 products per decision"));
});

test("decision results preserve the official website link and evidence caveats", () => {
  assert.ok(page.includes("Visit Official Website"));
  assert.ok(page.includes("not a connected generative AI model"));
  assert.ok(page.includes("not proof of absence"));
  assert.ok(page.includes("not product ratings"));
});

test("the decision page does not change or embed the existing assistant", () => {
  assert.doesNotMatch(page, /zevara-star-btn|zevara-chat-sparkle|sendBENITEZHChat/);
});

test("Decision DNA can be explicitly saved, reused and cleared in the browser",()=>{
 for(const id of ["save-decision-dna","apply-decision-dna","clear-decision-dna","decision-dna-status"]) assert.ok(page.includes('id="'+id+'"'),"Missing Decision DNA control: "+id);
 assert.ok(page.includes('const DNA_KEY="benitezh-decision-dna-v1"'));
 assert.ok(page.includes("localStorage.setItem(DNA_KEY"));
 assert.ok(page.includes("localStorage.getItem(DNA_KEY"));
 assert.ok(page.includes("localStorage.removeItem(DNA_KEY"));

 assert.match(page,/not sent to vendors/i);
 assert.match(page,/stored locally in this browser/i);
});


test("decision results show listed source references and the actual reason verification is required", () => {
  assert.match(page, /Listed source references/);
  assert.match(page, /Catalog completeness/);
  assert.match(page, /verificationReasons/);
  assert.match(page, /rel="noopener noreferrer"/);
});


test("AI Decision Engine closes its stylesheet before the document head", () => {
  const styleOpen = page.indexOf("<style>");
  const styleClose = page.indexOf("</style>", styleOpen);
  const headClose = page.indexOf("</head>");
  assert.ok(styleOpen >= 0, "Missing page stylesheet");
  assert.ok(styleClose > styleOpen, "Stylesheet must have a closing </style> tag");
  assert.ok(headClose > styleClose, "Document head must close after the stylesheet");
});
