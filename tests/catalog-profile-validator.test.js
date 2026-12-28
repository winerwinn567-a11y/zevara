"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {
  validateAgainstSchema,
  auditEnrichmentBatches
} = require("../scripts/validate-catalog-profiles.js");

const root = path.join(__dirname, "..");
const schema = JSON.parse(fs.readFileSync(path.join(root, "schemas/catalog-profile.schema.json"), "utf8"));
const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
const batchDir = path.join(root, "reports/enrichment-batches");
const batchFiles = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort();
const batches = batchFiles.map(name => ({
  file: name,
  data: JSON.parse(fs.readFileSync(path.join(batchDir, name), "utf8"))
}));

test("all 1250 enrichment profiles conform to the complete additive profile schema", () => {
  assert.ok(batchFiles.includes("pricing-2026-12-official-source-1006-1015-001.json"));
  assert.ok(batchFiles.includes("pricing-2026-12-official-source-1016-1025-001.json"));
  assert.ok(batchFiles.includes("pricing-2026-12-official-source-1096-1105-001.json"));
  assert.ok(batchFiles.includes("pricing-2026-12-official-source-1046-1055-001.json") && batchFiles.includes("pricing-2026-12-official-source-1056-1065-001.json") && batchFiles.includes("pricing-2026-12-official-source-1066-1075-001.json") && batchFiles.includes("pricing-2026-12-official-source-1076-1085-001.json"));
  const latestBatch = batches.find(batch => batch.file === "pricing-2026-12-official-source-1016-1025-001.json");
  assert.equal(latestBatch.data.records.length, 10);
  const report = auditEnrichmentBatches({ catalog, batches, schema });
  assert.equal(report.profileCount, 1250);
  assert.equal(report.schemaErrors.length, 0, JSON.stringify(report.schemaErrors.slice(0, 12), null, 2));
});

test("unknown free-plan status may have no evidence refs, while a confirmed status requires evidence", () => {
  const pricingSchema = schema.properties.profile.properties.pricing;
  const unknown = validateAgainstSchema({
    pricingModel: "subscription",
    freePlan: "unknown",
    freePlanEvidenceRefs: []
  }, pricingSchema, schema, "$.profile.pricing");
  assert.deepEqual(unknown, []);

  const confirmed = validateAgainstSchema({
    pricingModel: "subscription",
    freePlan: "yes",
    freePlanEvidenceRefs: []
  }, pricingSchema, schema, "$.profile.pricing");
  assert.ok(confirmed.some(item => item.includes("freePlanEvidenceRefs") && item.includes("at least 1")));
});

test("every profile maps to one existing catalog ID and no ID is enriched twice", () => {
  const report = auditEnrichmentBatches({ catalog, batches, schema });
  assert.equal(report.missingCatalogIds.length, 0);
  assert.equal(report.duplicateCatalogIds.length, 0);
  assert.equal(report.matchedCatalogIds, 1250);
});

test("every evidence reference resolves to evidence inside the same profile", () => {
  const report = auditEnrichmentBatches({ catalog, batches, schema });
  assert.equal(report.unresolvedEvidenceRefs.length, 0,
    JSON.stringify(report.unresolvedEvidenceRefs.slice(0, 12), null, 2));
});

test("identity disagreements are surfaced as review warnings, never silently rewritten", () => {
  const report = auditEnrichmentBatches({ catalog, batches, schema });
  assert.ok(report.identityWarnings.length >= 1);
  assert.ok(report.identityWarnings.every(item => item.severity === "warning"));
});

test("schema validator rejects missing required fields, unknown profile fields and invalid evidence URLs", () => {
  const profileSchema = schema.properties.profile;
  const missing = validateAgainstSchema({ schemaVersion: "1.0" }, profileSchema, schema, "$.profile");
  assert.ok(missing.some(item => item.includes("reviewState")));

  const unknown = validateAgainstSchema({
    schemaVersion: "1.0", reviewState: "in_progress", unexpectedField: true
  }, profileSchema, schema, "$.profile");
  assert.ok(unknown.some(item => item.includes("unexpectedField")));

  const invalid = validateAgainstSchema({
    schemaVersion: "1.0",
    reviewState: "in_progress",
    evidence: [{
      id: "bad-url", url: "javascript:alert(1)", sourceType: "other",
      checkedAt: "2026-12-05", supports: ["A claim"]
    }]
  }, profileSchema, schema, "$.profile");
  assert.ok(invalid.some(item => /URI/i.test(item)), JSON.stringify(invalid, null, 2));
});


test("validator accounts for the full 1,250-product catalog, not only enriched sample batches", () => {
  const report = auditEnrichmentBatches({ catalog, batches, schema });
  assert.equal(report.catalogCount, 1250);
  assert.equal(report.uniqueCatalogCount, 1250);
  assert.equal(report.profileCount, 1250);
  assert.equal(report.coveredCatalogIds, 1250);
  assert.equal(report.missingProfileCatalogIds.length, 0);
  assert.equal(report.coveragePercent, 100);
});

test("strict completeness mode is explicit and separate from incremental batch validation", () => {
  const report = auditEnrichmentBatches({ catalog, batches, schema });
  assert.equal(report.isCatalogComplete, true);
  assert.equal(report.missingProfileCatalogIds.length, 0);
});

test("validation is read-only and does not promote in-progress profiles", () => {
  const before = JSON.stringify(batches);
  const report = auditEnrichmentBatches({ catalog, batches, schema });
  assert.equal(JSON.stringify(batches), before);
  assert.equal(report.reviewStates.in_progress, 1247);
});


test("D1.6 schema preserves valid scope, confirmation, and rate-card source semantics", () => {
  const pricingLimitSchema = schema.$defs.pricingLimit.properties.appliesTo;
  const planStatusSchema = schema.$defs.plan.properties.status;
  const evidenceSourceSchema = schema.$defs.evidence.properties.sourceType;

  for (const scope of ["eligible_account", "organization", "add_on"]) {
    assert.ok(pricingLimitSchema.enum.includes(scope), "missing pricing scope: " + scope);
  }
  assert.ok(planStatusSchema.enum.includes("requires_confirmation"));
  assert.ok(evidenceSourceSchema.enum.includes("official_rate_card"));
});
