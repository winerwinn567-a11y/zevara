import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../marketplace/index.html", import.meta.url), "utf8");

test("marketplace clearly identifies its preview status", () => {
  assert.match(html, /Preview only/i);
  assert.match(html, /No payments or purchases are processed/i);
});

test("marketplace supports both approved seller classes", () => {
  assert.match(html, /software companies and authorized vendors/i);
  assert.match(html, /independent creators/i);
});

test("marketplace communicates trust and compliance controls", () => {
  for (const phrase of ["Seller verification", "Original-work rights", "Report a listing", "Refund and dispute policy"]) {
    assert.ok(html.includes(phrase), `Missing compliance control: ${phrase}`);
  }
});

test("no fake purchase flow or payment collection is exposed", () => {
  assert.doesNotMatch(html, /name=["']card(number|_number)|name=["']cvv|stripe\.confirmCardPayment/i);
  assert.match(html, /Transactions are not enabled/i);
});
