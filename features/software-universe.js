(function () {
"use strict";


/*
 * Software Universe Explorer: deterministic discovery helpers shared by
 * Browse and AI Search. This layer enriches catalog discovery without
 * changing vendor records, ranking claims, or source-verification status.
 */
const ALIASES = Object.freeze({
  "email marketing": ["newsletter", "email campaigns", "email automation", "marketing automation"],
  "crm": ["customer relationship management", "sales pipeline", "lead management", "contact management"],
  "project management": ["task management", "team collaboration", "work management", "kanban"],
  "automation": ["workflow automation", "integrations", "no-code automation", "process automation"],
  "analytics": ["business intelligence", "reporting", "dashboards", "data visualization"],
  "design": ["graphic design", "ui design", "ux design", "prototyping", "creative tools"],
  "ecommerce": ["online store", "shopping cart", "store builder", "commerce platform"],
  "security": ["cybersecurity", "identity management", "access control", "threat detection"],
  "customer support": ["help desk", "ticketing", "live chat", "customer service"],
  "accounting": ["bookkeeping", "invoicing", "accounts payable", "financial management"],
  "website": ["website builder", "cms", "web design", "landing pages"],
  "ai": ["artificial intelligence", "machine learning", "ai assistant", "ai agent"]
});

const CATEGORY_LINKS = Object.freeze({
  "AI & Machine Learning": ["Developer Tools", "Data & Analytics", "Automation & Integration"],
  "Automation & Integration": ["Business Operations", "Marketing & Growth", "Productivity & Collaboration"],
  "Business Operations": ["Finance & Accounting", "HR & Recruiting", "Data & Analytics"],
  "CRM & Sales": ["Marketing & Growth", "Customer Experience", "Business Operations"],
  "Customer Experience": ["CRM & Sales", "Marketing & Growth", "Productivity & Collaboration"],
  "Data & Analytics": ["Business Operations", "Finance & Accounting", "AI & Machine Learning"],
  "Design & Creative": ["Website & Content", "Marketing & Growth", "Product & Project Management"],
  "Developer Tools": ["AI & Machine Learning", "IT & Security", "Product & Project Management"],
  "Ecommerce & Retail": ["Marketing & Growth", "Finance & Accounting", "Business Operations"],
  "Finance & Accounting": ["Business Operations", "Ecommerce & Retail", "Data & Analytics"],
  "Marketing & Growth": ["CRM & Sales", "Customer Experience", "Website & Content"],
  "Product & Project Management": ["Developer Tools", "Design & Creative", "Productivity & Collaboration"],
  "Productivity & Collaboration": ["HR & Recruiting", "Product & Project Management", "Automation & Integration"],
  "Website & Content": ["Design & Creative", "Marketing & Growth", "Ecommerce & Retail"]
});

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9+#.\s-]/g, " ").replace(/\s+/g, " ").trim();
}

// Whole-phrase match on word boundaries. "ai" must not match inside "email".
function containsPhrase(text, phrase) {
  return (" " + normalize(text) + " ").includes(" " + normalize(phrase) + " ");
}

function matchedTopics(query) {
  return Object.keys(ALIASES).filter((topic) => containsPhrase(query, topic));
}

function expandQuery(query) {
  const additions = [];
  for (const topic of matchedTopics(query)) additions.push(...ALIASES[topic]);
  return [String(query || ""), ...additions].join(" ").trim();
}

function resolveDiscoveryIntent(query) {
  const topics = matchedTopics(query);
  const categoryHints = [];
  const rules = [
    [/\b(crm|sales|lead management)\b/, "CRM & Sales"],
    [/\b(email marketing|newsletter|marketing automation)\b/, "Marketing & Growth"],
    [/\b(project management|task management|kanban)\b/, "Product & Project Management"],
    [/\b(automation|workflow|integrations)\b/, "Automation & Integration"],
    [/\b(analytics|reporting|dashboards|business intelligence)\b/, "Data & Analytics"],
    [/\b(design|prototyping|graphic design)\b/, "Design & Creative"],
    [/\b(ecommerce|online store|shopping cart)\b/, "Ecommerce & Retail"],
    [/\b(security|cybersecurity|identity management)\b/, "IT & Security"],
    [/\b(customer support|help desk|live chat)\b/, "Customer Experience"],
    [/\b(accounting|bookkeeping|invoicing)\b/, "Finance & Accounting"],
    [/\b(website|cms|landing pages)\b/, "Website & Content"],
    [/\b(ai|artificial intelligence|machine learning)\b/, "AI & Machine Learning"]
  ];
  const normalizedQuery = normalize(query);
  for (const [pattern, category] of rules) if (pattern.test(normalizedQuery)) categoryHints.push(category);
  return { expandedQuery: expandQuery(query), topics, categories: [...new Set(categoryHints)] };
}

// The search engine's relevance gate. Browse merges these extra results with the engine's own results, so
// expansion uses the same gate (engine.admits) and can never add a product the engine rejects (decision 2026-12-07,
// option C). Alias phrases are not a second gate: they only shape the query, and the engine decides.
function engineGate() {
  if (typeof module !== "undefined" && module.exports) {
    try { return require("./engine.js"); } catch (error) { return null; }
  }
  return (typeof window !== "undefined" && window.BENITEZHFeatureEngine) || null;
}

// Extra results for a query: records the engine admits for this query, whose primary category matches the query's
// category hint. Each result is also a result of the engine, so Browse (engine plus expansion, deduplicated) shows
// no product the engine would not show.
function relevantExpansion(query, catalog, primaryCategoryOf) {
  const engine = engineGate();
  const records = Array.isArray(catalog) ? catalog : [];
  if (!engine || typeof engine.admits !== "function" || !records.length || !String(query || "").trim()) return [];
  const hints = new Set(resolveDiscoveryIntent(query).categories);
  if (!hints.size) return [];
  return records.filter((tool) => {
    const category = typeof primaryCategoryOf === "function"
      ? primaryCategoryOf(tool)
      : String(tool.cat || tool.category || "");
    return hints.has(category) && engine.admits(query, tool);
  });
}

function relatedCategories(category) {
  return [...(CATEGORY_LINKS[category] || [])];
}

function buildUniverse(catalog) {
  const records = Array.isArray(catalog) ? catalog : [];
  const counts = new Map();
  for (const item of records) {
    const category = String(item && (item.cat || item.category) || "").trim();
    if (category) counts.set(category, (counts.get(category) || 0) + 1);
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count, related: relatedCategories(name) }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

const api = { expandQuery, resolveDiscoveryIntent, relatedCategories, buildUniverse, relevantExpansion };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.BenitezSoftwareUniverse = api;
})();
