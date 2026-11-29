const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const immersive = html.match(/<style id="zevara-mascot-immersive-depth-v2">([\\s\\S]*?)<\\/style>/)?.[1] || '';

test('hero mascot is genuinely oversized on desktop and mobile', () => {
  assert.match(immersive, /\\.zm-character[\\s\\S]*?width:\\s*min\\(.*?540px/s);
  assert.match(immersive, /@media\\s*\\(max-width:\\s*700px\\)[\\s\\S]*?width:\\s*min\\(88vw,\\s*420px\\)/);
});

test('mascot is presented without a visible rectangular image card or clipping frame', () => {
  assert.match(immersive, /\\.hybrid-hero-photo\\s*\\{[^}]*background:\\s*transparent/s);
  assert.match(immersive, /\\.hybrid-hero-photo\\s*\\{[^}]*overflow:\\s*visible/s);
  assert.match(immersive, /\\.zm-stage img\\s*\\{[^}]*background:\\s*transparent/s);
  assert.match(immersive, /\\.zm-stage img\\s*\\{[^}]*border-radius:\\s*0/s);
});

test('mascot has visible multi-layer 3D depth, lighting and motion', () => {
  assert.match(immersive, /perspective:\\s*1400px/);
  assert.match(immersive, /transform-style:\\s*preserve-3d/);
  assert.match(immersive, /rotateY\\(/);
  assert.match(immersive, /radial-gradient/);
  assert.match(immersive, /@keyframes\\s+zm-immersive-float-v2/);
});

test('motion effects respect reduced-motion preferences', () => {
  assert.match(immersive, /prefers-reduced-motion:\\s*reduce/);
});
