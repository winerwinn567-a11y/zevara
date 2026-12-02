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

const submitSource = await readFile(new URL("../api/marketplace/submit-product.js", import.meta.url), "utf8");
const submitModuleUrl = "data:text/javascript;base64," + Buffer.from(submitSource).toString("base64");
const { default: submitHandler } = await import(submitModuleUrl);

test("seller submission API accepts a bearer token and submits only the requested product for review", async () => {
  const originalFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, options = {}) => {
    calls.push({ url: String(url), options });
    if (String(url).endsWith("/auth/v1/user")) {
      return new Response(JSON.stringify({ id: "10000000-0000-4000-8000-000000000001" }), { status: 200 });
    }
    if (String(url).includes("/rest/v1/marketplace_products")) {
      assert.equal(options.method, "PATCH");
      assert.deepEqual(JSON.parse(options.body), { moderation_status: "pending_review" });
      return new Response(JSON.stringify([{ id: "30000000-0000-4000-8000-000000000001", moderation_status: "pending_review", is_active: false }]), { status: 200 });
    }
    throw new Error("Unexpected test URL");
  };
  try {
    const res = responseRecorder();
    await submitHandler({
      method: "POST",
      headers: { authorization: "Bearer test-access-token" },
      body: { product_id: "30000000-0000-4000-8000-000000000001" }
    }, res);
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.product.moderation_status, "pending_review");
    assert.equal(calls.length, 2);
    assert.equal(calls[0].options.headers.Authorization, "Bearer test-access-token");
    assert.equal(calls[1].options.headers.Authorization, "Bearer test-access-token");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("seller submission API rejects malformed bearer headers", async () => {
  const originalFetch = globalThis.fetch;
  let calls = 0;
  globalThis.fetch = async () => { calls += 1; throw new Error("Unexpected network request"); };
  try {
    const res = responseRecorder();
    await submitHandler({ method: "POST", headers: { authorization: "test-access-token" }, body: { product_id: "30000000-0000-4000-8000-000000000001" } }, res);
    assert.equal(res.statusCode, 401);
    assert.equal(calls, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

const applicationSource = await readFile(new URL("../api/marketplace/seller-application.js", import.meta.url), "utf8");
const applicationModuleUrl = "data:text/javascript;base64," + Buffer.from(applicationSource).toString("base64");
const { default: applicationHandler } = await import(applicationModuleUrl);

test("seller application GET returns only the signed-in user's safe profile fields", async () => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, options = {}) => {
    request = { url: String(url), options };
    if (String(url).endsWith("/auth/v1/user")) {
      return new Response(JSON.stringify({ id: "10000000-0000-4000-8000-000000000001" }), { status: 200 });
    }
    return new Response(JSON.stringify([{
      id: "20000000-0000-4000-8000-000000000001",
      seller_type: "independent_creator",
      display_name: "Test Creator",
      country_code: "ID",
      verification_status: "pending"
    }]), { status: 200 });
  };
  try {
    const res = responseRecorder();
    await applicationHandler({ method: "GET", headers: { authorization: "Bearer test-access-token" } }, res);
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.application.verification_status, "pending");
    assert.match(request.url, /owner_user_id=eq[.]10000000-0000-4000-8000-000000000001/);
    assert.doesNotMatch(request.url, /legal_name|contact_email/);
    assert.equal(request.options.headers.Authorization, "Bearer test-access-token");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("seller application GET returns not found when the signed-in user has no application", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async url => String(url).endsWith("/auth/v1/user")
    ? new Response(JSON.stringify({ id: "10000000-0000-4000-8000-000000000001" }), { status: 200 })
    : new Response(JSON.stringify([]), { status: 200 });
  try {
    const res = responseRecorder();
    await applicationHandler({ method: "GET", headers: { authorization: "Bearer test-access-token" } }, res);
    assert.equal(res.statusCode, 404);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("seller application API uses only dedicated staging credentials in staging mode", async () => {
  const previous = {
    stage: process.env.MARKETPLACE_STAGE,
    url: process.env.MARKETPLACE_SUPABASE_URL,
    key: process.env.MARKETPLACE_PUBLISHABLE_KEY
  };
  process.env.MARKETPLACE_STAGE = "staging";
  process.env.MARKETPLACE_SUPABASE_URL = "https://marketplace-test.supabase.co";
  process.env.MARKETPLACE_PUBLISHABLE_KEY = "sb_publishable_staging_test";
  const stagingSource = await readFile(new URL("../api/marketplace/seller-application.js", import.meta.url), "utf8");
  const stagingUrl = "data:text/javascript;base64," + Buffer.from(stagingSource).toString("base64") + "#staging-route";
  const {default: stagingHandler} = await import(stagingUrl);
  const originalFetch = globalThis.fetch;
  const requestedHosts = [];
  globalThis.fetch = async url => {
    requestedHosts.push(new URL(String(url)).host);
    return String(url).endsWith("/auth/v1/user")
      ? new Response(JSON.stringify({id:"10000000-0000-4000-8000-000000000001"}),{status:200})
      : new Response(JSON.stringify([{id:"20000000-0000-4000-8000-000000000001",verification_status:"pending"}]),{status:200});
  };
  try {
    const res=responseRecorder();
    await stagingHandler({method:"GET",headers:{authorization:"Bearer staging-access-token"}},res);
    assert.equal(res.statusCode,200);
    assert.deepEqual(requestedHosts,["marketplace-test.supabase.co","marketplace-test.supabase.co"]);
  } finally {
    globalThis.fetch=originalFetch;
    for (const [key,value] of Object.entries({
      MARKETPLACE_STAGE:previous.stage,
      MARKETPLACE_SUPABASE_URL:previous.url,
      MARKETPLACE_PUBLISHABLE_KEY:previous.key
    })) {
      if (value === undefined) delete process.env[key]; else process.env[key]=value;
    }
  }
});
