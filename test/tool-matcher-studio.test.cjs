"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const engine = require("../tool-matcher/matcher-engine.js");
const catalog = require("../tool-matcher/catalog.json");
const page = fs.readFileSync(path.join(__dirname, "../tool-matcher/index.html"), "utf8");

const sample = [
  { name: "Budget Mail", cat: "Email Marketing", price: 0, priceFree: true, bestFor: "solo creators", desc: "simple email newsletters", pros: ["easy setup"], cons: ["limited automation"], affiliate: true, zevaraScore: null },
  { name: "ScaleFlow", cat: "Email Marketing", price: 49, priceFree: false, bestFor: "large enterprise teams", desc: "advanced automation API integrations", pros: ["powerful workflows"], cons: ["steep learning curve"], affiliate: false, zevaraScore: 82 },
  { name: "TeamPost", cat: "Email Marketing", price: 18, priceFree: false, bestFor: "small teams", desc: "intuitive email marketing", pros: ["easy collaboration"], cons: ["fewer advanced controls"], affiliate: false, zevaraScore: 76 }
];

test("matcher ranks from fit signals and never rewards affiliate status", () => {
  const profile = { need: "Email Marketing", team: "solo", budget: "any", skill: "beginner", priority: "value" };
  const result = engine.rankTools(sample, profile);
  assert.equal(result.matches[0].tool.name, "Budget Mail");
  assert.ok(result.matches[0].reasons.length > 0);
  assert.ok(result.matches.every(item => !("affiliateBonus" in item)));
  const nonAffiliateCopy = sample.map(tool => ({ ...tool, affiliate: false }));
  const withoutAffiliateFlag = engine.rankTools(nonAffiliateCopy, profile);
  assert.deepEqual(result.matches.map(item => [item.tool.name, item.fitScore]), withoutAffiliateFlag.matches.map(item => [item.tool.name, item.fitScore]));
});

test("free-plan filter excludes tools without a free-tier flag", () => {
  const result = engine.rankTools(sample, { need: "Email Marketing", team: "solo", budget: "free", skill: "beginner", priority: "value" });
  assert.deepEqual(result.matches.map(item => item.tool.name), ["Budget Mail"]);
  assert.equal(result.budgetFallback, false);
});

test("budget fallback is explicit when no catalog tool fits", () => {
  const result = engine.rankTools(sample.slice(1), { need: "Email Marketing", team: "large", budget: "free", skill: "expert", priority: "power" });
  assert.equal(result.budgetFallback, true);
  assert.ok(result.matches.length > 0);
});

test("catalog is non-empty and has named tools with source URLs", () => {
  assert.ok(Array.isArray(catalog) && catalog.length >= 8);
  assert.ok(catalog.every(tool => tool.name && tool.cat && tool.officialUrl && tool.verificationStatus === "official-source-checked"));
});

test("Match Studio page exposes an accessible guided flow and transparent methodology", () => {
  assert.match(page, /AI Match Studio/);
  assert.match(page, /aria-live="polite"/);
  assert.match(page, /Your needs map/);
  assert.match(page, /Why this matches/i);
  assert.match(page, /Affiliate status does not affect ranking/i);
  assert.match(page, /Not an AI-generated verdict|catalog-based matching/i);
  assert.match(page, /prefers-reduced-motion/);
});

test("unknown vendor pricing is not treated as free or as a confirmed budget fit", () => {
  const unknown = [{ id: "claude", name: "Claude", cat: "AI Assistants", bestFor: "writing and research", desc: "AI assistant" }];
  const result = engine.rankTools(unknown, { need: "AI Assistants", team: "any", budget: "free", skill: "any", priority: "balanced", mustHave: "none" });
  assert.equal(result.matches.length, 1);
  assert.equal(result.budgetFallback, false);
  assert.ok(result.matches[0].cautions.some(text => /pricing is not verified/i.test(text)));
  assert.ok(!result.matches[0].reasons.some(text => /fits the budget/i.test(text)));
});
