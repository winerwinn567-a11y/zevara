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


test('legacy feature pages retain their original colors and component styling', () => {
  assert.doesNotMatch(html, /body\.hybrid-legacy-open #main-content>section:not\(#hybrid-home\)\s*\{[^}]*background\s*:/s);
  assert.doesNotMatch(html, /body\.hybrid-legacy-open #main-content>section:not\(#hybrid-home\) h[1-3][^{]*\{[^}]*color\s*:/s);
  assert.doesNotMatch(html, /body\.hybrid-legacy-open #browse \.tool-card\s*\{[^}]*border-radius\s*:/s);
});

test('the Hybrid homepage keeps the original Manus navigation order and removes the extra More/Chatbot nav items', () => {
  const nav = html.match(/<nav class="hybrid-links" aria-label="Primary navigation">([\\s\\S]*?)<\\/nav>/)?.[1] || '';
  const anchors = ['<a class="active" href="#hybrid-home">Home', '<a href="#browse">Discover', '<a href="#articles">SaaS Reviews', '<summary>Comparisons', '<summary>Alternatives', '<a href="#articles">Guides'];
  const positions = anchors.map(token => nav.indexOf(token));
  assert.ok(positions.every(position => position >= 0), 'missing a primary navigation item');
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b), 'primary navigation order differs from the Hybrid design');
  assert.doesNotMatch(nav, /<summary>More/);
  assert.doesNotMatch(nav, /AI Chatbot/);
});

test('the Hybrid homepage uses evidence-qualified score copy and live published article content', () => {
  const home = html.slice(html.indexOf('<div id="hybrid-home"'), html.indexOf('<!-- LEGACY DECISION OS'));
  assert.match(home, /Evidence-led/);
  assert.match(home, /Pending/);
  assert.doesNotMatch(home, /9\\.6\\s*<small>\\/10/);
  assert.match(home, /hybrid-latest-articles/);
});
