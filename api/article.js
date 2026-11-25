const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { slug } = req.query;
  if (!slug) return res.status(400).json({ error: 'slug is required' });

  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return res.status(500).json({ error: 'Supabase not configured' });
  }

  const cleanSlug = String(slug).toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 200);
  const url = `${SUPABASE_URL}/rest/v1/articles?slug=eq.${encodeURIComponent(cleanSlug)}&status=eq.published&select=slug,title,content,excerpt,category,image_url,published_at,affiliate_disclosure,seo_title,seo_description&limit=1`;

  try {
    const r = await fetch(url, {
      headers: {
        'apikey': PUBLIC_KEY,
        'Authorization': `Bearer ${PUBLIC_KEY}`,
        'Content-Type': 'application/json',
      },
    });

    if (!r.ok) {
      const err = await r.text();
      return res.status(r.status).json({ error: 'Supabase error', detail: err });
    }

    const rows = await r.json();
    if (!rows || rows.length === 0) {
      return res.status(404).json({ error: 'Article not found' });
    }

    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    return res.status(200).json(rows[0]);
  } catch (err) {
    return res.status(500).json({ error: 'Fetch failed', detail: err.message });
  }
}
