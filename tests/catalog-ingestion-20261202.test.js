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
  { name: "Discord", slug: "discord", url: "https://discord.com/" },
  { name: "Salesforce", slug: "salesforce", url: "https://www.salesforce.com/" },
  { name: "Jira", slug: "jira", url: "https://www.atlassian.com/software/jira" },
  { name: "Confluence", slug: "confluence", url: "https://www.atlassian.com/software/confluence" },
  { name: "Trello", slug: "trello", url: "https://trello.com/" },
  { name: "BambooHR", slug: "bamboohr", url: "https://www.bamboohr.com/" },
  { name: "Freshsales", slug: "freshsales", url: "https://www.freshworks.com/crm/sales/" },
  { name: "Close", slug: "close", url: "https://close.com/" },
  { name: "Copper", slug: "copper", url: "https://www.copper.com/" },
  { name: "Attio", slug: "attio", url: "https://attio.com/" },
  { name: "folk", slug: "folk", url: "https://www.folk.app/" },
  { name: "Omnisend", slug: "omnisend", url: "https://www.omnisend.com/" },
  { name: "Gorgias", slug: "gorgias", url: "https://www.gorgias.com/" },
  { name: "Help Scout", slug: "help-scout", url: "https://www.helpscout.com/" },
  { name: "Tidio", slug: "tidio", url: "https://www.tidio.com/" },
  { name: "LiveChat", slug: "livechat", url: "https://www.livechat.com/" },
  { name: "Basecamp", slug: "basecamp", url: "https://basecamp.com/" },
  { name: "Wrike", slug: "wrike", url: "https://www.wrike.com/" },
  { name: "Smartsheet", slug: "smartsheet", url: "https://www.smartsheet.com/" },
  { name: "Teamwork", slug: "teamwork", url: "https://www.teamwork.com/" },
  { name: "Todoist", slug: "todoist", url: "https://todoist.com/" },
  { name: "GitLab", slug: "gitlab", url: "https://about.gitlab.com/" },
  { name: "Postman", slug: "postman", url: "https://www.postman.com/" },
  { name: "Docker", slug: "docker", url: "https://www.docker.com/" },
  { name: "Rippling", slug: "rippling", url: "https://www.rippling.com/" },
  { name: "Deel", slug: "deel", url: "https://www.deel.com/" },
  { name: "HiBob", slug: "hibob", url: "https://www.hibob.com/" },
  { name: "Greenhouse", slug: "greenhouse", url: "https://www.greenhouse.com/" },
  { name: "FreshBooks", slug: "freshbooks", url: "https://www.freshbooks.com/" },
  { name: "Ramp", slug: "ramp", url: "https://ramp.com/" },
  { name: "Metabase", slug: "metabase", url: "https://www.metabase.com/" },
  { name: "Qlik", slug: "qlik", url: "https://www.qlik.com/us" },
  { name: "Snowflake", slug: "snowflake", url: "https://www.snowflake.com/en/" },
  { name: "Databricks", slug: "databricks", url: "https://www.databricks.com/" },
  { name: "Looker", slug: "looker", url: "https://cloud.google.com/looker" },
  { name: "Amplitude", slug: "amplitude", url: "https://amplitude.com/" },
  { name: "Mixpanel", slug: "mixpanel", url: "https://mixpanel.com/home/" },
  { name: "PostHog", slug: "posthog", url: "https://posthog.com/" },
  { name: "Fullstory", slug: "fullstory", url: "https://www.fullstory.com/" },
  { name: "Pendo", slug: "pendo", url: "https://www.pendo.io/" },
  { name: "UserTesting", slug: "usertesting", url: "https://www.usertesting.com/" },
  { name: "Crazy Egg", slug: "crazy-egg", url: "https://www.crazyegg.com/" },
  { name: "VWO", slug: "vwo", url: "https://vwo.com/" },
  { name: "Optimizely", slug: "optimizely", url: "https://www.optimizely.com/" },
  { name: "LaunchDarkly", slug: "launchdarkly", url: "https://launchdarkly.com/" },
  { name: "Statsig", slug: "statsig", url: "https://www.statsig.com/" },
  { name: "GrowthBook", slug: "growthbook", url: "https://www.growthbook.io/" },
  { name: "Flagsmith", slug: "flagsmith", url: "https://www.flagsmith.com/" },
  { name: "Clerk", slug: "clerk", url: "https://clerk.com/" },
  { name: "Auth0", slug: "auth0", url: "https://auth0.com/" },
  { name: "Okta", slug: "okta", url: "https://www.okta.com/" },
  { name: "WorkOS", slug: "workos", url: "https://workos.com/" },
  { name: "Supabase", slug: "supabase", url: "https://supabase.com/" },
  { name: "Neon", slug: "neon", url: "https://neon.com/" },
  { name: "MongoDB Atlas", slug: "mongodb-atlas", url: "https://www.mongodb.com/products/platform/atlas-database" },
  { name: "Redis Cloud", slug: "redis-cloud", url: "https://redis.io/cloud/" },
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
  assert.equal(catalog.length, 126);
});
