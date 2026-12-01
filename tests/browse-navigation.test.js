const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "../browse/index.html"), "utf8");

test("Browse Tools exposes an accessible mobile menu control", () => {
  assert.match(html, /<button[^>]*id="menu-toggle"[^>]*aria-controls="primary-navigation"[^>]*aria-expanded="false"/i);
  assert.match(html, /<nav[^>]*id="primary-navigation"[^>]*aria-label="Primary navigation"/i);
});

test("mobile navigation can be opened and closed with keyboard and pointer", () => {
  assert.match(html, /menuToggle\.addEventListener\(["']click["']/);
  assert.match(html, /primaryNavigation\.addEventListener\(["']click["']/);
  assert.match(html, /document\.addEventListener\(["']keydown["']/);
  assert.match(html, /event\.key\s*===?\s*["']Escape["']/);
  assert.match(html, /aria-expanded/);
  assert.match(html, /classList\.toggle\(["']is-open["']/);
});

test("mobile navigation keeps all primary destinations available", () => {
  for (const href of ["/", "/features/", "/compare/", "/matcher/", "/alternatives/", "/workspace/", "/#newsletter"]) {
    assert.ok(html.includes('href="' + href + '"'), "Missing navigation destination: " + href);
  }
  assert.match(html, /\.navlinks\.is-open\s*\{/);
});

test("Browse Tools uses the official website URL separately from pricing and affiliate URLs", () => {
  assert.match(html, /safeUrl\(tool\.officialWebsiteUrl\)/);
  assert.match(html, /safeUrl\(tool\.pricingUrl\)/);
  assert.match(html, /\/vendors\/\?vendor=/);
  assert.doesNotMatch(html, /safeUrl\(tool\.featuresLink\s*\|\|\s*tool\.affiliateUrl\)/);
});
test("product detail exposes the recorded verification status and sources", () => {
  assert.match(html, /tool\.verificationStatus/);
  assert.match(html, /tool\.sources/);
});

test("Browse Tools links to the vendor directory", () => {
  assert.ok(html.includes('href="/vendors/"'));
});
