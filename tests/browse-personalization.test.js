const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const html = fs.readFileSync(require("node:path").join(__dirname, "../browse/index.html"), "utf8");

test("Browse Tools exposes accessible personalization preferences", () => {
  assert.match(html, /id="personalizer-form"/);
  assert.match(html, /aria-label="Your software needs"/);
  assert.match(html, /aria-label="Your team or business type"/);
  assert.match(html, /aria-label="Preferred software category"/);
  assert.match(html, /role="status"[^>]*aria-live="polite"/);
});

test("personalization is transparent, locally stored, and clearable", () => {
  assert.match(html, /localStorage\.setItem\("benitezh-personalization-v1"/);
  assert.match(html, /localStorage\.removeItem\("benitezh-personalization-v1"/);
  assert.match(html, /not paid placement/i);
  assert.match(html, /not an AI model|not paid placement|catalog text/i);
  assert.match(html, /personalizeCatalog\(state\.personalized,state\.catalog/);
});

test("Browse Tools exposes Smart Recommendations separately from personalization", () => {
  assert.match(html, /id="smart-recommendations"/);
  assert.match(html, /id="recommendation-product"/);
  assert.match(html, /id="recommendation-results"/);
  assert.match(html, /recommendRelatedTools\(/);
  assert.match(html, /Catalog-listed alternative|Same catalog category/);
});
