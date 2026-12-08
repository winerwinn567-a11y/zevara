const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { withoutTimestamps, sameReport, unchangedFromFiles } = require("../scripts/truth-observatory-compare.cjs");

const root = path.join(__dirname, "..");
const real = JSON.parse(fs.readFileSync(path.join(root, "features", "truth-observatory-monitor.json"), "utf8"));
const clone = (v) => JSON.parse(JSON.stringify(v));

function retime(report) {
  const r = clone(report);
  const later = "2099-01-01T00:00:00.000Z";
  r.generatedAt = later;
  (r.sources || []).forEach((s) => { if (s.checkedAt) s.checkedAt = later; });
  (r.failures || []).forEach((f) => { if (f.checkedAt) f.checkedAt = later; });
  (r.changes || []).forEach((c) => { if (c.changedAt) c.changedAt = later; });
  (r.newSources || []).forEach((n) => { if (n.firstCheckedAt) n.firstCheckedAt = later; });
  return r;
}

test("the real report is recognised as unchanged after a timestamp-only rewrite", () => {
  assert.ok(real.sources.length > 0, "fixture has sources");
  assert.equal(sameReport(real, retime(real)), true);
});

test("an identical report is unchanged", () => {
  assert.equal(sameReport(real, clone(real)), true);
});

test("a changed content hash is a change, even nested inside a source", () => {
  const r = clone(real);
  r.sources[0].sha256 = "0".repeat(64);
  assert.equal(sameReport(real, r), false);
});

test("a changed summary count nested in the report is a change", () => {
  const r = retime(real);
  r.summary.monitored = r.summary.monitored + 1;
  assert.equal(sameReport(real, r), false);
});

test("an added source is a change", () => {
  const r = retime(real);
  r.sources.push({ ...clone(r.sources[0]), slug: "new-vendor", url: "https://example.test/pricing" });
  assert.equal(sameReport(real, r), false);
});

test("a removed source is a change", () => {
  const r = retime(real);
  r.sources.pop();
  assert.equal(sameReport(real, r), false);
});

test("a reordered source array is a change, because arrays keep their order", () => {
  const r = retime(real);
  if (r.sources.length < 2) assert.fail("fixture needs at least two sources");
  [r.sources[0], r.sources[1]] = [r.sources[1], r.sources[0]];
  assert.equal(sameReport(real, r), false);
});

test("an empty report is a change against a populated one, and two empty reports match", () => {
  assert.equal(sameReport(real, { schemaVersion: 1 }), false);
  assert.equal(sameReport({}, {}), true);
});

test("a non-time field whose name ends in At is compared, not ignored", () => {
  const before = { schemaVersion: 1, fooAt: "pending" };
  assert.equal(sameReport(before, { schemaVersion: 1, fooAt: "approved" }), false);
  assert.equal(sameReport(before, { schemaVersion: 1, fooAt: 5 }), false);
});

test("a time field whose name ends in At is ignored only when it holds an ISO timestamp or null", () => {
  assert.equal(sameReport({ x: 1, fooAt: "2026-12-01T00:00:00Z" }, { x: 1, fooAt: "2027-02-02T10:00:00.123+07:00" }), true);
  assert.equal(sameReport({ x: 1, fooAt: null }, { x: 1, fooAt: "2027-02-02T10:00:00Z" }), true);
  assert.equal(sameReport({ x: 1, fooAt: "2026-12-01" }, { x: 2, fooAt: "2026-12-01" }), false);
});

test("a field that is not a timestamp is kept even at the top level and in nested objects", () => {
  const stripped = withoutTimestamps({ a: { checkedAt: "2026-01-01T00:00:00Z", keep: 1 }, list: [{ at: "x", recoveredAt: "2026-01-01T00:00:00Z" }] });
  assert.deepEqual(stripped, { a: { keep: 1 }, list: [{ at: "x" }] });
});

test("unreadable or missing inputs count as changed", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "compare-"));
  const good = path.join(dir, "good.json");
  const broken = path.join(dir, "broken.json");
  fs.writeFileSync(good, JSON.stringify(real));
  fs.writeFileSync(broken, "{ not json");
  assert.equal(unchangedFromFiles(path.join(dir, "missing.json"), good), false);
  assert.equal(unchangedFromFiles(broken, good), false);
  assert.equal(unchangedFromFiles(good, good), true);
  fs.rmSync(dir, { recursive: true, force: true });
});
