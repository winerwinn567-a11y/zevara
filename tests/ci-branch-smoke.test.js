const test = require('node:test');
const assert = require('node:assert/strict');

test('GitHub-hosted D1.3 work-branch runner has the expected Node runtime', () => {
  assert.match(process.version, /^v(20|22)\./);
  assert.equal(process.platform, 'linux');
});
