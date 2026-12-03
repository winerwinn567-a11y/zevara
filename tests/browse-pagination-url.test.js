const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "../browse/index.html"), "utf8");

test("Browse Tools searches the full catalog and paginates results", () => {
  assert.match(html, /const PAGE_SIZE\s*=\s*24/);
  assert.match(html, /id="pagination"/);
  assert.match(html, /searchCatalog\(state\.query,state\.catalog,state\.catalog\.length\)/);
  assert.match(html, /items\.slice\(start,end\)/);
  assert.match(html, /Showing .* of .* software records/);
});

test("Browse Tools stores query, category, sort and page in shareable URL state", () => {
  for (const key of ["q", "category", "sort", "page"]) {
    assert.ok(html.includes('params.get("' + key + '")'), "missing URL parameter " + key);
  }
  assert.match(html, /history\.pushState/);
  assert.match(html, /history\.replaceState/);
  assert.match(html, /addEventListener\(["']popstate["']/);
});

test("changing filters resets pagination and browser back restores URL state", () => {
  assert.match(html, /state\.page\s*=\s*1/);
  assert.match(html, /function restoreBrowseUrl\s*\(/);
  assert.match(html, /function syncBrowseUrl\s*\(/);
});
