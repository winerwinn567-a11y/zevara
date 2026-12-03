"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");

const home = readFileSync(new URL("../index.html", "file://" + __filename), "utf8");
const catalog = JSON.parse(readFileSync(new URL("../features/catalog.json", "file://" + __filename), "utf8"));

test("homepage Browse Tools loads the shared expanded catalog without replacing legacy comparison data", () => {
  assert.match(home, /fetch\(["']\/features\/catalog\.json["']/);
  assert.match(home, /window\.BENITEZH_BROWSE_TOOLS/);
  assert.match(home, /window\.ZEVARA_TOOLS/);
  assert.match(home, /legacyBySlug/);
});

test("catalog records have unique names and slugs with official HTTPS destinations", () => {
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
  assert.ok(catalog.length >= 1250);
});

test("candidate records do not invent prices, free-plan status, ratings, scores, or affiliate claims", () => {
  const candidates = catalog.filter(item => item.id > 51);
  assert.ok(candidates.length >= 1000);
  for (const item of candidates) {
    assert.equal(item.price, null, item.name + " price");
    assert.equal(item.priceFree, null, item.name + " free-plan status");
    assert.equal(item.zevaraScore, null, item.name + " score");
    assert.equal(item.affiliate, false, item.name + " affiliate status");
    assert.equal(item.affiliateUrl, null, item.name + " affiliate URL");
    assert.equal(item.verificationStatus, "needs_review", item.name + " review status");
  }
  assert.match(home, /Pricing not verified/);
  assert.match(home, /Candidate listing · details require verification/);
  assert.match(home, /Visit Official Website/);
});
