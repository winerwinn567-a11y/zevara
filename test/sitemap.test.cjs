const test = require("node:test");
const assert = require("node:assert/strict");
const { buildSitemap } = require("../sitemap-utils.cjs");

test("creates clean article URLs for published rows", () => {
  const xml = buildSitemap([
    { slug: "bitwarden-review", published_at: "2026-11-27T10:00:00.000Z" }
  ]);
  assert.match(xml, /https:\\/\\/zevara-nine\\.vercel\\.app\\/article\\/bitwarden-review/);
  assert.match(xml, /<lastmod>2026-11-27<\\/lastmod>/);
  assert.doesNotMatch(xml, /#article/);
});

test("rejects invalid slugs and skips invalid rows", () => {
  const xml = buildSitemap([
    { slug: "safe-article", published_at: "2026-11-27T10:00:00.000Z" },
    { slug: "", published_at: "not-a-date" },
    null
  ]);
  assert.match(xml, /safe-article/);
  assert.doesNotMatch(xml, /undefined|null/);
  assert.equal((xml.match(/<url>/g) || []).length, 11);
});

test("includes the homepage and deduplicates article slugs", () => {
  const xml = buildSitemap([
    { slug: "one", published_at: "2026-11-27" },
    { slug: "one", published_at: "2026-11-26" },
    { slug: "two", published_at: null }
  ]);
  assert.equal((xml.match(/<loc>/g) || []).length, 12);
});

test("sitemap includes the browse catalog, vendor directory, features hub, and decision engine", () => {
  const xml = buildSitemap([]);
  assert.match(xml, /https:\\/\\/zevara-nine\\.vercel\\.app\\/browse\\//);
  assert.match(xml, /https:\\/\\/zevara-nine\\.vercel\\.app\\/vendors\\//);
  assert.match(xml, /https:\\/\\/zevara-nine\\.vercel\\.app\\/features\\//);
  assert.match(xml, /https:\\/\\/zevara-nine\\.vercel\\.app\\/decision-engine\\//);
});
