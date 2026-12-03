const test = require("node:test");
const assert = require("node:assert/strict");
const {
  createProcurementRequest,
  transitionProcurementRequest,
  summarizeProcurementPipeline
} = require("../features/enterprise-procurement.js");

const policy = {
  currency: "USD",
  approvalTiers: [
    { minAmount: 0, approvals: 1 },
    { minAmount: 5000, approvals: 2 }
  ]
};
const requestInput = {
  id: "req-100",
  vendor: "Acme",
  item: "Customer support platform",
  category: "Customer Operations",
  owner: "requester-1",
  justification: "Consolidate support workflows and reduce duplicated subscriptions.",
  amount: 6200,
  currency: "USD",
  securityReviewRequired: true,
  createdAt: "2026-12-03T00:00:00.000Z"
};

test("creates a validated draft and starts an immutable audit trail", () => {
  const request = createProcurementRequest(requestInput);
  assert.equal(request.status, "draft");
  assert.equal(request.id, "req-100");
  assert.equal(request.approvalsRequired, 0);
  assert.deepEqual(request.approvals, []);
  assert.deepEqual(request.auditTrail.map(event => event.action), ["created"]);
});

test("rejects incomplete, invalid, or unsafe procurement requests", () => {
  assert.throws(() => createProcurementRequest({ ...requestInput, justification: "  " }), /justification/i);
  assert.throws(() => createProcurementRequest({ ...requestInput, amount: -1 }), /amount/i);
  assert.throws(() => createProcurementRequest({ ...requestInput, currency: "US" }), /currency/i);
  assert.throws(() => createProcurementRequest({ ...requestInput, owner: "" }), /owner/i);
});

test("submission calculates approval tier only in the policy currency", () => {
  const draft = createProcurementRequest(requestInput);
  const submitted = transitionProcurementRequest(draft, "submit", "requester-1", { policy });
  assert.equal(submitted.status, "pending-approval");
  assert.equal(submitted.approvalsRequired, 2);
  const foreign = createProcurementRequest({ ...requestInput, id: "req-eur", amount: 9000, currency: "EUR" });
  const held = transitionProcurementRequest(foreign, "submit", "requester-1", { policy });
  assert.equal(held.status, "policy-review");
  assert.equal(held.approvalsRequired, null);
});

test("prevents requester self-approval and duplicate approvals", () => {
  const submitted = transitionProcurementRequest(createProcurementRequest(requestInput), "submit", "requester-1", { policy });
  assert.throws(() => transitionProcurementRequest(submitted, "approve", "requester-1"), /self-approval/i);
  const first = transitionProcurementRequest(submitted, "approve", "manager-1");
  assert.equal(first.status, "pending-approval");
  assert.throws(() => transitionProcurementRequest(first, "approve", "manager-1"), /already approved/i);
});

test("requires distinct approvers and a security review before final approval", () => {
  const submitted = transitionProcurementRequest(createProcurementRequest(requestInput), "submit", "requester-1", { policy });
  const one = transitionProcurementRequest(submitted, "approve", "manager-1");
  const two = transitionProcurementRequest(one, "approve", "finance-1");
  assert.equal(two.status, "awaiting-security-review");
  const reviewed = transitionProcurementRequest(two, "security-approve", "security-1", { note: "Security review completed." });
  assert.equal(reviewed.status, "approved");
});

test("requires the approval threshold and security clearance before ordering", () => {
  const submitted = transitionProcurementRequest(createProcurementRequest(requestInput), "submit", "requester-1", { policy });
  const one = transitionProcurementRequest(submitted, "approve", "manager-1");
  assert.throws(() => transitionProcurementRequest(one, "order", "buyer-1"), /approved/i);
  const two = transitionProcurementRequest(one, "approve", "finance-1");
  assert.throws(() => transitionProcurementRequest(two, "order", "buyer-1"), /approved/i);
  const cleared = transitionProcurementRequest(two, "security-approve", "security-1");
  const ordered = transitionProcurementRequest(cleared, "order", "buyer-1");
  assert.equal(ordered.status, "ordered");
  assert.equal(transitionProcurementRequest(ordered, "receive", "operations-1").status, "received");
});

test("records rejection and blocks later approval or ordering", () => {
  const submitted = transitionProcurementRequest(createProcurementRequest(requestInput), "submit", "requester-1", { policy });
  const rejected = transitionProcurementRequest(submitted, "reject", "manager-1", { note: "Budget not approved." });
  assert.equal(rejected.status, "rejected");
  assert.throws(() => transitionProcurementRequest(rejected, "approve", "finance-1"), /cannot be approved/i);
});

test("does not mutate prior request versions and keeps audit events chronological", () => {
  const draft = createProcurementRequest(requestInput);
  const submitted = transitionProcurementRequest(draft, "submit", "requester-1", { policy, at: "2026-12-03T01:00:00.000Z" });
  assert.equal(draft.status, "draft");
  assert.equal(draft.auditTrail.length, 1);
  assert.equal(submitted.auditTrail.length, 2);
  assert.ok(submitted.auditTrail[0].at <= submitted.auditTrail[1].at);
});

test("summarizes pipeline by status and currency without combining currencies", () => {
  const draft = createProcurementRequest(requestInput);
  const submitted = transitionProcurementRequest(draft, "submit", "requester-1", { policy });
  const eur = createProcurementRequest({ ...requestInput, id: "req-eur", currency: "EUR", amount: 9000 });
  const summary = summarizeProcurementPipeline([submitted, eur]);
  assert.equal(summary.totalRequests, 2);
  assert.equal(summary.byStatus["pending-approval"], 1);
  assert.equal(summary.byStatus.draft, 1);
  assert.equal(summary.amountsByCurrency.USD, 6200);
  assert.equal(summary.amountsByCurrency.EUR, 9000);
});

test("rejects unknown lifecycle actions and actors", () => {
  const draft = createProcurementRequest(requestInput);
  assert.throws(() => transitionProcurementRequest(draft, "teleport", "actor-1"), /unsupported action/i);
  assert.throws(() => transitionProcurementRequest(draft, "submit", ""), /actor/i);
});
