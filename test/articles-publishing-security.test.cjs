const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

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
  assert.match(migration, /revoke\s+(?:insert|all)[\s\S]*?from\s+anon/i);
  assert.match(migration, /revoke\s+(?:insert|all)[\s\S]*?from\s+authenticated/i);
  assert.match(migration, /grant\s+select[\s\S]*?to\s+anon/i);
  assert.match(migration, /drop policy if exists ["\']Service role full access["\']/i);
  assert.match(migration, /drop index if exists public\\.articles_category_idx/i);
});
