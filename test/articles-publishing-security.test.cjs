const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

// Regression coverage includes the publication gate, affiliate URL declaration, and non-invasive metadata migration.
const api = fs.readFileSync(path.join(__dirname, "..", "api", "articles.js"), "utf8");

test("article writes require a private Supabase service-role key", () => {
  assert.match(api, /const\s+SERVICE_ROLE_KEY\s*=\s*process\.env\.SUPABASE_SERVICE_ROLE_KEY/);
  assert.match(api, /if\s*\(!WEBHOOK_SECRET[\s\S]*?!SERVICE_ROLE_KEY[\s\S]*?401|503/);
  assert.match(api, /apikey:\s*SERVICE_ROLE_KEY/);
  assert.match(api, /Authorization:\s*["']Bearer\s*["']\s*\+\s*SERVICE_ROLE_KEY/);
});

test("public article reads continue using only the publishable key", () => {
  const getHandler = api.split('if (req.method === "GET")')[1].split('if (req.method === "POST")')[0];
  assert.match(getHandler, /apikey:\s*PUBLIC_KEY/);
  assert.doesNotMatch(getHandler, /SERVICE_ROLE_KEY/);
});

test("the database migration removes anonymous write access", () => {
  const migrationPath = path.join(__dirname, "..", "supabase", "migrations", "20261127000000_secure_article_publishing.sql");
  const migration = fs.readFileSync(migrationPath, "utf8");
  assert.match(migration, /drop policy if exists ["']allow_anon_insert["']/i);
  assert.match(migration, /revoke\s+all\s+privileges[\s\S]*?from\s+anon,\s*authenticated/i);
  assert.match(migration, /grant\s+select[\s\S]*?to\s+anon/i);
  assert.match(migration, /drop policy if exists ["\']Service role full access["\']/i);
  assert.match(migration, /drop index if exists public\.articles_category_idx/i);
});


const { validatePublication } = require("../article-publication-gate.cjs");

const validPublication = {
  title: "A detailed SaaS comparison",
  excerpt: "A useful summary for buyers comparing software.",
  seo_title: "A Detailed SaaS Comparison",
  seo_description: "Compare current pricing, features, limits, and alternatives.",
  content: "A".repeat(1800),
  affiliate_disclosure: true,
  metadata: {
    language: "English",
    publish_approval: "approved",
    sources: [
      {
        title: "Official pricing documentation",
        publisher: "Vendor",
        url: "https://vendor.example/pricing",
        accessed_at: "2026-11-27",
        supports_claim: "Current plan pricing and billing terms"
      },
      {
        title: "Official feature documentation",
        publisher: "Vendor",
        url: "https://vendor.example/features",
        accessed_at: "2026-11-27",
        supports_claim: "Feature availability and plan limits"
      },
      {
        title: "Official usage limits",
        publisher: "Vendor",
        url: "https://vendor.example/limits",
        accessed_at: "2026-11-27",
        supports_claim: "Usage limits by subscription tier"
      }
    ],
    claim_source_map: [
      { claim: "Pricing differs by billing period", source_urls: ["https://vendor.example/pricing"] },
      { claim: "Feature availability varies by plan", source_urls: ["https://vendor.example/features"] },
      { claim: "The entry plan has usage limits", source_urls: ["https://vendor.example/limits"] }
    ],
    affiliate_links: ["https://partner.example/ref/zevara"]
  }
};

test("publication gate holds articles without structured, claim-linked sources", () => {
  const article = structuredClone(validPublication);
  delete article.metadata.sources;
  delete article.metadata.claim_source_map;
  const result = validatePublication(article);
  assert.equal(result.allowed, false);
  assert.ok(result.reasons.some((reason) => /source/i.test(reason)));
  assert.ok(result.reasons.some((reason) => /claim/i.test(reason)));
});

test("publication gate requires explicit editorial approval and English metadata", () => {
  const article = structuredClone(validPublication);
  article.metadata.publish_approval = "pending";
  article.metadata.language = "Indonesian";
  const result = validatePublication(article);
  assert.equal(result.allowed, false);
  assert.ok(result.reasons.some((reason) => /approval/i.test(reason)));
  assert.ok(result.reasons.some((reason) => /English/i.test(reason)));
});

test("publication gate accepts a fully evidenced and approved article", () => {
  const result = validatePublication(validPublication);
  assert.deepEqual(result, { allowed: true, reasons: [] });
});

test("publication gate requires affiliate disclosure when affiliate links are declared", () => {
  const article = structuredClone(validPublication);
  article.affiliate_disclosure = false;
  const result = validatePublication(article);
  assert.equal(result.allowed, false);
  assert.ok(result.reasons.some((reason) => /disclosure/i.test(reason)));
});

test("publication gate rejects invalid or non-HTTPS source URLs", () => {
  const article = structuredClone(validPublication);
  article.metadata.sources[0].url = "javascript:alert(1)";
  const result = validatePublication(article);
  assert.equal(result.allowed, false);
  assert.ok(result.reasons.some((reason) => /valid HTTPS URL/i.test(reason)));
});


const siteHtml = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

test("affiliate disclosure identifies the actual affiliate relationships used on the site", () => {
  assert.ok(siteHtml.includes("Current affiliate partners used on this site:"));
  assert.ok(siteHtml.includes("ActiveCampaign"));
  assert.ok(siteHtml.includes("Systeme.io"));
  assert.ok(siteHtml.includes("Links marked [Ad] earn us commission at no extra cost"));
});

test("privacy notice matches the current newsletter and analytics implementation", () => {
  assert.match(siteHtml, /Newsletter sign-up is not connected yet; your email will not be sent or stored/);
  assert.match(siteHtml, /browser storage|local storage/i);
  assert.match(siteHtml, /does not load Google Analytics, Hotjar/i);
});

test("privacy notice does not present a fake analytics-cookie consent choice", () => {
  assert.match(siteHtml, /Got it/);
  assert.doesNotMatch(siteHtml, /Accept All/);
  assert.doesNotMatch(siteHtml, /Essential Only/);
  assert.ok(siteHtml.includes("Australia ACCC"));
});


const affiliateMigration = fs.readFileSync(
  path.join(__dirname, "..", "supabase", "migrations", "20261127000001_add_verified_affiliate_ctas.sql"),
  "utf8"
);

test("affiliate migration only annotates existing referral links and never appends CTAs", () => {
  assert.ok(affiliateMigration.includes("a.status = 'published'"));
  assert.ok(affiliateMigration.includes("'affiliate_links'"));
  assert.ok(affiliateMigration.includes("try.getresponsetoday.com"));
  assert.ok(affiliateMigration.includes("try.activecampaign.com"));
  assert.ok(affiliateMigration.includes("PENDING_FINAL_AFFILIATE_QA"));
  assert.ok(affiliateMigration.includes("'affiliate_links_verified', false"));
  assert.ok(affiliateMigration.includes("position(link.value"));
  assert.doesNotMatch(affiliateMigration, /set content =/i);
  assert.doesNotMatch(affiliateMigration, /concat/i);
  assert.ok(affiliateMigration.includes("2026-11-27"));
});


test("article publisher source contains no escaped newline artifacts", () => {
  assert.equal(api.includes(String.fromCharCode(92) + "n"), false);
});

test("publication gate holds known referral URLs that are missing from affiliate metadata", () => {
  const article = structuredClone(validPublication);
  article.content = article.content + "\n\n[Partner](https://try.activecampaign.com/gapqf4o50ecc)";
  article.metadata.affiliate_links = [];
  const result = validatePublication(article);
  assert.equal(result.allowed, false);
  assert.ok(result.reasons.some((reason) => reason.includes("known affiliate/referral URL")));
});

test("publication gate accepts a declared known referral URL with disclosure", () => {
  const article = structuredClone(validPublication);
  article.content = article.content + "\n\n[Partner](https://try.activecampaign.com/gapqf4o50ecc)";
  article.metadata.affiliate_links = ["https://try.activecampaign.com/gapqf4o50ecc"];
  const result = validatePublication(article);
  assert.deepEqual(result, { allowed: true, reasons: [] });
});
