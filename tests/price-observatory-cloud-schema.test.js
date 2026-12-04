"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const migrationPath = path.join(__dirname, "../supabase/migrations/20261204104102_price_observatory_cloud_quotes.sql");

test("cloud quote migration creates owner-scoped records with RLS", () => {
  assert.ok(fs.existsSync(migrationPath), "Price Observatory cloud migration must exist");
  const sql = fs.readFileSync(migrationPath, "utf8");
  assert.match(sql, /create table if not exists public\.price_observatory_quotes/i);
  assert.match(sql, /user_id uuid not null references auth\.users\s*\(id\) on delete cascade/i);
  assert.match(sql, /enable row level security/i);
  assert.match(sql, /grant select, insert, update, delete on table public\.price_observatory_quotes to authenticated/i);
  assert.match(sql, /revoke all on table public\.price_observatory_quotes from anon/i);
});

test("every authenticated operation is constrained to the signed-in owner", () => {
  const sql = fs.readFileSync(migrationPath, "utf8");
  for (const operation of ["select", "insert", "update", "delete"]) {
    assert.match(sql, new RegExp("create policy [^;]+ for " + operation, "i"));
  }
  assert.match(sql, /\(select auth\.uid\(\)\)\s*=\s*user_id/i);
  assert.match(sql, /with check\s*\(\s*\(select auth\.uid\(\)\)\s*=\s*user_id\s*\)/i);
});

test("quote schema constrains currencies, country, amounts, seats and source URLs", () => {
  const sql = fs.readFileSync(migrationPath, "utf8");
  assert.match(sql, /country\s+text[^,]*check\s*\(country\s*~\s*'\^\[A-Z\]\{2\}\$'\)/i);
  assert.match(sql, /currency\s+text[^,]*check\s*\(currency\s*~\s*'\^\[A-Z\]\{3\}\$'\)/i);
  assert.match(sql, /amount\s+numeric(?:\(\d+,\d+\))?\s+not null check\s*\(amount\s*>=\s*0\)/i);
  assert.match(sql, /seats\s+integer\s+not null check\s*\(seats\s*>\s*0/i);
  assert.match(sql, /source_url\s+text[^,]*check\s*\(source_url\s*~\*\s*'\^https/i);
});

test("cloud upserts have a stable unique key per authenticated owner", () => {
  const keyMigration = fs.readFileSync(path.join(__dirname, "../supabase/migrations/20261204110000_price_observatory_quote_keys.sql"), "utf8");
  assert.match(keyMigration, /add column if not exists quote_key text/i);
  assert.match(keyMigration, /create unique index if not exists price_observatory_quotes_user_quote_key_uidx/i);
  assert.match(keyMigration, /on public\.price_observatory_quotes\s*\(user_id, quote_key\)/i);
});

test("cloud quote deletions retain a tombstone for stale-device reconciliation", () => {
  const tombstoneMigration = fs.readFileSync(path.join(__dirname, "../supabase/migrations/20261204113000_price_observatory_quote_tombstones.sql"), "utf8");
  assert.match(tombstoneMigration, /add column if not exists deleted_at timestamptz/i);
});

test("cloud amount constraints preserve six decimals and bound JavaScript-safe numeric values", () => {
  const precisionMigration = fs.readFileSync(path.join(__dirname, "../supabase/migrations/20261204112756_price_observatory_amount_precision.sql"), "utf8");
  assert.match(precisionMigration, /amount\s*=\s*round\(amount,\s*6\)/i);
  assert.match(precisionMigration, /amount\s*<=\s*9007199254\.74099/i);
});

test("cloud tombstones cannot be cleared by a stale-device upsert", () => {
  const guard = fs.readFileSync(path.join(__dirname, "../supabase/migrations/20261204113134_price_observatory_tombstone_guard.sql"), "utf8");
  assert.match(guard, /before update on public\.price_observatory_quotes/i);
  assert.match(guard, /old\.deleted_at is not null/i);
  assert.match(guard, /new\.deleted_at\s*:=\s*old\.deleted_at/i);
});


test("cloud amount column uses a six-decimal database scale, not only a check constraint", () => {
  const scaleMigration = fs.readFileSync(path.join(__dirname, "../supabase/migrations/20261205090000_price_observatory_amount_scale.sql"), "utf8");
  assert.match(scaleMigration, /alter\s+table\s+public\.price_observatory_quotes/i);
  assert.match(scaleMigration, /alter\s+column\s+amount\s+type\s+numeric\s*\(\s*16\s*,\s*6\s*\)/i);
  assert.match(scaleMigration, /using\s+amount::numeric\s*\(\s*16\s*,\s*6\s*\)/i);
});
