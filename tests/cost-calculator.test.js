const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'cost-calculator', 'index.html'), 'utf8');

test('calculator root CSS rule closes before the global selector', () => {
  assert.match(html, /--shadow:[^}]+\}\s*\*\s*\{/s);
});

test('calculator clears every result when inputs are invalid', () => {
  const catchBlock = html.match(/catch\s*\(error\)\s*\{([\s\S]*?)\n\s*\}/);
  assert.ok(catchBlock, 'calculator should handle invalid input');
  assert.match(catchBlock[1], /for\s*\(const id of \['total','total-small','subscription','usage','setup','tax-total','per-seat'\]\)/);
  assert.match(catchBlock[1], /\$\(id\)\.textContent\s*=\s*'—'/);
  assert.match(catchBlock[1], /\$\('period'\)\.textContent/);
});

test('calculator exposes validation feedback accessibly', () => {
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /\$\('status'\)\.textContent\s*=\s*error\.message/);
});


test("calculator labels whole-account costs and explains tool-seat averaging", () => {
  assert.match(html, /whole-account subscription/i);
  assert.match(html, /not per-seat prices/i);
  assert.match(html, /tool-seat/i);
});
