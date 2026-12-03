"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  buildMigrationPlan,
  assessMigrationReadiness,
  recordCutoverDecision
} = require("../features/zero-lock-in-migration.js");

const plan = buildMigrationPlan({
  currentVendor: "CurrentCRM",
  targetVendor: "NextCRM",
  assets: [
    { name: "Contacts", format: "CSV", exportStatus: "confirmed", evidenceUrl: "https://current.example/export", priority: "critical" },
    { name: "Email templates", format: "JSON", exportStatus: "confirmed", evidenceUrl: "https://current.example/templates" }
  ],
  integrations: [
    { name: "Billing sync", connectedSystem: "Stripe", status: "confirmed" }
  ],
  constraints: { downtimeHours: 4, rollbackWindowHours: 48 }
}, { today: "2026-12-03" });

const completeChecks = {
  assets: [
    { name: "Contacts", exportTested: true, importTested: true, reconciled: true, ownerApproved: true },
    { name: "Email templates", exportTested: true, importTested: true, reconciled: true, ownerApproved: true }
  ],
  integrations: [
    { name: "Billing sync", connectedSystem: "Stripe", recreated: true, endToEndTested: true, ownerApproved: true }
  ],
  rollback: {
    backupVerified: true,
    restoreTested: true,
    rollbackOwner: "operations-lead",
    rollbackTriggers: "Data reconciliation fails or critical workflow is unavailable.",
    rollbackWindowHours: 48
  },
  cutover: {
    freezePlan: true,
    writeSyncTested: true,
    communicationsReady: true,
    businessOwnerSignOff: true
  }
};

test("marks a migration ready for approval only when every asset, integration and rollback gate passes", () => {
  const result = assessMigrationReadiness(plan, completeChecks);
  assert.equal(result.status, "ready-for-approval");
  assert.equal(result.assetsReady, 2);
  assert.equal(result.integrationsReady, 1);
  assert.equal(result.rollbackReady, true);
  assert.equal(result.cutoverReady, true);
  assert.equal(result.blockers.length, 0);
});

test("blocks cutover when a critical asset has not been export-tested or reconciled", () => {
  const result = assessMigrationReadiness(plan, {
    ...completeChecks,
    assets: completeChecks.assets.map(item => item.name === "Contacts" ? { ...item, exportTested: false, reconciled: false } : item)
  });
  assert.equal(result.status, "not-ready");
  assert.ok(result.blockers.some(item => /Contacts/.test(item.title)));
});

test("blocks cutover when any integration has not passed end-to-end testing", () => {
  const result = assessMigrationReadiness(plan, {
    ...completeChecks,
    integrations: [{ ...completeChecks.integrations[0], endToEndTested: false }]
  });
  assert.equal(result.status, "not-ready");
  assert.ok(result.blockers.some(item => /Billing sync/.test(item.title)));
});

test("requires verified backup, tested restoration, named rollback owner and triggers", () => {
  const result = assessMigrationReadiness(plan, {
    ...completeChecks,
    rollback: { backupVerified: true, restoreTested: false, rollbackOwner: "", rollbackTriggers: "", rollbackWindowHours: 0 }
  });
  assert.equal(result.rollbackReady, false);
  assert.ok(result.blockers.length >= 3);
});

test("missing checklist evidence is unknown and never treated as a passed gate", () => {
  const result = assessMigrationReadiness(plan, {});
  assert.equal(result.status, "not-ready");
  assert.equal(result.assetsReady, 0);
  assert.equal(result.integrationsReady, 0);
  assert.ok(result.blockers.length > 0);
});

test("rejects duplicate or unrecognized asset and integration check records", () => {
  assert.throws(() => assessMigrationReadiness(plan, {
    ...completeChecks,
    assets: [...completeChecks.assets, completeChecks.assets[0]]
  }), /duplicate/i);
  assert.throws(() => assessMigrationReadiness(plan, {
    ...completeChecks,
    integrations: [...completeChecks.integrations, { name: "Unknown", connectedSystem: "Other" }]
  }), /not in the migration plan/i);
});

test("records a go decision only after all readiness gates pass and preserves a no-go option", () => {
  const ready = assessMigrationReadiness(plan, completeChecks);
  const go = recordCutoverDecision(ready, "go", "business-owner", { note: "All required evidence reviewed.", at: "2026-12-03T10:00:00.000Z" });
  assert.equal(go.decision, "go");
  assert.equal(go.actor, "business-owner");
  const noGo = recordCutoverDecision(ready, "no-go", "business-owner", { note: "Delay for business reasons.", at: "2026-12-03T10:00:00.000Z" });
  assert.equal(noGo.decision, "no-go");
  assert.throws(() => recordCutoverDecision(assessMigrationReadiness(plan, {}), "go", "owner"), /not ready/i);
});

test("validates gate actors, decisions and input immutability", () => {
  const checks = structuredClone(completeChecks);
  const before = structuredClone(checks);
  const ready = assessMigrationReadiness(plan, checks);
  assert.deepEqual(checks, before);
  assert.throws(() => recordCutoverDecision(ready, "maybe", "owner"), /go or no-go/i);
  assert.throws(() => recordCutoverDecision(ready, "go", ""), /actor/i);
});
