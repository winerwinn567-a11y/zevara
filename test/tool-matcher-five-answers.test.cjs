"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { rankTools } = require("../tool-matcher/matcher-engine");

const tools = [
  { id: "simple", name: "Simple Mail", cat: "Email Marketing", price: 10, priceFree: false, bestFor: "solo beginner", desc: "easy simple intuitive email", pros: [], cons: [] },
  { id: "connect", name: "Connect Mail", cat: "Email Marketing", price: 19, priceFree: false, bestFor: "small team", desc: "advanced integrations and API", pros: [], cons: [] },
  { id: "automation", name: "Automation Suite", cat: "Email Marketing", price: 49, priceFree: false, bestFor: "large enterprise", desc: "advanced complex workflows", pros: [], cons: [] }
];

test("BENITEZH Match Studio ranks catalog tools against distinct user priorities", () => {
  const simple = rankTools(tools, { need: "Email Marketing", team: "any", skill: "any", budget: "any", priority: "simplicity" });
  const integrations = rankTools(tools, { need: "Email Marketing", team: "any", skill: "any", budget: "any", priority: "integrations" });
  assert.equal(simple.matches[0].tool.name, "Simple Mail");
  assert.equal(integrations.matches[0].tool.name, "Connect Mail");
  assert.ok(simple.matches[0].reasons.length > 0);
  assert.ok(integrations.matches[0].reasons.length > 0);
});

test("Match Studio keeps budget filtering transparent when catalog prices are missing", () => {
  const result = rankTools([{ name: "Unknown Price", cat: "Email Marketing", bestFor: "small team", desc: "simple" }], {
    need: "Email Marketing", team: "any", skill: "any", budget: "under25", priority: "balanced"
  });
  assert.equal(result.matches.length, 1);
  assert.match(result.matches[0].cautions.join(" "), /pricing is not independently verified/i);
});

test("existing BENITEZH Assistant treats user input as text, not executable HTML", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
  const start = html.indexOf("function sendBENITEZHChat()");
  const end = html.indexOf("\nfunction getBENITEZHReply", start);
  assert.ok(start >= 0 && end > start, "BENITEZH Assistant handler must exist");
  const source = html.slice(start, end);
  const input = { value: "<img src=x onerror=alert(1)>" };
  const children = [];
  const messages = { scrollTop: 0, scrollHeight: 10, appendChild(node) { children.push(node); } };
  const context = {
    document: {
      getElementById(id) {
        if (id === "chat-input") return input;
        if (id === "chat-messages") return messages;
        return null;
      },
      createElement() { return { style: {}, textContent: "", innerHTML: "" }; }
    },
    getBENITEZHReply() { return "<strong>Safe canned reply</strong>"; },
    setTimeout(fn) { fn(); }
  };
  vm.runInNewContext(source + "\nsendBENITEZHChat();", context);
  assert.equal(children.length, 2);
  assert.equal(children[0].textContent, "<img src=x onerror=alert(1)>");
  assert.equal(children[0].innerHTML, "");
  assert.equal(children[1].innerHTML, "<strong>Safe canned reply</strong>");
  assert.equal(input.value, "");
});
