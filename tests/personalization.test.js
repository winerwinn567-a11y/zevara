const test = require("node:test");
const assert = require("node:assert/strict");
const { personalizeCatalog } = require("../features/engine.js");

const catalog = [
  { name: "MailPilot", slug: "mailpilot", cat: "Email Marketing", bestFor: "Small business teams", desc: "Email campaigns and automation", officialWebsiteUrl: "https://mailpilot.example" },
  { name: "FlowCRM", slug: "flowcrm", cat: "CRM", bestFor: "Sales teams", desc: "Pipeline and customer management", officialWebsiteUrl: "https://flowcrm.example" },
  { name: "DesignBoard", slug: "designboard", cat: "Design", bestFor: "Product design teams", desc: "Interface design and prototyping", officialWebsiteUrl: "https://designboard.example" }
];

test("personalization ranks tools matching the selected category first", () => {
  const results = personalizeCatalog({ category: "Email Marketing" }, catalog, 10);
  assert.equal(results[0].slug, "mailpilot");
  assert.ok(results[0].personalizationScore > 0);
  assert.equal(results.length, 1);
});

test("personalization explains why a product matches the user's needs", () => {
  const results = personalizeCatalog({ need: "email automation", team: "small business" }, catalog, 10);
  assert.equal(results[0].slug, "mailpilot");
  assert.ok(results[0].personalizationReasons.length > 0);
});

test("personalization never invents a match for empty preferences", () => {
  assert.deepEqual(personalizeCatalog({}, catalog, 10), []);
});

test("personalization does not mutate the source catalog", () => {
  const before = JSON.stringify(catalog);
  personalizeCatalog({ category: "CRM" }, catalog, 10);
  assert.equal(JSON.stringify(catalog), before);
});

test("smart recommendations prioritize explicitly listed alternatives", () => {
  const { recommendRelatedTools } = require("../features/engine.js");
  const source = { ...catalog[0], alternatives: ["CampaignFlow"] };
  const related = recommendRelatedTools("mailpilot", [
    source,
    ...catalog.slice(1),
    { name: "CampaignFlow", slug: "campaignflow", cat: "Email Marketing", bestFor: "Email campaigns", desc: "Email automation" }
  ], 10);
  assert.equal(related[0].tool.slug, "campaignflow");
  assert.ok(related[0].reasons.includes("Catalog-listed alternative"));
});
test("smart recommendations exclude the source and return none for unknown products", () => {
  const { recommendRelatedTools } = require("../features/engine.js");
  assert.deepEqual(recommendRelatedTools("missing", catalog), []);
  assert.ok(recommendRelatedTools("mailpilot", catalog).every(item => item.tool.slug !== "mailpilot"));
});
test("smart recommendations do not mutate catalog records", () => {
  const { recommendRelatedTools } = require("../features/engine.js");
  const before = JSON.stringify(catalog);
  recommendRelatedTools("mailpilot", catalog);
  assert.equal(JSON.stringify(catalog), before);
});
