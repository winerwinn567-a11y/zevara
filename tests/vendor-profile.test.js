const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "../vendors/index.html"), "utf8");

test("vendor profile loads catalog data by an explicit vendor slug", () => {
  assert.match(html, /fetch\("\/features\/catalog\.json"/);
  assert.match(html, /get\("vendor"\)/);
  assert.match(html, /x\.slug===slug/);
});

test("vendor profile keeps official, pricing, and features URLs separate", () => {
  assert.match(html, /tool\.officialWebsiteUrl/);
  assert.match(html, /tool\.pricingUrl/);
  assert.match(html, /tool\.featuresUrl/);
  assert.doesNotMatch(html, /tool\.affiliateUrl/);
});

test("vendor profile reports evidence and does not claim verification without a verified status", () => {
  assert.match(html, /tool\.verificationStatus/);
  assert.match(html, /tool\.sources/);
  assert.match(html, /not currently verified by BENITEZH/);
});

test("vendor profile has a safe official-link protocol guard", () => {
  assert.match(html, /u\.protocol==="https:"/);
  assert.match(html, /noopener noreferrer/);
});
