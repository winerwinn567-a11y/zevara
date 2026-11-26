const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("initializes the Vercel Web Analytics queue for the static HTML site", () => {
  assert.match(html, /window\.va\s*=\s*window\.va\s*\|\|\s*function/);
  assert.match(html, /window\.vaq\s*=\s*window\.vaq\s*\|\|\s*\[\]/);
});

test("loads the Vercel Web Analytics script from the project endpoint", () => {
  assert.match(html, /<script\s+defer\s+src=["']\/_vercel\/insights\/script\.js["']\s*>\s*<\/script>/i);
});
