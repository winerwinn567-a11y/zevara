const test = require('node:test');
const assert = require('node:assert/strict');
const su = require('../features/software-universe.js');
const ci = require('../features/category-intelligence.js');
const raw = require('../features/catalog.json');

const catalog = Array.isArray(raw) ? raw : raw.tools || raw.records;
const primary = (tool) => ci.mapPrimaryCategory(tool.cat || tool.category).primaryCategory;
const AI_PHRASES = /artificial intelligence|machine learning|ai assistant|ai agent/;

test('the catalog fixture is loaded', () => {
  assert.equal(catalog.length, 1250);
});

test('word boundaries: "ai" inside "email" does not trigger AI expansion', () => {
  assert.doesNotMatch(su.expandQuery('email marketing'), AI_PHRASES);
  assert.equal(su.expandQuery('email'), 'email');
  assert.equal(su.expandQuery('redesign'), 'redesign');
});

test('intent for email marketing does not include AI & Machine Learning', () => {
  const intent = su.resolveDiscoveryIntent('email marketing');
  assert.ok(!intent.categories.includes('AI & Machine Learning'));
  assert.ok(!intent.topics.includes('ai'));
});

test('relevant expansion for email marketing returns only Marketing & Growth tools without AI wording', () => {
  const hits = su.relevantExpansion('email marketing', catalog, primary);
  assert.ok(hits.length > 0 && hits.length < 200, 'bounded count, got ' + hits.length);
  for (const tool of hits) assert.equal(primary(tool), 'Marketing & Growth', tool.name);
  for (const tool of hits) assert.doesNotMatch(String(tool.desc || '') + ' ' + String(tool.bestFor || ''), AI_PHRASES, tool.name);
});

test('relevant expansion for CRM returns only CRM & Sales tools', () => {
  const hits = su.relevantExpansion('crm', catalog, primary);
  assert.ok(hits.length > 0 && hits.length < 200, 'bounded count, got ' + hits.length);
  for (const tool of hits) assert.equal(primary(tool), 'CRM & Sales', tool.name);
});

test('relevant expansion for project management returns only Product & Project Management tools', () => {
  const hits = su.relevantExpansion('project management', catalog, primary);
  assert.ok(hits.length > 0 && hits.length < 200, 'bounded count, got ' + hits.length);
  for (const tool of hits) assert.equal(primary(tool), 'Product & Project Management', tool.name);
});

test('queries without a recognised category produce no cross-category expansion', () => {
  assert.deepEqual(su.relevantExpansion('zzqx unknown term', catalog, primary), []);
});

test('the Node export surface keeps the existing helpers', () => {
  assert.equal(typeof su.expandQuery, 'function');
  assert.equal(typeof su.resolveDiscoveryIntent, 'function');
  assert.equal(typeof su.relatedCategories, 'function');
  assert.equal(typeof su.buildUniverse, 'function');
  assert.equal(typeof su.relevantExpansion, 'function');
});
