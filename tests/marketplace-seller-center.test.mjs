import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../marketplace/seller-center.html", import.meta.url), "utf8");

test("seller center clearly labels itself as a non-live demonstration", () => {
  assert.match(html, /DEMO ONLY/i);
  assert.match(html, /not connected to a live seller account/i);
  assert.match(html, /No real products are submitted/i);
});

test("seller center covers seller operations without implying payments are live", () => {
  for (const phrase of ["Overview", "My products", "Create a listing", "Seller profile", "Verification status"]) {
    assert.ok(html.includes(phrase), `Missing seller workspace area: ${phrase}`);
  }
  assert.match(html, /Payments and payouts are not enabled/i);
  assert.match(html, /Orders are not enabled/i);
});

test("seller center requires rights and licensing information in its demo listing form", () => {
  assert.match(html, /license/i);
  assert.match(html, /rights/i);
  assert.match(html, /refund/i);
  assert.match(html, /official website/i);
});

test("seller center has no live checkout, card collection, or external asset upload", () => {
  assert.doesNotMatch(html, /stripe\.confirmCardPayment|name=["']card(number|_number)|name=["']cvv/i);
  assert.doesNotMatch(html, /type=["']file["']/i);
  assert.doesNotMatch(html, /fetch\s*\(/i);
});

test("seller center supports local demo draft creation and filtering", () => {
  assert.match(html, /create-demo-listing/i);
  assert.match(html, /data-status-filter/i);
  assert.match(html, /local demo/i);
});
