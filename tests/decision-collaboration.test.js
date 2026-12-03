"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createDecisionRecord,
  applyDecisionAction,
  summarizeDecisionAudit,
  exportDecisionAuditCsv
} = require("../features/decision-collaboration.js");

const input = {
  id: "dec-100",
  title: "Select customer support platform",
  owner: "owner-1",
  context: "Consolidate support operations while protecting customer data.",
  options: ["Platform A", "Platform B"],
  requiredApprovals: 2,
  createdAt: "2026-12-03T00:00:00.000Z",
  members: [
    { id: "owner-1", role: "owner" },
    { id: "writer-1", role: "contributor" },
    { id: "reviewer-1", role: "reviewer" },
    { id: "approver-1", role: "approver" },
    { id: "approver-2", role: "approver" },
    { id: "observer-1", role: "observer" }
  ]
};

test("creates a governed decision record with an initial audit event", () => {
  const record = createDecisionRecord(input);
  assert.equal(record.status, "draft");
  assert.equal(record.requiredApprovals, 2);
  assert.equal(record.owner, "owner-1");
  assert.deepEqual(record.auditTrail.map(x => x.action), ["created"]);
});

test("validates members, roles, options and approval quorum", () => {
  assert.throws(() => createDecisionRecord({ ...input, members: [] }), /owner/i);
  assert.throws(() => createDecisionRecord({ ...input, members: input.members.concat([{ id: "x", role: "superuser" }]) }), /role/i);
  assert.throws(() => createDecisionRecord({ ...input, requiredApprovals: 0 }), /approvals/i);
  assert.throws(() => createDecisionRecord({ ...input, options: ["Only one"] }), /two options/i);
});

test("enforces role permissions for submitting, assigning and commenting", () => {
  const draft = createDecisionRecord(input);
  assert.throws(() => applyDecisionAction(draft, "submit", "observer-1"), /permission/i);
  const submitted = applyDecisionAction(draft, "submit", "owner-1", { at: "2026-12-03T01:00:00.000Z" });
  assert.equal(submitted.status, "in-review");
  assert.throws(() => applyDecisionAction(submitted, "assign", "reviewer-1", { assignee: "writer-1" }), /owner/i);
  const assigned = applyDecisionAction(submitted, "assign", "owner-1", { assignee: "reviewer-1" });
  assert.equal(assigned.assignee, "reviewer-1");
  assert.throws(() => applyDecisionAction(assigned, "comment", "observer-1", { note: "Looks good." }), /permission/i);
});

test("requires distinct approvers and blocks owner self-approval", () => {
  const submitted = applyDecisionAction(createDecisionRecord(input), "submit", "owner-1");
  assert.throws(() => applyDecisionAction(submitted, "approve", "owner-1"), /self-approval/i);
  const first = applyDecisionAction(submitted, "approve", "approver-1");
  assert.equal(first.status, "in-review");
  assert.throws(() => applyDecisionAction(first, "approve", "approver-1"), /already approved/i);
  const second = applyDecisionAction(first, "approve", "approver-2");
  assert.equal(second.status, "approved");
});

test("records rejection and prevents resolution without approval", () => {
  const submitted = applyDecisionAction(createDecisionRecord(input), "submit", "owner-1");
  const rejected = applyDecisionAction(submitted, "reject", "approver-1", { note: "Security evidence is incomplete." });
  assert.equal(rejected.status, "rejected");
  assert.throws(() => applyDecisionAction(rejected, "resolve", "owner-1"), /approved/i);
});

test("supports comments and resolves or reopens decisions with an audit trail", () => {
  const submitted = applyDecisionAction(createDecisionRecord(input), "submit", "owner-1");
  const commented = applyDecisionAction(submitted, "comment", "writer-1", { note: "Compared support workflows and data export." });
  const one = applyDecisionAction(commented, "approve", "approver-1");
  const approved = applyDecisionAction(one, "approve", "approver-2");
  const resolved = applyDecisionAction(approved, "resolve", "owner-1", { note: "Decision recorded." });
  assert.equal(resolved.status, "resolved");
  const reopened = applyDecisionAction(resolved, "reopen", "owner-1", { note: "New pricing evidence arrived." });
  assert.equal(reopened.status, "in-review");
  assert.equal(reopened.auditTrail.length, 7);
});

test("preserves prior decision versions and keeps audit events chronological", () => {
  const draft = createDecisionRecord(input);
  const submitted = applyDecisionAction(draft, "submit", "owner-1", { at: "2026-12-03T01:00:00.000Z" });
  assert.equal(draft.status, "draft");
  assert.equal(draft.auditTrail.length, 1);
  assert.equal(submitted.auditTrail.length, 2);
  assert.ok(submitted.auditTrail[0].at <= submitted.auditTrail[1].at);
});

test("summarizes participants, approvals, comments and decision states", () => {
  const submitted = applyDecisionAction(createDecisionRecord(input), "submit", "owner-1");
  const approved = applyDecisionAction(applyDecisionAction(submitted, "approve", "approver-1"), "approve", "approver-2");
  const summary = summarizeDecisionAudit([approved]);
  assert.equal(summary.totalDecisions, 1);
  assert.equal(summary.byStatus.approved, 1);
  assert.equal(summary.approvals, 2);
  assert.equal(summary.participants, 3);
});

test("exports an audit CSV with spreadsheet formula injection protection", () => {
  const submitted = applyDecisionAction(createDecisionRecord(input), "submit", "owner-1");
  const commented = applyDecisionAction(submitted, "comment", "writer-1", { note: " =HYPERLINK(\"https://bad.example\")" });
  const csv = exportDecisionAuditCsv(commented);
  assert.match(csv, /'\\s*=HYPERLINK/);
  assert.match(csv, /"action"/);
});

test("rejects unknown actions and actors", () => {
  const record = createDecisionRecord(input);
  assert.throws(() => applyDecisionAction(record, "teleport", "owner-1"), /unsupported action/i);
  assert.throws(() => applyDecisionAction(record, "submit", "ghost"), /member/i);
});
