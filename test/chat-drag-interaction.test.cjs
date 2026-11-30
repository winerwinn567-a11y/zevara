"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function setup() {
  const html = fs.readFileSync("index.html", "utf8");
  const marker = '<script>\n(function(){\n  const btn=document.getElementById(\'zevara-star-btn\');';
  const start = html.indexOf(marker);
  assert.ok(start >= 0, "floating assistant drag controller must exist");
  const end = html.indexOf("</script>", start);
  assert.ok(end > start, "floating assistant drag controller must be a complete script");
  const source = html.slice(start + "<script>".length, end);

  const body = {};
  const handlers = {};
  const raf = [];
  const timers = [];
  function element(id, rect) {
    const events = {};
    return {
      id, style: {}, parentElement: body, offsetWidth: rect.width, offsetHeight: rect.height,
      classList: { value: new Set(), toggle(name) { this.value.has(name) ? this.value.delete(name) : this.value.add(name); }, remove(name) { this.value.delete(name); } },
      addEventListener(name, fn) { (events[name] ||= []).push(fn); },
      fire(name, event = {}) { for (const fn of events[name] || []) fn({ preventDefault(){}, stopPropagation(){}, ...event }); },
      setPointerCapture() {},
      getBoundingClientRect() { return rect; }
    };
  }
  const btn = element("zevara-star-btn", { left: 100, top: 120, width: 48, height: 48 });
  const chat = element("zevara-chat-sparkle", { left: 30, top: 200, width: 350, height: 440 });
  const close = element("zevara-sparkle-close", { left: 330, top: 210, width: 28, height: 28 });
  const header = element("zevara-sparkle-header", { left: 30, top: 200, width: 350, height: 50 });
  const input = element("chat-input-s", { left: 30, top: 600, width: 250, height: 40 });
  input.value = "";
  input.focus = () => {};
  const send = element("chat-send-s", { left: 300, top: 600, width: 36, height: 36 });
  const messages = element("chat-messages-sparkle", { left: 30, top: 250, width: 350, height: 300 });
  messages.appendChild = () => {};
  const nodes = { "zevara-star-btn": btn, "zevara-chat-sparkle": chat, "zevara-sparkle-close": close, "zevara-sparkle-header": header, "chat-input-s": input, "chat-send-s": send, "chat-messages-sparkle": messages };
  const window = {
    innerWidth: 390, innerHeight: 844,
    addEventListener(name, fn) { (handlers[name] ||= []).push(fn); },
    fire(name, event) { for (const fn of handlers[name] || []) fn(event); }
  };
  const context = {
    document: { body, getElementById(id) { return nodes[id] || null; }, createElement() { return { textContent: "", innerHTML: "" }; } },
    window, innerWidth: 390, innerHeight: 844,
    requestAnimationFrame(fn) { raf.push(fn); return raf.length; },
    cancelAnimationFrame() {},
    setTimeout(fn) { timers.push(fn); return timers.length; },
    clearTimeout() {},
    console
  };
  vm.runInNewContext(source, context);
  return { btn, chat, header, close, raf, timers };
}

test("a quick mobile drag flushes the final position before pointerup", () => {
  const { btn, raf } = setup();
  btn.fire("pointerdown", { pointerId: 1, clientX: 110, clientY: 130 });
  const move = { pointerId: 1, clientX: 165, clientY: 190 };
  const win = setup;
  // The controller listens on window; expose its event handlers through a fresh setup result.
  const state = setupWithWindow();
  state.btn.fire("pointerdown", { pointerId: 1, clientX: 110, clientY: 130 });
  state.window.fire("pointermove", move);
  state.window.fire("pointerup", move);
  assert.equal(state.btn.style.left, "155px");
  assert.equal(state.btn.style.top, "180px");
  assert.equal(state.chat.classList.value.has("show"), false, "a drag must not also open the chat");
  assert.ok(raf.length >= 0);
});

function setupWithWindow() {
  const html = fs.readFileSync("index.html", "utf8");
  const marker = '<script>\n(function(){\n  const btn=document.getElementById(\'zevara-star-btn\');';
  const start = html.indexOf(marker), end = html.indexOf("</script>", start);
  const source = html.slice(start + "<script>".length, end);
  const body = {}, windowHandlers = {}, raf = [];
  function el(id, rect) {
    const events = {};
    return { id, style: {}, parentElement: body, offsetWidth: rect.width, offsetHeight: rect.height,
      classList: { value: new Set(), toggle(n){this.value.has(n)?this.value.delete(n):this.value.add(n);}, remove(n){this.value.delete(n);} },
      addEventListener(n,f){(events[n] ||= []).push(f);}, fire(n,e={}){(events[n]||[]).forEach(f=>f({preventDefault(){},stopPropagation(){},...e}));},
      setPointerCapture(){}, getBoundingClientRect(){return rect;} };
  }
  const btn=el("btn",{left:100,top:120,width:48,height:48}), chat=el("chat",{left:30,top:200,width:350,height:440});
  const header=el("header",{left:30,top:200,width:350,height:50}), close=el("close",{left:330,top:210,width:28,height:28});
  const input=el("input",{left:30,top:600,width:250,height:40});input.value="";input.focus=()=>{};
  const send=el("send",{left:300,top:600,width:36,height:36}), msgs=el("msgs",{left:30,top:250,width:350,height:300});msgs.appendChild=()=>{};
  const nodes={"zevara-star-btn":btn,"zevara-chat-sparkle":chat,"zevara-sparkle-close":close,"zevara-sparkle-header":header,"chat-input-s":input,"chat-send-s":send,"chat-messages-sparkle":msgs};
  const window={innerWidth:390,innerHeight:844,addEventListener(n,f){(windowHandlers[n] ||= []).push(f);},fire(n,e){(windowHandlers[n]||[]).forEach(f=>f(e));}};
  vm.runInNewContext(source,{document:{body,getElementById:id=>nodes[id]||null,createElement:()=>({textContent:"",innerHTML:""})},window,innerWidth:390,innerHeight:844,requestAnimationFrame:f=>(raf.push(f),raf.length),cancelAnimationFrame(){},setTimeout(){return 1;},clearTimeout(){},console});
  return {btn,chat,header,close,window,raf};
}

test("a normal tap opens the assistant and header dragging moves the panel", () => {
  const state = setupWithWindow();
  state.btn.fire("pointerdown", { pointerId: 2, clientX: 110, clientY: 130 });
  state.window.fire("pointerup", { pointerId: 2, clientX: 110, clientY: 130 });
  state.btn.fire("click");
  assert.equal(state.chat.classList.value.has("show"), true);

  state.header.fire("pointerdown", { pointerId: 3, clientX: 40, clientY: 210 });
  state.window.fire("pointermove", { pointerId: 3, clientX: 80, clientY: 260 });
  state.window.fire("pointerup", { pointerId: 3, clientX: 80, clientY: 260 });
  assert.equal(state.chat.style.left, "32px", "panel must stay inside the 390px viewport");
  assert.equal(state.chat.style.top, "250px");
});
