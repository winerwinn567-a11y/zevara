const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'vercel.json'), 'utf8'));

test('all 23 Hybrid image references are routed through the original asset pack', () => {
  const paths = [...new Set([...html.matchAll(/(?:https:\/\/zevara-nine\.vercel\.app)?\/(hybrid\/[^'" )]+\.png)/g)].map(match => match[1]))];
  assert.equal(paths.length, 23, 'expected the complete original Hybrid image set');
  const rewrite = config.rewrites.find(rule => rule.source === '/hybrid/:path*');
  assert.ok(rewrite, 'missing Hybrid asset rewrite');
  assert.equal(rewrite.destination, 'https://vercel-project-deployment-87faws4b4-winerwinn.vercel.app/hybrid/:path*');
});

test('the mobile category strip is swipe-scrollable without changing its visual design', () => {
  assert.match(html, /#hybrid-home \.hybrid-categories\s*\{[^}]*overflow-x\s*:\s*auto/s);
});
