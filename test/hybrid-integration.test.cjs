const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const config = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'vercel.json'), 'utf8'));

test('all 22 referenced Hybrid images are routed through the original asset pack', () => {
  const paths = [...new Set([...html.matchAll(/(?:https:\/\/zevara-nine\.vercel\.app)?\/(hybrid\/[^'" )]+\.png)/g)].map(match => match[1]))];
  assert.equal(paths.length, 22, 'expected every currently referenced Hybrid image to use the original asset pack');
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

test('the Hybrid navigation preserves the approved grouped menus and exposes all core destinations', () => {
  const navStart = html.indexOf('<nav class="hybrid-links" aria-label="Primary navigation">');
  const navEnd = html.indexOf('</nav>', navStart);
  const nav = navStart >= 0 && navEnd > navStart ? html.slice(navStart, navEnd) : '';
  const groups = ['Home', 'Discover', 'SaaS Reviews', 'Compare', 'Tools', 'Resources', 'About'];
  const positions = groups.map((label, index) => index === 0 ? nav.indexOf('>Home</a>') : nav.indexOf('<summary>' + label));
  assert.ok(positions.every(position => position >= 0), 'a primary navigation group is missing');
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b), 'primary navigation groups are out of order');
  for (const label of ['Browse All SaaS Tools', 'Browse by Category', 'Compare Tools', 'Tool Matcher', 'Decision OS', 'Saved Stacks', 'BENITEZH Score', 'Free Buyer Checklist', 'SaaS Cost Calculator', 'SaaS Evaluation Scorecard', 'Newsletter', 'About BENITEZH', 'Research Methodology', 'Privacy Policy', 'Terms of Service']) {
    assert.ok(nav.includes(label), 'missing menu destination: ' + label);
  }
  assert.ok(nav.includes('<a href="/saved-stacks/">Saved Stacks</a>'));
  assert.doesNotMatch(nav, /AI Chatbot/);
});

test('the Hybrid homepage uses evidence-qualified score copy and live published article content', () => {
  const home = html.slice(html.indexOf('<div id="hybrid-home"'), html.indexOf('<!-- LEGACY DECISION OS'));
  assert.match(home, /Evidence-led/);
  assert.match(home, /Pending/);
  assert.doesNotMatch(home, /9\.6\s*<small>\/10/);
  assert.match(home, /hybrid-latest-articles/);
});

test('the Hybrid hero and Zevara Score use a stable side-by-side desktop layout', () => {
  assert.match(html, /#hybrid-home main\s*\{[^}]*display\s*:\s*grid/s);
  assert.match(html, /#hybrid-home \.hybrid-hero\s*\{[^}]*grid-column\s*:\s*1/s);
  assert.match(html, /#hybrid-home \.hybrid-score\s*\{[^}]*grid-column\s*:\s*2/s);
  assert.doesNotMatch(html, /#hybrid-home \.hybrid-hero\s*\{[^}]*margin\s*:\s*18px\s+29%/s);
  assert.match(html, /@media\s*\(max-width:\s*1100px\)[\s\S]*?#hybrid-home main\s*\{[^}]*grid-template-columns\s*:\s*minmax\(0,1fr\)/s);
});

test('legacy features open inside the Hybrid content slot rather than below the homepage', () => {
  assert.match(html, /slot\.id\s*=\s*['"]hybrid-legacy-slot['"]/);
  assert.match(html, /function showLegacyPage\(id\)/);
  assert.match(html, /slot\.appendChild\(page\)/);
  assert.match(html, /function showHome\(\)/);
  for (const id of ['browse','compare','quiz','alternatives','decision-os','zevara-score','about','newsletter']) {
    assert.ok(html.includes("'" + id + "'") || html.includes('"' + id + '"'), 'missing legacy route: ' + id);
  }
});

test('Saved Stacks opens the preserved Decision OS app in its saved view', () => {
  assert.ok(html.includes('<a href="/saved-stacks/">Saved Stacks</a>'));
  assert.ok(html.includes("raw==='saved-stacks'"));
  assert.ok(html.includes('zevara:open-saved-stacks'));
  assert.ok(html.includes('window.addEventListener("zevara:open-saved-stacks"'));
  assert.ok(html.includes('n("saved")'));
});

test('the hero uses Claude’s original mascot artwork and expression engine, not the CSS placeholder', () => {
  assert.ok(html.includes('src="/assets/zevara-mascot-hero.jpg"'));
  assert.doesNotMatch(html, /<span class="zm-body">/);
  assert.ok(html.includes('src="/assets/zevara-hero-mascot.js"'));
  const mascotScript = fs.readFileSync(path.join(__dirname, '..', 'assets', 'zevara-hero-mascot.js'), 'utf8');
  for (const state of ['welcome','happy','excited','curious','surprised','thinking','sad','sleepy','angry','celebrating']) {
    assert.match(mascotScript, new RegExp(state + ':'));
  }
  for (const asset of ['zevara-mascot-hero.jpg','zevara-mascot-icon.jpg']) {
    assert.ok(fs.statSync(path.join(__dirname, '..', 'assets', asset)).size > 1000, asset + ' should be present as a real image');
  }
});


test('the homepage uses eight consistent vector category icons instead of emoji placeholders', () => {
  const categories = html.match(/class="hybrid-category-icon"/g) || [];
  assert.equal(categories.length, 8);
  assert.match(html, /Browse<br>by Category/);
  assert.match(html, /#hybrid-home \.hybrid-category-icon\s*\{/);
});

test('affiliate program brands are shown with identifiable marks and clear trademark disclosure', () => {
  assert.match(html, /aria-label="Affiliate program brands"/);
  assert.match(html, /domain=activecampaign\.com/);
  assert.match(html, /domain=systeme\.io/);
  assert.match(html, /Brand marks are used only to identify products/);
  assert.match(html, /Affiliate links are labeled \[Ad\] where used/);
});

test('every published article card has a relevant generated-cover fallback', () => {
  assert.match(html, /\/api\/article-cover\?slug=/);
  assert.match(html, /BENITEZH editorial cover/);
  assert.match(html, /article\.image_url/);
});


test('Featured Guides use matching article cover images instead of generic topic symbols', () => {
  const featured = html.slice(html.indexOf('<ol>'), html.indexOf('</ol>', html.indexOf('<ol>')));
  assert.equal((featured.match(/class="guide-topic-media"/g) || []).length, 4);
  for (const slug of [
    'best-email-marketing-tools-2026-comparison',
    'hubspot-vs-pipedrive-2026-crm-comparison-small-business',
    'crm-data-migration-checklist',
    'systeme-io-review-2026-pricing-funnels-email'
  ]) assert.ok(featured.includes('/api/article-cover?slug=' + slug), 'missing featured cover for ' + slug);
});


test('each Hybrid menu destination opens its own matching feature view', () => {
  const nav = html.slice(html.indexOf('<nav class="hybrid-links" aria-label="Primary navigation">'));
  assert.match(nav, /<a href="\/saved-stacks\/">Saved Stacks<\/a>/);
  assert.match(html, /var hybridRoutes=new Set\(\['reviews','guides','popular-guides','hybrid-alternatives-card'\]\)/);
  assert.match(html, /function showHybridPage\(id\)/);
  for (const id of ['reviews', 'guides', 'popular-guides', 'hybrid-alternatives-card']) {
    assert.match(html, new RegExp("id=['\\\"]" + id + "['\\\"]"));
  }
  assert.doesNotMatch(html, /var aliases=\{[^}]*guides:'articles'/);
  assert.doesNotMatch(html, /var aliases=\{[^}]*reviews:'articles'/);
  assert.doesNotMatch(html, /var aliases=\{[^}]*'popular-guides':'articles'/);
  assert.match(nav, /<a href="#hybrid-alternatives-card">SaaS Comparison Hub<\/a>/);
});

test('Saved Stacks has a distinct menu action and opens its saved view', () => {
  assert.match(html, /<a href="\/saved-stacks\/">Saved Stacks<\/a>/);
  assert.match(html, /raw==='saved-stacks'[\s\S]*?zevara:open-saved-stacks/);
  assert.match(html, /window\.addEventListener\(["']zevara:open-saved-stacks["']/);
});

test('Browse by Category and Featured Tools open Browse Tools instead of hidden anchors', () => {
  assert.match(html, /raw==='browse-cats'[\s\S]*?showLegacyPage\('browse'\)/);
  assert.match(html, /raw==='top-picks'[\s\S]*?showLegacyPage\('browse'\)/);
});
