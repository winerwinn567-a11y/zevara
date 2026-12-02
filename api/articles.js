const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const WEBHOOK_SECRET = process.env.ARTICLE_WEBHOOK_SECRET;
const SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

const SITE_URL = "https://zevara-nine.vercel.app";
const LIST_FIELDS = "slug,title,excerpt,category,image_url,image_alt,image_rights_status,published_at,affiliate_disclosure,seo_title,seo_description";
const DETAIL_FIELDS = LIST_FIELDS + ",content,image_source_url,image_license,image_attribution";

function cleanString(value, maxLength) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function safeHttpsUrl(value, maxLength = 2000) {
  const raw = cleanString(value, maxLength);
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.username || url.password) return "";
    return url.href;
  } catch { return ""; }
}

function normalizeArticle(body) {
  const status = body?.status === "published" ? "published" : "draft";
  const title = cleanString(body?.title, 240);
  const content = cleanString(body?.content, 500000);
  const slug = cleanString(body?.slug, 180).toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-|-$/g, "");
  if (!title || !content || !slug) return null;

  const metadata = body?.metadata && typeof body.metadata === "object" && !Array.isArray(body.metadata)
    ? body.metadata
    : {};
  const affiliateLinks = Array.isArray(metadata.affiliate_links) ? metadata.affiliate_links : [];
  const hasKnownAffiliateUrl = /https:\/\/(?:try\.activecampaign\.com|try\.getresponsetoday\.com)(?:[/?#]|$)|https:\/\/[^\s)"<>]*(?:[?&](?:sa|aff|aff_id|affiliate|affiliate_id|partner_id|irclickid|clickid|via)=|[?&]utm_medium=(?:affiliate|partner)(?:[&#]|$)|\/(?:affiliate|partner|referral)(?:\/|[?#]|$))/i.test(content);
  const affiliateDisclosure = Boolean(body?.affiliate_disclosure || affiliateLinks.length > 0 || hasKnownAffiliateUrl);
  const requestedImageStatus = ["original", "licensed", "vendor-permitted", "public-domain"].includes(body?.image_rights_status) ? body.image_rights_status : "unverified";
  const imageSourceUrl = safeHttpsUrl(body?.image_source_url, 2000) || null;
  const imageLicense = cleanString(body?.image_license, 240) || null;
  const imageRightsStatus = requestedImageStatus === "original" || (requestedImageStatus !== "unverified" && imageSourceUrl && imageLicense) ? requestedImageStatus : "unverified";

  return {
    slug,
    title,
    content,
    excerpt: cleanString(body?.excerpt, 500) || null,
    category: cleanString(body?.category, 100) || "Guide",
    image_url: safeHttpsUrl(body?.image_url, 2000) || null,
    image_alt: cleanString(body?.image_alt, 240) || null,
    image_source_url: imageSourceUrl,
    image_license: imageLicense,
    image_attribution: cleanString(body?.image_attribution, 300) || null,
    image_rights_status: imageRightsStatus,
    published_at: status === "published" ? (body?.published_at || new Date().toISOString()) : null,
    status,
    seo_title: cleanString(body?.seo_title, 240) || null,
    seo_description: cleanString(body?.seo_description, 500) || null,
    seo_keywords: cleanString(body?.seo_keywords, 1000) || null,
    source_url: cleanString(body?.source_url, 2000) || null,
    affiliate_disclosure: affiliateDisclosure,
    tool_name: cleanString(body?.tool_name, 160) || null,
    article_type: cleanString(body?.article_type, 100) || null,
    notes: cleanString(body?.notes, 5000) || null,
    metadata: {
      ...metadata,
      source: "make",
      source_id: cleanString(body?.source_id, 240) || metadata.source_id || null
    }
  };
}

function sendJson(res, status, payload) {
  res.setHeader("content-type", "application/json; charset=utf-8");
  res.setHeader("cache-control", "s-maxage=60, stale-while-revalidate=300");
  return res.status(status).json(payload);
}

export default async function handler(req, res) {
  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return sendJson(res, 503, { error: "Article storage is not configured." });
  }

  if (req.method === "GET") {
    const slug = cleanString(req.query?.slug, 180);
    const url = new URL("/rest/v1/articles", SUPABASE_URL);
    url.searchParams.set("select", slug ? DETAIL_FIELDS : LIST_FIELDS);
    url.searchParams.set("status", "eq.published");
    url.searchParams.set("order", "published_at.desc");
    url.searchParams.set("limit", slug ? "1" : "200");
    if (slug) url.searchParams.set("slug", "eq." + slug);

    try {
      const response = await fetch(url.toString(), {
        headers: {
          apikey: PUBLIC_KEY,
          Authorization: "Bearer " + PUBLIC_KEY,
          Accept: "application/json"
        }
      });
      const rows = await response.json();
      if (!response.ok) return sendJson(res, response.status, { error: "Could not load published articles." });
      const clearedStatuses = new Set(["original", "licensed", "vendor-permitted", "public-domain"]);
      return sendJson(res, 200, { articles: Array.isArray(rows) ? rows.map((row) => { const imageCleared = clearedStatuses.has(row?.image_rights_status) && Boolean(safeHttpsUrl(row?.image_url)); return { ...row, image_url: imageCleared ? safeHttpsUrl(row.image_url) : (SITE_URL + "/api/article-cover?slug=" + encodeURIComponent(row.slug)), image_alt: imageCleared ? (row.image_alt || row.title) : ("Original BENITEZH cover illustration for " + row.title) }; }) : [] });
    } catch {
      return sendJson(res, 502, { error: "Article storage is temporarily unavailable." });
    }
  }

  if (req.method === "POST") {
    const supplied = req.headers["x-article-webhook-secret"];
    if (!WEBHOOK_SECRET || typeof supplied !== "string" || supplied !== WEBHOOK_SECRET) {
      return sendJson(res, 401, { error: "Unauthorized article publisher." });
    }

    if (!SERVICE_ROLE_KEY) {
      return sendJson(res, 503, { error: "Private article publishing is not configured." });
    }

    let body = req.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch { body = null; }
    }
    const article = normalizeArticle(body || {});
    if (!article) return sendJson(res, 400, { error: "A valid title, slug and article content are required." });

    const url = new URL("/rest/v1/articles", SUPABASE_URL);
    url.searchParams.set("select", "id,slug,title,status,published_at");
    try {
      const response = await fetch(url.toString(), {
        method: "POST",
        headers: {
          apikey: SERVICE_ROLE_KEY,
          Authorization: "Bearer " + SERVICE_ROLE_KEY,
          "Content-Type": "application/json",
          Prefer: "return=representation"
        },
        body: JSON.stringify(article)
      });
      const result = await response.json();
      if (!response.ok) {
        const status = response.status === 409 ? 409 : response.status;
        return sendJson(res, status, { error: status === 409 ? "An article with this slug already exists." : "Article could not be saved." });
      }
      return sendJson(res, 201, { success: true, article: Array.isArray(result) ? result[0] : result });
    } catch {
      return sendJson(res, 502, { error: "Article storage is temporarily unavailable." });
    }
  }

  res.setHeader("Allow", "GET, POST");
  return sendJson(res, 405, { error: "Method not allowed." });
}
