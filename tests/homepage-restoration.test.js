const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const home = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("the approved BENITEZH glass-workspace homepage is the first visible homepage", () => {
  const homepage = home.indexOf('id="hybrid-home"');
  const launchpad = home.indexOf('id="benitezh-feature-launchpad"');
  assert.ok(homepage >= 0, "The approved Hybrid homepage must be restored");
  assert.ok(homepage < launchpad, "The approved homepage must appear before the feature launchpad");
  assert.match(home, /class="hybrid-nav"/);
  assert.match(home, /class="hybrid-hero"/);
  assert.match(home, /class="benitezh-glass-scene"/);
  assert.match(home, /id="benitezh-soft-white-glass-ui"/);
});

test("restoring the homepage does not remove the existing BENITEZH assistant", () => {
  assert.match(home, /id="zevara-star-btn"/);
  assert.match(home, /id="zevara-chat-sparkle"/);
  assert.match(home, /function sendBENITEZHChat\(\)/);
});

test("the restored homepage keeps all seven dedicated feature routes discoverable", () => {
  for (const href of [
    "/browse/", "/compare/", "/tool-matcher/", "/saved-stacks/",
    "/ai-search/", "/conversational-discovery/", "/cost-calculator/"
  ]) assert.ok(home.includes('href="' + href + '"'), "Missing destination: " + href);
});
