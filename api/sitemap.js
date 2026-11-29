const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const { buildSitemap } = require("../sitemap-utils.cjs");

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).send("Method not allowed");
  }

  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return res.status(503).send("Sitemap source is not configured.");
  }

  const url = new URL("/rest/v1/articles", SUPABASE_URL);
  url.searchParams.set("select", "slug,published_at");
  url.searchParams.set("status", "eq.published");
  url.searchParams.set("order", "published_at.desc");
  url.searchParams.set("limit", "1000");

  try {
    const response = await fetch(url.toString(), {
      headers: {
        apikey: PUBLIC_KEY,
        Authorization: "Bearer " + PUBLIC_KEY,
        Accept: "application/json"
      }
    });
    if (!response.ok) {
      return res.status(502).send("Could not load published article URLs.");
    }

    const rows = await response.json();
    const xml = buildSitemap(Array.isArray(rows) ? rows : []);
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");
    return res.status(200).send(xml);
  } catch {
    return res.status(502).send("Sitemap is temporarily unavailable.");
  }
}
