const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const articlePage = fs.readFileSync(path.join(__dirname, '..', 'api', 'article-page.js'), 'utf8');

test('privacy and terms identify the operator and explain local storage', () => {
  const privacy = html.slice(html.indexOf('id="modal-privacy"'), html.indexOf('id="modal-terms"'));
  const terms = html.slice(html.indexOf('id="modal-terms"'), html.indexOf('id="modal-cookies"'));
  assert.match(privacy, /Erwin Prasetya/);
  assert.match(privacy, /Saved Stacks/);
  assert.match(privacy, /localStorage/);
  assert.match(terms, /Erwin Prasetya/);
});

test('cookie policy is linked from navigation, legal footer, and article pages', () => {
  assert.match(html, /id="modal-cookies"/);
  assert.match(html, /Cookie &amp; Storage Policy/);
  assert.match(html, /does not currently send newsletter emails/);
  assert.match(articlePage, /<a href=\"\\/cookies\">Cookie &amp; Storage Policy<\\/a>/);
});

test('affiliate disclosure identifies the active programs without implying endorsement', () => {
  const disclosure = html.slice(html.indexOf('id="modal-disclosure"'), html.indexOf('id="modal-privacy"'));
  assert.match(disclosure, /ActiveCampaign/);
  assert.match(disclosure, /GetResponse/);
  assert.match(disclosure, /Systeme\.io/);
  assert.match(disclosure, /does not mean the provider endorses Zevara/);
});

test('article affiliate disclosure appears before the title and hero image', () => {
  assert.match(articlePage, /'<main>' \+ disclosure \+ '<div class="eyebrow">'/);
  assert.match(articlePage, /Advertising \/ Affiliate disclosure/);
  assert.match(articlePage, /at no additional cost to you/);
});
