// Local browser QA for Price Observatory. Serve the repo first:
//   python3 -m http.server 8765 --bind 127.0.0.1   (from the repo root)
// Then: node tests/browser/qa.js   (needs the 'playwright' package and its Chromium)
// Uses a fake Supabase client; it does NOT exercise real Supabase, magic links or RLS.
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const S = __dirname; // fake Supabase client lives next to this file
const BASE = process.env.QA_BASE || "http://127.0.0.1:8765/price-tracker/index.html";
const results = [];
const check = (name, ok, detail = "") => { results.push({ name, ok: !!ok, detail }); console.log((ok ? "PASS " : "FAIL ") + name + (detail ? " — " + detail : "")); };

async function newPage(browser, viewport) {
  const ctx = await browser.newContext({ viewport });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on("dialog", d => d.accept());
  await page.route("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.3", r => r.fulfill({ contentType: "application/javascript", body: fs.readFileSync(S + "/fake-supabase.js", "utf8") }));
  await page.route(/^https:\/\/(fonts\.|cdnjs|unpkg)/, r => r.abort());
  await page.goto(BASE, { waitUntil: "load" });
  return { ctx, page, errors };
}
async function fillQuote(page, amount = "10") {
  await page.fill("#po-vendor", "Acme"); await page.fill("#po-product", "CRM"); await page.fill("#po-plan", "Pro");
  await page.fill("#po-group", "CRM Pro"); await page.fill("#po-country", "US"); await page.fill("#po-currency", "USD");
  await page.fill("#po-amount", amount); await page.fill("#po-seats", "5");
  await page.fill("#po-source", "https://example.com/pricing"); await page.fill("#po-host", "example.com");
}
const local = page => page.evaluate(() => JSON.parse(localStorage.getItem("benitezh.price-observatory.quotes.v1") || "[]").length);
const pending = page => page.evaluate(() => localStorage.getItem("benitezh.price-observatory.pending-changes.v2"));
const remoteRows = page => page.evaluate(() => window.__remote.map(r => ({ user: r.user_id, key: r.quote_key, deleted: r.deleted_at != null })));
const msg = page => page.textContent("#po-message");
const cloudMsg = page => page.textContent("#po-cloud-status");

(async () => {
  const browser = await chromium.launch();
  // ---- layout and load (desktop and phone) ----
  for (const [label, vp] of [["desktop", { width: 1280, height: 800 }], ["phone", { width: 390, height: 844 }]]) {
    const { ctx, page, errors } = await newPage(browser, vp);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(`${label}: no horizontal page scroll`, overflow <= 0, `overflow=${overflow}px`);
    await page.screenshot({ path: `${process.env.QA_SHOTS || "/tmp"}/qa-${label}.png`, fullPage: true, scale: "device" });
    check(`${label}: page loads without script errors`, errors.length === 0, errors.join(" | ").slice(0, 200));
    await ctx.close();
  }

  // ---- core flows on phone viewport ----
  const { ctx, page, errors } = await newPage(browser, { width: 390, height: 844 });
  await fillQuote(page, "10");
  await page.click("#po-save");
  check("local save works with no account", (await msg(page)).includes("saved locally"), await msg(page));
  check("local save stores one quote", (await local(page)) === 1);

  // sign in and enable sync
  await page.evaluate(() => window.__signIn("userA"));
  await page.waitForTimeout(300);
  await page.check("#po-cloud-enable");
  await page.waitForTimeout(400);
  const remoteAfterEnable = await remoteRows(page);
  check("enable sync uploads local quote for userA", remoteAfterEnable.length === 1 && remoteAfterEnable[0].user === "userA" && !remoteAfterEnable[0].deleted, JSON.stringify(remoteAfterEnable));

  // delete while online -> tombstone, no hard delete
  await page.selectOption("#po-history-select", "0");
  await page.click("#po-delete");
  await page.waitForTimeout(400);
  let rr = await remoteRows(page);
  check("online delete leaves a tombstone for userA", rr.length === 1 && rr[0].deleted, JSON.stringify(rr));
  check("online delete clears local quote", (await local(page)) === 0);
  check("online delete leaves no pending change", (await pending(page)) === null || (await pending(page)) === "{}", String(await pending(page)));

  // explicit re-add undeletes
  await fillQuote(page, "10");
  await page.click("#po-save");
  await page.waitForTimeout(400);
  rr = await remoteRows(page);
  check("explicit re-add restores the tombstoned quote", rr.length === 1 && !rr[0].deleted, JSON.stringify(rr));
  check("re-add keeps the local quote", (await local(page)) === 1);

  // offline delete is pending, then flushed on the next sync
  await page.evaluate(() => { window.__offline = true; });
  await page.selectOption("#po-history-select", "0");
  await page.click("#po-delete");
  await page.waitForTimeout(400);
  check("offline delete reports it is local and will sync later", (await msg(page)).includes("Deleted in this browser"), await msg(page));
  check("offline delete is recorded as pending for userA", ((await pending(page)) || "").includes("userA"), String(await pending(page)));
  check("offline delete leaves the remote row active until sync", (await remoteRows(page))[0].deleted === false);
  await page.evaluate(() => { window.__offline = false; });
  await page.click("#po-cloud-sync");
  await page.waitForTimeout(400);
  rr = await remoteRows(page);
  check("next sync flushes the pending delete to the account", rr[0].deleted === true, JSON.stringify(rr));
  check("pending changes are cleared after flush", (await pending(page)) === '{}' || (await pending(page)) === null, String(await pending(page)));

  // account isolation: pending for A must not reach B
  await fillQuote(page, "10"); await page.click("#po-save"); await page.waitForTimeout(300);
  await page.click("#po-cloud-enable"); // turn sync off for A
  await page.waitForTimeout(200);
  const selA = await page.evaluate(() => document.getElementById("po-cloud-enable").checked);
  check("sync can be turned off for userA", selA === false);
  await page.selectOption("#po-history-select", "0");
  await page.click("#po-delete");
  await page.waitForTimeout(300);
  check("delete with sync off records a pending change for userA", ((await pending(page)) || "").includes("userA"), String(await pending(page)));
  const remoteBeforeB = JSON.stringify(await remoteRows(page));
  await page.evaluate(() => window.__signIn("userB"));
  await page.waitForTimeout(300);
  await page.check("#po-cloud-enable");
  await page.waitForTimeout(400);
  const remoteAfterB = await remoteRows(page);
  check("userB sync does not apply userA's pending delete", !remoteAfterB.some(r => r.user === "userB" && r.deleted), JSON.stringify(remoteAfterB));
  check("userA's pending delete is still stored, not dropped", ((await pending(page)) || "").includes("userA"), String(await pending(page)));
  check("userA's remote data is unchanged by userB's session", JSON.stringify(remoteAfterB.filter(r => r.user === "userA")) === JSON.stringify(JSON.parse(remoteBeforeB).filter(r => r.user === "userA")));

  // back to A: pending flushes to A only
  await page.evaluate(() => window.__signIn("userA"));
  await page.waitForTimeout(300);
  await page.check("#po-cloud-enable");
  await page.waitForTimeout(400);
  rr = await remoteRows(page);
  check("returning to userA flushes its own pending delete", rr.some(r => r.user === "userA" && r.deleted), JSON.stringify(rr));

  // sign-out keeps nothing that could leak
  await page.evaluate(() => window.__signIn("userB")); await page.waitForTimeout(200);
  await page.evaluate(async () => { await window.supabase.createClient().auth.signOut(); });
  await page.waitForTimeout(300);
  check("sign-out reports local-only mode", (await cloudMsg(page)).toLowerCase().includes("signed out"), await cloudMsg(page));

  check("phone flow: no script errors", errors.length === 0, errors.join(" | ").slice(0, 300));
  await page.screenshot({ path: `${process.env.QA_SHOTS || "/tmp"}/qa-flow-phone.png`, fullPage: true, scale: "device" });
  await browser.close();
  const failed = results.filter(r => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error("QA crashed:", e); process.exit(2); });
