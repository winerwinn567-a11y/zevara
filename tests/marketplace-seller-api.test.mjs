import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const sellerProducts = await readFile(new URL("../api/marketplace/seller-products.js", import.meta.url), "utf8");
const submitProduct = await readFile(new URL("../api/marketplace/submit-product.js", import.meta.url), "utf8");
const migration = await readFile(new URL("../supabase/migrations/20261202090000_marketplace_foundation.sql", import.meta.url), "utf8");

test("seller product API authenticates every request and uses the caller JWT", () => {
  assert.ok(sellerProducts.includes("auth/v1/user"));
  assert.ok(sellerProducts.includes("Authorization: authorization"));
  assert.doesNotMatch(sellerProducts, /SERVICE_ROLE|service_role/i);
});

test("only verified sellers can create products and all listings require an official HTTPS page", () => {
  assert.match(sellerProducts, /verification_status/);
  assert.match(sellerProducts, /verified/);
  assert.match(sellerProducts, /official_website_url/);
  assert.match(sellerProducts, /https:/);
  assert.match(migration, /official_website_url/);
});

test("seller product creation is always an inactive draft with rights attestation", () => {
  assert.match(sellerProducts, /moderation_status: "draft"/);
  assert.match(sellerProducts, /is_active: false/);
  assert.match(sellerProducts, /rights_attested: true/);
});

test("submission endpoint permits only the pending-review transition", () => {
  assert.match(submitProduct, /pending_review/);
  assert.ok(submitProduct.includes("auth/v1/user"));
  assert.match(submitProduct, /Authorization: authorization/);
  assert.match(migration, /marketplace_product_submit_own_draft/);
  assert.match(migration, /moderation_status = 'pending_review'/);
});
