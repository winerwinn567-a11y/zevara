const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function escapeXml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
  })[char]);
}

function wrapTitle(value, max = 32) {
  const words = String(value || "Independent SaaS research").split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function palette(category) {
  const value = String(category || "").toLowerCase();
  if (value.includes("account")) return ["#10243A", "#0EA5A4", "#B8F3E2"];
  if (value.includes("automation")) return ["#151328", "#5B4DFF", "#D6FF57"];
  if (value.includes("crm") || value.includes("sales")) return ["#16352F", "#34D399", "#A7F3D0"];
  if (value.includes("email")) return ["#2C1F38", "#E879F9", "#F5D0FE"];
  if (value.includes("project")) return ["#1D2545", "#F59E0B", "#FDE68A"];
  if (value.includes("productivity") || value.includes("collaboration")) return ["#1B294B", "#38BDF8", "#BAE6FD"];
  return ["#151328", "#5B4DFF", "#D6FF57"];
}

function renderCover(article) {
  const [base, accent, highlight] = palette(article.category);
  const lines = wrapTitle(article.title);
  const title = lines.map((line, index) =>
    '<text x="82" y="' + (300 + index * 66) + '" font-family="Inter,Arial,sans-serif" font-size="52" font-weight="750" fill="#fff">' + escapeXml(line) + "</text>"
  ).join("");
  const category = escapeXml(String(article.category || "SaaS Research").toUpperCase().slice(0, 42));
  const svg = '<?xml version="1.0" encoding="UTF-8"?>' +
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img" aria-labelledby="title desc">' +
    '<title id="title">' + escapeXml(article.title) + '</title><desc id="desc">Original Zevara editorial cover for ' + category + '.</desc>' +
    '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + base + '"/><stop offset="1" stop-color="#25305B"/></linearGradient><pattern id="grid" width="42" height="42" patternUnits="userSpaceOnUse"><path d="M42 0H0V42" fill="none" stroke="#fff" stroke-opacity=".07"/></pattern></defs>' +
    '<rect width="1200" height="675" fill="url(#bg)"/><rect width="1200" height="675" fill="url(#grid)"/>' +
    '<circle cx="1040" cy="120" r="230" fill="' + accent + '" opacity=".14"/><circle cx="170" cy="620" r="210" fill="' + accent + '" opacity=".12"/>' +
    '<rect x="78" y="76" width="470" height="40" rx="20" fill="' + accent + '"/><text x="100" y="103" font-family="Inter,Arial,sans-serif" font-size="17" font-weight="800" letter-spacing="2" fill="#fff">ZEVARA / FIELD NOTES</text>' +
    '<rect x="82" y="160" width="470" height="38" rx="19" fill="#fff" opacity=".12"/><text x="102" y="185" font-family="Inter,Arial,sans-serif" font-size="15" font-weight="700" letter-spacing="1.4" fill="' + highlight + '">' + category + '</text>' +
    title +
    '<rect x="82" y="525" width="72" height="6" rx="3" fill="' + highlight + '"/><text x="82" y="574" font-family="Inter,Arial,sans-serif" font-size="19" font-weight="500" fill="#D9E2F5">Independent research. Clearer software decisions.</text>' +
    '<g transform="translate(850 150) rotate(-5)"><rect width="245" height="245" rx="36" fill="' + accent + '"/><rect x="28" y="28" width="189" height="189" rx="25" fill="none" stroke="' + highlight + '" stroke-width="3"/><path d="M55 163 L95 120 L132 143 L184 75" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="55" cy="163" r="10" fill="' + highlight + '"/><circle cx="95" cy="120" r="10" fill="' + highlight + '"/><circle cx="132" cy="143" r="10" fill="' + highlight + '"/><circle cx="184" cy="75" r="10" fill="' + highlight + '"/></g>' +
    '<circle cx="1080" cy="490" r="74" fill="' + accent + '" opacity=".55"/><circle cx="1080" cy="490" r="42" fill="none" stroke="' + highlight + '" stroke-width="3"/><path d="M980 500h180M1070 405v180" stroke="#fff" stroke-width="2" opacity=".28"/>' +
    '<text x="1115" y="620" text-anchor="end" font-family="Inter,Arial,sans-serif" font-size="14" fill="#D9E2F5">ZEVARA-NINE</text></svg>';
  return svg;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end();
  }
  if (!SUPABASE_URL || !PUBLIC_KEY) return res.status(503).end();
  const slug = String(req.query?.slug || "").trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return res.status(404).end();

  const url = new URL("/rest/v1/articles", SUPABASE_URL);
  url.searchParams.set("select", "slug,title,category");
  url.searchParams.set("status", "eq.published");
  url.searchParams.set("slug", "eq." + slug);
  url.searchParams.set("limit", "1");
  try {
    const response = await fetch(url.toString(), {
      headers: { apikey: PUBLIC_KEY, Authorization: "Bearer " + PUBLIC_KEY, Accept: "application/json" }
    });
    if (!response.ok) return res.status(502).end();
    const rows = await response.json();
    if (!Array.isArray(rows) || !rows[0]) return res.status(404).end();
    res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=86400, stale-while-revalidate=604800");
    res.setHeader("X-Content-Type-Options", "nosniff");
    return res.status(200).send(renderCover(rows[0]));
  } catch {
    return res.status(502).end();
  }
}
