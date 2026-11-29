const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

// Keep route and HTML contract checks in the full regression suite.
const root = path.join(__dirname, "..");
const route = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
const handler = fs.readFileSync(path.join(root, "api", "article-page.js"), "utf8");

test("clean article URLs are rewritten to a server-rendered article handler", () => {
  assert.ok(route.rewrites.some((item) => item.source === "/article/:slug" && item.destination === "/api/article-page?slug=:slug"));
});

test("article HTML includes crawlable canonical and social metadata", () => {
  assert.match(handler, /rel=["']canonical["']/);
  assert.match(handler, /property=["']og:title["']/);
  assert.match(handler, /property=["']og:description["']/);
  assert.match(handler, /name=["']twitter:card["']/);
  assert.match(handler, /_vercel\/insights\/script\.js/);
  assert.match(handler, /application\/ld\+json/);
  assert.match(handler, /"@type":\s*"Article"/);
});

test("article content is rendered through the existing escaped Markdown renderer", () => {
  assert.match(handler, /require\(["']\.\.\/markdown-renderer\.js["']\)/);
  assert.match(handler, /renderMarkdown\(article\.content,\s*\{\s*affiliateUrls/);
});

test("article page returns a not-found response for unpublished or missing slugs", () => {
  assert.match(handler, /sendHtml\(res,\s*404/);
  assert.match(handler, /eq\.published/);
});


test("article pages use declared affiliate metadata to mark paid links", () => {
  assert.match(handler, /seo_description,source_url,metadata/);
  assert.match(handler, /affiliateUrls:\s*affiliateLinks/);
  assert.match(handler, /Affiliate disclosure: Zevara may receive a commission/);
});


test("article pages render source_url references as safe source links", () => {
  assert.match(handler, /sourceUrls/);
  assert.match(handler, /parseSourceUrls\(article\.source_url\)/);
  assert.match(handler, /seo_description,source_url,metadata/);
  assert.match(handler, /Sources and further reading/);
  assert.match(handler, /url\.protocol === "https:"/);
  assert.match(handler, /rel="noopener noreferrer"/);
});

test("affiliate disclosure is visible before the hero image so it is not pushed below the fold", () => {
  assert.match(handler, /'<main>' \+ disclosure \+ '<div class="eyebrow">'/);
  assert.match(handler, /Ad \/ Affiliate disclosure: Zevara may receive a commission/);
  assert.doesNotMatch(handler, /dateMarkup \+ disclosure \+ imageMarkup/);
  assert.match(handler, /at no additional cost to you/);
});
