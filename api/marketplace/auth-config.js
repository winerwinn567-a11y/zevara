const STAGE = process.env.MARKETPLACE_STAGE;
const SUPABASE_URL = process.env.MARKETPLACE_SUPABASE_URL;
const PUBLISHABLE_KEY = process.env.MARKETPLACE_PUBLISHABLE_KEY;
const PRODUCTION_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;

function send(res, status, body) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  return res.status(status).json(body);
}

function safeStagingUrl(value) {
  try {
    const url = new URL(value);
    const allowedHost = url.hostname === "localhost" || url.hostname === "127.0.0.1" ||
      url.hostname.endsWith(".supabase.co");
    const allowedProtocol = url.protocol === "https:" ||
      ((url.hostname === "localhost" || url.hostname === "127.0.0.1") && url.protocol === "http:");
    return allowedHost && allowedProtocol && !url.username && !url.password &&
      !url.search && !url.hash ? url.origin : null;
  } catch {
    return null;
  }
}

export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Method not allowed." });
  }

  // Never fall back to the production Supabase environment variables.
  // Marketplace auth is opt-in and must use dedicated staging credentials.
  if (STAGE !== "staging" || !SUPABASE_URL || !PUBLISHABLE_KEY) {
    return send(res, 404, { error: "Marketplace staging authentication is not enabled." });
  }

  const url = safeStagingUrl(SUPABASE_URL);
  let looksPublic = PUBLISHABLE_KEY.startsWith("sb_publishable_");
  if (PUBLISHABLE_KEY.startsWith("eyJ")) {
    try {
      const claims = JSON.parse(Buffer.from(PUBLISHABLE_KEY.split(".")[1], "base64url").toString("utf8"));
      looksPublic = claims.role === "anon";
    } catch {
      looksPublic = false;
    }
  }
  const looksSecret = PUBLISHABLE_KEY.startsWith("sb_secret_") ||
    PUBLISHABLE_KEY.startsWith("service_role");
  const productionOrigin = safeStagingUrl(PRODUCTION_URL);
  if (!url || !looksPublic || looksSecret || (productionOrigin && url === productionOrigin)) {
    return send(res, 503, { error: "Marketplace staging authentication is misconfigured." });
  }

  return send(res, 200, {
    environment: "staging",
    supabaseUrl: url,
    publishableKey: PUBLISHABLE_KEY
  });
}
