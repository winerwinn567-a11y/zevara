const SITE_URL = "https://zevara-nine.vercel.app";
const CORE_PATHS = ["browse/", "vendors/", "features/", "decision-engine/"];
const CAPABILITY_PATHS = [
  "dependency-intelligence/", "decision-digital-twin/", "vendor-early-warning/",
  "zero-lock-in-migration/", "evidence-graph/", "negotiation-intelligence/",
  "intelligence-score/", "market-trend-radar/", "ai-search/", "conversational-discovery/",
  "matcher/", "compare/", "cost-calculator/", "alternatives/", "saved-stacks/",
  "stack-architect/", "vendor-profile/", "feature-gap-analysis/", "decision-tools/",
  "integration-map/", "source-verification/", "price-tracker/", "security-insights/",
  "review-integrity/", "review-moderation/", "renewal-planner/", "vendor-change-log/"
];

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
  })[char]);
}

function isoDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString().slice(0, 10);
}

function buildSitemap(rows) {
  const entries = [
    `  <url><loc>${SITE_URL}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`
  ];
  const staticPaths = [...new Set([...CORE_PATHS, ...CAPABILITY_PATHS])];
  for (const path of staticPaths) {
    entries.push(`  <url><loc>${SITE_URL}/${path}</loc><changefreq>weekly</changefreq><priority>0.7</priority></url>`);
  }
  const legalPaths = ["privacy", "terms", "affiliate-disclosure", "methodology", "cookies"];
  for (const path of legalPaths) {
    entries.push(
      `  <url><loc>${SITE_URL}/${path}</loc><changefreq>yearly</changefreq><priority>0.3</priority></url>`
    );
  }

  const seen = new Set();

  for (const row of Array.isArray(rows) ? rows : []) {
    const slug = typeof row?.slug === "string" ? row.slug.trim() : "";
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || seen.has(slug)) continue;
    seen.add(slug);
    const lastmod = isoDate(row.published_at);
    entries.push(
      `  <url><loc>${SITE_URL}/article/${encodeURIComponent(slug)}</loc>` +
      (lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : "") +
      `<changefreq>monthly</changefreq><priority>0.8</priority></url>`
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>\n`;
}

module.exports = { buildSitemap };
