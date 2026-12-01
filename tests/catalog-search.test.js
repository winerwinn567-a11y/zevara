const test = require("node:test");
const assert = require("node:assert/strict");
const { searchCatalog } = require("../features/engine.js");

const catalog = [
  { name: "ActiveCampaign", slug: "activecampaign", cat: "Email Marketing", bestFor: "SMB automation", desc: "Email campaigns and CRM", pros: ["automation"], alternatives: ["Brevo"] },
  { name: "HubSpot", slug: "hubspot", cat: "CRM", bestFor: "Sales teams", desc: "Customer relationship management", pros: ["integrations"], alternatives: ["Pipedrive"] },
  { name: "Figma", slug: "figma", cat: "Design", bestFor: "Product design teams", desc: "Collaborative interface design", pros: ["prototyping"], alternatives: ["Sketch"] }
];

test("search finds exact product names before weaker matches", () => {
  const results = searchCatalog("HubSpot", catalog, 10);
  assert.equal(results[0].slug, "hubspot");
});

test("search matches category and use-case language", () => {
  const results = searchCatalog("email automation", catalog, 10);
  assert.equal(results[0].slug, "activecampaign");
});

test("empty searches return no results", () => {
  assert.deepEqual(searchCatalog("   ", catalog, 10), []);
});

test("unknown searches do not invent catalog matches", () => {
  assert.deepEqual(searchCatalog("quantum banana", catalog, 10), []);
});


test("catalog contract accepts valid ISO dates and rejects impossible dates", () => {
  const { isDate } = require("../features/catalog-contract.js");
  assert.equal(isDate("2026-12-02"), true);
  assert.equal(isDate("2024-02-29"), true);
  assert.equal(isDate("2025-02-29"), false);
  assert.equal(isDate("2026-02-31"), false);
});


test("all retained catalog records satisfy the current schema contract", () => {
  const catalog = require("../features/catalog.json");
  const { validateCatalogRecord } = require("../features/catalog-contract.js");
  const invalid = catalog.flatMap((record) => validateCatalogRecord(record).map((error) => record.name + ": " + error));
  assert.deepEqual(invalid, []);
});

test("catalog has unique stable slugs and normalized product names", () => {
  const catalog = require("../features/catalog.json");
  const slugs = catalog.map((record) => record.slug);
  const names = catalog.map((record) => record.name.trim().toLowerCase());
  assert.equal(new Set(slugs).size, slugs.length, "duplicate product slugs found");
  assert.equal(new Set(names).size, names.length, "duplicate product names found");
});

test("production catalog retains at least 1000 uniquely identified software records", () => {
  const catalog = require("../features/catalog.json");
  assert.ok(catalog.length >= 1000, "Expected at least 1000 catalog records.");
  assert.equal(new Set(catalog.map((record) => record.slug)).size, catalog.length, "Catalog slugs must be unique.");
});
