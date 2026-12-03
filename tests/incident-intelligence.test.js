"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  assessIncidentImpact,
  buildIncidentPortfolio
} = require("../features/incident-intelligence.js");

const graph = {
  nodes: [
    { id: "identity", name: "Identity Provider", criticality: 5 },
    { id: "crm", name: "CRM", criticality: 4 },
    { id: "support", name: "Support Desk", criticality: 3 },
    { id: "mail", name: "Email Platform", criticality: 2 }
  ],
  edges: [
    { from: "crm", to: "identity" },
    { from: "support", to: "crm" },
    { from: "mail", to: "support" }
  ]
};
const incident = {
  id: "inc-100",
  systemId: "identity",
  title: "Authentication API degradation",
  category: "Availability",
  severity: "high",
  status: "investigating",
  evidenceStatus: "vendor-confirmed",
  sourceUrl: "https://status.vendor.example/incidents/100",
  startedAt: "2026-12-03T00:00:00.000Z"
};

test("maps a vendor incident to downstream dependencies and blast radius", () => {
  const result = assessIncidentImpact(incident, graph, { asOf: "2026-12-03T02:00:00.000Z" });
  assert.equal(result.affectedSystems.length, 4);
  assert.deepEqual(result.affectedSystems.map(x => x.id), ["identity", "crm", "support", "mail"]);
  assert.equal(result.directDependents, 1);
  assert.equal(result.indirectDependents, 2);
  assert.equal(result.evidenceStatus, "vendor-confirmed");
  assert.ok(result.recommendedActions.length > 0);
});

test("keeps unverified incident reports separate from confirmed risk ranking", () => {
  const result = assessIncidentImpact({ ...incident, evidenceStatus: "unverified" }, graph, { asOf: "2026-12-03T02:00:00.000Z" });
  assert.equal(result.riskBand, "unverified");
  assert.equal(result.recommendedActions[0].id, "verify-source");
  assert.equal(result.independentlyVerified, false);
});

test("distinguishes resolved incidents and recommends recovery verification", () => {
  const result = assessIncidentImpact({ ...incident, status: "resolved" }, graph, { asOf: "2026-12-03T02:00:00.000Z" });
  assert.equal(result.status, "resolved");
  assert.equal(result.recommendedActions.some(action => action.id === "verify-recovery"), true);
});

test("calculates elapsed time from explicit timestamps and rejects future incident starts", () => {
  const result = assessIncidentImpact(incident, graph, { asOf: "2026-12-03T02:00:00.000Z" });
  assert.equal(result.elapsedMinutes, 120);
  assert.throws(() => assessIncidentImpact({ ...incident, startedAt: "2026-12-04T00:00:00.000Z" }, graph, { asOf: "2026-12-03T02:00:00.000Z" }), /future/i);
});

test("rejects unknown systems, invalid sources, and malformed incident data", () => {
  assert.throws(() => assessIncidentImpact({ ...incident, systemId: "missing" }, graph), /dependency map/i);
  assert.throws(() => assessIncidentImpact({ ...incident, sourceUrl: "http://status.vendor.example" }, graph), /HTTPS/i);
  assert.throws(() => assessIncidentImpact({ ...incident, severity: "catastrophic" }, graph), /severity/i);
  assert.throws(() => assessIncidentImpact({ ...incident, status: "maybe" }, graph), /status/i);
});

test("portfolio counts active and resolved incidents and deduplicates affected systems", () => {
  const active = assessIncidentImpact(incident, graph, { asOf: "2026-12-03T02:00:00.000Z" });
  const resolved = assessIncidentImpact({ ...incident, id: "inc-101", status: "resolved" }, graph, { asOf: "2026-12-03T02:00:00.000Z" });
  const portfolio = buildIncidentPortfolio([active, resolved]);
  assert.equal(portfolio.totalIncidents, 2);
  assert.equal(portfolio.activeIncidents, 1);
  assert.equal(portfolio.resolvedIncidents, 1);
  assert.equal(portfolio.uniqueAffectedSystems, 4);
});

test("requires unique incident IDs in portfolio summaries", () => {
  const result = assessIncidentImpact(incident, graph, { asOf: "2026-12-03T02:00:00.000Z" });
  assert.throws(() => buildIncidentPortfolio([result, result]), /unique/i);
});

test("does not mutate incident or dependency graph inputs", () => {
  const event = structuredClone(incident), network = structuredClone(graph);
  const beforeEvent = structuredClone(event), beforeNetwork = structuredClone(network);
  assessIncidentImpact(event, network, { asOf: "2026-12-03T02:00:00.000Z" });
  assert.deepEqual(event, beforeEvent);
  assert.deepEqual(network, beforeNetwork);
});
