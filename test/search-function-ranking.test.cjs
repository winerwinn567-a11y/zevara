const test = require("node:test");
const assert = require("node:assert/strict");
const { searchCatalog } = require("../features/engine.js");
const catalog = require("../features/catalog.json");

// Function-first ranking contract (features/engine.js searchCatalog).
// 1. Description-first: a query word counts from the head of the description (the product's main function,
//    the clause before "with/for/built/that/to" or a comma), at medium weight. Later description mentions
//    (feature lists) do not count on their own.
// 2. "AI-powered / AI-native / AI-enabled / AI-driven / AI-first / AI-assisted" describe a feature or
//    positioning. They do not make a product an AI tool. A bare "AI" in the head (e.g. "An AI writing platform") does.
// 3. A category word counts strongly only when the primary category agrees, and it cannot beat a product whose
//    head names the function. A word that appears in a category name by accident (Professional Services
//    Automation) is not workflow automation.
// 4. Make.com and Zapier stay on top for "automation". Core workflow-automation platforms stay in the top 15.
// 5. Signature, result shape, relevance field and sort order are unchanged. Existing tests stay green.

const KEYWORDS = ["CRM", "email marketing", "project management", "analytics", "automation", "AI tools", "SEO tools", "accounting software"];
// Catalog-evidence core list: workflow, integration or process automation is the product's main function
// according to its own description. Gumloop ("platform for building work automations that connect business
// applications") and Nintex ("process automation capabilities") were added after reading their descriptions.
// Taskade (AI workspace), Copy.ai (content), Accelo (professional services) and Box are not core.
// Gumloop is open: its main function is not verified (official site unreadable; a third-party listing says "AI agent
// platform"). It is removed from the required list until verified, and is tracked as a skipped test in search-audit-fixes.
const CORE_AUTOMATION = ["Make.com", "Zapier", "n8n", "Activepieces", "Workato", "Tray.ai", "Pabbly Connect", "IFTTT", "Zoho Flow", "Pipedream", "Nintex"];

const top = (query, n) => searchCatalog(query, catalog, catalog.length).slice(0, n).map((t) => t.name);
const all = (query) => searchCatalog(query, catalog, catalog.length).map((t) => t.name);

// Split from one combined test (audit 2026-12-07) so each product failure is reported on its own.
test("description-first: Qlik is found for analytics ('A data integration and analytics platform')", () => {
  assert.ok(all("analytics").includes("Qlik"));
});

test("description-first: Dext is found for accounting software ('A bookkeeping automation platform')", () => {
  assert.ok(all("accounting software").includes("Dext"));
});

test("description-first: Pilot is found for accounting software ('A finance and accounting service')", () => {
  assert.ok(all("accounting software").includes("Pilot"));
});

test("description-first: ActiveCampaign is found for CRM ('email marketing and CRM platform')", () => {
  assert.ok(all("CRM").includes("ActiveCampaign"));
});

test("description-first: a feature mentioned later in a list does not count (Framer is not an SEO tool)", () => {
  assert.equal(all("SEO tools").includes("Framer"), false);
});

test("description-first: a word only in a later part of the description does not match on its own", () => {
  const fixture = [
    { name: "Notes Pro", slug: "notes-pro", cat: "Notes", bestFor: "Writers", desc: "A note-taking app with templates and analytics for teams" }
  ];
  assert.deepEqual(searchCatalog("analytics", fixture, 10), []);
});

test("AI: an AI-powered feature does not make a product an AI tool", () => {
  const fixture = [
    { name: "Contract Hub", slug: "contract-hub", cat: "Contract Management", bestFor: "Legal teams", desc: "An AI-powered contract platform for managing agreements" },
    { name: "Scribe Studio", slug: "scribe-studio", cat: "Writing", bestFor: "Writers", desc: "An AI writing platform for drafting content" }
  ];
  const names = searchCatalog("AI tools", fixture, 10).map((t) => t.name);
  assert.equal(names.includes("Contract Hub"), false, "AI-powered feature-only products must not match AI tools");
  assert.ok(names.includes("Scribe Studio"), "a product whose head is AI-native must match AI tools");
});

test("function beats a category word that appears by accident", () => {
  const fixture = [
    { name: "Ledger Board", slug: "ledger-board", cat: "Professional Services Automation", bestFor: "Service firms", desc: "An AI-powered professional services automation platform for projects and billing" },
    { name: "Flow Forge", slug: "flow-forge", cat: "Workflow Automation", bestFor: "Operations teams", desc: "A workflow automation platform for connecting apps" }
  ];
  const names = searchCatalog("automation", fixture, 10).map((t) => t.name);
  assert.equal(names[0], "Flow Forge");
});

test("automation: Make.com and Zapier stay on top", () => {
  const first = top("automation", 2);
  assert.deepEqual([...first].sort(), ["Make.com", "Zapier"].sort());
});

test("automation: core workflow-automation platforms are in the top 15", () => {
  const first15 = top("automation", 15);
  ["n8n", "Workato", "Tray.ai", "Zoho Flow"].forEach((name) => {
    assert.ok(catalog.some((t) => t.name === name), name + " must exist in the catalog");
    assert.ok(first15.includes(name), name + " must rank in the top 15 for automation");
  });
});

test("automation: Accelo does not enter the top 10 because its category contains 'Automation'", () => {
  assert.equal(top("automation", 10).includes("Accelo"), false);
});

test("automation precision@10 against the catalog-evidence core list is at least 80%", () => {
  const first10 = top("automation", 10);
  const hits = first10.filter((name) => CORE_AUTOMATION.includes(name)).length;
  assert.ok(hits / 10 >= 0.8, "precision@10 = " + hits + "/10 for automation; top 10: " + first10.join(", "));
});

test("automation recall: every core workflow-automation platform in the catalog is returned", () => {
  const found = all("automation");
  const present = CORE_AUTOMATION.filter((name) => catalog.some((t) => t.name === name));
  const missing = present.filter((name) => !found.includes(name));
  assert.deepEqual(missing, []);
});

test("SEO precision@10: every top-10 result is an SEO product by name or category", () => {
  const first10 = searchCatalog("SEO tools", catalog, catalog.length).slice(0, 10);
  first10.forEach((t) => {
    const cat = String(t.cat || t.category || "");
    assert.ok(/seo/i.test(t.name) || /seo/i.test(cat), t.name + " should be an SEO product by name or category");
  });
});

// Definition change (audit fixes B1 and B4, approved 2026-12-07). For "automation" and "AI tools" the recall
// requirement is no longer "name or category contains the word". A category word alone (e.g. "Procurement &
// Purchasing Automation", "AI Agents & Business Automation") is not evidence of the function, and a ".ai" name
// suffix ("Windsor.ai", "Beautiful.ai") is not an AI signal. For these two queries a product must have the word in
// its name (without the .ai suffix) or in its head (the main function clause of the description).
// The other six queries keep the original name-or-category requirement unchanged.
const HEAD_ONLY_QUERIES = new Set(["automation", "AI tools"]);
// For "automation" the head must also carry workflow or integration context (audit B4): "Document automation platform"
// or "webinar automation capabilities" describe a feature, not workflow automation.
const HEAD_AUTOMATION_CONTEXT = ["connect", "connects", "connecting", "connected", "integrate", "integrates", "integrating", "integration", "integrations", "workflow", "workflows", "process", "builder", "orchestrating", "orchestration", "sync", "syncing"];
// Non-workflow automation qualifiers (audit B4) are not "automation" for this test, as in the engine.
const NON_WORKFLOW = /\b(?:professional services|procurement|purchasing|marketing|customer service|customer support|sales|email|expense)\s+automation\b/gi;
const headClause = (desc) => String(desc || "").replace(/\bai[- ](?:powered|native|enabled|driven|first|assisted)\b/gi, " ").replace(NON_WORKFLOW, " nonworkflow ").split(/[.;:,]|\s(?:with|for|built|that|to|from|in|across|using)\s/i)[0];

test("keyword recall: every product whose name or category contains a specific query word is still returned", () => {
  const specificByQuery = {
    "CRM": ["crm"],
    "email marketing": ["email", "marketing"],
    "project management": ["project", "management"],
    "analytics": ["analytics"],
    "automation": ["automation"],
    "AI tools": ["ai"],
    "SEO tools": ["seo"],
    "accounting software": ["accounting"]
  };
  const norm = (value) => " " + String(value || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim() + " ";
  const missed = [];
  KEYWORDS.forEach((query) => {
    const found = new Set(searchCatalog(query, catalog, catalog.length).map((t) => t.slug));
    catalog.forEach((t) => {
      const terms = specificByQuery[query];
      const nameText = String(t.name || "").replace(/\.ai\b/gi, "");
      const headText = headClause(t.desc);
      const headHasContext = HEAD_AUTOMATION_CONTEXT.some((w) => norm(headText).includes(" " + w + " "));
      // Project management (audit 2026-12-07, Tugas 2): the requirement is the whole phrase "project management" in the
      // name or category, not the two words anywhere. A category with an industry word (Construction Project Management)
      // or with time tracking (AI Project & Time Management) is a vertical or another function: RELATED, not required.
      const pmPhraseRequired = (cat) => /(^|\s)project management(\s|$)/.test(norm(cat)) && !/\b(construction|residential|time|contractor)\b/i.test(cat);
      const hit = query === "project management"
        ? norm(t.name).includes(" project management ") || pmPhraseRequired(t.cat || t.category)
        : HEAD_ONLY_QUERIES.has(query)
          ? terms.every((term) => norm(nameText).includes(" " + term + " ") || (norm(headText).includes(" " + term + " ") && (term !== "automation" || headHasContext)))
          : terms.every((term) => norm(t.name).includes(" " + term + " ") || norm(t.cat || t.category).includes(" " + term + " "));
      if (hit && !found.has(t.slug)) missed.push(query + " -> " + t.name);
    });
  });
  assert.deepEqual(missed, []);
});

test("compatibility: searchCatalog keeps its shape, numeric relevance and sort order", () => {
  assert.equal(searchCatalog.length, 3);
  const results = searchCatalog("accounting software", catalog, 25);
  results.forEach((t, index) => {
    assert.equal(typeof t.relevance, "number");
    if (index > 0) assert.ok(results[index - 1].relevance >= t.relevance);
  });
});
