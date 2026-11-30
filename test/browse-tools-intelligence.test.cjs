const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('Browse Tools exposes an accessible local search, sort, and result summary', () => {
  assert.match(html, /id="browse-search"/);
  assert.match(html, /id="browse-sort"/);
  assert.match(html, /id="browse-result-count"[^>]*role="status"/);
  assert.match(html, /aria-label="Search the SaaS catalog"/);
  assert.match(html, /aria-label="Sort SaaS tools"/);
});

test('Browse Tools sorting is deterministic and does not rely on unsupported score claims', () => {
  const start = html.indexOf('/* BENITEZH browse:');
  const end = html.indexOf('</script>', start);
  assert.ok(start >= 0 && end > start, 'Browse Tools renderer must exist');
  const source = html.slice(start, end);
  assert.match(source, /state\.sort/);
  assert.match(source, /localeCompare/);
  assert.match(source, /browse-sort/);
  assert.doesNotMatch(source, /sort.*zevaraScore/i);
});

test('Browse Tools filters remain based on the shared catalog and escape user input', () => {
  const start = html.indexOf('/* BENITEZH browse:');
  const end = html.indexOf('</script>', start);
  const source = html.slice(start, end);
  assert.match(source, /window\.ZEVARA_TOOLS/);
  assert.match(source, /function esc\(/);
  assert.match(source, /browse-search/);
  assert.match(source, /browse-cats/);
});

test('Browse Tools uses its own soft-blue glass visual identity and remains responsive', () => {
  assert.match(html, /#browse[\s\S]{0,12000}browse-intelligence/);
  assert.match(html, /browse-intelligence/);
  assert.match(html, /@media[^{}]*max-width[^{}]*[\s\S]*browse-intelligence/);
});
