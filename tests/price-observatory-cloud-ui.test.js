"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const pagePath = path.join(__dirname, "../price-tracker/index.html");

test("Price Observatory page scripts are ordered and syntactically valid", () => {
  const html = fs.readFileSync(pagePath, "utf8");
  const cdn = html.indexOf('src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"');
  const adapter = html.indexOf('src="/features/price-observatory-cloud.js"');
  const inlineStart = html.indexOf("<script>", adapter);
  assert.ok(cdn >= 0 && adapter > cdn && inlineStart > adapter, "Supabase UMD must load before the adapter and page initialization");
  const scripts = [...html.matchAll(/<script(?:\\s[^>]*)?>([\\s\\S]*?)<\\/script>/gi)]
    .map(match => match[1])
    .filter(source => source.trim());
  assert.ok(scripts.length > 0, "page must contain inline initialization code");
  for (const source of scripts) assert.doesNotThrow(() => new Function(source));
});

test("cloud UI requires sign-in and explicit consent while preserving local fallback", () => {
  const html = fs.readFileSync(pagePath, "utf8");
  const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, "page element IDs must be unique");
  assert.match(html, /id="po-cloud-email"/);
  assert.match(html, /signInWithOtp/);
  assert.match(html, /id="po-cloud-enable" type="checkbox" disabled/);
  assert.match(html, /I want to enable private cloud sync/);
  assert.match(html, /localStorage\.setItem\(key,JSON\.stringify\(rows\)\)/);
  assert.match(html, /cloudApi\.reconcileQuotes/);
  assert.match(html, /price-observatory\.cloud-consent\.v1/);
  assert.doesNotMatch(html, /service_role/i);
});
