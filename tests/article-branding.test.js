const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const api = fs.readFileSync(path.join(__dirname, "..", "api", "articles.js"), "utf8");
const page = fs.readFileSync(path.join(__dirname, "..", "api", "article-page.js"), "utf8");
const home = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("published article feed uses BENITEZH branding for generated cover alt text", () => {
  assert.match(api, /Original BENITEZH cover illustration for/);
  assert.doesNotMatch(api, /Original Zevara cover illustration for/);
});

test("article list and article detail remain connected to the shared article database", () => {
  assert.match(api, /\/rest\/v1\/articles/);
  assert.match(api, /status.*eq\.published/);
  assert.match(api, /limit.*200/);
  assert.match(page, /author: \{ "@type": "Organization", name: "BENITEZH" \}/);
  assert.match(home, /fetch\("\/api\/articles"/);
});
