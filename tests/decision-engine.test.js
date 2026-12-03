const test = require("node:test");
const assert = require("node:assert/strict");
const { evaluateDecision } = require("../features/decision-engine.js");

const catalog = [
  {
    name: "CampaignPro", slug: "campaignpro", cat: "Email Marketing",
    bestFor: "Email automation teams", desc: "Build automated customer journeys",
    pros: ["Advanced automation", "Segmentation"], cons: ["Complex setup"],
    officialWebsiteUrl: "https://campaignpro.example/", verificationStatus: "verified"
  },
  {
    name: "Letterly", slug: "letterly", cat: "Email Marketing",
    bestFor: "Simple newsletters", desc: "Send email campaigns",
    pros: ["Easy templates"], cons: ["Limited automation"],
    officialWebsiteUrl: "https://letterly.example/", verificationStatus: "verified"
  },
  {
    name: "FlowDesk", slug: "flowdesk", cat: "Workflow",
    bestFor: "Internal process automation", desc: "Coordinate repeatable team workflows",
    pros: ["Visual workflow builder"], cons: [], verificationStatus: "verified"
  }
];

test("requires a decision goal and a shortlist of two to five known products", () => {
  assert.throws(() => evaluateDecision({ shortlist: ["campaignpro", "letterly"] }, catalog), /goal/i);
  assert.throws(() => evaluateDecision({ goal: "email marketing", shortlist: ["campaignpro"] }, catalog), /two to five/i);
  assert.throws(() => evaluateDecision({ goal: "email marketing", shortlist: ["campaignpro", "missing"] }, catalog), /not in the catalog/i);
  assert.throws(() => evaluateDecision({ goal: "email marketing", shortlist: ["campaignpro", "letterly", "flowdesk", "four", "five", "six"] }, catalog), /two to five/i);
});

test("ranks a shortlist against the user's stated goal and weighted priorities", () => {
  const result = evaluateDecision({
    goal: "email marketing",
    priorities: ["automation"],
    shortlist: ["letterly", "campaignpro"]
  }, catalog);
  assert.equal(result.ranking[0].tool.slug, "campaignpro");
  assert.ok(result.ranking[0].score > result.ranking[1].score);
  assert.ok(result.ranking[0].reasons.some(reason => /priority/i.test(reason)));
  assert.equal(result.methodology.includes("catalog"), true);
});

test("uses stated concerns to surface listed trade-offs without hiding them", () => {
  const result = evaluateDecision({
    goal: "email marketing",
    priorities: ["automation"],
    concerns: ["complex setup"],
    shortlist: ["campaignpro", "letterly"]
  }, catalog);
  const candidate = result.ranking.find(item => item.tool.slug === "campaignpro");
  assert.ok(candidate.tradeOffs.some(item => /complex setup/i.test(item.concern)));
  assert.ok(candidate.score < evaluateDecision({
    goal: "email marketing", priorities: ["automation"], shortlist: ["campaignpro", "letterly"]
  }, catalog).ranking.find(item => item.tool.slug === "campaignpro").score);
});

test("does not treat an unlisted must-have as proof that a product lacks it", () => {
  const result = evaluateDecision({
    goal: "email marketing",
    priorities: ["automation"],
    requirements: ["native Salesforce sync"],
    shortlist: ["campaignpro", "letterly"]
  }, catalog);
  assert.equal(result.winner, null);
  assert.equal(result.status, "needs-verification");
  assert.ok(result.ranking.every(item => item.requirements.some(req => req.status === "not-evidenced")));
});

test("returns no winner when the catalog has no relevant evidence", () => {
  const result = evaluateDecision({
    goal: "quantum spaceship",
    priorities: ["telepathy"],
    shortlist: ["campaignpro", "letterly"]
  }, catalog);
  assert.equal(result.winner, null);
  assert.equal(result.status, "insufficient-evidence");
});

test("does not claim a winner for a close call", () => {
  const result = evaluateDecision({
    goal: "email marketing",
    shortlist: ["campaignpro", "letterly"]
  }, catalog);
  assert.equal(result.status, "close-call");
  assert.equal(result.winner, null);
});

test("does not mutate the source catalog", () => {
  const before = JSON.stringify(catalog);
  evaluateDecision({
    goal: "email marketing", priorities: ["automation"], shortlist: ["campaignpro", "letterly"]
  }, catalog);
  assert.equal(JSON.stringify(catalog), before);
});

test("never uses unverified legacy prices as decision evidence", () => {
  const result = evaluateDecision({
    goal: "email marketing", priorities: ["automation"], shortlist: ["campaignpro", "letterly"]
  }, catalog);
  assert.ok(result.ranking.every(item => !item.reasons.some(reason => /price|cost/i.test(reason))));
});


test("official website resolution never falls back to affiliate or pricing destinations", () => {
  const { resolveOfficialWebsite } = require("../features/decision-engine.js");
  assert.equal(resolveOfficialWebsite({ affiliateUrl: "https://partner.example/ref" }), null);
  assert.equal(resolveOfficialWebsite({ pricingUrl: "https://vendor.example/pricing" }), null);
  assert.equal(resolveOfficialWebsite({ pricingLink: "https://vendor.example/pricing" }), null);
  assert.equal(resolveOfficialWebsite({ featuresLink: "https://vendor.example/features" }), null);
});

test("official website resolution accepts only explicit official website fields", () => {
  const { resolveOfficialWebsite } = require("../features/decision-engine.js");
  assert.equal(resolveOfficialWebsite({ officialWebsiteUrl: "https://vendor.example/pricing?plan=pro" }), "https://vendor.example/");
  assert.equal(resolveOfficialWebsite({ officialUrl: "https://vendor.example/path" }), "https://vendor.example/");
  assert.equal(resolveOfficialWebsite({ websiteUrl: "http://vendor.example/" }), null);
  assert.equal(resolveOfficialWebsite({ officialWebsiteUrl: "javascript:alert(1)" }), null);
});

test("does not produce a winner when selected catalog listings need verification", () => {
  const unverified = catalog.map(item => ({ ...item, verificationStatus: "needs_review" }));
  const result = evaluateDecision({
    goal: "email marketing", priorities: ["automation"], shortlist: ["campaignpro", "letterly"]
  }, unverified);
  assert.equal(result.winner, null);
  assert.equal(result.status, "needs-verification");
});


test("exposes only HTTPS source references with provenance metadata", () => {
  const sourcedCatalog = catalog.map(item => ({
    ...item,
    sources: item.slug === "campaignpro" ? [
      { url: "https://docs.example/features", kind: "official_product_page", checkedAt: "2026-12-03" },
      { url: "http://insecure.example/", kind: "insecure" },
      { url: "javascript:alert(1)", kind: "unsafe" }
    ] : []
  }));
  const result = evaluateDecision({
    goal: "email marketing",
    shortlist: ["campaignpro", "letterly"]
  }, sourcedCatalog);
  const candidate = result.ranking.find(item => item.tool.slug === "campaignpro");
  assert.deepEqual(candidate.sourceEvidence, [
    { url: "https://docs.example/features", kind: "official_product_page", checkedAt: "2026-12-03" }
  ]);
});

test("explains source-verification holds even when the user supplied no must-have requirements", () => {
  const unverified = catalog.map(item => ({ ...item, verificationStatus: "needs_review" }));
  const result = evaluateDecision({
    goal: "email marketing",
    shortlist: ["campaignpro", "letterly"]
  }, unverified);
  assert.equal(result.status, "needs-verification");
  assert.ok(result.verificationReasons.some(reason => /source verification/i.test(reason)));
});
