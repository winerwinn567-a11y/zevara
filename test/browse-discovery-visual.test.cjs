const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'browse', 'index.html'), 'utf8');

test('Browse Tools has its own discovery-universe hero identity', () => {
  assert.match(html, /class="discovery-hero"/);
  assert.match(html, /class="discovery-orbit"/);
  assert.match(html, /Explore the software universe/i);
  assert.match(html, /prefers-reduced-motion/);
});

test('Browse Tools surfaces category discovery before the catalog controls', () => {
  const hero = html.indexOf('class="discovery-hero"');
  const categoryExplorer = html.indexOf('id="category-explorer"');
  const toolbar = html.indexOf('class="toolbar"');
  assert.ok(hero >= 0 && categoryExplorer > hero && toolbar > categoryExplorer);
  assert.match(html, /category-tile/);
});

test('Browse Tools retains the existing search, filters, recommendation and catalog hooks', () => {
  for (const id of ['personalizer-form', 'smart-recommendations', 'query', 'sort', 'category', 'chips', 'results', 'result-count']) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
  assert.match(html, /BENITEZHFeatureEngine\.searchCatalog/);
  assert.match(html, /BENITEZHFeatureEngine\.personalizeCatalog/);
  assert.match(html, /BENITEZHFeatureEngine\.recommendRelatedTools/);
  assert.match(html, /appendOfficialWebsiteAction\(actions,tool\.officialWebsiteUrl\)/);
});

test('Discovery hero and category explorer adapt to mobile and reduced motion', () => {
  assert.match(html, /@media\s*\(max-width:\s*760px\)/);
  assert.match(html, /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});
