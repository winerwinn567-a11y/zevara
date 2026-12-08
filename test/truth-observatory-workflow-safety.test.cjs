const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const workflow = fs.readFileSync(path.join(root, ".github", "workflows", "truth-observatory-monitor.yml"), "utf8");
const script = fs.readFileSync(path.join(root, "scripts", "truth-observatory-monitor.cjs"), "utf8");

function job(name) {
  const start = workflow.indexOf("\n  " + name + ":\n");
  assert.ok(start > -1, "job " + name + " exists");
  const rest = workflow.slice(start + 1);
  const next = rest.slice(1).search(/\n  [a-z-]+:\n/);
  return next > -1 ? rest.slice(0, next + 1) : rest;
}

test("workflow never pushes to main directly", () => {
  assert.doesNotMatch(workflow, /git push[^\n]*\bmain\b/);
  assert.doesNotMatch(workflow, /HEAD:main/);
});

test("workflow never force-pushes or uses force-with-lease", () => {
  assert.doesNotMatch(workflow, /git push[^\n]*(--force|-f\b|--force-with-lease)/);
});

test("workflow does not run on push events", () => {
  assert.doesNotMatch(workflow, /^\s*push:\s*$/m);
});

test("default token permissions are empty and each job declares its own", () => {
  assert.match(workflow, /^permissions: \{\}$/m);
  assert.match(job("collect"), /permissions:\n\s+contents: read\n/);
  assert.doesNotMatch(job("collect"), /contents: write|pull-requests: write|issues: write/);
});

test("only propose and reconcile hold write permissions, each gated on collect", () => {
  const propose = job("propose");
  assert.match(propose, /needs: collect/);
  assert.match(propose, /if: needs\.collect\.outputs\.publish == 'true'/);
  assert.match(propose, /contents: write/);
  assert.match(propose, /pull-requests: write/);

  const reconcile = job("reconcile");
  assert.match(reconcile, /needs: collect/);
  assert.match(reconcile, /pull-requests: write/);
  assert.doesNotMatch(reconcile, /contents: write|issues: write/);
});

test("collect is the only place the unchanged decision is made, and propose and reconcile read it", () => {
  assert.match(job("collect"), /unchanged: \$\{\{ steps\.compare\.outputs\.unchanged \}\}/);
  assert.match(job("collect"), /node scripts\/truth-observatory-compare\.cjs/);
  assert.doesNotMatch(job("propose"), /GITHUB_OUTPUT/);
  assert.match(job("propose"), /needs\.collect\.outputs\.unchanged == 'false'/);
  assert.match(job("reconcile"), /needs\.collect\.outputs\.unchanged == 'true'/);
});

test("the published report is snapshotted before collection overwrites it", () => {
  const collect = job("collect");
  const snapshot = collect.indexOf('cp "$REPORT_PATH" "$RUNNER_TEMP/published.json"');
  const monitor = collect.indexOf("node scripts/truth-observatory-monitor.cjs");
  assert.ok(snapshot > -1, "snapshot step exists");
  assert.ok(monitor > -1 && snapshot < monitor, "snapshot runs before the monitor");
});

test("a stale proposal is closed without merging or deleting its branch", () => {
  const reconcile = job("reconcile");
  assert.match(reconcile, /gh pr close "\$NUMBER"/);
  assert.doesNotMatch(reconcile, /gh pr merge|--delete-branch|git push/);
  assert.match(reconcile, /needs\.collect\.result == 'success'/);
});

test("git commands on the publish path never swallow failures", () => {
  assert.doesNotMatch(workflow, /git [^\n]*\|\| true/);
  assert.doesNotMatch(workflow, /git push origin "\$PROPOSAL_BRANCH" --ff-only/);
  assert.doesNotMatch(workflow, /--ff-only/);
});

test("the remote branch is detected with ls-remote and an ancestor check runs before the push", () => {
  const update = workflow.slice(workflow.indexOf("Update the review branch"));
  assert.match(update, /git ls-remote --exit-code --heads origin "\$PROPOSAL_BRANCH"/);
  assert.match(update, /"\$LS_STATUS" -eq 2/);
  const ancestor = update.indexOf('git merge-base --is-ancestor "refs/remotes/origin/$PROPOSAL_BRANCH" HEAD');
  const push = update.indexOf('git push origin "$PROPOSAL_BRANCH"');
  assert.ok(ancestor > -1 && push > -1 && ancestor < push, "ancestor check precedes push");
});

test("the staged artifact is validated for exact contents, no symlinks and parseable JSON", () => {
  const propose = job("propose");
  assert.match(propose, /find \. -mindepth 1 -printf/);
  assert.match(propose, /find \. -type l/);
  assert.match(propose, /Symbolic links are not allowed/);
  assert.match(propose, /JSON\.parse\(fs\.readFileSync\(file, "utf8"\)\)/);
  assert.match(propose, /Unexpected artifact contents/);
});

test("the timestamp-only comparison helper ignores *At fields and treats a missing baseline as changed", () => {
  const { sameReport, unchangedFromFiles } = require("../scripts/truth-observatory-compare.cjs");
  const base = { schemaVersion: 1, generatedAt: "2026-12-01T00:00:00Z", sources: [{ url: "u", sha256: "a", checkedAt: "2026-12-01T00:00:00Z" }], summary: { changed: 0 } };
  const retimed = { ...base, generatedAt: "2026-12-02T00:00:00Z", sources: [{ url: "u", sha256: "a", checkedAt: "2026-12-02T00:00:00Z" }] };
  const edited = { ...base, sources: [{ url: "u", sha256: "b", checkedAt: "2026-12-02T00:00:00Z" }] };
  assert.equal(sameReport(base, retimed), true);
  assert.equal(sameReport(base, edited), false);
  assert.equal(unchangedFromFiles(path.join(root, "does-not-exist.json"), path.join(root, "features", "truth-observatory-monitor.json")), false);
});

test("collect job never commits or pushes", () => {
  const collect = job("collect");
  assert.doesNotMatch(collect, /git (commit|push|switch|add)\b/);
  assert.match(collect, /persist-credentials: false/);
});

test("baseline and report reach main only through a reviewed pull request", () => {
  assert.match(workflow, /gh pr create --base main --head "\$PROPOSAL_BRANCH"/);
  assert.doesNotMatch(workflow, /gh pr merge|--auto|--admin/);
});

test("only the two allowed paths are staged, and the change set is verified", () => {
  assert.match(workflow, /REPORT_PATH: features\/truth-observatory-monitor\.json/);
  assert.match(workflow, /STATE_PATH: \.truth-observatory\/source-monitor-state\.json/);
  assert.doesNotMatch(workflow, /git add (-A|--all|\.\s*$)/m);
  assert.match(workflow, /if \[ "\$CHANGED" != "\$ALLOWED" \]; then/);
});

test("the proposal branch is updated only by fast-forward pushes", () => {
  assert.match(workflow, /git push origin "\$PROPOSAL_BRANCH"\n/);
  assert.doesNotMatch(workflow, /git push origin "\$PROPOSAL_BRANCH" --/);
});

test("a failed publication cannot advance the baseline on main", () => {
  // The baseline lands on main only via the merged PR; the collect job writes nothing to the repository.
  const collect = job("collect");
  assert.doesNotMatch(collect, />\s*\.truth-observatory|cp .*source-monitor-state/);
  assert.match(workflow, /upload-artifact@v4/);
  assert.match(workflow, /retention-days: 14/);
});

test("issue creation is deduplicated against open issues", () => {
  assert.match(workflow, /gh issue list --state open --search/);
  assert.match(workflow, /not creating another/);
});

test("report format stays compatible: the script still writes the published report path and keys", () => {
  assert.match(script, /features\/truth-observatory-monitor\.json/);
  for (const key of ["schemaVersion", "generatedAt", "monitor", "sources", "changes", "failures", "summary"]) {
    assert.match(script, new RegExp("\\b" + key + "\\b"));
  }
});

test("collection schedule and source handling are unchanged", () => {
  assert.match(workflow, /cron: "17 6 \* \* \*"/);
  assert.match(workflow, /node scripts\/truth-observatory-monitor\.cjs/);
});

test("the report consumers still resolve the same file", () => {
  const trust = fs.readFileSync(path.join(root, "trust-center", "index.html"), "utf8");
  const tracker = fs.readFileSync(path.join(root, "price-tracker", "index.html"), "utf8");
  assert.match(trust, /\/features\/truth-observatory-monitor\.json/);
  assert.match(tracker, /\/features\/truth-observatory-monitor\.json/);
});
