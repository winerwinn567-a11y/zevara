const test = require('node:test');
const assert = require('node:assert/strict');
const { searchTools, interpretQuery } = require('../ai-search/search-engine');
const catalog = require('../ai-search/catalog.json');

test('understands a plain-language need for cited web research', () => {
  const result = searchTools(catalog, 'find web research with source citations');
  assert.ok(result.results.length > 0);
  assert.ok(result.results.some((tool) => tool.cat === 'AI Research & Search'));
  assert.equal(result.interpretedIntent.primary, 'AI Research & Search');
});

test('maps software development language to AI developer tools', () => {
  const intent = interpretQuery('help me with an AI coding agent for software development');
  assert.ok(intent.categories.includes('AI Developer Tools'));
});

test('does not invent free-plan availability when vendor plan status is unknown', () => {
  const result = searchTools(catalog, 'free AI assistant', { freeOnly: true });
  assert.equal(result.results.length, 0);
  assert.ok(catalog.every((tool) => tool.priceFree === undefined));
});

test('returns no unrelated results for an unsupported need', () => {
  const result = searchTools(catalog, 'underwater submarine navigation');
  assert.equal(result.results.length, 0);
});

test('does not mutate the source catalog', () => {
  const before = JSON.stringify(catalog);
  searchTools(catalog, 'research with citations');
  assert.equal(JSON.stringify(catalog), before);
});

test('explains why a result matched', () => {
  const result = searchTools(catalog, 'AI codebase coding agent');
  assert.ok(result.results.length > 0);
  assert.ok(result.results[0].matchReasons.length > 0);
});

test('semantic search uses only the newly curated BENITEZH products', () => {
  assert.ok(catalog.length >= 8);
  assert.ok(catalog.every((tool) => tool.verificationStatus === 'official-source-checked'));
  assert.ok(catalog.every((tool) => !['ActiveCampaign','Mailchimp','Notion','Figma','ChatGPT'].includes(tool.name)));
});
