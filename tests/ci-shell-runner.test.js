const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('D1.3 CI workflows avoid blocked remote actions and fetch the current ref', () => {
  const workflows = [
    '.github/workflows/catalog-foundation-tests.yml',
    '.github/workflows/benitezh-tests.yml',
    '.github/workflows/zevara-regression-tests.yml',
  ];

  for (const workflow of workflows) {
    const source = fs.readFileSync(path.join(__dirname, '..', workflow), 'utf8');
    assert.doesNotMatch(source, /^\s*uses:\s*actions\//m, `${workflow} must not require blocked remote actions`);
    assert.match(source, /git -C source fetch --depth=1 origin "\$GITHUB_REF"/, `${workflow} must fetch the current ref`);
    assert.ok(source.includes('workflow_dispatch:'), `${workflow} must support manual recovery runs`);
  }
});

test('GitHub-hosted runner provides Linux and Node 20 or newer', () => {
  const major = Number(process.versions.node.split('.')[0]);
  assert.ok(major >= 20, `Node 20 or newer is required; received ${process.version}`);
  assert.equal(process.platform, 'linux');
});
