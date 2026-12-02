"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const catalog = require("../features/catalog.json");

test("expanded catalog keeps unique, cautious official-site records", () => {
  assert.equal(catalog.length, 1250);
  const ids = new Set();
  const names = new Set();
  const slugs = new Set();
  for (const item of catalog) {
    assert.ok(Number.isInteger(item.id) && !ids.has(item.id), "IDs must be unique integers");
    ids.add(item.id);
    assert.ok(item.name && !names.has(item.name.trim().toLowerCase()), "Product names must be unique");
    names.add(item.name.trim().toLowerCase());
    assert.ok(item.slug && !slugs.has(item.slug), "Product slugs must be unique");
    slugs.add(item.slug);
    assert.ok(/^https:\/\//.test(item.officialWebsiteUrl), item.name + " needs an official HTTPS destination");
  }
  const expansion = catalog.filter(item => item.id > 1000);
  assert.equal(expansion.length, 250);
  for (const item of expansion) {
    assert.equal(item.verificationStatus, "needs_review");
    assert.equal(item.verifiedAt, null);
    assert.equal(item.price, null);
    assert.equal(item.priceFree, null);
    assert.equal(item.priceVerificationStatus, "unverified");
    assert.equal(item.affiliate, false);
    assert.equal(item.affiliateUrl, null);
    assert.equal(item.zevaraScore, null);
    assert.ok(Array.isArray(item.sources) && item.sources.length === 1);
    assert.equal(item.sources[0].url, item.officialWebsiteUrl);
    assert.equal(item.sources[0].kind, "official_product_page_candidate");
  }
});
