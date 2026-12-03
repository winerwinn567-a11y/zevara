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


test("all 35 public capability cards resolve to an existing page", () => {
  const featureHub = fs.readFileSync(path.join(root, "features", "index.html"), "utf8");
  const featureMatch = featureHub.match(/const FEATURES=(\[[\s\S]*?\]);\s*const FEATURE_ROUTES=/);
  const routeMatch = featureHub.match(/const FEATURE_ROUTES=(\{[\s\S]*?\});\s*const FEATURE_ROUTE_LABELS=/);
  assert.ok(featureMatch, "Could not read the public feature list");
  assert.ok(routeMatch, "Could not read the public feature routes");
  const features = JSON.parse(featureMatch[1]);
  const routes = JSON.parse(routeMatch[1]);
  assert.equal(features.length, 35);
  for (const feature of features) {
    const route = routes[feature[0]];
    assert.ok(route, "Missing route for " + feature[0]);
    const pathname = route.split("?")[0].replace(/^\/|\/$/g, "");
    const target = path.join(root, pathname, "index.html");
    assert.ok(fs.existsSync(target), "Missing public page for " + feature[0] + ": " + route);
  }
});


const BENITEZHMatchEngine = require("../tool-matcher/matcher-engine.js");

test("Tool Matcher uses the full catalog and not its eight-item legacy shortlist", () => {
  const matcherPage = fs.readFileSync(path.join(root, "tool-matcher", "index.html"), "utf8");
  assert.match(matcherPage, /fetch\(["']\/features\/catalog\.json["']/);
  assert.doesNotMatch(matcherPage, /fetch\(["']\/tool-matcher\/catalog\.json["']/);
});

test("Tool Matcher can rank multiple software records in a broad business category", () => {
  const catalog = [
    { name: "Acme CRM", slug: "acme-crm", cat: "CRM", bestFor: "Sales pipeline and lead management", desc: "Customer relationship management" },
    { name: "Mail Suite", slug: "mail-suite", cat: "Email Marketing", bestFor: "Campaign automation", desc: "Email marketing platform" },
    { name: "Design Board", slug: "design-board", cat: "Design", bestFor: "Visual design", desc: "Creative collaboration" }
  ];
  const result = BENITEZHMatchEngine.rankTools(catalog, {
    need: "Marketing & Sales", budget: "any", team: "any",
    skill: "any", priority: "balanced", mustHave: "none"
  });
  assert.equal(result.categoryCount, 2);
  assert.deepEqual(result.matches.map(item => item.tool.slug), ["acme-crm", "mail-suite"]);
});

test("Tool Matcher does not claim unverified catalog prices fit a user's budget", () => {
  const catalog = [
    { name: "Acme CRM", slug: "acme-crm", cat: "CRM", price: 19, priceFree: false, priceVerificationStatus: "unverified", bestFor: "Sales", desc: "CRM" }
  ];
  const result = BENITEZHMatchEngine.rankTools(catalog, {
    need: "Marketing & Sales", budget: "under25", team: "any",
    skill: "any", priority: "balanced", mustHave: "none"
  });
  assert.ok(result.matches[0].cautions.some(item => /pricing.*not.*verified/i.test(item)));
  assert.ok(!result.matches[0].reasons.some(item => /fits the budget/i.test(item)));
});


test("homepage legacy feature navigation points to active BENITEZH pages", () => {
  const routes = {
    browse: "/browse/",
    "browse-cats": "/browse/",
    "top-picks": "/browse/",
    compare: "/compare/",
    alternatives: "/alternatives/",
    quiz: "/tool-matcher/",
    "decision-os": "/decision-engine/",
    "saved-stacks": "/saved-stacks/",
    "zevara-score": "/intelligence-score/"
  };
  for (const [anchor, route] of Object.entries(routes)) {
    assert.ok(home.includes('href="' + route + '"'), "Missing active route " + route);
    assert.ok(!home.includes('href="#' + anchor + '"'), "Retired anchor still present: " + anchor);
  }
});
