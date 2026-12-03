"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "..", "features", "index.html"), "utf8");

function readConst(name, context = {}) {
  const match = html.match(new RegExp("const\\s+" + name + "\\s*=\\s*(\\[[\\s\\S]*?\\]|\\{[\\s\\S]*?\\});"));
  assert.ok(match, "Missing " + name + " declaration");
  return vm.runInNewContext("(" + match[1] + ")", context);
}

test("feature directory query filters map to the matching feature groups", () => {
  const groups = readConst("GROUPS");
  const map = readConst("GROUP_MAP", { GROUPS: groups });
  assert.deepEqual(JSON.parse(JSON.stringify(map)), {
    risk: groups[0],
    discovery: groups[1],
    analysis: groups[2],
    market: groups[3],
    trust: groups[4],
    workspace: groups[5]
  });
});

test("all six feature groups are represented by the query filter map", () => {
  const groups = readConst("GROUPS");
  const map = readConst("GROUP_MAP", { GROUPS: groups });
  assert.equal(groups.length, 6);
  assert.equal(Object.keys(map).length, groups.length);
  assert.deepEqual(new Set(Object.values(map)), new Set(groups));
});

test("Vendor Trust Profile links to the existing public vendor directory", () => {
  const routes = readConst("FEATURE_ROUTES");
  assert.equal(routes["vendor-trust-profile"], "/vendors/");
  assert.ok(fs.existsSync(path.join(__dirname, "..", "vendors", "index.html")));
});
