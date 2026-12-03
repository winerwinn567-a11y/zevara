const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'browse', 'index.html'), 'utf8');

test('Browse Tools offers category sorting without inventing rating data', () => {
  assert.match(html, /<option value="category">Category: A to Z<\/option>/);
  assert.doesNotMatch(html, /<option value="rating">/);
});

test('Browse Tools category sorting is deterministic with product-name tie breaking', () => {
  const start = html.indexOf('function draw(){');
  const end = html.indexOf('function drawSmartRecommendations()', start);
  assert.ok(start >= 0 && end > start, 'Browse Tools draw function must exist');
  const source = html.slice(start, end);
  assert.match(source, /state\.sort==="category"/);
  assert.match(source, /localeCompare/);
  assert.match(source, /a\.name\.localeCompare\(b\.name\)/);
});

test('Browse Tools retains relevance search, category filtering, and honest vendor destinations', () => {
  assert.match(html, /BENITEZHFeatureEngine\.searchCatalog/);
  assert.match(html, /state\.category!==["']all["']/);
  assert.match(html, /appendOfficialWebsiteAction\(actions,tool\.officialWebsiteUrl\)/);
  assert.match(html, /No valid official HTTPS destination is recorded/);
});
