const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const page = fs.readFileSync(path.join(__dirname, '..', 'conversational-discovery', 'index.html'), 'utf8');

test('discovery journey offers guided needs and clear next-step choices', () => {
  assert.match(page, /Tell us what you want to accomplish/i);
  assert.match(page, /Build my shortlist/i);
  assert.match(page, /Budget/i);
  assert.match(page, /team size/i);
});

test('discovery is a separate experience and does not replace the existing assistant', () => {
  assert.match(page, /Discovery Studio/i);
  assert.match(page, /existing BENITEZH assistant remains unchanged/i);
});

test('page provides keyboard accessible form controls and responsive layout', () => {
  assert.match(page, /<button[^>]+type="button"/i);
  assert.match(page, /aria-live="polite"/i);
  assert.match(page, /@media\s*\(max-width/i);
});
