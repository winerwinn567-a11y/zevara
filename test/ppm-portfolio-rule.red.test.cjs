const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../features/engine.js");

// PPM portfolio rule tests (2026-12-07). Written red first; the rule is now implemented in features/engine.js (pmPortfolioAdmits)
// and these tests are kept as regression tests. Do not weaken the negative cases.
// Rule under review: "portfolio management" signal + explicit project/program object, in the category, the description
// head, or the relevant description sentence. "portfolio" alone never admits. Investment, financial and strategic-only
// portfolio management are refused unless a project or program function is explicit.
// Fixtures below are invented for the rule, except the Targetprocess record, which uses the official IBM page text.
const QUERY = "project management software";
const tool = (name, cat, desc, bestFor = "Teams") => ({ name, slug: name.toLowerCase().replace(/\W+/g, "-"), cat, desc, bestFor });
const admitted = t => engine.admits(QUERY, t);

// ---- Positives: failed before the rule was implemented (red baseline), must pass now ----

test("RED positive: portfolio management of projects is admitted", () => {
  const t = tool("Red Fixture A", "Portfolio Management", "Portfolio management of projects: prioritize and govern projects in one place.");
  assert.equal(admitted(t), true, "rule: portfolio signal + explicit 'projects' object in the head");
});

test("RED positive: portfolio management of programs and projects is admitted", () => {
  const t = tool("Red Fixture B", "Portfolio Management", "Portfolio management of programs and projects for enterprise teams.");
  assert.equal(admitted(t), true, "rule: portfolio signal + 'programs and projects' object");
});

test("RED positive: portfolio management that explicitly names project delivery is admitted", () => {
  const t = tool("Red Fixture C", "Portfolio Management", "Portfolio management for project delivery teams.");
  assert.equal(admitted(t), true, "rule: portfolio signal + explicit 'project delivery'");
});

test("RED positive: IBM Targetprocess, official page wording (not a fixture insertion)", () => {
  const t = tool(
    "IBM Targetprocess",
    "Strategic portfolio management (SPM)",
    "Speeds up decision-making and prioritization (through more visible resource allocation) of programs and projects. " +
      "Manage work, resources and portfolios in one place—while keeping every team aligned to business strategy.",
    ""
  );
  assert.equal(admitted(t), true, "rule: 'portfolio management' in the category + 'programs and projects' in the description");
});

// ---- Negatives: expected to PASS today and must keep passing ----

test("negative: investment portfolio management is refused", () => {
  assert.equal(admitted(tool("Red Neg Invest", "Investment Management", "Investment portfolio management for asset managers.", "Asset managers")), false);
});

test("negative: financial portfolio management is refused", () => {
  assert.equal(admitted(tool("Red Neg Finance", "Finance", "Financial portfolio management for investors; tracks returns and risk.", "Investors")), false);
});

test("negative: strategic portfolio management without a project or program object is refused", () => {
  assert.equal(admitted(tool("Red Neg Strategy", "Strategic portfolio management", "Link portfolios to business strategy and goals.", "Executives")), false);
});

test("negative: portfolio management alone, with no project or program object, is refused", () => {
  assert.equal(admitted(tool("Red Neg Portfolio", "Portfolio Management", "Portfolio management software for enterprises.", "Enterprises")), false);
});

test("negative: the word portfolio alone with a project list is refused", () => {
  assert.equal(admitted(tool("Red Neg Reporting", "Analytics", "Dashboards for portfolio reporting and a list of projects in the sidebar.", "Analysts")), false);
});

// ---- Boundary cases: words in an irrelevant sentence must not admit ----

test("boundary: 'project management' in an unrelated later sentence does not admit a finance product", () => {
  assert.equal(admitted(tool("Red Bound A", "Finance", "Financial portfolio management for investors. Separately, we run project management courses for schools.", "Investors")), false);
});

test("boundary: a project object in an unrelated sentence does not admit an investment product", () => {
  assert.equal(admitted(tool("Red Bound B", "Investment Management", "Investment portfolio management for asset managers. Separately, we deliver projects for clients.", "Asset managers")), false);
});
