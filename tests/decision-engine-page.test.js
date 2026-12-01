const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const page = fs.readFileSync(path.join(root, "decision-engine", "index.html"), "utf8");
const featureHub = fs.readFileSync(path.join(root, "features", "index.html"), "utf8");

test("AI Decision Engine has a dedicated, discoverable public route", () => {
  assert.match(page, /<title>AI Decision Engine \| BENITEZH<\/title>/);
  assert.match(page, /href="https:\/\/zevara-nine\.vercel\.app\/decision-engine\//);
  assert.match(featureHub, /ai-decision-engine\?"\/decision-engine\//);
});

test("decision workflow accepts a goal, a 2–5 product shortlist, priorities, concerns, and requirements", () => {
  for (const id of [
    "decision-goal", "tool-search", "tool-list", "selected-tools",
    "decision-priorities", "decision-concerns", "decision-requirements",
    "run-decision", "decision-results"
  ]) assert.ok(page.includes('id="' + id + '"'), "Missing decision control: " + id);
  assert.match(page, /2–5 products per decision/);
});

test("decision results preserve the official website link and evidence caveats", () => {
  assert.match(page, /Visit Official Website/);
  assert.match(page, /not a connected generative AI model/i);
  assert.match(page, /not proof of absence/i);
  assert.match(page, /not product ratings/i);
});

test("the decision page does not change or embed the existing assistant", () => {
  assert.doesNotMatch(page, /zevara-star-btn|zevara-chat-sparkle|sendBENITEZHChat/);
});
