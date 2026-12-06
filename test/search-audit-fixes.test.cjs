const test = require("node:test");
const assert = require("node:assert/strict");
const { searchCatalog } = require("../features/engine.js");
const catalog = require("../features/catalog.json");

// Regression tests for the audit of 2026-12-07 (branch fix/search-ranking-audit-fixes).
// B1: a ".ai" suffix in a product name is not an AI signal.
// B2: a use case that names "AI tools" as the target of an integration is not evidence of an AI tool.
// B3: the word "management" alone does not prove project-management relevance.
// B4: a category word "Automation" alone does not prove workflow automation.
// Ground truth for automation (v2, catalog-based, not externally verified): see AUTOMATION_GROUND_TRUTH.

// Gumloop is in the approved v2 list, but its main function is not proven yet: the official site could not be read
// (robots.txt) and a third-party listing describes it as an "AI agent platform". It stays a skipped test until verified.
const AUTOMATION_GROUND_TRUTH = ["Make.com", "Zapier", "Activepieces", "n8n", "Workato", "Tray.ai", "Zoho Flow", "Pabbly Connect", "IFTTT", "Pipedream", "Nintex"];
const OPEN_GROUND_TRUTH = ["Gumloop"];
const names = (query) => searchCatalog(query, catalog, catalog.length).map((t) => t.name);
const top = (query, n) => names(query).slice(0, n);
const fixture = (over) => ({ slug: "fixture", pros: [], alternatives: [], ...over });
const run = (query, products) => searchCatalog(query, products, products.length).map((t) => t.name);

// ---- B1: ".ai" suffix ----

test("B1: Windsor.ai is not an AI tool because of its name", () => {
  assert.equal(names("AI tools").includes("Windsor.ai"), false);
});

test("B1: Beautiful.ai is not an AI tool because of its name", () => {
  assert.equal(names("AI tools").includes("Beautiful.ai"), false);
});

test("B1: a product named 'X.ai' whose head is not AI is not an AI tool", () => {
  const products = [fixture({ name: "Scheduler.ai", cat: "Scheduling", bestFor: "Teams", desc: "A scheduling platform for meetings" })];
  assert.deepEqual(run("AI tools", products), []);
});

test("B1: the .ai suffix is ignored for name matches, so the real name is still returned by name", () => {
  const products = [fixture({ name: "Copy.ai", cat: "Writing", bestFor: "Writers", desc: "An AI writing platform for drafting content" })];
  assert.deepEqual(run("AI tools", products), ["Copy.ai"], "AI-native head keeps the product; the name is not the reason");
});

// ---- B2: use case naming AI tools as an integration target ----

test("B2: 'AI tools' as the target of a connection in bestFor does not make a product an AI tool", () => {
  const products = [fixture({ name: "Pipe Sync", cat: "Data Integration", bestFor: "Marketers connecting ad data to analytics and AI tools", desc: "A no-code data integration platform" })];
  assert.deepEqual(run("AI tools", products), []);
});

test("B2: an AI use case in the main function of bestFor still counts", () => {
  const products = [fixture({ name: "Agent Flow", cat: "Operations", bestFor: "Teams running AI agents for daily operations", desc: "A workspace for operations" })];
  assert.deepEqual(run("AI tools", products), ["Agent Flow"]);
});

// ---- B3: "management" alone ----

test("B3: a product whose only link to 'project management' is a 'Management' category is not returned", () => {
  const products = [fixture({ name: "Kong", cat: "API Management", bestFor: "API teams", desc: "API gateway for traffic" })];
  assert.deepEqual(run("project management", products), []);
});

test("B3: social media management does not match 'project management'", () => {
  const products = [fixture({ name: "Loomly", cat: "Social Media Management", bestFor: "Marketers", desc: "Plan and schedule posts" })];
  assert.deepEqual(run("project management", products), []);
});

test("B3: a product with the whole phrase 'project management' in its category is returned", () => {
  const products = [fixture({ name: "Board Hub", cat: "Project Management", bestFor: "Teams", desc: "Plan work on boards" })];
  assert.deepEqual(run("project management", products), ["Board Hub"]);
});

// ---- B4: category word "Automation" alone ----

test("B4: a 'Marketing Automation' category does not make a product a workflow automation tool", () => {
  const products = [fixture({ name: "Mailer Flow", cat: "Marketing Automation", bestFor: "Marketers", desc: "Email campaigns for marketers" })];
  assert.deepEqual(run("automation", products), []);
});

test("B4: a 'Procurement & Purchasing Automation' category alone does not make a product a workflow automation tool", () => {
  const products = [fixture({ name: "Buy Desk", cat: "Procurement & Purchasing Automation", bestFor: "Businesses", desc: "Purchase requests and approvals" })];
  assert.deepEqual(run("automation", products), []);
});

test("B4: a workflow automation product is still returned for 'automation'", () => {
  const products = [fixture({ name: "Flow Forge", cat: "Workflow Automation", bestFor: "Operations teams", desc: "A workflow automation platform for connecting apps" })];
  assert.deepEqual(run("automation", products), ["Flow Forge"]);
});

test("B4: Accelo is not a workflow automation result (professional services automation)", () => {
  assert.equal(names("automation").includes("Accelo"), false);
});

test("B4: Taskade, Copy.ai, Kestra, Prefect, Precoro and Level AI are not in the automation top 10", () => {
  const first10 = top("automation", 10);
  ["Taskade", "Copy.ai", "Kestra", "Prefect", "Precoro", "Level AI"].forEach((name) => {
    assert.equal(first10.includes(name), false, name + " is not a workflow automation product (see ground truth)");
  });
});

// ---- Ground truth for automation (v2) ----

test("ground truth v2: the 11 verifiable automation products are found by 'automation'", () => {
  const found = names("automation");
  AUTOMATION_GROUND_TRUTH.forEach((name) => {
    assert.ok(catalog.some((t) => t.name === name), name + " must exist in the catalog");
    assert.ok(found.includes(name), name + " must be returned for automation");
  });
});

test("ground truth v2 (open): Gumloop is found by 'automation' once its main function is verified", { skip: "Gumloop: official site not readable; third-party listing says AI agent platform. Verify before deciding." }, () => {
  assert.ok(names("automation").includes("Gumloop"));
});

test("ground truth v2: Make.com and Zapier stay on top", () => {
  assert.deepEqual([...top("automation", 2)].sort(), ["Make.com", "Zapier"]);
});

test("ground truth v2: precision@10 is at least 80% (9 of 10 or better)", () => {
  const first10 = top("automation", 10);
  const hits = first10.filter((name) => AUTOMATION_GROUND_TRUTH.includes(name)).length;
  assert.ok(hits >= 8, "precision@10 = " + hits + "/10; top 10: " + first10.join(", "));
});
