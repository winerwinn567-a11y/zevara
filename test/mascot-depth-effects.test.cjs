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

test('expression controller initializes after the deferred mascot library is ready', () => {
  const init = html.slice(html.indexOf('<script id="zevara-mascot-expression-init">'));
  assert.ok(init.includes('function initMascotExpressions'));
  assert.ok(init.includes('window.ZevaraHeroMascot'));
  assert.ok(init.includes('function waitForMascotLibrary'));
  assert.ok(init.includes('setTimeout(waitForMascotLibrary,100)'));
});

test('mascot has automatic expression cycling and visible text speech', () => {
  const init = html.slice(html.indexOf('<script id="zevara-mascot-expression-init">'));
  assert.ok(init.includes('setInterval'));
  assert.ok(init.includes('speechQueue'));
  assert.ok(init.includes('message.textContent'));
  assert.ok(init.includes('mascot.set'));
});

test('mascot motion and face overlay are explicitly animated and visible', () => {
  assert.ok(html.includes('#zevara-mascot .zm-character{'));
  assert.ok(html.includes('.zm-face{'));
  assert.ok(html.includes('animation:zm-idle-breathe'));
  assert.ok(html.includes('zm-expression-bob 6.2s ease-in-out infinite'));
});

test('expression controller never paints white masks over the mascot original eyes or mouth', () => {
  const mascotJs = fs.readFileSync(path.join(__dirname, '..', 'assets', 'zevara-hero-mascot.js'), 'utf8');
  assert.ok(mascotJs.includes('function render(svg, name)'));
  assert.ok(mascotJs.includes("svg.innerHTML = '';"));
  assert.ok(!mascotJs.includes('zmBlinkCover'));
  assert.ok(!mascotJs.includes('zmCover'));
});

test('mascot has two visible animated arms with a waving motion', () => {
  const armStyle = html.slice(html.indexOf('<style id="zevara-mascot-arm-motion-v1">'));
  assert.ok(armStyle.includes('#zevara-mascot .zm-stage::before'));
  assert.ok(armStyle.includes('#zevara-mascot .zm-stage::after'));
  assert.ok(armStyle.includes('@keyframes zm-arm-wave-left'));
  assert.ok(armStyle.includes('@keyframes zm-arm-wave-right'));
  assert.ok(armStyle.includes('transform-origin'));
  assert.ok(armStyle.includes('prefers-reduced-motion:reduce'));
});
