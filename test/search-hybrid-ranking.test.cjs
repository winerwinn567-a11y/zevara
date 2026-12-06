const test = require("node:test");
const assert = require("node:assert/strict");
const { searchCatalog } = require("../features/engine.js");
const catalog = require("../features/catalog.json");

// Hybrid ranking contract for the core search engine (features/engine.js):
// - an exact phrase in a tool name is the strongest signal;
// - category, bestFor and name matches outrank description-only matches;
// - generic words (tools, software, platform...) are weak signals on their own;
// - partial matches (some query words) are kept, ranked below fuller matches;
// - a tool is never dropped only because it lacks one of several query words;
// - a tool whose only evidence is a pros/alternatives mention is not a match.

const GENERIC = ["tools", "software", "platform", "app", "apps", "solution", "solutions"];
const norm = (value) => " " + String(value || "").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim() + " ";
const has = (text, term) => norm(text).includes(" " + term + " ");
const terms = (query) => String(query).toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter(Boolean);
const strongFields = (tool) => [tool.name, tool.cat || tool.category, tool.bestFor, tool.desc];

// Gate a hybrid engine must satisfy for every returned tool: an exact name, the whole query phrase,
// a specific query word in name/category/use case, two or more specific words all in strong fields,
// or an all-generic query whose words appear in strong fields.
function isJustifiedMatch(tool, query) {
  const qTerms = [...new Set(terms(query))];
  const specific = qTerms.filter((term) => !GENERIC.includes(term));
  // Description-first (approved): the head of the description (the clause before with/for/built/that/to or a comma,
  // with AI-powered/native/... removed) counts as a high-value field. Later description mentions do not.
  const head = String(tool.desc || "").replace(/\bai[- ](?:powered|native|enabled|driven|first|assisted)\b/gi, " ").split(/[.;:,]|\s(?:with|for|built|that|to|from|in|across|using)\s/i)[0];
  const headWords = head.toLowerCase() + (/bookkeeping/i.test(head) ? " accounting" : "");
  const highValue = [tool.name, tool.cat || tool.category, tool.bestFor, headWords];
  const exactName = has(tool.name, qTerms.join(" ")) && norm(tool.name).trim() === qTerms.join(" ");
  const phrase = qTerms.length > 1 && strongFields(tool).some((field) => has(field, qTerms.join(" ")));
  const specificHighValue = specific.some((term) => highValue.some((field) => has(field, term)));
  const specificInDescription = specific.length >= 2 && specific.every((term) => strongFields(tool).some((field) => has(field, term)));
  const genericOnly = specific.length === 0 && qTerms.every((term) => strongFields(tool).some((field) => has(field, term)));
  return exactName || phrase || specificHighValue || specificInDescription || genericOnly;
}

const KEYWORDS = ["CRM", "email marketing", "project management", "analytics", "automation", "AI tools", "SEO tools", "accounting software"];

test("every result for every required keyword is justified by a name, category, use-case or whole-phrase match", () => {
  const unjustified = [];
  KEYWORDS.forEach((query) => {
    searchCatalog(query, catalog, catalog.length).forEach((tool) => {
      if (!isJustifiedMatch(tool, query)) unjustified.push(query + " -> " + tool.name);
    });
  });
  assert.deepEqual(unjustified, []);
});

test("automation no longer returns tools whose only mention is in an unrelated description", () => {
  const names = searchCatalog("automation", catalog, catalog.length).map((tool) => tool.name);
  ["Actionstep"].forEach((name) => {
    assert.ok(catalog.some((tool) => tool.name === name), name + " must exist in the catalog for this check");
    assert.equal(names.includes(name), false, name + " should not match on a description-only mention of automation");
  });
});

test("generic words alone do not create matches", () => {
  const fixture = [
    { name: "Widget One", slug: "widget-one", cat: "Operations", bestFor: "Teams", desc: "Dashboards and tools for every team" },
    { name: "Project Hub", slug: "project-hub", cat: "Project Management", bestFor: "Teams", desc: "Plan work" }
  ];
  const names = searchCatalog("project tools", fixture, 10).map((tool) => tool.name);
  assert.equal(names.includes("Widget One"), false, "a tool that only contains the generic word 'tools' must not match");
  assert.equal(names[0], "Project Hub");
});

test("tools whose only evidence is a pros or alternatives mention are dropped", () => {
  const fixture = [
    { name: "Plain Notes", slug: "plain-notes", cat: "Notes", bestFor: "Writers", desc: "Write things down", pros: ["automation"], alternatives: [] },
    { name: "Auto Sync", slug: "auto-sync", cat: "Automation", bestFor: "Ops", desc: "Workflow automation that syncs data", pros: [], alternatives: [] }
  ];
  const names = searchCatalog("automation", fixture, 10).map((tool) => tool.name);
  assert.deepEqual(names, ["Auto Sync"]);
});

test("an exact product name ranks first, ahead of tools that only mention it", () => {
  const results = searchCatalog("HubSpot", catalog, catalog.length);
  assert.equal(results[0].name, "HubSpot");
});

test("a multi-word phrase in a tool name outranks the same words spread across fields", () => {
  const fixture = [
    { name: "Zoho Books", slug: "zoho-books", cat: "CRM", bestFor: "Finance", desc: "Accounting" },
    { name: "Zoho CRM", slug: "zoho-crm", cat: "CRM", bestFor: "Sales", desc: "Sales software" }
  ];
  const results = searchCatalog("zoho crm", fixture, 10);
  assert.equal(results[0].name, "Zoho CRM");
});

test("partial matches are kept but rank below fuller matches", () => {
  const fixture = [
    { name: "Project Management Hub", slug: "pmh", cat: "Project Management", bestFor: "Teams", desc: "Plan work" },
    { name: "Simple Board", slug: "simple-board", cat: "Project Management", bestFor: "Small teams", desc: "Boards" }
  ];
  const results = searchCatalog("project management software", fixture, 10);
  const names = results.map((tool) => tool.name);
  assert.ok(names.includes("Simple Board"), "a tool matching some query words must not be dropped");
  assert.equal(names[0], "Project Management Hub");
  assert.ok(results[0].relevance > results[1].relevance);
});

test("no pure AND: a tool that matches one of two query words in its category is still returned", () => {
  const fixture = [
    { name: "Mailer", slug: "mailer", cat: "Email Marketing", bestFor: "Creators", desc: "Send newsletters" }
  ];
  const names = searchCatalog("email marketing automation", fixture, 10).map((tool) => tool.name);
  assert.deepEqual(names, ["Mailer"]);
});

test("relevance stays a numeric score and results are ordered by it", () => {
  const results = searchCatalog("accounting software", catalog, 25);
  assert.ok(results.length > 1);
  results.forEach((tool) => assert.equal(typeof tool.relevance, "number"));
  results.forEach((tool, index) => {
    if (index > 0) assert.ok(results[index - 1].relevance >= tool.relevance, "results must be sorted by relevance");
  });
});

test("real catalog: relevant tools for each keyword are kept", () => {
  const expectedKeep = {
    "CRM": ["HubSpot", "Pipedrive", "Zoho CRM", "Salesforce"],
    "email marketing": ["Mailchimp", "ActiveCampaign", "Brevo", "Klaviyo"],
    "project management": ["Asana", "Trello", "Monday.com", "ClickUp"],
    "analytics": ["Google Analytics", "Mixpanel", "Hotjar"],
    "automation": ["Zapier", "n8n"],
    "AI tools": ["ChatGPT"],
    "SEO tools": ["Semrush", "Ahrefs", "Surfer SEO"],
    "accounting software": ["QuickBooks", "Xero", "FreshBooks", "Wave"]
  };
  Object.entries(expectedKeep).forEach(([query, names]) => {
    const found = searchCatalog(query, catalog, catalog.length).map((tool) => tool.name);
    names.forEach((name) => {
      assert.ok(catalog.some((tool) => tool.name === name), name + " must exist in the catalog");
      assert.ok(found.includes(name), "'" + query + "' must still return " + name);
    });
  });
});

test("real catalog: unrelated description-only mentions are dropped", () => {
  const mustDrop = {
    "accounting software": ["Datadog"],
    "SEO tools": ["Affirm"],
    "AI tools": ["AdvancedMD"],
    "automation": ["Actionstep"]
  };
  Object.entries(mustDrop).forEach(([query, names]) => {
    const found = searchCatalog(query, catalog, catalog.length).map((tool) => tool.name);
    names.forEach((name) => {
      assert.ok(catalog.some((tool) => tool.name === name), name + " must exist in the catalog");
      assert.equal(found.includes(name), false, "'" + query + "' should drop " + name);
    });
  });
});

test("real catalog: the top result for a category keyword is a category or name match", () => {
  KEYWORDS.forEach((query) => {
    const top = searchCatalog(query, catalog, catalog.length)[0];
    assert.ok(top, "'" + query + "' must return at least one result");
    const specific = terms(query).filter((term) => !GENERIC.includes(term));
    const headline = [top.name, top.cat || top.category].join(" ");
    assert.ok(specific.some((term) => has(headline, term)), "'" + query + "' top result " + top.name + " should match in name or category");
  });
});
