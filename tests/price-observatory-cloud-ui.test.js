"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const pagePath = path.join(__dirname, "../price-tracker/index.html");

test("Price Observatory page scripts are ordered and syntactically valid", () => {
  const html = fs.readFileSync(pagePath, "utf8");
  const cdn = html.indexOf('src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.117.3"');
  const adapter = html.indexOf('src="/features/price-observatory-cloud.js"');
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)]
    .filter(match => !/\bsrc\s*=/.test(match[1]) && !/type=["']application\/ld\+json["']/.test(match[1]))
    .map(match => match[2])
    .filter(source => source.trim());
  assert.ok(cdn >= 0 && adapter > cdn, "pinned Supabase UMD must load before the adapter");
  assert.ok(scripts.length > 0, "page must contain inline JavaScript");
  for (const source of scripts) assert.doesNotThrow(() => new Function(source));
});

test("cloud UI requires sign-in and explicit consent while preserving local fallback", () => {
  const html = fs.readFileSync(pagePath, "utf8");
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, "page element IDs must be unique");
  assert.match(html, /id="po-cloud-email"/);
  assert.match(html, /signInWithOtp/);
  assert.match(html, /id="po-cloud-enable" type="checkbox" disabled/);
  assert.match(html, /I want to enable private cloud sync/);
  assert.match(html, /localStorage\.setItem\(key,JSON\.stringify\(rows\)\)/);
  assert.match(html, /const save=rows=>/);
  assert.match(html, /save\(confirmed\)/);
  assert.match(html, /save\(rows\)/);
  assert.match(html, /cloudApi\.reconcileQuotes/);
  assert.match(html, /price-observatory\.cloud-consent\.v1/);
  assert.doesNotMatch(html, /service_role/i);
});

test("cloud sync rechecks remote tombstones after upsert before saving local state", () => {
  const html = fs.readFileSync(pagePath, "utf8");
  const start = html.indexOf("async function syncCloudQuotes()");
  const end = html.indexOf("async function persistQuotes(", start);
  assert.ok(start >= 0 && end > start, "cloud sync function must be present");
  const sync = html.slice(start, end);
  assert.ok(sync.indexOf("await cloudAdapter.upsert(merged)") < sync.indexOf("const confirmedRemote=await cloudAdapter.list()"));
  assert.match(sync, /cloudApi\.reconcileQuotes\(\s*merged,\s*confirmedRemote,\s*api\.mergeQuotes\)/);
  assert.match(sync, /save\(confirmed\)/);
});
