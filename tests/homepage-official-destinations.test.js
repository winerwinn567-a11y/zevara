'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const cardStart = html.indexOf('function card(t){', html.indexOf('/* BENITEZH browse:'));
const cardEnd = html.indexOf('\n  function render()', cardStart);
const card = html.slice(cardStart, cardEnd);

test('homepage software cards expose only explicit official website destinations', () => {
  assert.ok(cardStart >= 0, 'homepage card renderer exists');
  assert.ok(cardEnd > cardStart, 'homepage card renderer can be isolated');
  assert.match(card, /officialWebsiteUrl/);
  assert.match(card, /officialUrl/);
  assert.match(card, /websiteUrl/);
  assert.match(card, /Visit Official Website/);
  assert.match(card, /Official website unavailable/);
  assert.match(card, /u!==t\.affiliateUrl&&u!==t\.pricingLink&&u!==t\.featuresLink/);
  assert.doesNotMatch(card, /Learn More →/);
  assert.match(card, /var affiliateCta=aff&&/);
});

test('homepage official website action rejects non-HTTPS and absent destinations', () => {
  assert.match(card, /https:/);
  assert.match(card, /Official website unavailable/);
  assert.match(card, /noopener noreferrer/);
});
