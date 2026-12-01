'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('AI Search uses only explicit official website fields for its vendor destination', () => {
  const html = read('ai-search/index.html');
  assert.match(html, /officialWebsiteUrl/);
  assert.match(html, /officialUrl/);
  assert.match(html, /websiteUrl/);
  assert.doesNotMatch(html, /const official=\[[^\]]*featuresUrl/);
  assert.doesNotMatch(html, /const official=\[[^\]]*featuresLink/);
  assert.match(html, /Official website unavailable/);
});

test('Tool Matcher never substitutes a features page or affiliate URL for the official website', () => {
  const html = read('tool-matcher/index.html');
  assert.match(html, /officialWebsiteUrl/);
  assert.match(html, /officialUrl/);
  assert.match(html, /Visit Official Website/);
  assert.match(html, /Official website unavailable/);
  assert.doesNotMatch(html, /t\.officialUrl\s*\|\|\s*t\.featuresLink/);
  assert.doesNotMatch(html, /t\.featuresLink\s*\|\|\s*t\.affiliateUrl/);
});

test('Alternatives Finder uses only explicit official website fields for cards and comparison actions', () => {
  const html = read('alternatives/index.html');
  assert.match(html, /officialWebsiteUrl/);
  assert.match(html, /officialUrl/);
  assert.match(html, /Visit Official Website/);
  assert.match(html, /Official website unavailable/);
  assert.doesNotMatch(html, /safeUrl\(tool\.featuresLink\s*\|\|\s*tool\.affiliateUrl\)/);
  assert.doesNotMatch(html, /safeUrl\(t\.featuresLink\s*\|\|\s*t\.affiliateUrl\)/);
});

test('Saved Stacks keeps an official website action on each tool in the picker and saved collections', () => {
  const html = read('saved-stacks/index.html');
  assert.match(html, /officialUrl/);
  assert.match(html, /Visit Official Website/);
  assert.match(html, /Official website unavailable/);
  assert.doesNotMatch(html, /featuresLink\s*\|\|\s*t\.affiliateUrl/);
});

test('Vendor Directory exposes the official website from each software record', () => {
  const html = read('vendors/index.html');
  assert.match(html, /Official vendor website/);
  assert.match(html, /Visit Official Website/);
  assert.match(html, /officialWebsiteUrl/);
});
