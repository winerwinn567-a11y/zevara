const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).end();

  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return res.status(500).send('Supabase not configured');
  }

  try {
    // Fetch all published slugs (paginated if needed, max 1000)
    const url = `${SUPABASE_URL}/rest/v1/articles?status=eq.published&select=slug,published_at&order=published_at.desc&limit=1000`;
    const r = await fetch(url, {
      headers: {
        'apikey': PUBLIC_KEY,
        'Authorization': `Bearer ${PUBLIC_KEY}`,
      },
    });

    if (!r.ok) {
      return res.status(500).send('Failed to fetch articles');
    }

    const articles = await r.json();
    const baseUrl = 'https://zevara-nine.vercel.app';

    const urls = articles.map(a => {
      const date = a.published_at ? a.published_at.split('T')[0] : new Date().toISOString().split('T')[0];
      return `  <url>
    <loc>${baseUrl}/blog/${encodeURIComponent(a.slug)}</loc>
    <lastmod>${date}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
    }).join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
${urls}
</urlset>`;

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=7200');
    return res.status(200).send(xml);
  } catch (err) {
    return res.status(500).send('Error generating sitemap');
  }
}
