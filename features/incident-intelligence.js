(function(root) {
  "use strict";
  const { normalizeGraph, analyzeOutage } = (typeof module !== "undefined" && module.exports)
    ? require("./dependency-intelligence.js") : root.BENITEZHDependencyIntelligence;
  const SEVERITY = { low: 15, medium: 35, high: 70, critical: 85 };
  const STATUSES = ["investigating","identified","monitoring","resolved","unknown"];
  const EVIDENCE = ["vendor-confirmed","independently-confirmed","unverified"];

  function timestamp(value, label) {
    const parsed = new Date(value);
    if (!value || Number.isNaN(parsed.getTime())) throw new Error(label + " must be a valid timestamp.");
    return parsed;
  }
  function httpsUrl(value) {
    try {
      const url = new URL(String(value || ""));
      return url.protocol === "https:" && url.hostname ? url.href : null;
    } catch (_) { return null; }
  }

  function assessIncidentImpact(input, graphInput, options) {
    const incident = input || {}, opts = options || {};
    const id = String(incident.id || "").trim();
    const systemId = String(incident.systemId || "").trim();
    const title = String(incident.title || "").trim();
    if (!id || !systemId || !title) throw new Error("Incident ID, affected system, and title are required.");
    const severity = String(incident.severity || "").toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(SEVERITY, severity)) throw new Error("Choose a valid incident severity.");
    const status = String(incident.status || "unknown");
    if (!STATUSES.includes(status)) throw new Error("Choose a valid incident status.");
    const evidenceStatus = String(incident.evidenceStatus || "unverified");
    if (!EVIDENCE.includes(evidenceStatus)) throw new Error("Choose a valid incident evidence status.");
    const sourceUrl = httpsUrl(incident.sourceUrl);
    if (!sourceUrl) throw new Error("Incident source URL is required and must use HTTPS.");

    const startedAt = timestamp(incident.startedAt, "Incident start");
    const asOf = timestamp(opts.asOf || new Date().toISOString(), "Assessment time");
    if (startedAt.getTime() > asOf.getTime()) throw new Error("Incident start cannot be in the future.");
    const elapsedMinutes = Math.floor((asOf.getTime() - startedAt.getTime()) / 60000);
    const graph = normalizeGraph(graphInput);
    const impact = analyzeOutage(graph, systemId);
    const source = impact.source;
    const affectedSystems = [
      { id: source.id, name: source.name, criticality: source.criticality, depth: 0 },
      ...impact.impacted.map(item => ({ id: item.id, name: item.name, criticality: item.criticality, depth: item.depth }))
    ];
    const evidenceAdjustment = evidenceStatus === "vendor-confirmed" ? 10 : evidenceStatus === "independently-confirmed" ? 5 : -20;
    const score = Math.max(0, Math.min(100, Math.round(SEVERITY[severity] + impact.blastRadiusScore * 0.3 + evidenceAdjustment)));
    const riskBand = evidenceStatus === "unverified" ? "unverified" :
      score >= 80 ? "critical" : score >= 60 ? "high" : score >= 35 ? "moderate" : "low";
    const recommendedActions = [];
    if (evidenceStatus === "unverified") recommendedActions.push({ id: "verify-source", priority: "urgent", label: "Verify the report against the vendor status page or another reliable source." });
    if (status !== "resolved" && impact.totalImpacted > 0) recommendedActions.push({ id: "notify-dependents", priority: riskBand === "critical" || riskBand === "high" ? "urgent" : "normal", label: "Notify owners of the recorded dependent systems and confirm actual service impact." });
    if (riskBand === "critical" || riskBand === "high") recommendedActions.push({ id: "activate-contingency", priority: "urgent", label: "Review fallback procedures, manual workarounds, and business continuity options." });
    if (status === "resolved") recommendedActions.push({ id: "verify-recovery", priority: "normal", label: "Verify recovery with affected system owners and monitor for recurrence before closing the incident." });
    if (!recommendedActions.length) recommendedActions.push({ id: "monitor", priority: "normal", label: "Monitor the source and confirm whether any recorded dependencies are affected." });

    return {
      id, title, category: String(incident.category || "Other"),
      systemId, affectedSystemName: source.name, severity, status,
      evidenceStatus, sourceUrl, startedAt: startedAt.toISOString(),
      assessedAt: asOf.toISOString(), elapsedMinutes,
      affectedSystems, totalAffectedSystems: affectedSystems.length,
      directDependents: impact.directDependents,
      indirectDependents: impact.indirectDependents,
      maxDependencyDepth: impact.maxDepth,
      blastRadiusScore: impact.blastRadiusScore,
      score, riskBand, recommendedActions,
      independentlyVerified: false,
      method: "Priority score combines the entered incident severity, the recorded dependency graph blast-radius score, and the evidence-status adjustment. It is a triage aid, not a probability or confirmation of service impact.",
      disclaimer: "This report analyzes user-supplied incident details and dependency links. It does not monitor vendor status pages, probe services, or independently confirm outages or recovery."
    };
  }

  function buildIncidentPortfolio(incidents) {
    const items = Array.isArray(incidents) ? incidents.slice() : [];
    const ids = new Set(), affected = new Set();
    let activeIncidents = 0, resolvedIncidents = 0, unverifiedIncidents = 0, criticalIncidents = 0;
    items.forEach(item => {
      if (!item || !item.id || ids.has(item.id)) throw new Error("Incident portfolio requires unique incident IDs.");
      ids.add(item.id);
      if (item.status === "resolved") resolvedIncidents++; else activeIncidents++;
      if (item.evidenceStatus === "unverified") unverifiedIncidents++;
      if (item.riskBand === "critical") criticalIncidents++;
      (Array.isArray(item.affectedSystems) ? item.affectedSystems : []).forEach(system => {
        if (system && system.id) affected.add(system.id);
      });
    });
    return {
      totalIncidents: items.length,
      activeIncidents,
      resolvedIncidents,
      unverifiedIncidents,
      criticalIncidents,
      uniqueAffectedSystems: affected.size,
      note: "Counts summarize supplied incident assessments only. They do not indicate live vendor status or independently verified outages."
    };
  }

  const api = { assessIncidentImpact, buildIncidentPortfolio };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BENITEZHIncidentIntelligence = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
