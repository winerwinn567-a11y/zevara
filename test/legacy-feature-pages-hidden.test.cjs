const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("legacy feature sections remain in source but are hidden from public display", () => {
  for (const id of ["browse", "compare", "quiz", "alternatives", "zevara-score", "decision-os", "pricing"]) {
    assert.match(html, new RegExp(`id=["']${id}["']`), `preserves #${id} source`);
    assert.match(html, new RegExp(`#${id}\\s*\\{\\s*display:none!important\\s*\\}`), `hides #${id}`);
  }
});

test("legacy blanket Hybrid visibility rule is removed", () => {
  assert.doesNotMatch(html, /body:not\(\.hybrid-legacy-open\)\s*#main-content>:\s*not\(#hybrid-home\)/);
});

test("public pill navigation no longer links to legacy feature sections", () => {
  const start = html.indexOf('id="zevara-pill-nav-elegant"');
  const end = html.indexOf("</div>", html.indexOf("<div", start + 10));
  const nav = html.slice(start, html.indexOf("</div>", end + 6) + 6);
  for (const id of ["compare", "quiz", "browse"]) {
    assert.doesNotMatch(nav, new RegExp(`href=["']#${id}["']`));
  }
  assert.match(nav, /href=["']#top-picks["']/);
  assert.match(nav, /href=["']#blog["']/);
  assert.match(nav, /href=["']#newsletter["']/);
});

test("newsletter, published articles, and BENITEZH Assistant are preserved", () => {
  assert.match(html, /id=["']newsletter["']/);
  assert.match(html, /id=["']blog["']/);
  assert.match(html, /id=["']zevara-chat-sparkle["']/);
});

test("footer keeps editorial and trust links but removes old feature links", () => {
  const start = html.indexOf("<!-- COMPREHENSIVE FOOTER -->");
  const end = html.indexOf("</footer>", start);
  const footer = html.slice(start, end);
  for (const id of ["browse", "compare", "pricing"]) {
    assert.doesNotMatch(footer, new RegExp(`href=["']#${id}["']`));
  }
  assert.match(footer, /href=["']#blog["']/);
  assert.match(footer, /href=["']#how-it-works["']/);
  assert.match(footer, /href=["']#newsletter["']/);
});
