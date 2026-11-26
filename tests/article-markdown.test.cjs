const test = require('node:test');
const assert = require('node:assert/strict');
const render = require('../article-markdown.js');

test('renders article headings, paragraphs and emphasis', () => {
  const html = render('# Article title\n\nA **clear** and *measured* explanation.');
  assert.match(html, /<h1>Article title<\/h1>/);
  assert.match(html, /<strong>clear<\/strong>/);
  assert.match(html, /<em>measured<\/em>/);
});

test('renders Markdown links and raw source URLs as safe external links', () => {
  const html = render('[Official pricing](https://example.com/pricing)\n\nSource: https://example.com/docs.');
  assert.match(html, /href="https:\/\/example\.com\/pricing"/);
  assert.match(html, /href="https:\/\/example\.com\/docs"/);
  assert.match(html, /rel="noopener noreferrer"/);
});

test('renders ordered lists, unordered lists and comparison tables', () => {
  const html = render('- One\n- Two\n\n1. First\n2. Second\n\n| Plan | Price |\n| --- | --- |\n| Free | $0 |');
  assert.match(html, /<ul><li>One<\/li><li>Two<\/li><\/ul>/);
  assert.match(html, /<ol><li>First<\/li><li>Second<\/li><\/ol>/);
  assert.match(html, /<table>/);
  assert.match(html, /<td>\$0<\/td>/);
});

test('escapes raw HTML rather than executing article markup', () => {
  assert.equal(render('<script>alert(1)</script>'), '<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>');
});
