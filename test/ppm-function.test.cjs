const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../features/engine.js");

// Project portfolio management (PPM) is a general rule: a product counts when its raw category, head or
// use case names portfolio management of PROJECTS. The word "portfolio" alone never admits a product, and
// investment, financial and strategic-only portfolio management do not admit either.
const QUERY = "project management software";
const tool = (name, cat, desc, bestFor = "Teams") => ({ name, slug: name.toLowerCase().replace(/\W+/g, "-"), cat, bestFor, desc });

test("PPM positive: project portfolio management in the head is admitted", () => {
  const t = tool("Example PPM One", "Project Management", "Project portfolio management software for managing projects, resources and delivery.");
  assert.equal(engine.admits(QUERY, t), true);
});

test("PPM positive: project and portfolio management in the head is admitted", () => {
  const t = tool("Example PPM Two", "Project Management", "Project and portfolio management platform for teams delivering work.");
  assert.equal(engine.admits(QUERY, t), true);
});

test("PPM positive: raw category Project Portfolio Management is admitted", () => {
  const t = tool("Example PPM Three", "Project Portfolio Management", "Software for planning and tracking a portfolio of projects.");
  assert.equal(engine.admits(QUERY, t), true);
});

test("PPM negative: investment portfolio management is not admitted", () => {
  const t = tool("Example Invest", "Investing", "Investment portfolio management platform for individual investors.", "Investors");
  assert.equal(engine.admits(QUERY, t), false);
});

test("PPM negative: financial portfolio management is not admitted", () => {
  const t = tool("Example Wealth", "Personal Finance", "Financial portfolio management software for wealth advisors.", "Advisors");
  assert.equal(engine.admits(QUERY, t), false);
});

test("PPM negative: strategic portfolio management without a project function is not admitted", () => {
  const t = tool("Example SPM", "Portfolio Management", "Strategic portfolio management SaaS that links strategy and funding.", "Executives");
  assert.equal(engine.admits(QUERY, t), false);
});

test("PPM negative: the bare word portfolio does not admit a product", () => {
  const t = tool("Example Portfolio", "Portfolio", "A portfolio of tools for designers.", "Designers");
  assert.equal(engine.admits(QUERY, t), false);
});
