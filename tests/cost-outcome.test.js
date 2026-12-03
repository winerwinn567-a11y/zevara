"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const {
  simulateBusinessOutcome,
  buildOutcomeSensitivity,
  compareOutcomeScenarios
} = require("../cost-calculator/outcome-engine.js");

const base = {
  currency: "USD",
  currentMonthlyCost: 1200,
  proposedMonthlyCost: 700,
  implementationCost: 2400,
  monthlyProductivityValue: 1000,
  monthlyOperatingCost: 100,
  adoptionRate: 70,
  horizonMonths: 24,
  annualDiscountRate: 8
};

test("simulates savings, productivity value, investment, ROI, payback and NPV", () => {
  const result = simulateBusinessOutcome(base);
  assert.equal(result.currency, "USD");
  assert.equal(result.monthlyCostSavings, 500);
  assert.equal(result.monthlyRealizedProductivityValue, 700);
  assert.equal(result.monthlyNetCashFlow, 1100);
  assert.equal(result.totalInvestmentCost, 21600);
  assert.equal(result.totalBenefits, 28800);
  assert.equal(result.netValue, 7200);
  assert.equal(result.roiPercent, 33.33);
  assert.equal(result.paybackMonths, 3);
  assert.ok(result.npv > 0);
  assert.equal(result.assumptionBasis, "user-estimates");
});

test("reports no payback when monthly net cash flow is zero or negative", () => {
  const result = simulateBusinessOutcome({
    ...base,
    currentMonthlyCost: 100,
    proposedMonthlyCost: 500,
    monthlyProductivityValue: 0,
    monthlyOperatingCost: 50,
    adoptionRate: 0
  });
  assert.equal(result.monthlyNetCashFlow, -450);
  assert.equal(result.paybackMonths, null);
});

test("does not fabricate an ROI percentage when total investment is zero", () => {
  const result = simulateBusinessOutcome({
    ...base,
    currentMonthlyCost: 100,
    proposedMonthlyCost: 0,
    implementationCost: 0,
    monthlyProductivityValue: 0,
    monthlyOperatingCost: 0
  });
  assert.equal(result.totalInvestmentCost, 0);
  assert.equal(result.roiPercent, null);
});

test("calculates the break-even adoption rate and flags unreachable break-even", () => {
  const result = simulateBusinessOutcome({ ...base, monthlyProductivityValue: 100, currentMonthlyCost: 1000, proposedMonthlyCost: 1200, monthlyOperatingCost: 50 });
  assert.equal(result.breakEvenAdoptionRate, 250);
  assert.equal(result.breakEvenReachable, false);
  const free = simulateBusinessOutcome({ ...base, monthlyProductivityValue: 0 });
  assert.equal(free.breakEvenAdoptionRate, null);
});

test("creates adoption sensitivity cases without mutating assumptions", () => {
  const before = structuredClone(base);
  const rows = buildOutcomeSensitivity(base, [25, 50, 75, 100]);
  assert.deepEqual(rows.map(x => x.adoptionRate), [25, 50, 75, 100]);
  assert.equal(rows.length, 4);
  assert.ok(rows[3].netValue > rows[0].netValue);
  assert.deepEqual(base, before);
});

test("compares scenarios only when currency and horizon match", () => {
  const a = simulateBusinessOutcome(base);
  const b = simulateBusinessOutcome({ ...base, proposedMonthlyCost: 800 });
  const comparison = compareOutcomeScenarios([a, b]);
  assert.equal(comparison.length, 2);
  assert.equal(comparison[0].netValue >= comparison[1].netValue, true);
  assert.throws(() => compareOutcomeScenarios([a, simulateBusinessOutcome({ ...base, currency: "EUR" })]), /currency/i);
  assert.throws(() => compareOutcomeScenarios([a, simulateBusinessOutcome({ ...base, horizonMonths: 12 })]), /horizon/i);
});

test("validates currency, bounded periods, rates and non-negative assumptions", () => {
  assert.throws(() => simulateBusinessOutcome({ ...base, currency: "US" }), /currency/i);
  assert.throws(() => simulateBusinessOutcome({ ...base, horizonMonths: 0 }), /horizon/i);
  assert.throws(() => simulateBusinessOutcome({ ...base, adoptionRate: 101 }), /adoption/i);
  assert.throws(() => simulateBusinessOutcome({ ...base, annualDiscountRate: -1 }), /discount/i);
  assert.throws(() => simulateBusinessOutcome({ ...base, proposedMonthlyCost: -1 }), /non-negative/i);
});

test("rounds financial outputs deterministically and preserves the original assumptions", () => {
  const input = structuredClone(base);
  const before = structuredClone(input);
  const first = simulateBusinessOutcome(input);
  const second = simulateBusinessOutcome(input);
  assert.deepEqual(first, second);
  assert.deepEqual(input, before);
});
