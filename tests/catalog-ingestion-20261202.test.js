const test = require("node:test");
const assert = require("node:assert/strict");
const catalog = require("../features/catalog.json");

const expectedBatch = [
  { name: "Claude", slug: "claude", url: "https://claude.com/" },
  { name: "Miro", slug: "miro", url: "https://miro.com/" },
  { name: "OpenRouter", slug: "openrouter", url: "https://openrouter.ai/" },
  { name: "Lovable", slug: "lovable", url: "https://lovable.dev/" },
  { name: "CircleCI", slug: "circleci", url: "https://circleci.com/" },
  { name: "n8n", slug: "n8n", url: "https://n8n.io/" },
  { name: "Perplexity", slug: "perplexity", url: "https://www.perplexity.ai/" },
  { name: "Google Gemini", slug: "google-gemini", url: "https://gemini.google.com/" },
  { name: "Microsoft Copilot", slug: "microsoft-copilot", url: "https://copilot.microsoft.com/" },
  { name: "Grok", slug: "grok", url: "https://grok.com/" },
  { name: "DeepSeek", slug: "deepseek", url: "https://chat.deepseek.com/" },
  { name: "Mistral Le Chat", slug: "mistral-le-chat", url: "https://chat.mistral.ai/" },
  { name: "Microsoft Power BI", slug: "microsoft-power-bi", url: "https://www.microsoft.com/en-us/power-platform/products/power-bi" },
  { name: "Tableau", slug: "tableau", url: "https://www.tableau.com/" },
  { name: "Linear", slug: "linear", url: "https://linear.app/" },
  { name: "Cursor", slug: "cursor", url: "https://cursor.com/" },
  { name: "Sentry", slug: "sentry", url: "https://sentry.io/" },
  { name: "Framer", slug: "framer", url: "https://www.framer.com/" },
  { name: "Squarespace", slug: "squarespace", url: "https://www.squarespace.com/" },
  { name: "Discord", slug: "discord", url: "https://discord.com/" }
  { name: "Salesforce", slug: "salesforce", url: "https://www.salesforce.com/" },
  { name: "Jira", slug: "jira", url: "https://www.atlassian.com/software/jira" },
  { name: "Confluence", slug: "confluence", url: "https://www.atlassian.com/software/confluence" },
  { name: "Trello", slug: "trello", url: "https://trello.com/" },
  { name: "BambooHR", slug: "bamboohr", url: "https://www.bamboohr.com/" }
];

test("December 2 catalog batch contains only new, uniquely identified software records", () => {
  const slugs = new Set(catalog.map((item) => item.slug));
  const names = new Set(catalog.map((item) => item.name.trim().toLowerCase()));
  for (const item of expectedBatch) {
    assert.ok(slugs.has(item.slug), item.name + " is missing from the catalog");
    assert.ok(names.has(item.name.toLowerCase()), item.name + " is missing from the catalog");
    const record = catalog.find((entry) => entry.slug === item.slug);
    assert.equal(record.officialWebsiteUrl, item.url);
    assert.equal(record.verificationStatus, "needs_review");
    assert.equal(record.verifiedAt, null);
    assert.equal(record.price, null);
    assert.equal(record.priceVerificationStatus, "unverified");
    assert.ok(Array.isArray(record.sources) && record.sources.length >= 1);
    assert.ok(record.sources.every((source) => source.checkedAt === "2026-12-02" && source.url.startsWith("https://")));
  }
  assert.equal(catalog.length, 76);
});
