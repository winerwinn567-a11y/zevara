const test = require('node:test');
const assert = require('node:assert/strict');

test('GitHub-hosted D1.3 work-branch runner provides a supported Node runtime', () => {
  const major = Number(process.versions.node.split('.')[0]);
  assert.ok(major >= 20, `Node 20 or newer is required; received ${process.version}`);
  assert.equal(process.platform, 'linux');
});
