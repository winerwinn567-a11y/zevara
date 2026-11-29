"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");

function loadMascot() {
  const source = fs.readFileSync(path.join(__dirname, "..", "assets", "zevara-hero-mascot.js"), "utf8");
  const svgNodes = [];
  const stage = {
    className: "",
    attributes: {},
    appendChild(node) { svgNodes.push(node); },
    setAttribute(name, value) { this.attributes[name] = value; }
  };
  const root = { querySelector(selector) { return selector === ".zm-stage" ? stage : null; } };
  const context = {
    window: {},
    document: {
      createElementNS(namespace, tag) {
        return { namespace, tag, attributes: {}, innerHTML: "", setAttribute(name, value) { this.attributes[name] = value; } };
      }
    },
    setTimeout,
    clearTimeout
  };
  vm.runInNewContext(source, context);
  return { api: context.window.ZevaraHeroMascot, stage, svgNodes };
}

test("each mascot expression renders visible face details over the original artwork", () => {
  const { api, stage, svgNodes } = loadMascot();
  const mascot = api.create({ querySelector: () => stage }, { start: "welcome" });
  assert.equal(svgNodes.length, 1);
  assert.match(svgNodes[0].innerHTML, /<ellipse|<path/);
  for (const state of ["happy", "excited", "curious", "surprised", "thinking", "sad", "sleepy", "angry", "celebrating"]) {
    mascot.set(state);
    assert.equal(stage.attributes["data-state"], state);
    assert.match(svgNodes[0].innerHTML, /<ellipse|<path/, state + " must render visible facial details");
  }
});

test("expression rendering does not add a rectangular frame, fake arms, or replacement body artwork", () => {
  const { api, stage, svgNodes } = loadMascot();
  const mascot = api.create({ querySelector: () => stage }, { start: "welcome" });
  mascot.set("celebrating");
  const markup = svgNodes[0].innerHTML;
  assert.doesNotMatch(markup, /<rect|zm-arm|zm-body|background/i);
  assert.match(markup, /<path|<ellipse/);
});

test("unknown expression names safely fall back to the welcome face", () => {
  const { api, stage, svgNodes } = loadMascot();
  const mascot = api.create({ querySelector: () => stage }, { start: "welcome" });
  mascot.set("not-a-real-expression");
  assert.equal(stage.attributes["data-state"], "not-a-real-expression");
  assert.match(svgNodes[0].innerHTML, /<path|<ellipse/);
});
