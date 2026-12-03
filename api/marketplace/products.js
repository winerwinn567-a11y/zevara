const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function send(res, status, body) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", status === 200 ? "public, s-maxage=60, stale-while-revalidate=300" : "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.status(status).json(body);
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return send(res, 405, { error: "Method not allowed." });
  }
  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return send(res, 503, { error: "Marketplace catalog is not configured." });
  }

  const url = new URL("/rest/v1/marketplace_products", SUPABASE_URL);
  url.searchParams.set("select", "id,slug,title,description,product_type,category,official_website_url,price_minor,currency,license_summary,delivery_method,support_contact,refund_policy,seller_id,created_at");
  url.searchParams.set("moderation_status", "eq.approved");
  url.searchParams.set("is_active", "eq.true");
  url.searchParams.set("order", "created_at.desc");
  url.searchParams.set("limit", "100");

  try {
    const response = await fetch(url, {
      headers: { apikey: PUBLIC_KEY, Authorization: "Bearer " + PUBLIC_KEY, Accept: "application/json" }
    });
    if (!response.ok) return send(res, 502, { error: "Marketplace listings are temporarily unavailable." });
    const products = await response.json();
    const sellerIds = [...new Set((Array.isArray(products) ? products : []).map(item => item.seller_id).filter(Boolean))];
    let sellers = [];
    if (sellerIds.length) {
      const sellerUrl = new URL("/rest/v1/marketplace_public_sellers", SUPABASE_URL);
      sellerUrl.searchParams.set("select", "id,display_name,seller_type,country_code");
      sellerUrl.searchParams.set("id", "in.(" + sellerIds.join(",") + ")");
      const sellerResponse = await fetch(sellerUrl, {
        headers: { apikey: PUBLIC_KEY, Authorization: "Bearer " + PUBLIC_KEY, Accept: "application/json" }
      });
      if (!sellerResponse.ok) return send(res, 502, { error: "Seller information is temporarily unavailable." });
      sellers = await sellerResponse.json();
    }
    const byId = new Map((Array.isArray(sellers) ? sellers : []).map(seller => [seller.id, seller]));
    const visible = (Array.isArray(products) ? products : [])
      .filter(product => byId.has(product.seller_id))
      .map(product => ({ ...product, seller: byId.get(product.seller_id) }));
    return send(res, 200, { products: visible, count: visible.length });
  } catch {
    return send(res, 502, { error: "Marketplace catalog is temporarily unavailable." });
  }
}
