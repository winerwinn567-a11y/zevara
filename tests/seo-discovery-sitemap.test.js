const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { buildSitemap } = require("../sitemap-utils.cjs");

test("sitemap exposes all existing BENITEZH capability destinations", () => {
  const xml = buildSitemap([]);
  const expected = [
    "dependency-intelligence", "decision-digital-twin", "vendor-early-warning",
    "zero-lock-in-migration", "evidence-graph", "negotiation-intelligence",
    "intelligence-score", "market-trend-radar", "ai-search", "conversational-discovery",
    "matcher", "decision-engine", "compare", "cost-calculator", "alternatives",
    "saved-stacks", "stack-architect", "vendor-profile", "feature-gap-analysis",
    "decision-tools", "integration-map", "source-verification", "price-tracker",
    "security-insights", "review-integrity", "review-moderation", "renewal-planner",
    "vendor-change-log"
  ];
  for (const slug of expected) {
    assert.match(xml, new RegExp("https://zevara-nine\\.vercel\\.app/" + slug + "/"));
  }
});

test("robots.txt points crawlers to the same canonical host as the sitemap", () => {
  const robots = fs.readFileSync(path.join(__dirname, "..", "robots.txt"), "utf8");
  const xml = buildSitemap([]);
  const sitemapHost = xml.match(/<loc>(https:\/\/[^/]+)/)[1];
  assert.match(robots, new RegExp("Sitemap: " + sitemapHost.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "/sitemap\\.xml"));
});
