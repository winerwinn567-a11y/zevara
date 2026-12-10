const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

test('D1.3 verification workflows support manual dispatch and work-branch CI', () => {
  const workflows = [
    '.github/workflows/catalog-foundation-tests.yml',
    '.github/workflows/benitezh-tests.yml',
    '.github/workflows/zevara-regression-tests.yml',
  ];

  for (const workflow of workflows) {
    const source = fs.readFileSync(path.join(__dirname, '..', workflow), 'utf8');
    assert.match(
      source,
      /^  workflow_dispatch:\s*$/m,
      `${workflow} must expose workflow_dispatch for recovery runs`,
    );
    assert.match(
      source,
      /^      - ['"]work\/\*\*['"]\s*$/m,
      `${workflow} must run on work branches`,
    );
  }
});
