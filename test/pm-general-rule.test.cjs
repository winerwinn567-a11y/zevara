const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../features/engine.js");

// General rule regression (2026-12-07): "project [up to two words] management" admits a product when the
// function phrase is in its name, category, head or use case. Fixtures are invented for the rule, not catalog records.
const make = (name, cat, desc, bestFor) => ({ name, slug: name.toLowerCase().replace(/\W+/g, "-"), cat, desc, bestFor });
const admitted = (tool) => engine.searchCatalog("project management", [tool], 1).length > 0;

test("a product whose description says 'project and knowledge management' is admitted (Plane pattern)", () => {
  assert.equal(admitted(make("Fixture Plane", "Software Development", "An open-source project and knowledge management workspace.", "Teams tracking issues")), true);
});

test("a product whose use case says 'project planning and management' is admitted", () => {
  assert.equal(admitted(make("Fixture Planner", "Productivity", "A workspace for teams.", "Project planning and management for small teams")), true);
});

test("'project time management' is refused: time is not the project function (Motion pattern)", () => {
  assert.equal(admitted(make("Fixture Time", "AI Project & Time Management", "An AI planner for projects, tasks and schedules.", "Teams planning projects, tasks and daily schedules")), false);
});

test("'project billing management' and 'project resource management' are refused", () => {
  assert.equal(admitted(make("Fixture Billing", "Finance", "Billing for projects.", "Project billing management for agencies")), false);
  assert.equal(admitted(make("Fixture Resource", "Services", "Resourcing for services.", "Project resource management for consultancies")), false);
});

test("a vertical construction 'project management' product is refused by the engine (kept in RELATED)", () => {
  assert.equal(admitted(make("Fixture Build", "Construction Project Management", "Construction management platform.", "Construction companies managing projects")), false);
});
