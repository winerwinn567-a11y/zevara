"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "feature-gap-analysis", "index.html"), "utf8");

test("changing either product clears stale gap results and source links", () => {
  assert.match(html, /function clearAnalysis\(/);
  assert.match(html, /first\.addEventListener\(["']change["']/);
  assert.match(html, /second\.addEventListener\(["']change["']/);
  assert.match(html, /clearAnalysis\(/);
});

test("gap analysis surfaces catalog verification state without calling it an audit", () => {
  assert.match(html, /verificationStatus/);
  assert.match(html, /Source review required|Catalog record verified/);
  assert.match(html, /does not claim to be a verified feature checklist/i);
});

test("evidence links accept HTTPS source URLs only", () => {
  assert.match(html, /new URL\(/);
  assert.match(html, /protocol\s*===\s*["']https:["']/);
  assert.match(html, /noopener noreferrer/);
});
