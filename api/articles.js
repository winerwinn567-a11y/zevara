const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const PUBLIC_KEY = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
const WEBHOOK_SECRET = process.env.ARTICLE_WEBHOOK_SECRET;
const ARTICLE_FIELDS = 'slug,title,excerpt,content,category,image_url,published_at,affiliate_disclosure,seo_title,seo_description';

function cleanString(value, maxLength) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function normalizeArticle(body) {
  const status = body?.status === 'published' ? 'published' : 'draft';
  const title = cleanString(body?.title, 240);
  const content = cleanString(body?.content, 500000);
  const slug = cleanString(body?.slug, 180).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
  if (!title || !content || !slug) return null;
  return {
    slug,
    title,
    content,
    excerpt: cleanString(body?.excerpt, 500),
    category: cleanString(body?.category, 100),
    image_url: cleanString(body?.image_url, 2000) || null,
    published_at: status === 'published' ? (body?.published_at || new Date().toISOString()) : null,
    status,
    source_url: cleanString(body?.source_url, 2000) || null,
    metadata: {
      source: 'make',
      source_id: cleanString(body?.source_id, 240) || null,
    },
    affiliate_disclosure: body?.affiliate_disclosure === true || body?.affiliate_disclosure === 'true' || body?.affiliate_disclosure === 1,
    seo_title: cleanString(body?.seo_title, 240),
    seo_description: cleanString(body?.seo_description, 500),
  };
}

function countWords(value) {
  const plainText = String(value || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>');
  return (plainText.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu) || []).length;
}

function publicationIssues(article) {
  const issues = [];
  const wordCount = countWords(article.content);
  if (wordCount < 1800) issues.push(`content has ${wordCount} words; minimum is 1,800`);
  if (!article.excerpt || article.excerpt.length < 80) issues.push('excerpt must contain at least 80 characters');
  if (!article.category) issues.push('category is required');
  if (!article.source_url) issues.push('source_url is required');
  if (!article.seo_title || article.seo_title.length < 20) issues.push('SEO title is required (at least 20 characters)');
  if (!article.seo_description || article.seo_description.length < 70) issues.push('SEO description is required (at least 70 characters)');
  if (!article.affiliate_disclosure) issues.push('affiliate disclosure must be confirmed before publication');
  if (!/affiliate|commission|compensation|may earn/i.test(article.content)) issues.push('article must contain a clear affiliate disclosure statement');
  return issues;
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-webhook-secret, x-article-webhook-secret',
  };
}

export default async function handler(req, res) {
  // Set CORS headers
  Object.entries(corsHeaders()).forEach(([k, v]) => res.setHeader(k, v));

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method === 'GET') {
    return handleGet(req, res);
  }

  if (req.method === 'POST') {
    return handlePost(req, res);
  }

  return res.status(405).json({ error: 'Method not allowed' });
}

async function handleGet(req, res) {
  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return res.status(500).json({ error: 'Supabase not configured' });
  }

  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 12));
  const offset = (page - 1) * limit;
  const category = req.query.category || null;
  const status = req.query.status || 'published';
  const slug = typeof req.query.slug === 'string' ? cleanString(req.query.slug, 180) : '';

  // Article detail requests must fetch the full published record by its exact slug.
  // Listing requests intentionally omit the long-form content field.
  const selectedFields = slug ? ARTICLE_FIELDS : 'slug,title,excerpt,category,image_url,published_at,seo_title,seo_description';
  let url = `${SUPABASE_URL}/rest/v1/articles?select=${selectedFields}`;
  url += `&status=eq.${encodeURIComponent(status)}`;
  if (slug) {
    url += `&slug=eq.${encodeURIComponent(slug)}`;
  }
  if (category) {
    url += `&category=eq.${encodeURIComponent(category)}`;
  }
  url += slug ? '&limit=1' : '&order=published_at.desc';
  url += `&limit=${limit}&offset=${offset}`;

  // Also get total count
  const countUrl = `${SUPABASE_URL}/rest/v1/articles?select=count&status=eq.${encodeURIComponent(status)}${category ? `&category=eq.${encodeURIComponent(category)}` : ''}`;

  try {
    const [dataRes, countRes] = await Promise.all([
      fetch(url, {
        headers: {
          'apikey': PUBLIC_KEY,
          'Authorization': `Bearer ${PUBLIC_KEY}`,
          'Content-Type': 'application/json',
        },
      }),
      fetch(countUrl, {
        headers: {
          'apikey': PUBLIC_KEY,
          'Authorization': `Bearer ${PUBLIC_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'count=exact',
        },
      }),
    ]);

    if (!dataRes.ok) {
      const err = await dataRes.text();
      return res.status(dataRes.status).json({ error: 'Supabase error', detail: err });
    }

    const articles = await dataRes.json();
    const totalCount = parseInt(countRes.headers.get('content-range')?.split('/')[1] || '0');

    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(200).json({
      articles,
      pagination: {
        page,
        limit,
        total: totalCount,
        hasMore: offset + articles.length < totalCount,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: 'Fetch failed', detail: err.message });
  }
}

async function handlePost(req, res) {
  // Authenticate webhook
  if (WEBHOOK_SECRET) {
    const incoming = req.headers['x-article-webhook-secret'] || req.headers['x-webhook-secret'] || '';
    if (incoming !== WEBHOOK_SECRET) {
      // Try service key auth as fallback
      const authHeader = req.headers['authorization'] || '';
      const token = authHeader.replace('Bearer ', '');
      if (!SERVICE_KEY || token !== SERVICE_KEY) {
        return res.status(401).json({ error: 'Unauthorized' });
      }
    }
  }

  let body;
  try {
    body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  } catch {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  const article = normalizeArticle(body);
  if (!article) {
    return res.status(400).json({ error: 'Missing required fields: title, content, slug' });
  }

  // Publication gate: incomplete or under-length drafts can never be published via the webhook.
  if (article.status === 'published') {
    const issues = publicationIssues(article);
    if (issues.length) {
      return res.status(422).json({
        error: 'Article failed publication quality gate',
        issues,
        word_count: countWords(article.content),
        minimum_word_count: 1800,
      });
    }
  }

  if (!SUPABASE_URL || !PUBLIC_KEY) {
    return res.status(500).json({ error: 'Supabase not configured' });
  }

  const key = SERVICE_KEY || PUBLIC_KEY;

  try {
    const upsertRes = await fetch(`${SUPABASE_URL}/rest/v1/articles`, {
      method: 'POST',
      headers: {
        'apikey': key,
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Prefer': 'resolution=merge-duplicates,return=representation',
      },
      body: JSON.stringify(article),
    });

    const result = await upsertRes.json();

    if (!upsertRes.ok) {
      return res.status(upsertRes.status).json({ error: 'Supabase upsert failed', detail: result });
    }

    return res.status(200).json({ success: true, article: Array.isArray(result) ? result[0] : result });
  } catch (err) {
    return res.status(500).json({ error: 'Upsert failed', detail: err.message });
  }
}
