const test = require("node:test");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

const modPath = pathToFileURL(path.join(__dirname, "..", "api", "newsletter-subscribe.js")).href;

function fakeRes() {
  const res = { statusCode: 200, headers: {}, body: null };
  res.status = (c) => { res.statusCode = c; return res; };
  res.json = (b) => { res.body = b; return res; };
  res.setHeader = (k, v) => { res.headers[k] = v; };
  return res;
}

function fakeFetch(responses) {
  const calls = [];
  const fn = async (url, opts) => {
    calls.push({ url, opts, body: opts.body ? JSON.parse(opts.body) : null });
    const next = responses.shift();
    return {
      status: next.status,
      ok: next.status >= 200 && next.status < 300,
      json: async () => next.json ?? {}
    };
  };
  return { fn, calls };
}

test("validateSubscribeInput accepts a valid email with consent", async () => {
  const m = await import(modPath);
  const r = m.validateSubscribeInput({ email: " Ana@Example.COM ", consent: true, first_name: "Ana" });
  assert.equal(r.ok, true);
  assert.equal(r.value.email, "ana@example.com");
  assert.equal(r.value.firstName, "Ana");
});

test("validateSubscribeInput rejects bad email and missing consent", async () => {
  const m = await import(modPath);
  assert.equal(m.validateSubscribeInput({ email: "not-an-email", consent: true }).error, "invalid_email");
  assert.equal(m.validateSubscribeInput({ email: "a@b.co", consent: false }).error, "consent_required");
  assert.equal(m.validateSubscribeInput(null).status, 400);
});

test("handler answers 503 and calls nothing when Kit is not configured", async () => {
  const m = await import(modPath);
  const saved = { k: process.env.KIT_API_KEY, f: process.env.KIT_FORM_ID };
  delete process.env.KIT_API_KEY;
  delete process.env.KIT_FORM_ID;
  try {
    const realFetch = globalThis.fetch;
    let called = false;
    globalThis.fetch = async () => { called = true; throw new Error("must not run"); };
    const res = fakeRes();
    await m.default({ method: "POST", body: { email: "a@b.co", consent: true } }, res);
    globalThis.fetch = realFetch;
    assert.equal(res.statusCode, 503);
    assert.deepEqual(res.body, { error: "not_configured" });
    assert.equal(called, false);
  } finally {
    if (saved.k !== undefined) process.env.KIT_API_KEY = saved.k;
    if (saved.f !== undefined) process.env.KIT_FORM_ID = saved.f;
  }
});

test("subscribeWithKit creates the subscriber then adds it to the form", async () => {
  const m = await import(modPath);
  const { fn, calls } = fakeFetch([{ status: 201, json: { subscriber: { id: 42 } } }, { status: 201, json: {} }]);
  const r = await m.subscribeWithKit({ apiKey: "k", formId: "7", email: "a@b.co", firstName: null, referrer: "https://x/", fetchImpl: fn });
  assert.deepEqual(r, { ok: true });
  assert.equal(calls[0].url, "https://api.kit.com/v4/subscribers");
  assert.equal(calls[0].opts.headers["X-Kit-Api-Key"], "k");
  assert.deepEqual(calls[0].body, { email_address: "a@b.co" });
  assert.equal(calls[1].url, "https://api.kit.com/v4/forms/7/subscribers/42");
  assert.deepEqual(calls[1].body, { referrer: "https://x/" });
});

test("subscribeWithKit maps upstream failures without claiming success", async () => {
  const m = await import(modPath);
  const auth = fakeFetch([{ status: 401 }]);
  assert.equal((await m.subscribeWithKit({ apiKey: "bad", formId: "7", email: "a@b.co", referrer: "r", fetchImpl: auth.fn })).error, "upstream_auth_failed");
  const archived = fakeFetch([{ status: 201, json: { subscriber: { id: 1 } } }, { status: 422 }]);
  assert.equal((await m.subscribeWithKit({ apiKey: "k", formId: "7", email: "a@b.co", referrer: "r", fetchImpl: archived.fn })).error, "form_not_accepting");
  const odd = fakeFetch([{ status: 201, json: {} }]);
  assert.equal((await m.subscribeWithKit({ apiKey: "k", formId: "7", email: "a@b.co", referrer: "r", fetchImpl: odd.fn })).error, "upstream_unexpected_response");
});

test("handler silently accepts honeypot submissions without calling Kit", async () => {
  const m = await import(modPath);
  const saved = { k: process.env.KIT_API_KEY, f: process.env.KIT_FORM_ID };
  process.env.KIT_API_KEY = "k";
  process.env.KIT_FORM_ID = "7";
  try {
    const realFetch = globalThis.fetch;
    let called = false;
    globalThis.fetch = async () => { called = true; return { status: 500 }; };
    const res = fakeRes();
    await m.default({ method: "POST", body: { email: "a@b.co", consent: true, website: "spam" } }, res);
    globalThis.fetch = realFetch;
    assert.equal(res.statusCode, 200);
    assert.equal(called, false);
  } finally {
    if (saved.k === undefined) delete process.env.KIT_API_KEY; else process.env.KIT_API_KEY = saved.k;
    if (saved.f === undefined) delete process.env.KIT_FORM_ID; else process.env.KIT_FORM_ID = saved.f;
  }
});
