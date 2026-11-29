const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const articlePage = fs.readFileSync(path.join(__dirname, '..', 'api', 'article-page.js'), 'utf8');

test('privacy notice describes Vercel Analytics and Saved Stacks browser storage accurately', () => {
  const privacy = html.slice(html.indexOf('id="modal-privacy"'), html.indexOf('id="modal-terms"'));
  assert.match(privacy, /Vercel Web Analytics/);
  assert.match(privacy, /localStorage/);
  assert.match(privacy, /Saved Stacks/);
  assert.match(privacy, /not synced to a Zevara account/);
});

test('a public Cookie and Browser Storage Policy is linked from navigation and footers', () => {
  assert.match(html, /id="modal-cookies"/);
  assert.match(html, /Cookie &amp; Storage Policy/);
  assert.match(html, /third-party website or affiliate network/);
  assert.match(html, /does not currently send newsletter emails/);
  assert.ok((html.match(/#modal-cookies/g) || []).length >= 2);
  assert.match(html, /onclick="document\.getElementById\('modal-cookies'\)/);
  assert.match(articlePage, /#modal-cookies/);
});

test('affiliate disclosure identifies all confirmed affiliate partners without implying endorsement', () => {
  const disclosure = html.slice(html.indexOf('id="modal-disclosure"'), html.indexOf('id="modal-cookies"'));
  assert.match(disclosure, /ActiveCampaign/);
  assert.match(disclosure, /GetResponse/);
  assert.match(disclosure, /Systeme\.io/);
  assert.match(disclosure, /does not mean the provider endorses Zevara/);
});

test('Terms identify the site operator and preserve mandatory consumer rights', () => {
  const terms = html.slice(html.indexOf('id="modal-terms"'), html.indexOf('id="modal-disclosure"'));
  assert.match(terms, /Erwin Prasetya/);
  assert.match(terms, /mandatory consumer rights/);
});
