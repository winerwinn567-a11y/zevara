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

test("only the propose job holds write permissions, and only when publishing", () => {
  const propose = job("propose");
  assert.match(propose, /needs: collect/);
  assert.match(propose, /if: needs\.collect\.outputs\.publish == 'true'/);
  assert.match(propose, /contents: write/);
  assert.match(propose, /pull-requests: write/);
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
