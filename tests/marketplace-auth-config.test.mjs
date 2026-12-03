import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(new URL("../api/marketplace/auth-config.js", import.meta.url), "utf8");
let moduleNumber = 0;
async function loadHandler(env) {
  for (const key of ["MARKETPLACE_STAGE", "MARKETPLACE_SUPABASE_URL", "MARKETPLACE_PUBLISHABLE_KEY", "SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL"]) {
    delete process.env[key];
  }
  Object.assign(process.env, env);
  const moduleUrl = "data:text/javascript;base64," + Buffer.from(source).toString("base64") + "#" + (++moduleNumber);
  return (await import(moduleUrl)).default;
}
function responseRecorder() {
  return {
    statusCode: 200, headers: {}, body: null,
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

test("staging auth config stays disabled unless explicitly enabled", async () => {
  const handler = await loadHandler({
    SUPABASE_URL: "https://production-project.supabase.co",
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_production"
  });
  const res = responseRecorder();
  handler({ method: "GET" }, res);
  assert.equal(res.statusCode, 404);
});

test("staging auth config returns only dedicated staging URL and publishable key", async () => {
  const handler = await loadHandler({
    MARKETPLACE_STAGE: "staging",
    MARKETPLACE_SUPABASE_URL: "https://marketplace-test.supabase.co",
    MARKETPLACE_PUBLISHABLE_KEY: "sb_publishable_test_key",
    SUPABASE_URL: "https://production-project.supabase.co"
  });
  const res = responseRecorder();
  handler({ method: "GET" }, res);
  assert.equal(res.statusCode, 200);
  assert.deepEqual(res.body, {
    environment: "staging",
    supabaseUrl: "https://marketplace-test.supabase.co",
    publishableKey: "sb_publishable_test_key"
  });
  assert.equal(res.headers["cache-control"], "no-store");
});

test("staging auth config rejects production URL reuse and secret keys", async () => {
  const productionHandler = await loadHandler({
    MARKETPLACE_STAGE: "staging",
    MARKETPLACE_SUPABASE_URL: "https://production-project.supabase.co",
    MARKETPLACE_PUBLISHABLE_KEY: "sb_publishable_test_key",
    SUPABASE_URL: "https://production-project.supabase.co"
  });
  const productionRes = responseRecorder();
  productionHandler({ method: "GET" }, productionRes);
  assert.equal(productionRes.statusCode, 503);

  const secretHandler = await loadHandler({
    MARKETPLACE_STAGE: "staging",
    MARKETPLACE_SUPABASE_URL: "https://marketplace-test.supabase.co",
    MARKETPLACE_PUBLISHABLE_KEY: "sb_secret_never_expose"
  });
  const secretRes = responseRecorder();
  secretHandler({ method: "GET" }, secretRes);
  assert.equal(secretRes.statusCode, 503);
  assert.equal(JSON.stringify(secretRes.body).includes("sb_secret_never_expose"), false);
});

test("staging auth config allows only GET", async () => {
  const handler = await loadHandler({
    MARKETPLACE_STAGE: "staging",
    MARKETPLACE_SUPABASE_URL: "https://marketplace-test.supabase.co",
    MARKETPLACE_PUBLISHABLE_KEY: "sb_publishable_test_key"
  });
  const res = responseRecorder();
  handler({ method: "POST" }, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.allow, "GET");
});

test("staging auth config rejects legacy service-role JWTs", async () => {
  const payload = Buffer.from(JSON.stringify({role:"service_role"})).toString("base64url");
  const handler = await loadHandler({
    MARKETPLACE_STAGE: "staging",
    MARKETPLACE_SUPABASE_URL: "https://marketplace-test.supabase.co",
    MARKETPLACE_PUBLISHABLE_KEY: "eyJhbGciOiJIUzI1NiJ9." + payload + ".signature"
  });
  const res = responseRecorder();
  handler({ method: "GET" }, res);
  assert.equal(res.statusCode, 503);
});
