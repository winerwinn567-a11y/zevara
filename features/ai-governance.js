(function(root) {
  "use strict";

  const IMPACT = { low: 1, moderate: 2, high: 3, critical: 4 };
  const AUTONOMY = { assistive: 1, "semi-autonomous": 2, autonomous: 3 };
  const SENSITIVITY = { public: 0, internal: 1, confidential: 2, sensitive: 3 };

  function dateOnly(value, label) {
    const date = String(value || "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(label + " must use YYYY-MM-DD.");
    const parsed = new Date(date + "T00:00:00Z");
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) {
      throw new Error(label + " must be a valid calendar date.");
    }
    return date;
  }

  function classifyEvidence(records, asOf, staleAfterDays) {
    const result = { current: 0, stale: 0, unknown: 0, items: [] };
    (Array.isArray(records) ? records : []).forEach(record => {
      const label = String(record && record.label || "Unnamed evidence");
      let url = null;
      try {
        const parsed = new URL(String(record && record.url || ""));
        if (parsed.protocol === "https:" && parsed.hostname) url = parsed.href;
      } catch (_) {}
      const checkedAt = String(record && record.checkedAt || "");
      let status = "unknown", ageDays = null;
      if (url && /^\d{4}-\d{2}-\d{2}$/.test(checkedAt)) {
        const parsed = new Date(checkedAt + "T00:00:00Z");
        if (!Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === checkedAt) {
          ageDays = Math.floor((Date.parse(asOf + "T00:00:00Z") - parsed.getTime()) / 86400000);
          if (ageDays >= 0) status = ageDays > staleAfterDays ? "stale" : "current";
        }
      }
      result[status] += 1;
      result.items.push({ label, url, checkedAt: checkedAt || null, status, ageDays });
    });
    return result;
  }

  function assessAISystem(input, options) {
    const system = input || {};
    const opts = options || {};
    const asOf = dateOnly(opts.asOf || new Date().toISOString().slice(0, 10), "As-of date");
    const staleAfterDays = opts.staleAfterDays === undefined ? 180 : Number(opts.staleAfterDays);
    if (!Number.isInteger(staleAfterDays) || staleAfterDays < 1 || staleAfterDays > 3650) {
      throw new Error("Evidence freshness window must be a whole number from 1 to 3,650 days.");
    }
    const id = String(system.id || "").trim();
    const name = String(system.name || "").trim();
    if (!id || !name) {
      return {
        id: id || null, name: name || "Unspecified AI system", riskLevel: "unassessed",
        riskScore: null, factors: {}, evidence: { current: 0, stale: 0, unknown: 0, items: [] },
        controlGaps: [
          { id: "inventory-identity", severity: "high", message: "Record a unique system ID and system name." },
          { id: "inventory-context", severity: "high", message: "Document the intended use case and decision impact." },
          { id: "inventory-data", severity: "high", message: "Document data sensitivity, training use and retention." },
          { id: "inventory-oversight", severity: "high", message: "Document autonomy and human oversight." }
        ],
        recommendation: "complete-inventory",
        disclaimer: "This is a structured internal screening aid, not a legal classification, certification, audit, or determination of regulatory compliance."
      };
    }

    const gaps = [];
    const required = ["decisionImpact", "autonomy", "dataSensitivity"];
    required.forEach(field => {
      if (!Object.prototype.hasOwnProperty.call(system, field) || !String(system[field] || "").trim()) {
        gaps.push({ id: "missing-" + field, severity: "high", message: "Document " + field + " before assigning a risk level." });
      }
    });
    if (system.decisionImpact && !Object.prototype.hasOwnProperty.call(IMPACT, system.decisionImpact)) throw new Error("Invalid decision impact.");
    if (system.autonomy && !Object.prototype.hasOwnProperty.call(AUTONOMY, system.autonomy)) throw new Error("Invalid autonomy level.");
    if (system.dataSensitivity && !Object.prototype.hasOwnProperty.call(SENSITIVITY, system.dataSensitivity)) throw new Error("Invalid data sensitivity.");
    if (!["yes","no","unknown"].includes(system.humanOversight === true ? "yes" : system.humanOversight === false ? "no" : "unknown")) {
      gaps.push({ id: "human-oversight-unknown", severity: "high", message: "Confirm whether a qualified human reviews consequential outputs." });
    }
    if (!["confirmed-yes","confirmed-no","unknown"].includes(system.trainingDataUse)) {
      gaps.push({ id: "training-use-unknown", severity: "high", message: "Confirm whether customer or personal data is used for model training." });
    }
    if (!["documented","unknown"].includes(system.dataRetention)) {
      gaps.push({ id: "retention-unknown", severity: "high", message: "Document retention, deletion and backup handling." });
    }

    const evidence = classifyEvidence(system.vendorEvidence, asOf, staleAfterDays);
    if (!evidence.items.length) gaps.push({ id: "evidence-missing", severity: "medium", message: "Attach dated vendor documentation or independent evidence." });
    if (evidence.stale) gaps.push({ id: "evidence-stale", severity: "medium", message: "Refresh evidence that is older than the configured review window." });
    if (evidence.unknown) gaps.push({ id: "evidence-unknown", severity: "medium", message: "Verify source URLs and review dates before relying on the evidence." });

    if (system.humanOversight === false && ["high","critical"].includes(system.decisionImpact)) {
      gaps.push({ id: "human-oversight", severity: "critical", message: "High-impact or critical decisions have no documented human oversight." });
    }
    if (system.trainingDataUse === "unknown" && ["confidential","sensitive"].includes(system.dataSensitivity)) {
      gaps.push({ id: "training-use-unknown-sensitive", severity: "high", message: "Training-data use is unknown for confidential or sensitive information." });
    }
    if (system.dataRetention === "unknown" && ["confidential","sensitive"].includes(system.dataSensitivity)) {
      gaps.push({ id: "retention-unknown-sensitive", severity: "high", message: "Retention and deletion are undocumented for confidential or sensitive information." });
    }

    const complete = required.every(field => Object.prototype.hasOwnProperty.call(system, field)) &&
      typeof system.humanOversight === "boolean" &&
      ["confirmed-yes","confirmed-no","unknown"].includes(system.trainingDataUse) &&
      ["documented","unknown"].includes(system.dataRetention);
    const factors = {
      decisionImpact: IMPACT[system.decisionImpact] || null,
      autonomy: AUTONOMY[system.autonomy] || null,
      dataSensitivity: SENSITIVITY[system.dataSensitivity] === undefined ? null : SENSITIVITY[system.dataSensitivity],
      missingHumanOversight: system.humanOversight === false ? 2 : system.humanOversight === true ? 0 : null,
      trainingDataUse: system.trainingDataUse === "confirmed-yes" ? 2 : system.trainingDataUse === "unknown" ? 1 : system.trainingDataUse === "confirmed-no" ? 0 : null,
      retention: system.dataRetention === "documented" ? 0 : system.dataRetention === "unknown" ? 2 : null
    };
    const values = Object.values(factors);
    const riskScore = complete ? values.reduce((sum, value) => sum + value, 0) : null;
    let riskLevel = "unassessed";
    if (riskScore !== null) riskLevel = riskScore <= 4 ? "low" : riskScore <= 7 ? "moderate" : riskScore <= 10 ? "high" : "critical";
    const recommendation = riskLevel === "critical" ? "do-not-expand" :
      riskLevel === "high" ? "remediate-before-expansion" :
      riskLevel === "moderate" ? "conditional-review" :
      riskLevel === "low" ? "routine-review" : "complete-inventory";

    return {
      id, name, useCase: String(system.useCase || "Not documented"),
      riskLevel, riskScore, factors, evidence, controlGaps: gaps,
      recommendation,
      disclaimer: "This is a structured internal screening aid, not a legal classification, certification, audit, or determination of regulatory compliance. Scores are prioritization signals, not probabilities of harm."
    };
  }

  function buildGovernancePortfolio(assessments) {
    const items = Array.isArray(assessments) ? assessments.slice() : [];
    const ids = new Set();
    const byRiskLevel = { low: 0, moderate: 0, high: 0, critical: 0, unassessed: 0 };
    items.forEach(item => {
      if (!item || !item.id || ids.has(item.id)) throw new Error("Portfolio systems must have unique IDs.");
      ids.add(item.id);
      if (!Object.prototype.hasOwnProperty.call(byRiskLevel, item.riskLevel)) throw new Error("Portfolio contains an unknown risk level.");
      byRiskLevel[item.riskLevel] += 1;
    });
    return {
      totalSystems: items.length,
      byRiskLevel,
      requiresReview: byRiskLevel.high + byRiskLevel.critical + byRiskLevel.unassessed,
      complianceStatus: "not-assessed",
      note: "Counts summarize supplied assessments only. They do not establish legal compliance or regulatory classification."
    };
  }

  const api = { assessAISystem, buildGovernancePortfolio };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BENITEZHAIGovernance = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
