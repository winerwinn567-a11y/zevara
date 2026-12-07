const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const engine = require("../features/engine.js");
const expansion = require("../features/software-universe.js");
const categories = require("../features/category-intelligence.js");
const related = require("../features/related-tools.js");

const ROOT = path.join(__dirname, "..");
const QUERY = "project management";
const publicCatalog = JSON.parse(fs.readFileSync(path.join(ROOT, "features/catalog.json"), "utf8"));
const primaryCategory = t => categories.mapPrimaryCategory(t && (t.cat || t.category)).primaryCategory;

// Holdout fixtures are test-only. Each record's test tool is built from its fixture block, never from the public catalog.
const GROUPS = {
  "external-1": "test/fixtures/pm-holdout-external.json",
  "external-2": "test/fixtures/pm-holdout-external-2.json",
};
function loadGroup(group) {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, GROUPS[group]), "utf8"));
  return data.products.map(p => ({
    name: p.name, slug: p.slug, label: p.label, holdout: true, holdoutGroup: group,
    cat: p.fixture.cat, bestFor: p.fixture.bestFor, desc: p.fixture.desc,
  }));
}

test("holdout fixtures are marked and grouped", () => {
  for (const group of Object.keys(GROUPS)) {
    const data = JSON.parse(fs.readFileSync(path.join(ROOT, GROUPS[group]), "utf8"));
    assert.equal(data.holdout, true, group + " file marked holdout");
    assert.equal(data.holdoutGroup, group);
    assert.equal(data.publicCatalog, false);
    for (const p of data.products) {
      assert.equal(p.holdout, true);
      assert.equal(p.holdoutGroup, group);
      assert.ok(["CORE", "RELATED", "OUT"].includes(p.classification), p.name + " classification");
      assert.ok(p.officialSource && /^https:\/\//.test(p.officialSource), p.name + " official https source");
      assert.ok(p.checkedAt, p.name + " checkedAt");
      assert.ok(p.evidenceStrength && p.evidenceStrength !== "unknown", p.name + " evidence strength");
    }
  }
});

test("no holdout record is in the public catalog (names or slugs)", () => {
  const names = new Set(publicCatalog.map(t => String(t.name).toLowerCase()));
  const slugs = new Set(publicCatalog.map(t => String(t.slug).toLowerCase()));
  for (const group of Object.keys(GROUPS)) {
    for (const t of loadGroup(group)) {
      assert.equal(names.has(t.name.toLowerCase()), false, t.name + " must not be in features/catalog.json");
      assert.equal(slugs.has(t.slug.toLowerCase()), false, t.slug + " must not be in features/catalog.json");
    }
  }
});

test("public runtime never references holdout fixtures", () => {
  const runtimeFiles = [
    "browse/index.html",
    ...fs.readdirSync(path.join(ROOT, "features")).filter(f => f.endsWith(".js") && !f.endsWith(".test.js")).map(f => "features/" + f),
  ];
  for (const file of runtimeFiles) {
    const text = fs.readFileSync(path.join(ROOT, file), "utf8");
    assert.equal(/pm-holdout|holdout-external|test\/fixtures/.test(text), false, file + " must not reference holdout fixtures");
  }
});

test("public Browse query shows 29 CORE and 14 RELATED, with no holdout records", () => {
  const engineHits = engine.searchCatalog(QUERY, publicCatalog, publicCatalog.length);
  const extra = expansion.relevantExpansion(QUERY, publicCatalog, primaryCategory);
  const merged = new Map();
  [...engineHits, ...extra].forEach(t => merged.set(t.slug || t.name, t));
  const core = [...merged.values()];
  assert.equal(core.length, 29, "public CORE count");
  const relatedRows = related.forQuery(QUERY, publicCatalog);
  assert.equal(relatedRows.length, 14, "public RELATED count");
  assert.equal(new Set(relatedRows.map(r => r.tool.slug)).size, 14, "no duplicate RELATED");
  const coreNames = new Set(core.map(t => t.name));
  assert.equal(relatedRows.some(r => coreNames.has(r.tool.name)), false, "no RELATED item also in CORE");
});

for (const group of Object.keys(GROUPS)) {
  test(group + ": engine admission, classification and duplicates (separate from other groups)", t => {
    const tools = loadGroup(group);
    assert.equal(new Set(tools.map(x => x.slug)).size, tools.length, group + " unique slugs");
    const rows = tools.map(x => ({ name: x.name, label: x.label, admitted: engine.admits(QUERY, x) }));
    const coreRows = rows.filter(r => r.label === "CORE");
    const outAdmitted = rows.filter(r => r.label === "OUT" && r.admitted).map(r => r.name);
    const relatedAdmitted = rows.filter(r => r.label === "RELATED" && r.admitted).map(r => r.name);
    const coreMissed = coreRows.filter(r => !r.admitted).map(r => r.name);
    t.diagnostic(group + " CORE " + coreRows.length + ", admitted " + (coreRows.length - coreMissed.length) + ", missed " + JSON.stringify(coreMissed));
    t.diagnostic(group + " OUT admitted (false positives) " + outAdmitted.length + " " + JSON.stringify(outAdmitted));
    t.diagnostic(group + " RELATED admitted by engine " + relatedAdmitted.length + " " + JSON.stringify(relatedAdmitted));
    assert.deepEqual(outAdmitted, [], group + " false positives");
  });

  test(group + ": ranking and expansion stay inside engine admission", () => {
    const tools = loadGroup(group);
    const ranked = engine.searchCatalog(QUERY, tools, tools.length);
    const rankedNames = ranked.map(x => x.name);
    for (const x of tools) {
      if (x.label === "OUT") assert.equal(rankedNames.includes(x.name), false, group + " OUT ranked: " + x.name);
      assert.equal(rankedNames.includes(x.name), engine.admits(QUERY, x), group + " ranking matches admission: " + x.name);
    }
    const extra = expansion.relevantExpansion(QUERY, tools, primaryCategory);
    for (const x of extra) {
      assert.equal(engine.admits(QUERY, x), true, group + " expansion only adds admitted: " + x.name);
      assert.notEqual(x.label, "OUT", group + " expansion added OUT: " + x.name);
    }
  });

  test(group + ": query normalization gives the same admission", () => {
    const tools = loadGroup(group);
    const variants = ["Project Management", "  project   management ", "PROJECT MANAGEMENT"];
    for (const x of tools) {
      const base = engine.admits(QUERY, x);
      for (const v of variants) assert.equal(engine.admits(v, x), base, group + " " + x.name + " for " + JSON.stringify(v));
    }
  });

  test(group + ": fixtures never enter the public RELATED list", () => {
    const tools = loadGroup(group);
    const rows = related.forQuery(QUERY, tools);
    assert.equal(rows.length, 0, "RELATED list only uses the approved 14 names present in the given catalog");
  });
}

test("external-1: IBM Targetprocess is admitted through the general rule using its official IBM wording", () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, GROUPS["external-1"]), "utf8"));
  const tp = data.products.find(p => p.name === "IBM Targetprocess");
  assert.ok(tp.officialEvidence && tp.officialEvidence.url.startsWith("https://www.ibm.com/"), "official source recorded");
  assert.ok(tp.fixtureInitial, "initial fixture text kept as a record");
  const tool = { name: tp.name, slug: tp.slug, cat: tp.fixture.cat, bestFor: tp.fixture.bestFor, desc: tp.fixture.desc };
  assert.equal(engine.admits(QUERY, tool), true);
});

test("external-1: the initial Targetprocess text (strategic only, no project or program object) stays refused", () => {
  const data = JSON.parse(fs.readFileSync(path.join(ROOT, GROUPS["external-1"]), "utf8"));
  const tp = data.products.find(p => p.name === "IBM Targetprocess");
  const tool = { name: tp.name, slug: tp.slug, cat: tp.fixtureInitial.cat, bestFor: tp.fixtureInitial.bestFor, desc: tp.fixtureInitial.desc };
  assert.equal(engine.admits(QUERY, tool), false);
});
