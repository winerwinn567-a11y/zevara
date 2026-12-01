const test = require('node:test');
const assert = require('node:assert/strict');
const { searchTools, interpretQuery } = require('../ai-search/search-engine');
const catalog = require('../ai-search/catalog.json');

test('understands a plain-language email automation need', () => {
  const result = searchTools(catalog, 'send newsletters automatically');
  assert.ok(result.results.length > 0);
  assert.ok(result.results.some((tool) => tool.cat === 'Email Marketing'));
  assert.equal(result.interpretedIntent.primary, 'Email Marketing');
});

test('maps customer relationship language to CRM tools', () => {
  const intent = interpretQuery('keep track of leads and customer relationships');
  assert.ok(intent.categories.includes('CRM'));
});

test('respects a free-plan constraint without inventing prices', () => {
  const result = searchTools(catalog, 'free email marketing', { freeOnly: true });
  assert.ok(result.results.length > 0);
  assert.ok(result.results.every((tool) => tool.priceFree === true));
});

test('returns no unrelated results for an unsupported need', () => {
  const result = searchTools(catalog, 'underwater submarine navigation');
  assert.equal(result.results.length, 0);
});

test('does not mutate the source catalog', () => {
  const before = JSON.stringify(catalog);
  searchTools(catalog, 'automate marketing campaigns');
  assert.equal(JSON.stringify(catalog), before);
});

test('explains why a result matched', () => {
  const result = searchTools(catalog, 'email automation');
  assert.ok(result.results[0].matchReasons.length > 0);
});
