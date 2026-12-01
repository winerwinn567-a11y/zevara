const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('BENITEZH homepage has unique IDs and no duplicate active feature mounts', () => {
  const markup = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  const ids = [...markup.matchAll(/\bid=["']([^"']+)["']/gi)].map(match => match[1]);
  const counts = new Map();
  for (const id of ids) counts.set(id, (counts.get(id) || 0) + 1);
  const duplicates = [...counts].filter(([, count]) => count > 1);
  assert.deepEqual(duplicates, [], 'duplicate HTML IDs make feature routes and controls ambiguous');
  for (const id of ['benitezh-tools', 'zevara-published-articles', 'newsletter']) {
    assert.equal(counts.get(id), 1, 'expected exactly one #' + id);
  }
});

test('the homepage document has one opening and closing body/html element', () => {
  assert.equal((html.match(/<html\b/gi) || []).length, 1);
  assert.equal((html.match(/<\/html>/gi) || []).length, 1);
  assert.equal((html.match(/<body\b/gi) || []).length, 1);
  assert.equal((html.match(/<\/body>/gi) || []).length, 1);
});
