const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { execFileSync, spawnSync } = require("node:child_process");
const { validateState, selectBaseline, verifyNextState, SKELETON } = require("../scripts/truth-observatory-baseline.cjs");

const root = path.join(__dirname, "..");
const workflow = fs.readFileSync(path.join(root, ".github", "workflows", "truth-observatory-monitor.yml"), "utf8");
const cli = path.join(root, "scripts", "truth-observatory-baseline.cjs");

function legacyState(count = 23) {
  const sources = {};
  for (let i = 0; i < count; i++) {
    const url = "https://vendor" + i + ".example.test/pricing";
    sources[url] = { vendor: "V" + i, slug: "v" + i, url, sha256: String(i).padStart(64, "a"), checkedAt: "2026-12-04T08:49:01.200Z", contentLength: 100, excerpt: "x" };
  }
  return { schemaVersion: 1, lastRunAt: "2026-12-04T08:49:01.200Z", sources };
}
const text = (value) => JSON.stringify(value);

test("migration from the legacy branch keeps all 23 sources", () => {
  const result = selectBaseline({ mainText: null, legacyText: text(legacyState(23)), legacyStatus: "present" });
  assert.equal(result.source, "legacy-state-branch");
  assert.equal(Object.keys(result.state.sources).length, 23);
});

test("when main already has a state file, main is preferred over the legacy branch", () => {
  const main = legacyState(5);
  const result = selectBaseline({ mainText: text(main), legacyText: text(legacyState(23)), legacyStatus: "present" });
  assert.equal(result.source, "main");
  assert.equal(Object.keys(result.state.sources).length, 5);
});

test("a missing legacy state file is an error, never an empty baseline", () => {
  assert.throws(() => selectBaseline({ mainText: null, legacyText: null, legacyStatus: "present" }), /could not be read/);
});

test("a corrupt legacy state file is an error, never an empty baseline", () => {
  assert.throws(() => selectBaseline({ mainText: null, legacyText: "{ not json", legacyStatus: "present" }), /not valid JSON/);
});

test("an empty or structurally invalid legacy state is rejected", () => {
  assert.throws(() => selectBaseline({ mainText: null, legacyText: text({ schemaVersion: 1, sources: {} }), legacyStatus: "present" }), /no sources/);
  assert.throws(() => selectBaseline({ mainText: null, legacyText: text({ schemaVersion: 2, sources: legacyState(2).sources }), legacyStatus: "present" }), /schemaVersion/);
  assert.throws(() => selectBaseline({ mainText: null, legacyText: text({ schemaVersion: 1, sources: [] }), legacyStatus: "present" }), /sources must be an object/);
});

test("a corrupt main state file stops the run instead of falling back to the legacy branch", () => {
  assert.throws(() => selectBaseline({ mainText: "{bad", legacyText: text(legacyState(23)), legacyStatus: "present" }), /Baseline on main/);
});

test("a source entry whose url does not match its key is rejected", () => {
  const state = legacyState(2);
  const [a] = Object.keys(state.sources);
  state.sources[a].url = "https://elsewhere.example.test/";
  assert.match(validateState(state).join(" "), /does not match its url/);
});

test("only a confirmed-absent legacy branch with no main state yields the bootstrap baseline", () => {
  const result = selectBaseline({ mainText: null, legacyText: null, legacyStatus: "absent" });
  assert.equal(result.source, "bootstrap-empty");
  assert.deepEqual(result.state, SKELETON);
});

test("an unknown legacy status stops the run", () => {
  assert.throws(() => selectBaseline({ mainText: null, legacyText: null, legacyStatus: "unknown" }), /status is unknown/);
});

test("verification passes when every baseline source is kept", () => {
  const baseline = legacyState(23);
  const next = JSON.parse(text(baseline));
  next.lastRunAt = "2026-12-10T00:00:00.000Z";
  assert.deepEqual(verifyNextState(baseline, next), []);
});

test("verification fails when a baseline source disappears", () => {
  const baseline = legacyState(23);
  const next = JSON.parse(text(baseline));
  delete next.sources[Object.keys(next.sources)[0]];
  assert.match(verifyNextState(baseline, next).join(" "), /missing from the new state/);
});

test("verification fails when the event history shrinks", () => {
  const baseline = { ...legacyState(3), events: Array.from({ length: 10 }, (_, i) => ({ id: i })) };
  const next = { ...JSON.parse(text(baseline)), events: [] };
  assert.match(verifyNextState(baseline, next).join(" "), /event history shrank/);
});

test("verification fails on a structurally broken new state", () => {
  const baseline = legacyState(3);
  assert.notEqual(verifyNextState(baseline, { schemaVersion: 1 }).length, 0);
});

test("the CLI writes nothing when selection fails, so a failed migration cannot leave an empty baseline behind", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "baseline-"));
  const out = path.join(dir, "baseline.json");
  const result = spawnSync(process.execPath, [cli, "select", "-", path.join(dir, "missing.json"), "present", out], { encoding: "utf8" });
  assert.notEqual(result.status, 0);
  assert.equal(fs.existsSync(out), false);
  fs.rmSync(dir, { recursive: true, force: true });
});

// Runs the real "Stop when main moved" step from the workflow against a temporary repository.
function raceStepScript() {
  const start = workflow.indexOf("- name: Stop when main moved since collection");
  assert.ok(start > -1, "race step exists");
  const runAt = workflow.indexOf("run: |", start);
  const body = workflow.slice(runAt + "run: |".length);
  const lines = [];
  for (const line of body.split("\n").slice(1)) {
    if (/^      - name:/.test(line) || /^  [a-z-]+:$/.test(line)) break;
    lines.push(line.replace(/^ {10}/, ""));
  }
  return lines.join("\n");
}

function makeRepo() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "race-"));
  const git = (...args) => execFileSync("git", args, { cwd: dir, encoding: "utf8" }).trim();
  git("init", "-q");
  git("config", "user.email", "t@example.test");
  git("config", "user.name", "t");
  fs.writeFileSync(path.join(dir, "a.txt"), "one\n");
  git("add", "a.txt");
  git("commit", "-q", "-m", "one");
  const sha = git("rev-parse", "HEAD");
  return { dir, git, sha };
}

function runRace(dir, baseSha) {
  const script = path.join(dir, "race-step.sh");
  fs.writeFileSync(script, raceStepScript());
  return spawnSync("bash", [script], { cwd: dir, encoding: "utf8", env: { ...process.env, BASE_SHA: baseSha } });
}

test("propose stops when main has moved since collection, and says so", () => {
  const repo = makeRepo();
  fs.writeFileSync(path.join(repo.dir, "a.txt"), "two\n");
  repo.git("commit", "-q", "-am", "two");
  const result = runRace(repo.dir, repo.sha);
  assert.notEqual(result.status, 0);
  assert.match(result.stdout, /main moved from/);
  fs.rmSync(repo.dir, { recursive: true, force: true });
});

test("propose continues when main has not moved since collection", () => {
  const repo = makeRepo();
  const result = runRace(repo.dir, repo.sha);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  fs.rmSync(repo.dir, { recursive: true, force: true });
});

test("propose stops when the collection did not record a base commit", () => {
  const repo = makeRepo();
  const result = runRace(repo.dir, "");
  assert.notEqual(result.status, 0);
  fs.rmSync(repo.dir, { recursive: true, force: true });
});

test("the race guard runs before any artifact is applied, and collect records the base commit", () => {
  const guard = workflow.indexOf("Stop when main moved since collection");
  const apply = workflow.indexOf("Apply only the allowed files");
  assert.ok(guard > -1 && apply > guard, "guard precedes apply");
  assert.match(workflow, /base_sha: \$\{\{ steps\.base\.outputs\.sha \}\}/);
  assert.match(workflow, /echo "sha=\$\(git rev-parse HEAD\)" >> "\$GITHUB_OUTPUT"/);
});

test("the baseline is restored before the monitor runs and verified after it", () => {
  const restore = workflow.indexOf("Restore the source baseline");
  const monitor = workflow.indexOf("node scripts/truth-observatory-monitor.cjs");
  const verify = workflow.indexOf("truth-observatory-baseline.cjs verify");
  assert.ok(restore > -1 && restore < monitor, "restore precedes monitor");
  assert.ok(verify > monitor, "verify follows monitor");
});

test("the legacy branch is only read, never written or deleted", () => {
  assert.match(workflow, /gh api "repos\/\$GITHUB_REPOSITORY\/branches\/\$LEGACY_STATE_BRANCH"/);
  assert.doesNotMatch(workflow, /truth-observatory-state[^\n]*(push|delete|--force)/);
  assert.doesNotMatch(workflow, /-X (DELETE|PUT|PATCH|POST)/);
});

test("an unknown legacy lookup failure stops collection instead of assuming an absent branch", () => {
  assert.match(workflow, /Could not check the legacy state branch; stopping without a baseline/);
});

test("the monitor keeps its source cap and state path", () => {
  const monitor = fs.readFileSync(path.join(root, "scripts", "truth-observatory-monitor.cjs"), "utf8");
  assert.match(monitor, /const MAX_SOURCES = 30;/);
  assert.match(monitor, /\.truth-observatory\/source-monitor-state\.json/);
});

test("trust center and price tracker still read the same report path and keys", () => {
  const trust = fs.readFileSync(path.join(root, "trust-center", "index.html"), "utf8");
  const tracker = fs.readFileSync(path.join(root, "price-tracker", "index.html"), "utf8");
  assert.match(trust, /\/features\/truth-observatory-monitor\.json/);
  assert.match(tracker, /\/features\/truth-observatory-monitor\.json/);
});

test("a source that has only failed so far is a valid baseline entry, as the monitor writes it", () => {
  const state = legacyState(2);
  state.sources["https://new.example.test/pricing"] = { vendor: "New", slug: "new", url: "https://new.example.test/pricing", lastAttemptAt: "2026-12-10T00:00:00.000Z", lastError: "offline", verified: false };
  assert.deepEqual(validateState(state), []);
  assert.deepEqual(validateState(JSON.parse(JSON.stringify(state))), []);
});

test("a source with neither a fingerprint nor a fetch attempt is rejected", () => {
  const state = legacyState(2);
  state.sources["https://empty.example.test/"] = { url: "https://empty.example.test/" };
  assert.match(validateState(state).join(" "), /neither a valid sha256 nor a recorded fetch attempt/);
});
