const USE_STAGING = process.env.MARKETPLACE_STAGE === "staging";
const SUPABASE_URL = USE_STAGING
  ? process.env.MARKETPLACE_SUPABASE_URL
  : process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = USE_STAGING
  ? process.env.MARKETPLACE_PUBLISHABLE_KEY
  : process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function send(res, status, body) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  return res.status(status).json(body);
}
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "Method not allowed." });
  }
  if (!SUPABASE_URL || !PUBLIC_KEY) return send(res, 503, { error: "Product submission is not configured." });
  const authorization = req.headers.authorization;
  if (typeof authorization !== "string" || !/^Bearer\s+\S+$/i.test(authorization)) {
    return send(res, 401, { error: "Sign in is required." });
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = null; }
  }
  const id = typeof body?.product_id === "string" ? body.product_id.trim() : "";
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return send(res, 400, { error: "A valid product ID is required." });
  }
  try {
    const authResponse = await fetch(new URL("/auth/v1/user", SUPABASE_URL), {
      headers: { apikey: PUBLIC_KEY, Authorization: authorization, Accept: "application/json" }
    });
    if (!authResponse.ok) return send(res, 401, { error: "Your session is invalid or expired." });
    const user = await authResponse.json();
    if (!user?.id) return send(res, 401, { error: "A valid account is required." });
    const url = new URL("/rest/v1/marketplace_products", SUPABASE_URL);
    url.searchParams.set("id", "eq." + id);
    url.searchParams.set("moderation_status", "in.(draft,rejected)");
    url.searchParams.set("select", "id,slug,title,moderation_status,is_active");
    const response = await fetch(url, {
      method: "PATCH",
      headers: {
        apikey: PUBLIC_KEY, Authorization: authorization, "Content-Type": "application/json",
        Prefer: "return=representation"
      },
      body: JSON.stringify({ moderation_status: "pending_review" })
    });
    if (!response.ok) return send(res, 400, { error: "The product could not be submitted. Only your own eligible draft can be submitted." });
    const rows = await response.json();
    const product = Array.isArray(rows) ? rows[0] : null;
    if (!product) return send(res, 404, { error: "No eligible draft was found for this account." });
    return send(res, 200, { success: true, product });
  } catch {
    return send(res, 502, { error: "Product submission service is temporarily unavailable." });
  }
}
