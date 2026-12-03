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
  for (const id of ['page-mark-a','page-name-a','page-category-a','page-desc-a','page-best-a','page-points-a','page-mark-b','page-name-b','page-category-b','page-desc-b','page-best-b','page-points-b']) {
    assert.match(html, new RegExp('id="' + id + '"'));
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
