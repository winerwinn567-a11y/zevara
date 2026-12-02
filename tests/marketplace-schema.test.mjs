import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const migration = await readFile(new URL("../supabase/migrations/20261202090000_marketplace_foundation.sql", import.meta.url), "utf8");

test("marketplace schema is additive and leaves articles untouched", () => {
  assert.match(migration, /create table if not exists public[.]marketplace_sellers/i);
  assert.match(migration, /create table if not exists public[.]marketplace_products/i);
  assert.doesNotMatch(migration, /drop table|truncate table|alter table public[.]articles/i);
});

test("seller verification is server-controlled and product submission is narrowly scoped", () => {
  assert.match(migration, /verification_status text not null default 'pending'/i);
  assert.match(migration, /moderation_status text not null default 'draft'/i);
  assert.doesNotMatch(migration, /grant update [^;]*marketplace_sellers/is);
  assert.match(migration, /marketplace_product_submit_own_draft/i);
  assert.ok(migration.includes("moderation_status = 'pending_review'"));
  assert.match(migration, /grant update [(].*moderation_status/is);
});

test("seller personal information is not publicly readable", () => {
  assert.doesNotMatch(migration, /marketplace_sellers for select to anon/i);
  assert.match(migration, /marketplace_seller_read_own/i);
});

test("only verified sellers can create products and must attest rights", () => {
  assert.match(migration, /s[.]verification_status = 'verified'/i);
  assert.match(migration, /rights_attested = true/i);
});

test("public products are limited to approved active listings", () => {
  assert.match(migration, /moderation_status = 'approved' and is_active = true/i);
});

test("no payment collection, orders, payouts, or public file bucket is created", () => {
  assert.doesNotMatch(migration, /create table .*marketplace_(orders|payments|payouts)/i);
  assert.doesNotMatch(migration, /create policy .*storage[.]objects/i);
  assert.doesNotMatch(migration, /stripe|paypal|card_number|cvv/i);
});
