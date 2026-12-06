const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Browse loads these two classic scripts into one shared global scope.
// Each file must keep its internals out of that scope so both can load together.
const files = ['features/category-intelligence.js', 'features/software-universe.js'].map(
  (f) => [f, fs.readFileSync(path.join(__dirname, '..', f), 'utf8')]
);

test('category-intelligence and software-universe load together in one browser-like global scope', () => {
  const sandbox = {};
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const [name, source] of files) {
    assert.doesNotThrow(() => vm.runInContext(source, ctx, { filename: name }), name + ' should load without a redeclaration error');
  }
});

test('the shared global scope exposes only the intended module exports, not internal api bindings', () => {
  const sandbox = {};
  sandbox.window = sandbox;
  const ctx = vm.createContext(sandbox);
  for (const [name, source] of files) vm.runInContext(source, ctx, { filename: name });
  assert.equal(vm.runInContext('typeof api', ctx), 'undefined');
  assert.equal(typeof ctx.BENITEZHCategoryIntelligence.mapPrimaryCategory, 'function');
  assert.equal(typeof ctx.BENITEZHCategoryIntelligence.buildCategoryIndex, 'function');
  assert.equal(typeof ctx.BenitezSoftwareUniverse.expandQuery, 'function');
  assert.equal(typeof ctx.BenitezSoftwareUniverse.buildUniverse, 'function');
});

test('the Node module exports used by existing tests are unchanged', () => {
  const ci = require('../features/category-intelligence.js');
  const su = require('../features/software-universe.js');
  assert.equal(typeof ci.mapPrimaryCategory, 'function');
  assert.ok(Array.isArray(ci.PRIMARY_CATEGORIES));
  assert.equal(typeof su.expandQuery, 'function');
  assert.equal(typeof su.buildUniverse, 'function');
});
