const USE_STAGING = process.env.MARKETPLACE_STAGE === "staging";
const SUPABASE_URL = USE_STAGING
  ? process.env.MARKETPLACE_SUPABASE_URL
  : process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = USE_STAGING
  ? process.env.MARKETPLACE_PUBLISHABLE_KEY
  : process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const TYPES = ["software", "license", "ebook", "template", "spreadsheet", "design_asset", "plugin", "course", "other_digital"];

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
function parseBody(body) {
  if (typeof body === "string") {
    try { return JSON.parse(body); } catch { return null; }
  }
  return body && typeof body === "object" && !Array.isArray(body) ? body : null;
}
function httpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}
async function getUser(authorization) {
  const response = await fetch(new URL("/auth/v1/user", SUPABASE_URL), {
    headers: { apikey: PUBLIC_KEY, Authorization: authorization, Accept: "application/json" }
  });
  if (!response.ok) return null;
  const user = await response.json();
  return user?.id ? user : null;
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Method not allowed." });
  }
  if (!SUPABASE_URL || !PUBLIC_KEY) return send(res, 503, { error: "Seller products are not configured." });
  const authorization = req.headers.authorization;
  if (typeof authorization !== "string" || !/^Bearer\s+\S+$/i.test(authorization)) {
    return send(res, 401, { error: "Sign in is required." });
  }

  try {
    const user = await getUser(authorization);
    if (!user) return send(res, 401, { error: "Your session is invalid or expired." });
    const sellerUrl = new URL("/rest/v1/marketplace_sellers", SUPABASE_URL);
    sellerUrl.searchParams.set("select", "id,verification_status");
    sellerUrl.searchParams.set("owner_user_id", "eq." + user.id);
    sellerUrl.searchParams.set("limit", "1");
    const sellerResponse = await fetch(sellerUrl, {
      headers: { apikey: PUBLIC_KEY, Authorization: authorization, Accept: "application/json" }
    });
    if (!sellerResponse.ok) return send(res, 502, { error: "Seller profile is temporarily unavailable." });
    const sellers = await sellerResponse.json();
    const sellerProfile = Array.isArray(sellers) ? sellers[0] : null;
    if (!sellerProfile) return send(res, 403, { error: "Complete a seller application first." });

    if (req.method === "GET") {
      const productsUrl = new URL("/rest/v1/marketplace_products", SUPABASE_URL);
      productsUrl.searchParams.set("select", "id,slug,title,description,product_type,category,official_website_url,price_minor,currency,license_summary,delivery_method,support_contact,refund_policy,moderation_status,is_active,created_at,updated_at");
      productsUrl.searchParams.set("seller_id", "eq." + sellerProfile.id);
      productsUrl.searchParams.set("order", "created_at.desc");
      productsUrl.searchParams.set("limit", "100");
      const response = await fetch(productsUrl, {
        headers: { apikey: PUBLIC_KEY, Authorization: authorization, Accept: "application/json" }
      });
      if (!response.ok) return send(res, 502, { error: "Your listings are temporarily unavailable." });
      const products = await response.json();
      return send(res, 200, { products: Array.isArray(products) ? products : [] });
    }

    if (sellerProfile.verification_status !== "verified") {
      return send(res, 403, { error: "Seller verification is required before creating a listing." });
    }
    const body = parseBody(req.body);
    if (!body) return send(res, 400, { error: "A valid product listing is required." });
    const slug = clean(body.slug, 180).toLowerCase();
    const title = clean(body.title, 180);
    const description = clean(body.description, 20000);
    const productType = clean(body.product_type, 40);
    const category = clean(body.category, 80);
    const officialWebsite = httpsUrl(clean(body.official_website_url, 2000));
    const priceMinor = body.price_minor;
    const currency = clean(body.currency, 3).toUpperCase();
    const licenseSummary = clean(body.license_summary, 3000);
    const deliveryMethod = clean(body.delivery_method, 40);
    const supportContact = clean(body.support_contact, 254);
    const refundPolicy = clean(body.refund_policy, 5000);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || title.length < 3 || description.length < 20 ||
        !TYPES.includes(productType) || category.length < 2 || !officialWebsite ||
        !Number.isSafeInteger(priceMinor) || priceMinor < 0 || !/^[A-Z]{3}$/.test(currency) ||
        licenseSummary.length < 10 || !["vendor_external", "secure_download", "account_activation", "other"].includes(deliveryMethod) ||
        !supportContact || refundPolicy.length < 20 || body.rights_attested !== true) {
      return send(res, 400, { error: "Check the required listing details, official HTTPS website, license, refund policy, and rights confirmation." });
    }

    const insertUrl = new URL("/rest/v1/marketplace_products", SUPABASE_URL);
    insertUrl.searchParams.set("select", "id,slug,title,official_website_url,moderation_status,is_active,created_at");
    const response = await fetch(insertUrl, {
      method: "POST",
      headers: {
        apikey: PUBLIC_KEY, Authorization: authorization, "Content-Type": "application/json",
        Prefer: "return=representation"
      },
      body: JSON.stringify({
        seller_id: sellerProfile.id, slug, title, description, product_type: productType,
        category, official_website_url: officialWebsite, price_minor: priceMinor, currency,
        license_summary: licenseSummary, delivery_method: deliveryMethod,
        support_contact: supportContact, refund_policy: refundPolicy,
        rights_attested: true, moderation_status: "draft", is_active: false
      })
    });
    if (response.status === 409) return send(res, 409, { error: "That product URL or slug is already listed." });
    if (!response.ok) return send(res, 400, { error: "The draft could not be saved. Check the listing details and try again." });
    const rows = await response.json();
    const product = Array.isArray(rows) ? rows[0] : null;
    if (!product) return send(res, 502, { error: "The draft result could not be confirmed." });
    return send(res, 201, { success: true, product });
  } catch {
    return send(res, 502, { error: "Seller product service is temporarily unavailable." });
  }
}
