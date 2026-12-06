// Server-side newsletter signup for BENITEZH, backed by Kit (kit.com, formerly ConvertKit).
// Kit API v4: https://developers.kit.com/api-reference
// Secrets come only from environment variables and are never sent to the browser.
// Required env: KIT_API_KEY (V4 API key), KIT_FORM_ID (integer form id).
// Optional env: KIT_REFERRER (URL sent with the form subscription).
// Without both required variables the endpoint answers 503 and never claims success.

const KIT_API_BASE = "https://api.kit.com/v4";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_NAME_LENGTH = 100;

export function validateSubscribeInput(body) {
  if (!body || typeof body !== "object") {
    return { ok: false, status: 400, error: "invalid_body" };
  }
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || email.length > MAX_EMAIL_LENGTH || !EMAIL_RE.test(email)) {
    return { ok: false, status: 400, error: "invalid_email" };
  }
  if (body.consent !== true) {
    return { ok: false, status: 400, error: "consent_required" };
  }
  const firstName = typeof body.first_name === "string" ? body.first_name.trim() : "";
  if (firstName.length > MAX_NAME_LENGTH) {
    return { ok: false, status: 400, error: "invalid_name" };
  }
  return { ok: true, value: { email, firstName: firstName || null } };
}

export function isKitConfigured(env) {
  return Boolean(env.KIT_API_KEY) && /^\d+$/.test(String(env.KIT_FORM_ID || ""));
}

function kitHeaders(apiKey) {
  return {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Kit-Api-Key": apiKey
  };
}

// Returns { ok: true } or { ok: false, status, error }.
export async function subscribeWithKit({ apiKey, formId, email, firstName, referrer, fetchImpl = fetch }) {
  const createPayload = { email_address: email };
  if (firstName) createPayload.first_name = firstName;

  let created;
  try {
    created = await fetchImpl(`${KIT_API_BASE}/subscribers`, {
      method: "POST",
      headers: kitHeaders(apiKey),
      body: JSON.stringify(createPayload)
    });
  } catch {
    return { ok: false, status: 502, error: "upstream_unavailable" };
  }
  // 200 = existing subscriber updated (upsert), 201 = created.
  if (created.status !== 200 && created.status !== 201) {
    if (created.status === 401) return { ok: false, status: 502, error: "upstream_auth_failed" };
    if (created.status === 422) return { ok: false, status: 400, error: "invalid_email" };
    return { ok: false, status: 502, error: "upstream_error" };
  }

  let subscriberId = null;
  try {
    const data = await created.json();
    subscriberId = data?.subscriber?.id ?? data?.id ?? null;
  } catch {
    subscriberId = null;
  }
  if (!Number.isInteger(subscriberId)) {
    return { ok: false, status: 502, error: "upstream_unexpected_response" };
  }

  let added;
  try {
    added = await fetchImpl(`${KIT_API_BASE}/forms/${formId}/subscribers/${subscriberId}`, {
      method: "POST",
      headers: kitHeaders(apiKey),
      body: JSON.stringify({ referrer })
    });
  } catch {
    return { ok: false, status: 502, error: "upstream_unavailable" };
  }
  // 200 = already on the form, 201 = added. 422 = form archived/restricted.
  if (added.status === 200 || added.status === 201) return { ok: true };
  if (added.status === 422) return { ok: false, status: 503, error: "form_not_accepting" };
  return { ok: false, status: 502, error: "upstream_error" };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  if (!isKitConfigured(process.env)) {
    return res.status(503).json({ error: "not_configured" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "invalid_body" });
    }
  }

  // Honeypot: real visitors leave "website" empty. Pretend success, call nothing.
  if (body && typeof body.website === "string" && body.website.trim() !== "") {
    return res.status(200).json({ ok: true });
  }

  const checked = validateSubscribeInput(body);
  if (!checked.ok) {
    return res.status(checked.status).json({ error: checked.error });
  }

  const result = await subscribeWithKit({
    apiKey: process.env.KIT_API_KEY,
    formId: process.env.KIT_FORM_ID,
    email: checked.value.email,
    firstName: checked.value.firstName,
    referrer: process.env.KIT_REFERRER || "https://benitezh.vercel.app/"
  });

  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  return res.status(200).json({ ok: true });
}
