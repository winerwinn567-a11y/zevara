import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const sellerApi = await readFile(new URL("../api/marketplace/seller-application.js", import.meta.url), "utf8");
const productsApi = await readFile(new URL("../api/marketplace/products.js", import.meta.url), "utf8");
const migration = await readFile(new URL("../supabase/migrations/20261202090000_marketplace_foundation.sql", import.meta.url), "utf8");

test("seller application requires a verified Supabase user JWT", () => {
  assert.match(sellerApi, /Authorization: authorization/);
  assert.match(sellerApi, /auth\/v1\/user/);
  assert.match(sellerApi, /user\?\.id/);
  assert.match(sellerApi, /owner_user_id: user\.id/);
});

test("seller application accepts only the three approved seller classes", () => {
  assert.match(sellerApi, /software_company.*authorized_vendor.*independent_creator/);
  assert.match(sellerApi, /rightsAccepted/);
  assert.match(sellerApi, /termsAccepted/);
  assert.match(sellerApi, /rights_attestation_at/);
});

test("seller application never uses the service-role key", () => {
  assert.doesNotMatch(sellerApi, /SERVICE_ROLE|service_role/i);
});

test("public catalog returns only approved active products and verified public seller data", () => {
  assert.match(productsApi, /moderation_status.*eq\.approved/);
  assert.match(productsApi, /is_active.*eq\.true/);
  assert.match(productsApi, /marketplace_public_sellers/);
  assert.match(migration, /create or replace view public\.marketplace_public_sellers/i);
  assert.match(migration, /select id, display_name, seller_type, country_code/i);
  assert.doesNotMatch(migration, /select id, display_name, legal_name, contact_email/i);
});

test("catalog does not expose digital asset storage keys or private asset records", () => {
  assert.doesNotMatch(productsApi, /storage_key|marketplace_product_assets/);
});

test("seller listings require an official website and remain drafts until moderation", async () => {
  const sellerProducts = await readFile(new URL("../api/marketplace/seller-products.js", import.meta.url), "utf8");
  assert.match(sellerProducts, /official_website_url/);
  assert.match(productsApi, /official_website_url/);
  assert.match(sellerProducts, /moderation_status: "draft"/);
  assert.match(sellerProducts, /is_active: false/);
  assert.match(sellerProducts, /verification_status/);
});

test("seller submission uses a separate pending-review transition", async () => {
  const submitProduct = await readFile(new URL("../api/marketplace/submit-product.js", import.meta.url), "utf8");
  assert.match(submitProduct, /moderation_status: "pending_review"/);
  assert.doesNotMatch(submitProduct, /service_role|SERVICE_ROLE/i);
});

test("public marketplace product responses preserve the official website destination", () => {
  assert.match(productsApi, /official_website_url/);
});
