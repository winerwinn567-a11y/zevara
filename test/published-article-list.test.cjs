const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const start = html.indexOf("/* ZEVARA PUBLISHED ARTICLES LIST */");
const end = html.indexOf("/* END ZEVARA PUBLISHED ARTICLES LIST */", start);
assert.ok(start >= 0 && end > start, "published article list script markers must exist");
const script = html.slice(start, end);

test("homepage loads published article records from the public articles API", () => {
  assert.match(html, /id="zevara-published-articles"/);
  assert.match(script, /fetch\("\/api\/articles"/);
  assert.match(script, /article\.slug/);
  assert.match(script, /\/article\//);
});

test("published article text is inserted as text, not untrusted HTML", () => {
  assert.match(script, /titleLink\.textContent\s*=/);
  assert.match(script, /makeText\(.*textContent/s);
  assert.doesNotMatch(script, /\.innerHTML\s*=/);
});

test("homepage does not show stale coming-soon claims for the published article list", () => {
  assert.doesNotMatch(html, /BLOG SECTION WITH REAL ARTICLE TEASERS/);
  assert.doesNotMatch(html, /125K views/);
  assert.doesNotMatch(html, /9\.6\s*<small>\/10/);
  assert.match(html, /Pending\s*<small>review/);
});
