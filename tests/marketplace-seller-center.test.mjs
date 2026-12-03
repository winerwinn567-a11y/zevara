import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../marketplace/seller-center.html", import.meta.url), "utf8");

test("seller center defaults to a clearly labelled local-only demo", () => {
  assert.match(html, /DEMO ONLY/i);
  assert.match(html, /isolated staging project/i);
  assert.match(html, /The demo remains local-only/i);
});

test("seller center covers seller operations without implying payments are live", () => {
  for (const phrase of ["Overview", "My products", "Create a listing", "Seller profile", "Verification status"]) {
    assert.ok(html.includes(phrase), `Missing seller workspace area: ${phrase}`);
  }
  assert.match(html, /Payments and payouts are not enabled/i);
  assert.match(html, /Orders are not enabled/i);
});

test("seller center requires ownership, license, official website, refund and support details", () => {
  for (const phrase of ["license", "rights", "refund", "official website", "product-support", "product-delivery"]) {
    assert.ok(html.toLowerCase().includes(phrase.toLowerCase()), `Missing seller listing requirement: ${phrase}`);
  }
});

test("seller center staging login is gated by the dedicated auth-config endpoint", () => {
  assert.match(html, /\/api\/marketplace\/auth-config/);
  assert.match(html, /environment !== "staging"/);
  assert.match(html, /\/api\/marketplace\/seller-application/);
  assert.match(html, /\/api\/marketplace\/seller-products/);
  assert.match(html, /\/api\/marketplace\/submit-product/);
  assert.match(html, /STAGING · ISOLATED/);
});

test("seller center pins the Supabase client and never collects payment or uploads files", () => {
  assert.match(html, /@supabase\/supabase-js@2[.]120[.]0/);
  assert.doesNotMatch(html, /stripe\.confirmCardPayment|name=["']card(number|_number)|name=["']cvv/i);
  assert.doesNotMatch(html, /type=["']file["']/i);
});

test("seller center browser script parses successfully", () => {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
  assert.ok(scripts.length > 0, "Expected the Seller Center application script");
  assert.doesNotThrow(() => new Function(scripts[scripts.length - 1][1]));
});
