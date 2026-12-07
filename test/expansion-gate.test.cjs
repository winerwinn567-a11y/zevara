const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../features/engine.js");
const universe = require("../features/software-universe.js");
const CI = require("../features/category-intelligence.js");
const catalog = require("../features/catalog.json");

// Expansion gate contract (decision by Erwin, 2026-12-07, option C).
// 1. relevantExpansion may add only products that the engine itself admits for the same query (one shared gate).
// 2. Browse = engine results plus expansion, deduplicated. Browse must therefore show no product the engine rejects.
// 3. Project-management recall: Smartsheet, Linear, MeisterTask, Aha! and Productboard are found by "project management"
//    through the function phrases project / product / work / task management in the raw category, head or use case.
//    The bare word "management" never admits a product (HR, property, contract, asset management stay out).
// 4. Taskade is not an automation result; LangChain, Agno and Mem0 are not AI-tool results.

const QUERIES = ["CRM", "email marketing", "project management", "analytics", "automation", "AI tools", "SEO tools", "accounting software"];
const primary = (tool) => CI.mapPrimaryCategory(tool.cat || tool.category).primaryCategory;
const engineNames = (query) => engine.searchCatalog(query, catalog, catalog.length).map((t) => t.name);
const expansionNames = (query) => universe.relevantExpansion(query, catalog, primary).map((t) => t.name);
// Mirrors the Browse merge in browse/index.html draw(): engine results first, then expansion, keyed by slug.
const browseNames = (query) => {
  const merged = new Map();
  [...engine.searchCatalog(query, catalog, catalog.length), ...universe.relevantExpansion(query, catalog, primary)]
    .forEach((tool) => merged.set(tool.slug || tool.name, tool));
  return [...merged.values()].map((t) => t.name);
};

test("expansion adds nothing the engine rejects, for every required query", () => {
  const leaks = [];
  QUERIES.forEach((query) => {
    const admitted = new Set(engineNames(query));
    expansionNames(query).forEach((name) => { if (!admitted.has(name)) leaks.push(query + " -> " + name); });
  });
  assert.deepEqual(leaks, []);
});

test("Browse shows exactly the engine results for every required query (no extra products)", () => {
  const mismatches = [];
  QUERIES.forEach((query) => {
    const engineSet = new Set(engineNames(query));
    const browseSet = new Set(browseNames(query));
    const extra = [...browseSet].filter((n) => !engineSet.has(n));
    const missing = [...engineSet].filter((n) => !browseSet.has(n));
    if (extra.length || missing.length) mismatches.push(query + " extra:" + extra.join(",") + " missing:" + missing.join(","));
  });
  assert.deepEqual(mismatches, []);
});

test("Taskade is not an automation result, in the engine or in Browse", () => {
  assert.equal(engineNames("automation").includes("Taskade"), false);
  assert.equal(browseNames("automation").includes("Taskade"), false);
});

test("LangChain, Agno and Mem0 are not AI-tool results, in the engine or in Browse", () => {
  ["LangChain", "Agno", "Mem0"].forEach((name) => {
    assert.ok(catalog.some((t) => t.name === name), name + " must exist in the catalog");
    assert.equal(engineNames("AI tools").includes(name), false, name + " must not be an engine AI-tool result");
    assert.equal(browseNames("AI tools").includes(name), false, name + " must not be a Browse AI-tool result");
  });
});

test("project management recall: Smartsheet, Linear, MeisterTask, Aha! and Productboard are found by the engine", () => {
  const found = engineNames("project management");
  ["Smartsheet", "Linear", "MeisterTask", "Aha!", "Productboard"].forEach((name) => {
    assert.ok(catalog.some((t) => t.name === name), name + " must exist in the catalog");
    assert.ok(found.includes(name), name + " must be returned for project management");
  });
});

test("project management recall: the five products are also in Browse", () => {
  const found = browseNames("project management");
  ["Smartsheet", "Linear", "MeisterTask", "Aha!", "Productboard"].forEach((name) => {
    assert.ok(found.includes(name), name + " must be in Browse for project management");
  });
});

test("the bare word 'management' does not admit unrelated software", () => {
  const fixture = [
    { name: "People Desk", slug: "people-desk", cat: "HR Management", bestFor: "HR teams", desc: "An HR management platform for payroll and leave" },
    { name: "Estate Keeper", slug: "estate-keeper", cat: "Property Management", bestFor: "Landlords", desc: "A property management system for rent and tenants" },
    { name: "Deal Vault", slug: "deal-vault", cat: "Contract Management", bestFor: "Legal teams", desc: "A contract management platform for agreements" },
    { name: "Asset Ledger", slug: "asset-ledger", cat: "Asset Management", bestFor: "IT teams", desc: "An asset management tool for equipment" }
  ];
  const names = engine.searchCatalog("project management", fixture, 10).map((t) => t.name);
  assert.deepEqual(names, []);
});

// Updated 2026-12-07: "task management" is no longer an admission route (Todoist, TickTick, Sunsama, Akiflow are RELATED).
// The head route is still tested with the project-management phrase.
test("project management function phrase in the head admits the product", () => {
  const fixture = [
    { name: "Task Board", slug: "task-board", cat: "Productivity", bestFor: "Small teams", desc: "A project management application for boards" }
  ];
  assert.deepEqual(engine.searchCatalog("project management", fixture, 10).map((t) => t.name), ["Task Board"]);
});

test("Windsor.ai and Beautiful.ai are not AI-tool results in Browse", () => {
  assert.equal(browseNames("AI tools").includes("Windsor.ai"), false);
  assert.equal(browseNames("AI tools").includes("Beautiful.ai"), false);
});

test("Accelo is not in the automation top 10 in Browse", () => {
  assert.equal(browseNames("automation").slice(0, 10).includes("Accelo"), false);
});

test("expansion is empty for an unknown query and for a missing catalog", () => {
  assert.deepEqual(universe.relevantExpansion("zzqx unknown term", catalog, primary), []);
  assert.deepEqual(universe.relevantExpansion("automation", null, primary), []);
});
