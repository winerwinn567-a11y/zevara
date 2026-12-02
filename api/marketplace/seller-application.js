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
function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function validHttps(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Method not allowed." });
  }
  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return send(res, 503, { error: "Seller applications are not configured." });
  }

  const authorization = req.headers.authorization;
  if (typeof authorization !== "string" || !/^Bearer\s+\\S+$/i.test(authorization)) {
    return send(res, 401, { error: "Sign in is required to access seller applications." });
  }

  try {
    const authResponse = await fetch(new URL("/auth/v1/user", SUPABASE_URL), {
      headers: { apikey: PUBLIC_KEY, Authorization: authorization, Accept: "application/json" }
    });
    if (!authResponse.ok) return send(res, 401, { error: "Your session is invalid or expired." });
    const user = await authResponse.json();
    if (!user?.id) return send(res, 401, { error: "A valid account is required." });

    if (req.method === "GET") {
      const profileUrl = new URL("/rest/v1/marketplace_sellers", SUPABASE_URL);
      profileUrl.searchParams.set("select", "id,seller_type,display_name,country_code,verification_status,created_at");
      profileUrl.searchParams.set("owner_user_id", "eq." + user.id);
      profileUrl.searchParams.set("limit", "1");
      const profileResponse = await fetch(profileUrl, {
        headers: { apikey: PUBLIC_KEY, Authorization: authorization, Accept: "application/json" }
      });
      if (!profileResponse.ok) return send(res, 502, { error: "Your seller profile is temporarily unavailable." });
      const rows = await profileResponse.json();
      const application = Array.isArray(rows) ? rows[0] : null;
      if (!application) return send(res, 404, { error: "No seller application exists for this account." });
      return send(res, 200, { application });
    }

    let body = req.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch { body = null; }
    }
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return send(res, 400, { error: "A valid application is required." });
    }

    const sellerType = clean(body.seller_type, 40);
    const displayName = clean(body.display_name, 120);
    const legalName = clean(body.legal_name, 180);
    const countryCode = clean(body.country_code, 2).toUpperCase();
    const contactEmail = clean(body.contact_email, 254).toLowerCase();
    const websiteUrl = body.website_url ? validHttps(clean(body.website_url, 2000)) : null;
    const rightsAccepted = body.rights_attestation === true;
    const termsAccepted = body.terms_accepted === true;

    if (!["software_company", "authorized_vendor", "independent_creator"].includes(sellerType)) {
      return send(res, 400, { error: "Choose a supported seller type." });
    }
    if (displayName.length < 2 || !/^[A-Z]{2}$/.test(countryCode)) {
      return send(res, 400, { error: "A display name and valid two-letter country code are required." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      return send(res, 400, { error: "Enter a valid contact email." });
    }
    if (body.website_url && !websiteUrl) {
      return send(res, 400, { error: "Website must be a valid HTTPS address." });
    }
    if (!rightsAccepted || !termsAccepted) {
      return send(res, 400, { error: "Rights attestation and seller terms acceptance are required." });
    }

    const insertUrl = new URL("/rest/v1/marketplace_sellers", SUPABASE_URL);
    insertUrl.searchParams.set("select", "id,seller_type,display_name,country_code,verification_status,created_at");
    const insertResponse = await fetch(insertUrl, {
      method: "POST",
      headers: {
        apikey: PUBLIC_KEY, Authorization: authorization, "Content-Type": "application/json",
        Prefer: "return=representation"
      },
      body: JSON.stringify({
        owner_user_id: user.id, seller_type: sellerType, display_name: displayName,
        legal_name: legalName || null, country_code: countryCode, contact_email: contactEmail,
        website_url: websiteUrl, rights_attestation_at: new Date().toISOString(),
        terms_accepted_at: new Date().toISOString()
      })
    });
    if (insertResponse.status === 409) {
      return send(res, 409, { error: "A seller application already exists for this account." });
    }
    if (!insertResponse.ok) {
      return send(res, 400, { error: "The application could not be saved. Check whether a seller application already exists." });
    }
    const rows = await insertResponse.json();
    const application = Array.isArray(rows) ? rows[0] : null;
    if (!application) return send(res, 502, { error: "The application result could not be confirmed." });
    return send(res, 201, { success: true, application });
  } catch {
    return send(res, 502, { error: "Seller application service is temporarily unavailable." });
  }
}
