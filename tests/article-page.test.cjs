process.env.SUPABASE_URL = 'https://example.supabase.co';
process.env.SUPABASE_ANON_KEY = 'test-publishable-key';

const test = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/article-page.js');

function makeResponse() {
  return {
    headers: {},
    statusCode: null,
    body: '',
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    status(code) { this.statusCode = code; return this; },
    send(body) { this.body = body; return body; }
  };
}

test('serves a published article with rendered Markdown and SEO metadata', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => ({
    ok: true,
    json: async () => [{
      slug: 'demo-article',
      title: 'Demo Article',
      excerpt: 'A concise excerpt.',
      category: 'Automation',
      image_url: 'https://images.example.com/cover.jpg',
      published_at: '2026-11-26T00:00:00.000Z',
      affiliate_disclosure: true,
      seo_title: 'Demo SEO title',
      seo_description: 'A useful SEO description.',
      content: '# Demo Article\n\nA **bold** paragraph with [a source](https://example.com/source).'
    }]
  });
  try {
    const res = makeResponse();
    await handler({ method: 'GET', query: { slug: 'demo-article' } }, res);
    assert.equal(res.statusCode, 200);
    assert.match(res.body, /<title>Demo SEO title<\/title>/);
    assert.match(res.body, /name="description" content="A useful SEO description\."/);
    assert.match(res.body, /rel="canonical" href="https:\/\/zevara-nine\.vercel\.app\/articles\/demo-article"/);
    assert.match(res.body, /property="og:image" content="https:\/\/images\.example\.com\/cover\.jpg"/);
    assert.match(res.body, /<strong>bold<\/strong>/);
    assert.match(res.body, /href="https:\/\/example\.com\/source"/);
    assert.match(res.body, /affiliate links/i);
    assert.equal(res.headers['x-robots-tag'], 'index, follow');
  } finally {
    global.fetch = originalFetch;
  }
});

test('returns a noindex 404 for unpublished or missing articles', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => ({ ok: true, json: async () => [] });
  try {
    const res = makeResponse();
    await handler({ method: 'GET', query: { slug: 'not-published' } }, res);
    assert.equal(res.statusCode, 404);
    assert.match(res.body, /Article not found/);
    assert.match(res.body, /noindex,follow/);
  } finally {
    global.fetch = originalFetch;
  }
});

test('rejects malformed slugs before requesting article data', async () => {
  const originalFetch = global.fetch;
  global.fetch = async () => { throw new Error('fetch should not be called'); };
  try {
    const res = makeResponse();
    await handler({ method: 'GET', query: { slug: '../secret' } }, res);
    assert.equal(res.statusCode, 400);
    assert.match(res.body, /Invalid article address/);
  } finally {
    global.fetch = originalFetch;
  }
});
