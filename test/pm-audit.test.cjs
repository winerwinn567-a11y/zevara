const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../features/engine.js");
const catalog = require("../features/catalog.json");

// Project-management audit (2026-12-07). Ground truth is fixed here before the engine is changed for this audit.
// Criteria, from each product's own catalog text (category, head of description, use case), not from engine output:
// CORE    main function is project, product or work management (issue tracking, agile and Gantt planning included),
//         as a general work tool. Not a vertical (construction, professional services), not a time tracker, ERP, CRM,
//         wiki or document tool.
// RELATED a PM-adjacent main function: personal task or day planner, professional services automation (PSA),
//         construction PM as a vertical, feedback or roadmap tool, AI scheduling. Not shown in project-management results.
// OUT     main function is something else.
// Known limitation: Plane is CORE by its name and description ("project and knowledge management workspace").
// The engine may miss it; that is reported, not hidden.

const CORE = ["Monday.com", "Asana", "ClickUp", "Trello", "Basecamp", "Wrike", "Smartsheet", "Linear", "Jira", "Shortcut",
  "YouTrack", "OpenProject", "Taiga", "MeisterTask", "Plane", "Fibery", "Planview", "Teamwork", "Paymo", "Plaky", "Quire",
  "ProjectManager", "Zoho Projects", "Zoho Sprints", "Height", "TeamGantt", "GanttPRO", "Productboard", "Aha!"];
const RELATED = ["Todoist", "Sunsama", "TickTick", "Akiflow", "Motion", "Scoro", "Productive", "Accelo", "Tempo Roadmaps",
  "Canny", "Procore", "Buildertrend", "Contractor Foreman", "BuildOps"];
const OUT = ["Notion", "Airtable", "Confluence", "Nuclino", "Netlify", "Odoo", "ERPNext", "Bitrix24", "EspoCRM", "Simpro",
  "STACK", "Rocket Matter", "Crunchtime Ops Execution", "Auvik", "Microsoft Loop", "Dropbox Paper", "AppFlowy", "Toggl Track",
  "Harvest", "Clockify", "Everhour", "Timely", "Bluebeam", "Autodesk Forma", "The Noun Project", "Dolibarr"];

const names = (query) => engine.searchCatalog(query, catalog, catalog.length).map((t) => t.name);
const pm = names("project management");
const top = (n) => pm.slice(0, n);
const precision = (list, truth) => list.filter((name) => truth.includes(name)).length / list.length;

test("ground truth: every labelled product exists in the catalog once, and no product has two labels", () => {
  const all = [...CORE, ...RELATED, ...OUT];
  assert.equal(new Set(all).size, all.length, "a product is labelled twice");
  all.forEach((name) => {
    assert.equal(catalog.filter((t) => t.name === name).length, 1, name + " must exist exactly once in the catalog");
  });
});

test("core recall: every CORE project-management product is returned by 'project management'", () => {
  const missing = CORE.filter((name) => !pm.includes(name));
  assert.deepEqual(missing, []);
});

test("RELATED products are not in the core project-management results (listed for review)", () => {
  const leaked = RELATED.filter((name) => pm.includes(name));
  assert.deepEqual(leaked, []);
});

test("OUT products are not in the project-management results", () => {
  const leaked = OUT.filter((name) => pm.includes(name));
  assert.deepEqual(leaked, []);
});

test("Crunchtime Ops Execution is not a core project-management result, in the engine or in Browse", () => {
  assert.equal(pm.includes("Crunchtime Ops Execution"), false);
});

test("the five approved products stay in the project-management results", () => {
  ["Smartsheet", "Linear", "MeisterTask", "Aha!", "Productboard"].forEach((name) => {
    assert.ok(pm.includes(name), name + " must be returned for project management");
  });
});

test("precision@10 against the CORE list is at least 90%", () => {
  const value = precision(top(10), CORE);
  assert.ok(value >= 0.9, "precision@10 = " + value.toFixed(2) + "; top 10: " + top(10).join(", "));
});

test("precision@20 against the CORE list is at least 85%", () => {
  const value = precision(top(20), CORE);
  assert.ok(value >= 0.85, "precision@20 = " + value.toFixed(2) + "; top 20: " + top(20).join(", "));
});

test("the bare word 'project' in a use case or head does not admit a product (feature wording)", () => {
  const fixture = [
    { name: "Ledger Tap", slug: "ledger-tap", cat: "Time Tracking", bestFor: "Teams tracking project time and project costs", desc: "A time tracker with project budgets" }
  ];
  assert.deepEqual(engine.searchCatalog("project management", fixture, 10), []);
});

test("a vertical category before the phrase (Construction Project Management) is not a project-management admission", () => {
  const fixture = [
    { name: "Site Plan", slug: "site-plan", cat: "Construction Project Management", bestFor: "Builders", desc: "A construction platform for sites" }
  ];
  assert.deepEqual(engine.searchCatalog("project management", fixture, 10), []);
});

test("a PM phrase after a connecting word in the head (combining, connecting) is a feature list, not the main function", () => {
  const fixture = [
    { name: "Day Planner", slug: "day-planner", cat: "Planning", bestFor: "Professionals", desc: "A daily planner combining project management and calendars" }
  ];
  assert.deepEqual(engine.searchCatalog("project management", fixture, 10), []);
});
