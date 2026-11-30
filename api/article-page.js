const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const renderMarkdown = require("../markdown-renderer.js");
const { parseSourceUrls, hasInlineSourcesHeading } = require("../lib/article-sources.js");

const SITE_URL = "https://zevara-nine.vercel.app";

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function safeImageUrl(value) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

function sendHtml(res, status, html) {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.status(status).send(html);
}

function renderArticlePage(article) {
  const slug = encodeURIComponent(article.slug);
  const canonical = SITE_URL + "/article/" + slug;
  const title = article.seo_title || article.title + " | BENITEZH";
  const description = String(article.seo_description || article.excerpt || article.title).slice(0, 300);
  const imageRightsStatus = String(article.image_rights_status || "unverified");
  const imageSourceUrl = safeImageUrl(article.image_source_url);
  const imageRightsCleared = imageRightsStatus === "original" || (["licensed", "vendor-permitted", "public-domain"].includes(imageRightsStatus) && Boolean(imageSourceUrl && article.image_license));
  const articleImage = imageRightsCleared ? safeImageUrl(article.image_url) : "";
  const image = articleImage || (SITE_URL + "/api/article-cover?slug=" + encodeURIComponent(article.slug));
  const imageAlt = articleImage ? (article.image_alt || article.title) : ("Original BENITEZH cover illustration for " + article.title);
  const socialImage = articleImage && !/\.svg(?:$|[?#])/i.test(articleImage) ? articleImage : (SITE_URL + "/og-image.png");
  const publishedAt = article.published_at && !Number.isNaN(Date.parse(article.published_at))
    ? new Date(article.published_at).toISOString()
    : "";
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description,
    image: socialImage ? [socialImage] : undefined,
    datePublished: publishedAt || undefined,
    mainEntityOfPage: canonical,
    author: { "@type": "Organization", name: "BENITEZH" },
    publisher: { "@type": "Organization", name: "BENITEZH" }
  };
  const schemaJson = JSON.stringify(articleSchema).replace(/</g, "\\u003c");
  const affiliateLinks = Array.isArray(article.metadata?.affiliate_links) ? article.metadata.affiliate_links : [];
  const hasKnownAffiliateUrl = /https:\/\/(?:try\.activecampaign\.com|try\.getresponsetoday\.com)(?:[/?#]|$)|https:\/\/[^\s)"<>]*(?:[?&](?:sa|aff|aff_id|affiliate|affiliate_id|partner_id|irclickid|clickid|via)=|[?&]utm_medium=(?:affiliate|partner)(?:[&#]|$)|\/(?:affiliate|partner|referral)(?:\/|[?#]|$))/i.test(String(article.content || ""));
  const hasAffiliateDisclosure = Boolean(article.affiliate_disclosure || affiliateLinks.length > 0 || hasKnownAffiliateUrl);
  const sourceUrls = parseSourceUrls(article.source_url);
  const hasInlineSources = hasInlineSourcesHeading(article.content);
  const sourcesMarkup = !hasInlineSources && sourceUrls.length
    ? '<aside class="sources"><h2>Sources and further reading</h2><ul>' + sourceUrls.map((source) => {
        const url = new URL(source);
        return '<li><a href="' + escapeHtml(source) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(url.hostname.replace(/^www\\./, "")) + '</a></li>';
      }).join("") + '</ul><p>Source links are provided for readers to verify vendor information. Prices and plan details may change.</p></aside>'
    : "";
  const body = renderMarkdown(article.content, { affiliateUrls: affiliateLinks });
  const disclosure = hasAffiliateDisclosure
    ? '<aside class="disclosure" role="note" aria-label="Advertising and affiliate disclosure">Advertising / Affiliate disclosure: This article contains commercial links marked [Ad]. BENITEZH may receive a commission if you complete a qualifying action, at no additional cost to you. This does not affect our editorial assessments.</aside>'
    : "";
  const imageCreditParts = [];
  if (article.image_attribution) imageCreditParts.push(escapeHtml(article.image_attribution));
  if (article.image_license) imageCreditParts.push("License: " + escapeHtml(article.image_license));
  if (imageSourceUrl) imageCreditParts.push('<a href="' + escapeHtml(imageSourceUrl) + '" target="_blank" rel="noopener noreferrer">Image source</a>');
  const imageCaption = articleImage
    ? (imageCreditParts.length ? imageCreditParts.join(" · ") : "Editorial image")
    : "Original BENITEZH cover illustration";
  const imageMarkup = image
    ? '<figure class="hero-figure"><img class="hero-image" src="' + escapeHtml(image) + '" alt="' + escapeHtml(imageAlt) + '" loading="eager"><figcaption class="image-credit">' + imageCaption + '</figcaption></figure>'
    : "";
  const dateMarkup = publishedAt
    ? '<time datetime="' + escapeHtml(publishedAt) + '">' + escapeHtml(new Date(publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })) + '</time>'
    : "";
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(title) + '</title>' +
    '<meta name="description" content="' + escapeHtml(description) + '">' +
    '<meta name="robots" content="index,follow,max-image-preview:large">' +
    '<link rel="canonical" href="' + escapeHtml(canonical) + '">' +
    '<meta property="og:type" content="article"><meta property="og:title" content="' + escapeHtml(title) + '">' +
    '<meta property="og:description" content="' + escapeHtml(description) + '">' +
    '<meta property="og:url" content="' + escapeHtml(canonical) + '">' +
    (image ? '<meta property="og:image" content="' + escapeHtml(socialImage) + '">' : "") +
    '<meta name="twitter:card" content="' + (image ? "summary_large_image" : "summary") + '">' +
    '<meta name="twitter:title" content="' + escapeHtml(title) + '">' +
    '<meta name="twitter:description" content="' + escapeHtml(description) + '">' +
    (socialImage ? '<meta name="twitter:image" content="' + escapeHtml(socialImage) + '">' : "") +
    '<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>' +
    '<script defer src="/_vercel/insights/script.js"></script>' +
    '<script type="application/ld+json">' + schemaJson + '</script>' +
    '<style>*{box-sizing:border-box}body{margin:0;background:#fff;color:#172033;font:17px/1.75 Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}.top{border-bottom:1px solid #e2e8f0;padding:18px max(22px,calc((100% - 900px)/2));display:flex;justify-content:space-between;align-items:center}.brand{font-size:22px;font-weight:800;color:#0f172a;text-decoration:none}.back{color:#2563eb;text-decoration:none;font-weight:650}main{max-width:820px;margin:0 auto;padding:52px 24px 80px}.eyebrow{font-size:13px;font-weight:750;letter-spacing:.08em;text-transform:uppercase;color:#64748b}h1{font-size:clamp(34px,5vw,52px);line-height:1.12;letter-spacing:-.035em;margin:14px 0 18px;color:#0f172a}time{color:#64748b;font-size:14px}.hero-figure{margin:28px 0 36px}.hero-image{display:block;width:100%;max-height:440px;object-fit:cover;border-radius:16px;margin:0}.image-credit{font-size:12px;color:#64748b;margin:8px 2px 0;line-height:1.5}.image-credit a{color:#475569;text-decoration:underline}.article-body{color:#334155}.article-body h2,.article-body h3{line-height:1.25;color:#0f172a;margin:2em 0 .65em}.article-body h2{font-size:30px}.article-body h3{font-size:23px}.article-body a{color:#2563eb;text-decoration:underline}.article-body p{margin:1.15em 0}.article-body ul,.article-body ol{padding-left:1.5em}.article-body blockquote{margin:1.5em 0;padding:12px 20px;border-left:4px solid #93c5fd;background:#f8fafc}.article-body pre{overflow:auto;padding:18px;border-radius:10px;background:#0f172a;color:#f8fafc}.article-body code{font-family:ui-monospace,SFMono-Regular,monospace}.article-table-wrap{overflow:auto}.article-body table{border-collapse:collapse;width:100%;min-width:480px}.article-body th,.article-body td{border:1px solid #e2e8f0;padding:10px;text-align:left}.disclosure{padding:14px 18px;margin:0 0 18px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;color:#475569;font-size:14px}.sources{margin:42px 0 0;padding:22px 24px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:14px}.sources h2{font-size:22px;margin:0 0 12px}.sources ul{padding-left:20px;margin:0}.sources a{color:#2563eb;overflow-wrap:anywhere}.sources p{font-size:13px;color:#64748b;margin:14px 0 0}.article-legal-links{display:flex;flex-wrap:wrap;gap:12px 22px;margin:42px 0 0;padding:22px 0;border-top:1px solid #e2e8f0;font-size:14px}.article-legal-links a{color:#475569;text-decoration:underline;text-underline-offset:3px}.article-legal-links a:hover{color:#1d4ed8}footer{border-top:1px solid #e2e8f0;padding:28px 24px;text-align:center;color:#64748b;font-size:14px}@media(max-width:600px){main{padding:34px 20px 60px}body{font-size:16px}.top{padding:15px 20px}h1{font-size:36px}}</style>' +
    '</head><body><header class="top"><a class="brand" href="/">BENITEZH</a><a class="back" href="/#articles">All articles</a></header>' +
    '<main>' + disclosure + '<div class="eyebrow">' + escapeHtml(article.category || "Guide") + '</div><h1>' + escapeHtml(article.title) + '</h1>' +
    dateMarkup + imageMarkup + '<article class="article-body">' + body + '</article>' + sourcesMarkup + '<nav class="article-legal-links" aria-label="BENITEZH policies and contact"><a href="/privacy">Privacy Policy</a><a href="/terms">Terms of Service</a><a href="/affiliate-disclosure">Affiliate Disclosure</a><a href="/cookies">Cookie &amp; Storage Policy</a><a href="/methodology">Methodology</a><a href="mailto:winerwinn567@gmail.com">Contact</a></nav></main>' +
    '<footer>© ' + new Date().getFullYear() + ' BENITEZH · Independent SaaS research and comparisons</footer></body></html>';
}

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return sendHtml(res, 405, "<!doctype html><html lang=\"en\"><title>Method not allowed</title><h1>Method not allowed</h1></html>");
  }
  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return sendHtml(res, 503, "<!doctype html><html lang=\"en\"><title>Temporarily unavailable</title><h1>Article service temporarily unavailable</h1></html>");
  }

  const slug = String(req.query?.slug || "").trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return sendHtml(res, 404, "<!doctype html><html lang=\"en\"><title>Article not found</title><h1>Article not found</h1></html>");
  }

  const url = new URL("/rest/v1/articles", SUPABASE_URL);
  url.searchParams.set("select", "slug,title,excerpt,content,category,image_url,image_alt,image_source_url,image_license,image_attribution,image_rights_status,published_at,affiliate_disclosure,seo_title,seo_description,source_url,metadata");
  url.searchParams.set("status", "eq.published");
  url.searchParams.set("slug", "eq." + slug);
  url.searchParams.set("limit", "1");

  try {
    const response = await fetch(url.toString(), {
      headers: {
        apikey: PUBLIC_KEY,
        Authorization: "Bearer " + PUBLIC_KEY,
        Accept: "application/json"
      }
    });
    if (!response.ok) {
      return sendHtml(res, 502, "<!doctype html><html lang=\"en\"><title>Temporarily unavailable</title><h1>Article service temporarily unavailable</h1></html>");
    }
    const rows = await response.json();
    const article = Array.isArray(rows) ? rows[0] : null;
    if (!article) {
      return sendHtml(res, 404, "<!doctype html><html lang=\"en\"><title>Article not found | BENITEZH</title><h1>Article not found</h1><p><a href=\"/#articles\">Browse articles</a></p></html>");
    }
    return sendHtml(res, 200, renderArticlePage(article));
  } catch {
    return sendHtml(res, 502, "<!doctype html><html lang=\"en\"><title>Temporarily unavailable</title><h1>Article service temporarily unavailable</h1></html>");
  }
}
