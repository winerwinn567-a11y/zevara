const renderMarkdown = require("../article-markdown.js");
const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SITE_URL = (process.env.SITE_URL || "https://zevara-nine.vercel.app").replace(/\/+$/, "");

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, function(char) {
    return ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char];
  });
}
function removeDuplicateTitleHeading(content, title) {
  const lines = String(content || "").replace(/\r\n?/g, "\n").split("\n");
  const first = lines.findIndex(function(line) { return line.trim().length > 0; });
  if (first >= 0) {
    const heading = lines[first].trim().match(/^#\s+(.+)$/);
    if (heading && heading[1].trim().toLowerCase() === String(title || "").trim().toLowerCase()) lines.splice(first, 1);
  }
  return lines.join("\n").replace(/^\n+/, "");
}
function sendPage(res, status, title, description, body, meta = {}) {
  res.setHeader("content-type", "text/html; charset=utf-8");
  res.setHeader("cache-control", status === 200 ? "s-maxage=60, stale-while-revalidate=300" : "no-store");
  return res.status(status).send([
    "<!doctype html>",
    '<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    '<meta name="robots" content="' + (status === 200 ? "index,follow" : "noindex,follow") + '">',
    "<title>" + escapeHtml(title) + "</title>",
    '<meta name="description" content="' + escapeHtml(description) + '">',
    meta.canonical ? '<link rel="canonical" href="' + escapeHtml(meta.canonical) + '">' : '',
    '<meta property="og:type" content="' + (meta.image ? 'article' : 'website') + '"><meta property="og:title" content="' + escapeHtml(title) + '"><meta property="og:description" content="' + escapeHtml(description) + '">',
    meta.image ? '<meta property="og:image" content="' + escapeHtml(meta.image) + '">' : '',
    '<meta name="twitter:card" content="' + (meta.image ? 'summary_large_image' : 'summary') + '"><meta name="twitter:title" content="' + escapeHtml(title) + '"><meta name="twitter:description" content="' + escapeHtml(description) + '">',
    meta.image ? '<meta name="twitter:image" content="' + escapeHtml(meta.image) + '">' : '',
    '<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap">',
    '<style>*{box-sizing:border-box}body{margin:0;background:#f8fafc;color:#0f172a;font:16px/1.65 Inter,system-ui,sans-serif}.top{background:#fff;border-bottom:1px solid #e2e8f0}.top-inner{max-width:1120px;margin:auto;padding:18px 24px;display:flex;justify-content:space-between;align-items:center}.brand{font-weight:800;font-size:21px;color:#0f172a;text-decoration:none;letter-spacing:-.04em}.brand span{color:#2563eb}.top a.back{color:#2563eb;text-decoration:none;font-weight:600;font-size:14px}.wrap{max-width:860px;margin:48px auto;padding:0 24px 80px}.crumb{font-size:13px;color:#64748b;margin-bottom:18px}.crumb a{color:#2563eb;text-decoration:none}.eyebrow{color:#2563eb;text-transform:uppercase;font-size:12px;font-weight:800;letter-spacing:.12em}.article h1{font-size:clamp(34px,6vw,54px);line-height:1.08;letter-spacing:-.045em;margin:12px 0 16px}.meta{color:#64748b;font-size:13px;margin-bottom:24px}.hero{width:100%;max-height:440px;object-fit:cover;border-radius:18px;margin:26px 0}.content{font-size:17px;line-height:1.8;overflow-wrap:anywhere}.content h1{font-size:34px;margin:34px 0 12px}.content h2{font-size:28px;line-height:1.2;margin:38px 0 14px;letter-spacing:-.025em}.content h3{font-size:21px;margin:28px 0 10px}.content p{margin:0 0 18px}.content ul,.content ol{padding-left:26px;margin:0 0 22px}.content li{padding-left:4px;margin:6px 0}.content a{color:#2563eb;text-decoration:underline;text-underline-offset:3px}.image-credit{font-size:12px;color:#64748b;margin:-14px 0 24px}.image-credit a{color:#2563eb;text-decoration:underline}.content table{display:block;width:100%;overflow-x:auto;border-collapse:collapse;margin:24px 0;font-size:14px}.content th,.content td{padding:11px 13px;border:1px solid #e2e8f0;text-align:left;vertical-align:top}.content th{background:#f1f5f9;font-weight:700}.content blockquote{margin:22px 0;padding:14px 20px;border-left:3px solid #2563eb;background:#eff6ff;color:#334155}.content hr{border:0;border-top:1px solid #e2e8f0;margin:32px 0}.disclosure{margin-top:34px;padding:16px 18px;background:#eff6ff;border:1px solid #dbeafe;border-radius:12px;font-size:13px;color:#334155}.footer{border-top:1px solid #e2e8f0;padding-top:24px;margin-top:48px;color:#64748b;font-size:13px}.footer a{color:#2563eb;text-decoration:none}@media(max-width:600px){.wrap{margin:28px auto;padding:0 18px 56px}.content{font-size:16px}.top-inner{padding:15px 18px}}</style>',
    "</head><body>",
    '<header class="top"><div class="top-inner"><a class="brand" href="/">Z<span>e</span>vara</a><a class="back" href="/#articles">All articles</a></div></header>',
    '<main class="wrap">' + body + '<footer class="footer">Research-led software guides from Zevara. <a href="/#disclosure">Affiliate disclosure</a> · <a href="/#about">About Zevara</a></footer></main>',
    "</body></html>"
  ].join("\n"));
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendPage(res, 405, "Method not allowed | Zevara", "This page only supports GET requests.", "<h1>Method not allowed</h1>");
  }
  const slug = String(req.query?.slug || "").trim().toLowerCase();
  if (!/^[a-z0-9-]{1,180}$/.test(slug)) {
    return sendPage(res, 400, "Invalid article address | Zevara", "The requested article address is not valid.", "<h1>Invalid article address</h1>");
  }
  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return sendPage(res, 503, "Articles temporarily unavailable | Zevara", "Article storage is not configured at the moment.", "<h1>Articles are temporarily unavailable</h1><p>Please try again shortly.</p>");
  }

  const url = new URL("/rest/v1/articles", SUPABASE_URL);
  url.searchParams.set("select", "slug,title,excerpt,category,image_url,published_at,affiliate_disclosure,seo_title,seo_description,content,metadata");
  url.searchParams.set("status", "eq.published");
  url.searchParams.set("slug", "eq." + slug);
  url.searchParams.set("limit", "1");

  try {
    const response = await fetch(url.toString(), {
      headers: { apikey: PUBLIC_KEY, Authorization: "Bearer " + PUBLIC_KEY, Accept: "application/json" }
    });
    if (!response.ok) return sendPage(res, 502, "Article temporarily unavailable | Zevara", "We could not retrieve this article right now.", "<h1>Article temporarily unavailable</h1><p>Please try again shortly.</p>");
    const rows = await response.json();
    const article = Array.isArray(rows) ? rows[0] : null;
    if (!article) return sendPage(res, 404, "Article not found | Zevara", "This article has not been published or is no longer available.", '<h1>Article not found</h1><p>This article has not been published or is no longer available.</p><p><a href="/#articles">Browse Zevara articles</a></p>');

    const title = article.seo_title || (article.title + " | Zevara");
    const description = article.seo_description || article.excerpt || "An evidence-based software guide from Zevara.";
    const canonical = SITE_URL + "/articles/" + encodeURIComponent(article.slug);
    const image = typeof article.image_url === "string" && /^https:\/\//i.test(article.image_url) ? article.image_url : "";
    const jsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: description,
      datePublished: article.published_at,
      mainEntityOfPage: canonical,
      image: image ? [image] : undefined,
      author: { "@type": "Organization", name: "Zevara Editorial" },
      publisher: { "@type": "Organization", name: "Zevara", url: SITE_URL }
    }).replace(/</g, "\\u003c");
    const imageSource = typeof article.metadata?.image_source_page === "string" && /^https:\/\//i.test(article.metadata.image_source_page) ? article.metadata.image_source_page : "";
    const hero = image ? '<figure><img class="hero" src="' + escapeHtml(image) + '" alt="' + escapeHtml(article.title) + '" loading="eager">' +
      (imageSource ? '<figcaption class="image-credit">Image source: <a href="' + escapeHtml(imageSource) + '" target="_blank" rel="noopener noreferrer">official product page</a></figcaption>' : '') + '</figure>' : "";
    const disclosure = article.affiliate_disclosure
      ? '<aside class="disclosure">This article may contain affiliate links. If you choose to buy through one of them, Zevara may earn a commission at no additional cost to you. Affiliate relationships do not determine editorial conclusions.</aside>'
      : "";
    const body = '<article class="article"><div class="crumb"><a href="/">Home</a> / <a href="/#articles">Articles</a> / ' + escapeHtml(article.category || "Guide") + '</div>' +
      '<div class="eyebrow">' + escapeHtml(article.category || "Guide") + '</div><h1>' + escapeHtml(article.title) + '</h1>' +
      '<div class="meta">Updated ' + escapeHtml(article.published_at ? new Date(article.published_at).toLocaleDateString("en-US", {year:"numeric",month:"long",day:"numeric"}) : "recently") + ' · Zevara Editorial</div>' +
      hero + '<div class="content">' + renderMarkdown(removeDuplicateTitleHeading(article.content || "", article.title)) + '</div>' + disclosure + '</article>' +
      '<script type="application/ld+json">' + jsonLd + '</script>';
    res.setHeader("link", '<' + canonical + '>; rel="canonical"');
    res.setHeader("x-robots-tag", "index, follow");
    return sendPage(res, 200, title, description, body, { canonical: canonical, image: image });
  } catch {
    return sendPage(res, 502, "Article temporarily unavailable | Zevara", "We could not retrieve this article right now.", "<h1>Article temporarily unavailable</h1><p>Please try again shortly.</p>");
  }
};
