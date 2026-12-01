const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const home = fs.readFileSync(path.join(root, "index.html"), "utf8");
const page = fs.readFileSync(path.join(root, "conversational-discovery", "index.html"), "utf8");

test("all seven BENITEZH designs are linked from the homepage toolkit", () => {
  for (const href of [
    "/browse/", "/compare/", "/tool-matcher/", "/saved-stacks/",
    "/ai-search/", "/conversational-discovery/", "/cost-calculator/"
  ]) assert.ok(home.includes('href="' + href + '"'), "Missing destination: " + href);
});

test("Conversational Discovery is a distinct guided workflow", () => {
  assert.match(page, /Discovery Studio/i);
  assert.match(page, /Tell us what you want to accomplish/i);
  assert.match(page, /team size/i);
  assert.match(page, /budget/i);
  assert.match(page, /Build my shortlist/i);
  assert.match(page, /Explore matching tools/i);
});

test("guided discovery has accessible controls and mobile layout", () => {
  assert.match(page, /aria-live="polite"/i);
  assert.match(page, /aria-pressed=/i);
  assert.match(page, /<button[^>]+type="button"/i);
  assert.match(page, /@media\s*\(max-width/i);
});

test("homepage assistant and newsletter remain present", () => {
  assert.match(home, /id="zevara-star-btn"/);
  assert.match(home, /id="zevara-chat-sparkle"/);
  assert.match(home, /id="newsletter"/);
});
