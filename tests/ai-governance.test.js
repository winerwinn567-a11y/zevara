"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  assessAISystem,
  buildGovernancePortfolio
} = require("../features/ai-governance.js");

const system = {
  id: "ai-support",
  name: "AI Support Assistant",
  useCase: "Drafts customer support replies",
  decisionImpact: "high",
  autonomy: "semi-autonomous",
  dataSensitivity: "sensitive",
  humanOversight: false,
  trainingDataUse: "unknown",
  dataRetention: "unknown",
  vendorEvidence: [
    { label: "AI data policy", url: "https://vendor.example/ai-policy", checkedAt: "2026-11-01" }
  ]
};

test("assesses inherent and control-related AI risk separately", () => {
  const result = assessAISystem(system, { asOf: "2026-12-03" });
  assert.equal(result.id, "ai-support");
  assert.equal(result.riskLevel, "critical");
  assert.equal(result.factors.decisionImpact, 3);
  assert.equal(result.factors.autonomy, 2);
  assert.equal(result.controlGaps.some(gap => gap.id === "human-oversight"), true);
  assert.equal(result.controlGaps.some(gap => gap.id === "training-use-unknown-sensitive"), true);
  assert.equal(result.recommendation, "do-not-expand");
});

test("lower-risk assistive use with documented safeguards receives a proportionate outcome", () => {
  const result = assessAISystem({
    ...system,
    decisionImpact: "low",
    autonomy: "assistive",
    dataSensitivity: "internal",
    humanOversight: true,
    trainingDataUse: "confirmed-no",
    dataRetention: "documented",
    vendorEvidence: [{ label: "Security and AI policy", url: "https://vendor.example/security", checkedAt: "2026-11-20" }]
  }, { asOf: "2026-12-03" });
  assert.equal(result.riskLevel, "low");
  assert.equal(result.controlGaps.length, 0);
  assert.equal(result.recommendation, "routine-review");
});

test("flags stale, missing, invalid, and future-dated evidence conservatively", () => {
  const result = assessAISystem({
    ...system,
    vendorEvidence: [
      { label: "Old policy", url: "https://vendor.example/old", checkedAt: "2026-01-01" },
      { label: "Undated policy", url: "https://vendor.example/undated", checkedAt: "" },
      { label: "Future policy", url: "https://vendor.example/future", checkedAt: "2027-01-01" },
      { label: "Insecure source", url: "http://vendor.example", checkedAt: "2026-12-01" }
    ]
  }, { asOf: "2026-12-03", staleAfterDays: 90 });
  assert.equal(result.evidence.stale, 1);
  assert.equal(result.evidence.unknown, 3);
  assert.equal(result.evidence.current, 0);
  assert.equal(result.controlGaps.some(gap => gap.id === "evidence-stale"), true);
  assert.equal(result.controlGaps.some(gap => gap.id === "evidence-unknown"), true);
});

test("does not infer low risk from missing or malformed fields", () => {
  const result = assessAISystem({ id: "incomplete", name: "Unspecified AI" }, { asOf: "2026-12-03" });
  assert.equal(result.riskLevel, "unassessed");
  assert.equal(result.recommendation, "complete-inventory");
  assert.ok(result.controlGaps.length >= 4);
});

test("validates controlled vocabularies, IDs, and date windows", () => {
  assert.throws(() => assessAISystem({ ...system, decisionImpact: "extreme" }, { asOf: "2026-12-03" }), /decision impact/i);
  assert.throws(() => assessAISystem({ ...system, autonomy: "fully magical" }, { asOf: "2026-12-03" }), /autonomy/i);
  assert.throws(() => assessAISystem({ ...system, dataSensitivity: "secret" }, { asOf: "2026-12-03" }), /data sensitivity/i);
  assert.throws(() => assessAISystem(system, { asOf: "2026-02-30" }), /as-of date/i);
});

test("portfolio summary groups risk counts without claiming regulatory compliance", () => {
  const high = assessAISystem(system, { asOf: "2026-12-03" });
  const low = assessAISystem({
    ...system,
    id: "ai-draft",
    decisionImpact: "low",
    autonomy: "assistive",
    dataSensitivity: "public",
    humanOversight: true,
    trainingDataUse: "confirmed-no",
    dataRetention: "documented",
    vendorEvidence: [{ label: "Policy", url: "https://vendor.example/policy", checkedAt: "2026-11-20" }]
  }, { asOf: "2026-12-03" });
  const portfolio = buildGovernancePortfolio([high, low]);
  assert.equal(portfolio.totalSystems, 2);
  assert.equal(portfolio.byRiskLevel.critical, 1);
  assert.equal(portfolio.byRiskLevel.low, 1);
  assert.equal(portfolio.requiresReview, 1);
  assert.equal(portfolio.complianceStatus, "not-assessed");
});

test("does not mutate system inventory or source evidence", () => {
  const input = structuredClone(system);
  const before = structuredClone(input);
  assessAISystem(input, { asOf: "2026-12-03" });
  assert.deepEqual(input, before);
});

test("requires unique IDs when summarizing a governance portfolio", () => {
  const assessed = assessAISystem(system, { asOf: "2026-12-03" });
  assert.throws(() => buildGovernancePortfolio([assessed, assessed]), /unique/i);
});
