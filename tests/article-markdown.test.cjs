const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const escapeLine = html.match(/^  const escapeHtml=.*;$/m);
const renderer = html.match(/^  function renderMarkdown\(source\)\{[\s\S]*?^\s{2}\}$/m);
if (!escapeLine || !renderer) throw new Error('The article Markdown renderer was not found in index.html');

function render(source) {
  const context = {};
  vm.runInNewContext(
    escapeLine[0].replace('const escapeHtml=', 'globalThis.escapeHtml=') +
    '\n' + renderer[0] + '\nglobalThis.renderMarkdown=renderMarkdown;',
    context
  );
  return context.renderMarkdown(source);
}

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
