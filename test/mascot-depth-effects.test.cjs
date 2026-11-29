const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const start = html.indexOf('<style id="zevara-mascot-immersive-depth-v2">');
const end = html.indexOf('</style>', start);
const immersive = start >= 0 && end > start ? html.slice(start, end) : '';

test('hero mascot is genuinely oversized on desktop and mobile', () => {
  assert.ok(immersive.includes('width:min(46vw,540px)!important'));
  assert.ok(immersive.includes('width:min(88vw,420px)!important'));
});

test('mascot is presented without a visible rectangular image card or clipping frame', () => {
  assert.ok(immersive.includes('background:transparent!important'));
  assert.ok(immersive.includes('overflow:visible!important'));
  assert.ok(immersive.includes('border-radius:0!important'));
  assert.ok(immersive.includes('box-shadow:none!important'));
});

test('mascot has visible multi-layer 3D depth, lighting and motion', () => {
  assert.ok(immersive.includes('perspective:1400px'));
  assert.ok(immersive.includes('transform-style:preserve-3d'));
  assert.ok(immersive.includes('rotateY('));
  assert.ok(immersive.includes('radial-gradient'));
  assert.ok(immersive.includes('@keyframes zm-immersive-float-v2'));
});

test('motion effects respect reduced-motion preferences', () => {
  assert.ok(immersive.includes('prefers-reduced-motion:reduce'));
});
