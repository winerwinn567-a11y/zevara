const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'compare', 'index.html'), 'utf8');

test('Compare has a premium decision-arena hero and distinct animated visual', () => {
  assert.match(html, /class="hero decision-hero"/);
  assert.match(html, /class="decision-orbit"/);
  assert.match(html, /DECISION ARENA/i);
  assert.match(html, /prefers-reduced-motion/);
});

test('Compare replaces the disliked book-spread presentation with contender cards', () => {
  assert.doesNotMatch(html, /class="book-spread"/);
  assert.match(html, /class="contender-showcase"/);
  // Contender cards are rendered by the page script from a template; the old per-page ids were removed with the book-spread layout.
  for (const cls of ['contender-card','contender-brand','contender-description','page-monogram']) {
    assert.ok(html.includes('class="' + cls + '"') || html.includes("class=\"" + cls + "\""), 'missing contender card class: ' + cls);
  }
});

test('Compare retains the five-product selector, decision tabs, analytics and evidence', () => {
  for (const id of ['product-a','product-b','product-c','product-d','product-e','compare','swap','arena-grid','analytics-panel','evidence-list','verdict-title']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  for (const tab of ['overview','features','pricing','integrations','security']) {
    assert.match(html, new RegExp('data-tab="' + tab + '"'));
  }
  assert.match(html, /BENITEZHComparisonMatrix\.buildComparisonMatrix/);
});

test('Compare redesign adapts to mobile and respects reduced motion', () => {
  assert.match(html, /@media\s*\(max-width:\s*760px\)/);
  assert.match(html, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});
