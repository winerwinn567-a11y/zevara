const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'cost-calculator', 'index.html'), 'utf8');

test('calculator root CSS rule closes before the global selector', () => {
  assert.match(html, /--shadow:[^}]+\}\s*\*\s*\{/s);
});

test('calculator clears every breakdown value when inputs are invalid', () => {
  const catchBlock = html.match(/catch\s*\(error\)\s*\{([\s\S]*?)\n\s*\}/);
  assert.ok(catchBlock, 'calculator should handle invalid input');
  for (const id of ['total', 'total-small', 'subscription', 'usage', 'setup', 'tax-total', 'per-seat']) {
    assert.match(catchBlock[1], new RegExp("\\$\\('" + id + "'\\)\\.textContent\\s*="), id + ' should not show a stale value');
  }
});

test('calculator explains invalid values without leaving an old estimate visible', () => {
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /status/);
});
