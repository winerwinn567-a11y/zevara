"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function loadMatcher() {
  const html = fs.readFileSync("index.html", "utf8");
  const start = html.indexOf("function showQuizResult()");
  const end = html.indexOf("\nfunction resetQuiz()", start);
  assert.ok(start >= 0 && end > start, "Tool Matcher result function must exist");
  const source = html.slice(start, end);
  const output = { html: "", display: "" };
  const context = {
    quizAnswers: {
      q1: "email",
      q2: "small",
      q3: "mid",
      q4: "easy",
      q5: "price"
    },
    ZEVARA_TOOLS: [
      { name: "Automation Suite", cat: "Email Marketing", zevaraScore: 88, rating: 4.2, price: 49, priceFree: false, bestFor: "large enterprise", desc: "advanced complex workflows", pros: [], cons: [] },
      { name: "Simple Mail", cat: "Email Marketing", zevaraScore: 80, rating: 4.5, price: 10, priceFree: false, bestFor: "solo beginner", desc: "easy simple intuitive email", pros: [], cons: [] },
      { name: "Connect Mail", cat: "Email Marketing", zevaraScore: 76, rating: 4.9, price: 19, priceFree: false, bestFor: "small team", desc: "advanced integrations and API", pros: [], cons: [] }
    ],
    document: {
      getElementById(id) {
        if (id === "quiz-result-content") return { set innerHTML(value) { output.html = value; } };
        if (id === "quiz-result") return { style: { set display(value) { output.display = value; } } };
        return null;
      }
    }
  };
  vm.runInNewContext(source + "\nshowQuizResult();", context);
  return { output, context };
}

test("Tool Matcher uses team size, ease of use, and priority in its recommendations", () => {
  const { output } = loadMatcher();
  assert.match(output.html, /Based on all 5 answers/);
  assert.match(output.html, /ease: <strong>easy<\/strong>/);
  assert.match(output.html, /priority: <strong>price<\/strong>/);
  assert.ok(output.html.indexOf("Simple Mail") < output.html.indexOf("Automation Suite"));
  assert.equal(output.display, "block");
});

test("Tool Matcher recommendations respond to the ease and priority answers", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const start = html.indexOf("function showQuizResult()");
  const end = html.indexOf("\nfunction resetQuiz()", start);
  assert.ok(start >= 0 && end > start);
  const source = html.slice(start, end);
  const tools = [
    { name: "Simple Mail", cat: "Email Marketing", zevaraScore: 80, rating: 4.5, price: 10, priceFree: false, bestFor: "solo beginner", desc: "easy simple intuitive email", pros: [], cons: [] },
    { name: "Connect Mail", cat: "Email Marketing", zevaraScore: 76, rating: 4.9, price: 19, priceFree: false, bestFor: "small team", desc: "advanced integrations and API", pros: [], cons: [] },
    { name: "Automation Suite", cat: "Email Marketing", zevaraScore: 88, rating: 4.2, price: 49, priceFree: false, bestFor: "large enterprise", desc: "advanced complex workflows", pros: [], cons: [] }
  ];
  function rank(ease, priority) {
    let htmlOut = "";
    const context = {
      quizAnswers: { q1: "email", q2: "small", q3: "mid", q4: ease, q5: priority },
      ZEVARA_TOOLS: tools,
      document: {
        getElementById(id) {
          if (id === "quiz-result-content") return { set innerHTML(value) { htmlOut = value; } };
          if (id === "quiz-result") return { style: { set display(_) {} } };
          return null;
        }
      }
    };
    vm.runInNewContext(source + "\nshowQuizResult();", context);
    return htmlOut;
  }
  const easyPrice = rank("easy", "price");
  const powerIntegrations = rank("power", "integrations");
  assert.ok(easyPrice.indexOf("Simple Mail") < easyPrice.indexOf("Connect Mail"));
  assert.ok(powerIntegrations.indexOf("Connect Mail") < powerIntegrations.indexOf("Simple Mail"));
});


test("Zevara Assistant inserts user messages as text, not executable HTML", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const start = html.indexOf("function sendZevaraChat()");
  const end = html.indexOf("\\nfunction getZevaraReply", start);
  assert.ok(start >= 0 && end > start, "Zevara Assistant handler must exist");
  const source = html.slice(start, end);
  const input = { value: "<img src=x onerror=alert(1)>" };
  const children = [];
  const messages = {
    scrollTop: 0,
    scrollHeight: 10,
    appendChild(node) { children.push(node); }
  };
  const context = {
    document: {
      getElementById(id) {
        if (id === "chat-input") return input;
        if (id === "chat-messages") return messages;
        return null;
      },
      createElement() {
        return { style: {}, textContent: "", innerHTML: "" };
      }
    },
    getZevaraReply() { return "<strong>Safe canned reply</strong>"; },
    setTimeout(fn) { fn(); }
  };
  vm.runInNewContext(source + "\\nsendZevaraChat();", context);
  assert.equal(children.length, 2);
  assert.equal(children[0].textContent, "<img src=x onerror=alert(1)>");
  assert.equal(children[0].innerHTML, "");
  assert.equal(children[1].innerHTML, "<strong>Safe canned reply</strong>");
  assert.equal(input.value, "");
});
