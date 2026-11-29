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
  const nav = html.match(/<nav class="hybrid-links" aria-label="Primary navigation">([\s\S]*?)<\/nav>/)?.[1] || '';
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

test('Saved Stacks has a direct Tools menu route into the preserved Decision OS app', () => {
  assert.match(html, /<a href="#saved-stacks">Saved Stacks<\/a>/);
  assert.match(html, /raw==='saved-stacks'[\s\S]*zevara:open-saved-stacks/);
  assert.match(html, /window\.addEventListener\("zevara:open-saved-stacks"/);
  assert.match(html, /n\("saved"\)/);
});


function extractJsonArrayAfter(marker) {
  const markerIndex = html.indexOf(marker);
  assert.ok(markerIndex >= 0, 'missing data declaration: ' + marker);
  const start = html.indexOf('[', markerIndex + marker.length);
  assert.ok(start >= 0, 'missing array after ' + marker);
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < html.length; index += 1) {
    const character = html[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character.charCodeAt(0) === 92) escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') inString = true;
    else if (character === '[') depth += 1;
    else if (character === ']') {
      depth -= 1;
      if (depth === 0) return JSON.parse(html.slice(start, index + 1));
    }
  }
  assert.fail('unterminated JSON array after ' + marker);
}

test('every Legacy vendor record and its meaningful data fields are preserved in the Hybrid catalog', () => {
  const legacyTools = extractJsonArrayAfter('var ZEVARA_TOOLS =');
  const hybridTools = extractJsonArrayAfter('var rn=');
  assert.equal(legacyTools.length, 51, 'Legacy source catalog count changed; review intentionally');
  const hybridBySlug = new Map(hybridTools.map(tool => [tool.slug, tool]));
  const fields = ['name','cat','category','price','priceFree','rating','reviews','bestFor','desc','pros','cons','affiliate','affiliateUrl','zevaraScore','risk','alternatives','g2Link','capterraLink','pricingLink','featuresLink'];
  for (const legacy of legacyTools) {
    const hybrid = hybridBySlug.get(legacy.slug);
    assert.ok(hybrid, 'Legacy tool missing from Hybrid: ' + legacy.name);
    for (const field of fields) {
      assert.notEqual(hybrid[field], undefined, legacy.name + ' lost field ' + field);
    }
    for (const field of fields) {
      let oldValue = legacy[field];
      let newValue = hybrid[field];
      if ((field === 'rating' || field === 'zevaraScore') && oldValue === 0 && newValue === null) continue;
      if (field === 'risk' && oldValue === 'med' && newValue === 'medium') continue;
      assert.deepEqual(newValue, oldValue, legacy.name + ' changed ' + field);
    }
  }
});

test('affiliate disclosure and FAQ structured data identify every affiliate vendor present in the catalog', () => {
  const legacyTools = extractJsonArrayAfter('var ZEVARA_TOOLS =');
  const hybridTools = extractJsonArrayAfter('var rn=');
  const affiliateNames = [...new Set([...legacyTools, ...hybridTools].filter(tool => tool.affiliate && tool.affiliateUrl).map(tool => tool.name))];
  const disclosureStart = html.indexOf('id="modal-disclosure"');
  const disclosureEnd = html.indexOf('id="modal-privacy"', disclosureStart);
  const disclosure = html.slice(disclosureStart, disclosureEnd);
  const faqStart = html.indexOf('"name": "How does Zevara make money?"');
  const faqEnd = html.indexOf('},', faqStart);
  const faq = html.slice(faqStart, faqEnd);
  for (const name of affiliateNames) {
    assert.ok(disclosure.includes(name), 'Affiliate Disclosure omits ' + name);
    assert.ok(faq.includes(name), 'structured FAQ disclosure omits ' + name);
  }
});


test('affiliate disclosure distinguishes target-market advertising rules from email-marketing laws', () => {
  const start = html.indexOf('id="modal-disclosure"');
  const end = html.indexOf('id="modal-privacy"', start);
  const disclosure = html.slice(start, end);
  assert.match(disclosure, /FTC Endorsement Guides/);
  assert.match(disclosure, /UK CAP Code \/ ASA/);
  assert.match(disclosure, /Competition Act \/ Competition Bureau/);
  assert.match(disclosure, /Australian Consumer Law/);
  assert.match(disclosure, /Email-marketing rules such as CASL are handled separately/);
  assert.doesNotMatch(disclosure, /🇯🇵 #PR JFTC/);
});


test('all preserved Legacy sections have explicit Hybrid routes or documented aliases', () => {
  const routeMatch = html.match(/var legacyRoutes=new Set\(\[([^\]]+)\]\)/);
  assert.ok(routeMatch, 'missing Legacy route registry');
  const routes = new Set([...routeMatch[1].matchAll(/'([^']+)'/g)].map(match => match[1]));
  for (const id of ['browse','compare','quiz','alternatives','how-it-works','pricing','newsletter','about','decision-os','zevara-score']) {
    assert.ok(routes.has(id), 'Legacy section has no Hybrid route: ' + id);
  }
  assert.match(html, /var aliases=\{guides:'articles',blog:'articles',comparisons:'compare',tools:'browse',reviews:'articles'\}/);
  assert.match(html, /if\(raw==='saved-stacks'\)[\s\S]*showLegacyPage\('decision-os'\)[\s\S]*zevara:open-saved-stacks/);
  assert.match(html, /if\(id==='articles'\|\|id\.indexOf\('article\/'\)===0\)[\s\S]*openArticles\(id\)/);
});

test('Hybrid Assistant and newsletter entry points preserve truthful fallback behavior', () => {
  assert.match(html, /id="zevara-star-btn"/);
  assert.match(html, /function sendZevaraChat\(\)/);
  assert.match(html, /function getZevaraReply\(msg\)/);
  assert.match(html, /Zevara assistant \(keyword-based\)/);
  assert.match(html, /function subscribeNurture\(\)/);
  assert.match(html, /var webhookUrl = ''/);
  assert.match(html, /Newsletter is not connected yet\. Email was not saved\./);
});


test('public pricing copy does not promise an unsupported fixed update cadence', () => {
  assert.doesNotMatch(html, /Pricing updated monthly|Pricing monthly, ratings quarterly|verify pricing monthly/i);
  assert.match(html, /do not guarantee real-time or fixed monthly updates/);
});


test('Legacy affiliate links are qualified for search and external new-tab links are isolated', () => {
  assert.match(html, /t\.affiliate \? ' sponsored' : ''\) \+ ' noopener"/);
  assert.match(html, /alt\.affiliate \? ' sponsored' : ''\) \+ ' noopener noreferrer"/);
  assert.match(html, /rel="nofollow sponsored noopener"/);
});


test('newsletter copy does not imply the disabled signup is collecting emails or sending mail', () => {
  assert.match(html, /Newsletter is not connected yet; email is not saved/);
  assert.doesNotMatch(html, /No spam\. Unsubscribe anytime/);
  assert.match(html, /US CAN-SPAM/);
  assert.match(html, /Canada CASL/);
  assert.match(html, /UK PECR/);
  assert.match(html, /Australia’s Spam Act 2003/);
});


function extractJsonObjectAfter(marker) {
  const markerIndex = html.indexOf(marker);
  assert.ok(markerIndex >= 0, 'missing object declaration: ' + marker);
  const start = html.indexOf('{', markerIndex + marker.length);
  assert.ok(start >= 0, 'missing object after ' + marker);
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < html.length; index += 1) {
    const character = html[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character.charCodeAt(0) === 92) escaped = true;
      else if (character === '"') inString = false;
      continue;
    }
    if (character === '"') inString = true;
    else if (character === '{') depth += 1;
    else if (character === '}') {
      depth -= 1;
      if (depth === 0) return JSON.parse(html.slice(start, index + 1));
    }
  }
  assert.fail('unterminated JSON object after ' + marker);
}

test('every Legacy vendor has a five-source verification record and methodology counts match', () => {
  const checks = extractJsonObjectAfter('VERIFIED_SOURCE_CHECKS =');
  assert.equal(Object.keys(checks).length, 51, 'all Legacy vendors must have a source-check record');
  for (const [vendor, sources] of Object.entries(checks)) {
    assert.equal(Object.keys(sources).length, 5, vendor + ' must have five source slots');
  }
  const counts = {};
  for (const sources of Object.values(checks)) {
    for (const source of Object.values(sources)) counts[source.status] = (counts[source.status] || 0) + 1;
  }
  assert.deepEqual(counts, { verified: 245, not_found: 10 });
  assert.match(html, /245\/255 checks verified/);
  assert.match(html, /245 verified · 10 not found · 0 needs review/);
  assert.equal(checks['systeme-io'].productHunt.status, 'not_found');
  assert.match(checks['systeme-io'].trustRadius.note, /\$27\/month/);
  assert.equal(checks.intercom.g2.status, 'not_found');
  assert.equal(checks.intercom.trustRadius.status, 'verified');
  assert.equal(Object.values(checks).flatMap(sources => Object.values(sources)).filter(source => source.status === 'needs_review').length, 0);
});


test('privacy and storage notices reflect the actual Vercel Analytics, localStorage, and newsletter setup', () => {
  assert.match(html, /Vercel Web Analytics uses cookieless, aggregated page-view measurement/);
  assert.doesNotMatch(html, /Analytics cookies require your consent|Accept All|Essential Only/);
  assert.match(html, /Vercel says its analytics does not use cookies/);
  assert.match(html, /request-derived visitor hash that is discarded after 24 hours/);
  assert.match(html, /Saved Stacks and certain site preferences are stored in browser localStorage/);
  assert.match(html, /newsletter signup is currently disconnected/);
  assert.match(html, /Email addresses entered in the form are not transmitted or saved/);
});


test('privacy notice identifies the individual operator and uses one confirmed public contact consistently', () => {
  assert.match(html, /Zevara is an independent website operated by Erwin Prasetya, an individual based in Indonesia/);
  assert.match(html, /mailto:winerwinn567@gmail\.com/);
  assert.doesNotMatch(html, /hello@zevara\.(?:com|app)/);
  assert.match(html, /Privacy requests: winerwinn567@gmail\.com/);
});


test('privacy notice explains Vercel processing, international transfers, retention limits, third-party links and regulator routes', () => {
  const privacy = html.slice(html.indexOf('id="modal-privacy"'), html.indexOf('id="modal-terms"'));
  assert.match(privacy, /Vercel Data Processing Addendum/);
  assert.match(privacy, /primary processing facilities are in the United States/);
  assert.match(privacy, /visitor hash used by Web Analytics is automatically discarded after 24 hours/);
  assert.match(privacy, /has not independently verified a fixed retention period/);
  assert.match(privacy, /Third-Party Links and Affiliate Programs/);
  assert.match(privacy, /Information Commissioner's Office/);
  assert.match(privacy, /Office of the Privacy Commissioner of Canada/);
  assert.match(privacy, /Office of the Australian Information Commissioner/);
  assert.match(privacy, /California Privacy Protection Agency/);
});
