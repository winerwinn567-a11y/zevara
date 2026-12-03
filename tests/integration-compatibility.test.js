"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const I = require("../features/integration-map.js");

const documented = {
  source: "CRM",
  target: "Email Platform",
  type: "native",
  connectionAvailable: true,
  direction: "two-way",
  syncMode: "near-real-time",
  planAccess: "included",
  requiredCapabilities: ["contacts", "unsubscribe-status"],
  availableCapabilities: ["contacts", "unsubscribe-status", "custom-fields"],
  unsupportedCapabilities: [],
  sourceUrl: "https://vendor.example/integrations",
  checkedAt: "2026-12-01"
};

test("documents a connection only when the declared scope and evidence are complete", () => {
  const result = I.assessCompatibility(documented, { asOf: "2026-12-03" });
  assert.equal(result.assessmentStatus, "documented");
  assert.equal(result.direction, "two-way");
  assert.equal(result.capabilityCoverage, 2);
  assert.equal(result.capabilityGaps.length, 0);
  assert.equal(result.independentlyVerified, false);
});

test("flags explicit non-availability and unsupported required capabilities as blocked", () => {
  const unavailable = I.assessCompatibility({ ...documented, connectionAvailable: false }, { asOf: "2026-12-03" });
  assert.equal(unavailable.assessmentStatus, "blocked");
  const unsupported = I.assessCompatibility({
    ...documented,
    unsupportedCapabilities: ["unsubscribe-status"]
  }, { asOf: "2026-12-03" });
  assert.equal(unsupported.assessmentStatus, "blocked");
  assert.equal(unsupported.capabilityGaps[0].status, "explicitly-unsupported");
});

test("marks upgrade requirements and manual workflows as conditional, not native compatibility", () => {
  const upgrade = I.assessCompatibility({ ...documented, planAccess: "upgrade-required" }, { asOf: "2026-12-03" });
  assert.equal(upgrade.assessmentStatus, "conditional");
  const manual = I.assessCompatibility({ ...documented, type: "manual", syncMode: "manual" }, { asOf: "2026-12-03" });
  assert.equal(manual.assessmentStatus, "conditional");
});

test("unknown fields and absent evidence never become documented compatibility", () => {
  const result = I.assessCompatibility({
    source: "CRM", target: "Email", type: "native",
    connectionAvailable: true, direction: "unknown", syncMode: "unknown",
    planAccess: "unknown", requiredCapabilities: ["contacts"]
  }, { asOf: "2026-12-03" });
  assert.equal(result.assessmentStatus, "unknown");
  assert.ok(result.unknownFields.length >= 3);
  assert.equal(result.independentlyVerified, false);
});

test("classifies stale and invalid dated evidence without treating it as current", () => {
  const stale = I.assessCompatibility({ ...documented, checkedAt: "2026-01-01" }, { asOf: "2026-12-03", staleAfterDays: 90 });
  assert.equal(stale.assessmentStatus, "stale");
  assert.equal(stale.evidenceReview.state, "stale");
  const invalid = I.assessCompatibility({ ...documented, sourceUrl: "http://vendor.example/integrations" }, { asOf: "2026-12-03" });
  assert.equal(invalid.assessmentStatus, "unknown");
});

test("validates compatibility fields and review windows", () => {
  assert.throws(() => I.assessCompatibility({ ...documented, direction: "circular" }, { asOf: "2026-12-03" }), /direction/i);
  assert.throws(() => I.assessCompatibility({ ...documented, planAccess: "free forever" }, { asOf: "2026-12-03" }), /plan access/i);
  assert.throws(() => I.assessCompatibility(documented, { asOf: "2026-12-03", staleAfterDays: 0 }), /window/i);
});

test("builds a compatibility portfolio without overstating verification", () => {
  const current = I.assessCompatibility(documented, { asOf: "2026-12-03" });
  const blocked = I.assessCompatibility({ ...documented, target: "Other", connectionAvailable: false }, { asOf: "2026-12-03" });
  const summary = I.buildCompatibilityPortfolio([current, blocked]);
  assert.equal(summary.totalConnections, 2);
  assert.equal(summary.byStatus.documented, 1);
  assert.equal(summary.byStatus.blocked, 1);
  assert.equal(summary.independentlyVerified, 0);
});

test("does not mutate user-entered integration records", () => {
  const input = structuredClone(documented);
  const before = structuredClone(input);
  I.assessCompatibility(input, { asOf: "2026-12-03" });
  assert.deepEqual(input, before);
});
