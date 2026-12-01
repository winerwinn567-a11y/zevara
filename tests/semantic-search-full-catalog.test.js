'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { searchTools } = require('../ai-search/search-engine.js');

test('semantic search ranks matches across the full catalog field vocabulary', () => {
  const catalog = [
    { id: 1, name: 'MailFlow', cat: 'Email Marketing Automation', bestFor: 'Automate email campaigns and newsletters', desc: 'Email marketing workflows' },
    { id: 2, name: 'TaskBoard', cat: 'Project Management', bestFor: 'Manage tasks and projects', desc: 'Email team inbox' }
  ];
  const result = searchTools(catalog, 'automate email campaigns');
  assert.equal(result.results[0].name, 'MailFlow');
  assert.ok(result.results[0].relevanceScore > result.results[1].relevanceScore);
});

test('official website field from the primary catalog is supported by the results UI', () => {
  const html = fs.readFileSync(path.join(__dirname, '../ai-search/index.html'), 'utf8');
  assert.match(html, /fetch\('\.\.\/features\/catalog\.json'\)/);
  assert.match(html, /t\.officialWebsiteUrl/);
  assert.match(html, /Visit Official Website/);
  assert.doesNotMatch(html, /Vendor link unavailable/);
});

test('semantic search does not treat an affiliate link as the official website', () => {
  const html = fs.readFileSync(path.join(__dirname, '../ai-search/index.html'), 'utf8');
  assert.match(html, /officialWebsiteUrl/);
  assert.match(html, /officialUrl/);
  assert.doesNotMatch(html, /t\.affiliateUrl\?t\.affiliateUrl/);
});
