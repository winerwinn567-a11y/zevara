"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

const home = readFileSync(new URL("../index.html", "file://" + __filename), "utf8");
const catalog = JSON.parse(readFileSync(new URL("../features/catalog.json", "file://" + __filename), "utf8"));

test("homepage Browse Tools loads the shared catalog without replacing legacy comparison data", () => {
  assert.match(home, /fetch\(["']\/features\/catalog\.json["']/);
  assert.match(home, /window\.BENITEZH_BROWSE_TOOLS/);
  assert.match(home, /window\.ZEVARA_TOOLS/);
});

test("shared catalog candidate records have unique identity and official HTTPS links", () => {
  const names = new Set();
  const slugs = new Set();
  for (const item of catalog) {
    const name = item.name.trim().toLowerCase();
    assert.ok(name && !names.has(name), "Duplicate catalog name: " + item.name);
    names.add(name);
    assert.ok(item.slug && !slugs.has(item.slug), "Duplicate catalog slug: " + item.slug);
    slugs.add(item.slug);
    assert.match(item.officialWebsiteUrl || "", /^https:\/\/[^\s"'<>]+$/i, item.name + " official website");
  }
  assert.ok(catalog.length >= 1250, "Expected the expanded catalog to be available to Browse Tools");
});

test("unverified candidates are not presented with invented pricing or scores", () => {
  const candidates = catalog.filter(item => item.verificationStatus === "needs_review");
  assert.ok(candidates.length > 1000);
  for (const item of candidates) {
    assert.equal(item.price, null, item.name + " price must remain unverified");
    assert.equal(item.priceFree, null, item.name + " free status must remain unverified");
    assert.equal(item.zevaraScore, null, item.name + " score must remain unverified");
    assert.equal(item.affiliate, false, item.name + " must not imply an affiliate relationship");
  }
  assert.match(home, /Pricing not verified/);
  assert.match(home, /Candidate listing · details require verification/);
});
