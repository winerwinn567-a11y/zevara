"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const pagePath = path.join(root, "features", "index.html");

test("BENITEZH feature directory documents all 25 distinct capabilities", () => {
  assert.ok(fs.existsSync(pagePath), "Missing /features/ landing page");
  const html = fs.readFileSync(pagePath, "utf8");
  const cards = [...html.matchAll(/<article\\b[^>]*data-feature-id="([^"]+)"[^>]*data-status="([^"]+)"/g)];
  assert.equal(cards.length, 25, "The directory must contain exactly 25 capability cards");
  assert.equal(new Set(cards.map(([, id]) => id)).size, 25, "Capability IDs must be unique");
});

test("every feature marked as an interface links to a real local page", () => {
  const html = fs.readFileSync(pagePath, "utf8");
  const cards = [...html.matchAll(/<article\\b([^>]*)>([\\s\\S]*?)<\\/article>/g)];
  for (const [, attributes, body] of cards) {
    if (!attributes.includes('data-status="interface"')) continue;
    const match = body.match(/<a\\b[^>]*href="([^"]+)"/i);
    assert.ok(match, "Interface card must have a destination");
    const route = match[1].split("#")[0].replace(/^\\//, "").replace(/\\/$/, "");
    assert.ok(route, "Interface destination must be a local route");
    assert.ok(fs.existsSync(path.join(root, route, "index.html")), "Missing destination page: " + match[1]);
  }
});

test("the report generator is clearly marked as planned until its export flow exists", () => {
  const html = fs.readFileSync(pagePath, "utf8");
  const card = html.match(/<article\\b([^>]*)data-feature-id="decision-report-generator"([^>]*)>([\\s\\S]*?)<\\/article>/);
  assert.ok(card, "Missing Decision Report Generator capability");
  assert.match(card[0], /data-status="planned"/);
  assert.doesNotMatch(card[3], /<a\\b/i);
});

test("feature directory explains that data-backed capabilities depend on available evidence", () => {
  const html = fs.readFileSync(pagePath, "utf8");
  assert.match(html, /source|evidence|verification/i);
  assert.match(html, /not every capability|availability varies|data availability/i);
});
