import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

process.env.SUPABASE_URL = "https://isolated-auth.example.test";
process.env.SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test_only";

const source = await readFile(new URL("../api/marketplace/seller-products.js", import.meta.url), "utf8");
const moduleUrl = "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const { default: handler } = await import(moduleUrl);

function responseRecorder() {
  return {
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

test("seller product API accepts a correctly formatted bearer token", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, options = {}) => {
    calls.push({ url: String(url), options });
    if (String(url).endsWith("/auth/v1/user")) {
      return new Response(JSON.stringify({ id: "10000000-0000-4000-8000-000000000001" }), { status: 200 });
    }
    if (String(url).includes("/rest/v1/marketplace_sellers")) {
      return new Response(JSON.stringify([{ id: "20000000-0000-4000-8000-000000000001", verification_status: "verified" }]), { status: 200 });
    }
    if (String(url).includes("/rest/v1/marketplace_products")) {
      return new Response(JSON.stringify([]), { status: 200 });
    }
    throw new Error("Unexpected test URL");
  };
  try {
    const res = responseRecorder();
    await handler({ method: "GET", headers: { authorization: "Bearer test-access-token" } }, res);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.body, { products: [] });
    assert.equal(calls.length, 3);
    assert.equal(calls[0].options.headers.Authorization, "Bearer test-access-token");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("seller product API rejects a missing bearer token before making network requests", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => { calls += 1; throw new Error("Unexpected network request"); };
  try {
    const res = responseRecorder();
    await handler({ method: "GET", headers: {} }, res);
    assert.equal(res.statusCode, 401);
    assert.equal(calls, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
