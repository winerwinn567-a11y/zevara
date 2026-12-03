const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const home = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const features = fs.readFileSync(path.join(__dirname, '..', 'features', 'index.html'), 'utf8');

test('all five homepage intelligence pillars are full-card, touch-friendly links', () => {
  const groups = ['discovery', 'analysis', 'market', 'trust', 'workspace'];
  for (const group of groups) {
    const card = home.match(new RegExp('<a\\b(?=[^>]*data-feature-group="' + group + '")[^>]*>[\\s\\S]*?<\\/a>'));
    assert.ok(card, 'missing clickable pillar card: ' + group);
    assert.match(card[0], new RegExp('href="/features/\\?group=' + group + '"'));
    assert.match(card[0], /class="[^"]*pillar-link/);
    assert.match(card[0], /aria-label=/);
    assert.match(card[0], /touch-action:\s*manipulation/);
    assert.match(card[0], /class="pillar-cta"/);
  }
});

test('feature directory reads the pillar query and renders the matching category', () => {
  assert.match(features, /GROUP_MAP\[new URLSearchParams\(location\.search\)\.get\("group"\)\]/);
  assert.match(features, /active!==g/);
  for (const group of ['discovery', 'analysis', 'market', 'trust', 'workspace']) {
    assert.match(home, new RegExp('data-feature-group="' + group + '"'));
  }
});
