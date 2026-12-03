"use strict";
(function(root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.BENITEZHOutcomeEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function() {
  function nonNegative(value, label) {
    const number = Number(value);
    if (value === "" || value === null || value === undefined || !Number.isFinite(number) || number < 0) {
      throw new RangeError(label + " must be a non-negative number.");
    }
    return number;
  }
  function round(value, places) {
    const factor = Math.pow(10, places || 2);
    return Math.round((value + Number.EPSILON) * factor) / factor;
  }
  function simulateBusinessOutcome(input) {
    const x = input || {};
    const currency = String(x.currency || "").trim().toUpperCase();
    if (!/^[A-Z]{3}$/.test(currency)) throw new Error("Currency must be a three-letter code.");
    const horizonMonths = Number(x.horizonMonths);
    if (!Number.isInteger(horizonMonths) || horizonMonths < 1 || horizonMonths > 120) {
      throw new RangeError("Planning horizon must be a whole number from 1 to 120 months.");
    }
    const adoptionRate = Number(x.adoptionRate);
    if (!Number.isFinite(adoptionRate) || adoptionRate < 0 || adoptionRate > 100) {
      throw new RangeError("Adoption rate must be between 0 and 100 percent.");
    }
    const annualDiscountRate = Number(x.annualDiscountRate === undefined ? 0 : x.annualDiscountRate);
    if (!Number.isFinite(annualDiscountRate) || annualDiscountRate < 0 || annualDiscountRate > 100) {
      throw new RangeError("Annual discount rate must be between 0 and 100 percent.");
    }
    const currentMonthlyCost = nonNegative(x.currentMonthlyCost, "Current monthly cost");
    const proposedMonthlyCost = nonNegative(x.proposedMonthlyCost, "Proposed monthly cost");
    const implementationCost = nonNegative(x.implementationCost, "Implementation cost");
    const monthlyProductivityValue = nonNegative(x.monthlyProductivityValue, "Monthly productivity value");
    const monthlyOperatingCost = nonNegative(x.monthlyOperatingCost, "Monthly operating cost");

    const monthlyCostSavings = round(currentMonthlyCost - proposedMonthlyCost);
    const monthlyRealizedProductivityValue = round(monthlyProductivityValue * adoptionRate / 100);
    const monthlyNetCashFlow = round(monthlyCostSavings + monthlyRealizedProductivityValue - monthlyOperatingCost);
    const totalCostSavings = round(monthlyCostSavings * horizonMonths);
    const totalProductivityValue = round(monthlyRealizedProductivityValue * horizonMonths);
    const totalBenefits = round(totalCostSavings + totalProductivityValue);
    // Proposed subscription spend is already netted against current spend in monthlyCostSavings.
    // Only incremental operating and one-time implementation costs belong in this denominator.
    const totalOperatingCost = round(monthlyOperatingCost * horizonMonths);
    const totalInvestmentCost = round(implementationCost + totalOperatingCost);
    const netValue = round(totalBenefits - totalInvestmentCost);
    const roiPercent = totalInvestmentCost > 0 ? round(netValue / totalInvestmentCost * 100) : null;
    const monthlyDiscountRate = Math.pow(1 + annualDiscountRate / 100, 1 / 12) - 1;
    let npv = -implementationCost;
    let cumulativeCashFlow = -implementationCost;
    let paybackMonths = implementationCost === 0 ? 0 : null;
    const cashFlow = [];
    for (let month = 1; month <= horizonMonths; month++) {
      cumulativeCashFlow = round(cumulativeCashFlow + monthlyNetCashFlow);
      npv += monthlyNetCashFlow / Math.pow(1 + monthlyDiscountRate, month);
      cashFlow.push({ month, netCashFlow: monthlyNetCashFlow, cumulativeCashFlow });
      if (paybackMonths === null && cumulativeCashFlow >= 0) paybackMonths = month;
    }
    const breakEvenAdoptionRate = monthlyProductivityValue > 0
      ? round((proposedMonthlyCost + monthlyOperatingCost - currentMonthlyCost) / monthlyProductivityValue * 100, 2)
      : null;
    const breakEvenReachable = breakEvenAdoptionRate === null ? null : breakEvenAdoptionRate <= 100;

    return Object.freeze({
      currency, horizonMonths, adoptionRate, annualDiscountRate,
      monthlyCostSavings, monthlyRealizedProductivityValue, monthlyNetCashFlow,
      totalCostSavings, totalProductivityValue, totalBenefits,
      totalOperatingCost, implementationCost, totalInvestmentCost,
      netValue, roiPercent, npv: round(npv),
      paybackMonths, breakEvenAdoptionRate, breakEvenReachable,
      cashFlow,
      assumptionBasis: "user-estimates",
      methodology: "Cost savings equal current monthly cost minus proposed monthly cost. Realized productivity value is the entered estimate multiplied by the adoption rate. Net monthly cash flow subtracts incremental operating cost. Investment cost includes one-time implementation and incremental operating costs; proposed subscription spend is already accounted for in cost savings and is not counted twice.",
      disclaimer: "This is a scenario model, not a forecast or guarantee. Results depend entirely on user-entered assumptions and exclude unentered taxes, price changes, financing, churn, implementation overruns and other costs."
    });
  }

  function buildOutcomeSensitivity(input, adoptionRates) {
    if (!Array.isArray(adoptionRates) || !adoptionRates.length || adoptionRates.length > 20) {
      throw new Error("Provide between one and twenty adoption-rate scenarios.");
    }
    return adoptionRates.map(rate => simulateBusinessOutcome({ ...(input || {}), adoptionRate: rate }));
  }

  function compareOutcomeScenarios(scenarios) {
    if (!Array.isArray(scenarios) || scenarios.length < 2 || scenarios.length > 20) {
      throw new Error("Compare between two and twenty outcome scenarios.");
    }
    const currency = scenarios[0] && scenarios[0].currency;
    const horizon = scenarios[0] && scenarios[0].horizonMonths;
    if (scenarios.some(item => !item || item.currency !== currency)) throw new Error("Scenarios must use the same currency.");
    if (scenarios.some(item => item.horizonMonths !== horizon)) throw new Error("Scenarios must use the same planning horizon.");
    return scenarios.slice().sort((a, b) => b.netValue - a.netValue || b.npv - a.npv);
  }

  return { simulateBusinessOutcome, buildOutcomeSensitivity, compareOutcomeScenarios };
});
