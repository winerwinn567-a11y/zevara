const test = require("node:test");
const assert = require("node:assert/strict");
const { auditCatalogQuality } = require("../features/catalog-quality.js");

test("foundation audit exposes completeness and pricing trust gaps without promoting unverified data", () => {
  const report = auditCatalogQuality([
    {
      id: 1, name: "Alpha", slug: "alpha", category: "CRM",
      desc: "CRM platform", bestFor: "", pros: [], cons: [],
      officialWebsiteUrl: "https://alpha.example/",
      price: 19, priceVerificationStatus: "unverified",
      verificationStatus: "needs_review",
      sources: [{ url: "https://alpha.example/pricing", checkedAt: "2026-12-02" }]
    },
    {
      id: 2, name: "Beta", slug: "beta", category: "Email Marketing",
      desc: "Email platform", bestFor: "Small teams", pros: ["Simple"],
      cons: ["Limited reporting"], officialWebsiteUrl: "https://beta.example/",
      price: null, priceVerificationStatus: "unverified",
      verificationStatus: "needs_review", sources: []
    }
  ]);

  assert.equal(report.metrics.missingBestFor, 1);
  assert.equal(report.metrics.missingPros, 1);
  assert.equal(report.metrics.missingCons, 1);
  assert.equal(report.metrics.recordsWithoutSources, 1);
  assert.equal(report.metrics.pricesPresent, 1);
  assert.equal(report.metrics.pricesUnverified, 1);
  assert.equal(report.metrics.pricesVerified, 0);
  assert.ok(report.issues.some(issue => issue.code === "unverified-price"));
  assert.ok(report.issues.some(issue => issue.code === "missing-pros"));
  assert.ok(report.issues.some(issue => issue.code === "missing-cons"));
  assert.ok(report.issues.some(issue => issue.code === "missing-best-for"));
  assert.ok(report.issues.some(issue => issue.code === "missing-sources"));
});

test("catalog audit never treats syntactically valid source URLs as proof of verification", () => {
  const report = auditCatalogQuality([{
    id: 3, name: "Gamma", slug: "gamma", category: "Analytics",
    desc: "Analytics tool", bestFor: "Analysts", pros: ["Flexible"],
    cons: ["Setup effort"], officialWebsiteUrl: "https://gamma.example/",
    price: 10, priceVerificationStatus: "unverified",
    verificationStatus: "needs_review", verifiedAt: null,
    sources: [{ url: "https://gamma.example/pricing", checkedAt: "2026-12-02" }]
  }]);

  assert.equal(report.metrics.verifiedWithoutEvidence, 0);
  assert.equal(report.metrics.pricesUnverified, 1);
  assert.equal(report.metrics.needsReview, 1);
});


test("enriched catalog schema is parseable, additive, and keeps profile optional for legacy records", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const schema = JSON.parse(fs.readFileSync(
    path.join(__dirname, "../schemas/catalog-profile.schema.json"), "utf8"
  ));

  assert.equal(schema.$schema, "https://json-schema.org/draft/2020-12/schema");
  assert.equal(schema.type, "object");
  assert.equal(schema.additionalProperties, true);
  assert.ok(!schema.required || !schema.required.includes("profile"),
    "legacy catalog records must remain valid without the additive profile");
  assert.deepEqual(schema.properties.profile.required, ["schemaVersion", "reviewState"]);
  assert.equal(schema.properties.profile.properties.schemaVersion.const, "1.0");
});

test("all local schema references resolve and evidence-backed claims require evidence references", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const schema = JSON.parse(fs.readFileSync(
    path.join(__dirname, "../schemas/catalog-profile.schema.json"), "utf8"
  ));
  const refs = [];
  const visit = value => {
    if (!value || typeof value !== "object") return;
    if (typeof value.$ref === "string") refs.push(value.$ref);
    Object.values(value).forEach(visit);
  };
  visit(schema);

  for (const ref of refs) {
    assert.ok(ref.startsWith("#/"), "external schema references require an explicit review: " + ref);
    const target = ref.slice(2).split("/").map(part =>
      part.replace(/~1/g, "/").replace(/~0/g, "~")
    ).reduce((node, part) => node && node[part], schema);
    assert.ok(target && typeof target === "object", "unresolved schema reference: " + ref);
  }

  for (const name of ["feature", "integration", "plan", "claim", "alternative"]) {
    const definition = schema.$defs[name];
    assert.ok(definition.required.includes("evidenceRefs"), name + " must cite evidence");
    assert.ok(definition.properties.evidenceRefs.minItems >= 1,
      name + " must include at least one evidence reference");
  }
  assert.ok(schema.$defs.evidence.required.includes("url"));
  assert.ok(schema.$defs.evidence.required.includes("checkedAt"));
  assert.ok(schema.$defs.evidence.required.includes("supports"));
});

test("pricing and affiliate schema separates free plans, trials, price context, and approval states", () => {
  const fs = require("node:fs");
  const path = require("node:path");
  const schema = JSON.parse(fs.readFileSync(
    path.join(__dirname, "../schemas/catalog-profile.schema.json"), "utf8"
  ));
  const profile = schema.properties.profile.properties;
  const pricing = profile.pricing.properties;
  const monetization = profile.monetization.properties;

  assert.ok(pricing.freePlan.enum.includes("yes"));
  assert.ok(pricing.freeTrial.enum.includes("yes"));
  assert.ok(pricing.freeTrial.enum.includes("demo_only"));
  for (const field of ["currency", "region", "billingInterval", "billingUnit", "checkedAt", "status"]) {
    assert.ok(pricing[field], "missing pricing context: " + field);
  }
  assert.ok(monetization.affiliateStatus.enum.includes("approved"));
  assert.ok(monetization.affiliateStatus.enum.includes("rejected"));
  assert.ok(monetization.affiliateStatus.enum.includes("not_checked"));
});
