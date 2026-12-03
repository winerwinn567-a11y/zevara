const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("BENITEZH homepage retires the old Zevara Decision OS and quiz UI", () => {
  assert.doesNotMatch(home, /LEGACY DECISION OS \+ SAVED STACKS/);
  assert.doesNotMatch(home, /TOOL MATCHER QUIZ/);
  assert.doesNotMatch(home, /function quizAnswer\(/);
});

test("BENITEZH homepage preserves the existing assistant and newsletter", () => {
  assert.match(home, /id="zevara-star-btn"/);
  assert.match(home, /id="zevara-chat-sparkle"/);
  assert.match(home, /id="newsletter"/);
});

test("BENITEZH homepage links to the new tool experiences", () => {
  for (const href of ["/browse/", "/compare/", "/tool-matcher/", "/saved-stacks/", "/ai-search/"]) {
    assert.ok(home.includes('href="' + href + '"'), "Missing destination: " + href);
  }
});

test("new BENITEZH tool routes and their local data engines exist", () => {
  for (const file of [
    "browse/index.html", "compare/index.html",
    "tool-matcher/index.html", "tool-matcher/matcher-engine.js", "tool-matcher/catalog.json",
    "saved-stacks/index.html", "saved-stacks/workspace-engine.js", "saved-stacks/catalog.json",
    "ai-search/index.html", "ai-search/search-engine.js", "ai-search/catalog.json"
  ]) assert.ok(fs.existsSync(path.join(root, file)), "Missing " + file);
});

test("the existing BENITEZH Assistant remains connected and treats user input as text", () => {
  assert.match(home, /function sendBENITEZHChat\(\)/);
  assert.match(home, /userBubble\.textContent\s*=\s*msg/);
  assert.match(home, /getBENITEZHReply\(msg\.toLowerCase\(\)\)/);
});


test("the public feature directory sends Tool Matcher directly to its live route", () => {
  const featureHub = fs.readFileSync(path.join(root, "features", "index.html"), "utf8");
  assert.match(featureHub, /"smart-recommendations":"\/tool-matcher\/"/);
  for (const file of [
    "tool-matcher/index.html",
    "tool-matcher/matcher-engine.js",
    "tool-matcher/catalog.json"
  ]) assert.ok(fs.existsSync(path.join(root, file)), "Missing " + file);
});


test("the homepage links directly to the public Tool Matcher route", () => {
  assert.ok(home.includes('href="/tool-matcher/"'));
  assert.doesNotMatch(home, /href=["']\/matcher\/["']/);
});
