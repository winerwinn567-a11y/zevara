(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.BENITEZHRelatedTools = api;
})(typeof self !== "undefined" ? self : this, function () {
  // RELATED: products with a PM-adjacent main function, shown in Browse under CORE for "project management".
  // Not counted in CORE and not part of the engine's results. Reasons are paraphrased from each product's catalog text.
  const RELATED = {
    "Todoist": "Personal and team task manager; its main function is task management, not a project workspace.",
    "Sunsama": "Daily planner combining tasks, calendar and reflection; a personal planning tool.",
    "TickTick": "Task manager with lists, reminders and habits; a personal task tool.",
    "Akiflow": "Productivity planner combining tasks, calendars and time blocking.",
    "Motion": "AI scheduling and task planning; project management is one of several functions.",
    "Scoro": "Professional services automation: projects with resources, budgets and billing.",
    "Productive": "Agency and professional services platform: resourcing, time and invoicing.",
    "Accelo": "Professional services automation covering projects, time and financials.",
    "Tempo Roadmaps": "Product roadmapping and strategy communication, not task-level project management.",
    "Canny": "Customer feedback and feature requests; it does not manage project delivery.",
    "Procore": "Construction project management, a vertical product for construction firms.",
    "Buildertrend": "Residential construction management, a vertical product for home builders.",
    "Contractor Foreman": "Construction and contractor management, a vertical product.",
    "BuildOps": "Commercial contractor and field service management, a vertical product."
  };

  const QUERY = "project management";

  // Same intent check as the engine, so RELATED and CORE agree on which queries are project management.
  const engineApi = (typeof module === "object" && module.exports) ? require("./engine.js")
    : (typeof window !== "undefined" ? window.BENITEZHFeatureEngine : null);

  function isPmIntent(query) {
    if (engineApi && typeof engineApi.isProjectManagementIntent === "function") return engineApi.isProjectManagementIntent(query);
    return String(query || "").trim().toLowerCase().replace(/\s+/g, " ") === QUERY;
  }

  // Returns the RELATED rows for the exact "project management" query, in list order.
  function forQuery(query, catalog) {
    if (!isPmIntent(query) || !Array.isArray(catalog)) return [];
    return Object.keys(RELATED).map(function (name) {
      const tool = catalog.find(function (t) { return t.name === name; });
      return tool ? { tool: tool, reason: RELATED[name] } : null;
    }).filter(Boolean);
  }

  return { RELATED: RELATED, QUERY: QUERY, forQuery: forQuery };
});
