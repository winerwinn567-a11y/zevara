"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function loadDragFix() {
  const source = fs.readFileSync("assets/zevara-hero-mascot.js", "utf8");
  const startMarker = "/* ZEVARA_ASSISTANT_DRAG_FIX_START */";
  const endMarker = "/* ZEVARA_ASSISTANT_DRAG_FIX_END */";
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start);
  assert.ok(start >= 0 && end > start, "the standalone assistant drag fix must be installed");
  const code = source.slice(start + startMarker.length, end);
  const handlers = {};
  const styles = [];
  function element(id, rect) {
    const listeners = {};
    return {
      id, style: {}, dataset: {}, offsetWidth: rect.width, offsetHeight: rect.height,
      addEventListener(type, fn, options) {
        (listeners[type] ||= []).push({ fn, capture: options === true || !!options?.capture });
      },
      fire(type, event = {}) {
        const e = {
          type, pointerId: 1, button: 0, clientX: 0, clientY: 0, target: this,
          preventDefault() { this.defaultPrevented = true; },
          stopPropagation() { this.propagationStopped = true; },
          stopImmediatePropagation() { this.immediateStopped = true; },
          ...event
        };
        const queue = listeners[type] || [];
        for (const item of [...queue.filter(x => x.capture), ...queue.filter(x => !x.capture)]) {
          item.fn(e);
          if (e.immediateStopped) break;
        }
        return e;
      },
      getBoundingClientRect() { return rect; },
      setPointerCapture() {}
    };
  }
  const button = element("zevara-star-btn", { left: 100, top: 120, width: 48, height: 48 });
  const panel = element("zevara-chat-sparkle", { left: 30, top: 200, width: 350, height: 440 });
  const header = element("zevara-sparkle-header", { left: 30, top: 200, width: 350, height: 50 });
  const close = element("zevara-sparkle-close", { left: 330, top: 210, width: 28, height: 28 });
  const nodes = { "zevara-star-btn": button, "zevara-chat-sparkle": panel, "zevara-sparkle-header": header, "zevara-sparkle-close": close };
  const document = {
    readyState: "complete",
    head: { appendChild(node) { styles.push(node); } },
    getElementById(id) { return nodes[id] || null; },
    createElement(tag) { return { tagName: tag, id: "", textContent: "" }; },
    addEventListener(type, fn, options) { (handlers[type] ||= []).push({ fn, capture: options === true || !!options?.capture }); },
    fire(type, event = {}) {
      const e = { pointerId: 1, clientX: 0, clientY: 0, preventDefault() { this.defaultPrevented = true; }, ...event };
      for (const item of handlers[type] || []) item.fn(e);
      return e;
    }
  };
  const window = { innerWidth: 390, innerHeight: 844, addEventListener() {} };
  vm.runInNewContext(code, { document, window, Math, setTimeout() { return 1; }, clearTimeout() {} });
  return { button, panel, header, close, styles, document };
}

test("assistant launcher drag updates its fixed position and suppresses the accidental click", () => {
  const state = loadDragFix();
  let clicked = 0;
  state.button.addEventListener("click", () => clicked++);
  state.button.fire("pointerdown", { pointerId: 4, clientX: 110, clientY: 130 });
  state.document.fire("pointermove", { pointerId: 4, clientX: 165, clientY: 190 });
  state.document.fire("pointerup", { pointerId: 4, clientX: 165, clientY: 190 });
  const click = state.button.fire("click");
  assert.equal(state.button.style.left, "155px");
  assert.equal(state.button.style.top, "180px");
  assert.equal(click.defaultPrevented, true);
  assert.equal(clicked, 0);
});

test("assistant panel can be dragged by its header within the viewport", () => {
  const state = loadDragFix();
  state.header.fire("pointerdown", { pointerId: 7, clientX: 40, clientY: 210 });
  state.document.fire("pointermove", { pointerId: 7, clientX: 80, clientY: 260 });
  state.document.fire("pointerup", { pointerId: 7, clientX: 80, clientY: 260 });
  assert.equal(state.panel.style.left, "32px", "panel must stay inside the 390px viewport");
  assert.equal(state.panel.style.top, "250px");
});

test("mascot hero surface is transparent and has no rectangular panel styling", () => {
  const state = loadDragFix();
  assert.match(state.styles[0].textContent, /hybrid-hero-photo\{[^}]*background:transparent!important/s);
  assert.match(state.styles[0].textContent, /hybrid-hero-photo:before[^}]*display:none!important/s);
});
