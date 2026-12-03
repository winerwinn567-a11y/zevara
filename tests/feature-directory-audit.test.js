"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "features", "index.html"), "utf8");

function readConst(name, context = {}) {
  const match = html.match(new RegExp("const\\s+" + name + "\\s*=\\s*(\\{[\\s\\S]*?\\}|\\[[\\s\\S]*?\\]|new Set\\(\\[[\\s\\S]*?\\]\\));"));
  assert.ok(match, "Missing " + name + " declaration");
  return vm.runInNewContext("(" + match[1] + ")", context);
}

test("the directory distinguishes the 25 core roadmap capabilities from nine specialist modules", () => {
  const features = readConst("FEATURES");
  const core = readConst("CORE_FEATURE_IDS");
  assert.equal(features.length, 35);
  assert.equal(core.size, 25);
  const ids = new Set(features.map(item => item[0]));
  assert.equal(ids.size, 35);
  for (const id of core) assert.ok(ids.has(id), "Unknown core capability: " + id);
  assert.equal([...ids].filter(id => !core.has(id)).length, 10);
  assert.match(html, /25 core capabilities/);
  assert.match(html, /10 specialist modules/);
});

test("category query parameters map to their correct feature groups", () => {
  const groups = readConst("GROUPS");
  const map = readConst("GROUP_MAP", { GROUPS: groups });
  assert.deepEqual(JSON.parse(JSON.stringify(map)), {
    discovery: groups[1],
    analysis: groups[2],
    market: groups[3],
    trust: groups[4],
    workspace: groups[5],
    risk: groups[0]
  });
});

test("every feature directory destination resolves to a local page", () => {
  const routes = readConst("FEATURE_ROUTES");
  for (const [id, destination] of Object.entries(routes)) {
    const pathname = new URL(destination, "https://benitezh.vercel.app").pathname;
    const withoutLeadingSlash = pathname.startsWith("/") ? pathname.slice(1) : pathname;
    const route = withoutLeadingSlash.endsWith("/") ? withoutLeadingSlash.slice(0, -1) : withoutLeadingSlash;
    assert.ok(route, "Feature must have a local destination: " + id);
    assert.ok(fs.existsSync(path.join(root, route, "index.html")), id + " points to missing route " + destination);
  }
});

test("vendor trust profile links to the existing vendor directory", () => {
  const routes = readConst("FEATURE_ROUTES");
  assert.equal(routes["vendor-trust-profile"], "/vendors/");
});

test("feature cards visibly distinguish core capabilities and specialist modules", () => {
  assert.match(html, /CORE_FEATURE_IDS\.has\(f\[0\]\)/);
  assert.match(html, /data-tier=/);
  assert.match(html, /Core capability/);
  assert.match(html, /Specialist module/);
});
