const test = require("node:test");
const assert = require("node:assert/strict");
const { buildDiscoveryQuery, findDiscoveryMatches } = require("../conversational-discovery/discovery-engine.js");

const catalog = [
  { name: "SourceScout", slug: "sourcescout", cat: "AI Research & Search", bestFor: "Web research with source citations", desc: "Research answers with cited sources", price: 15, priceFree: false, priceVerificationStatus: "verified", officialWebsiteUrl: "https://sourcescout.example/" },
  { name: "SoloWriter", slug: "solowriter", cat: "AI Assistants", bestFor: "Solo writing and learning", desc: "Simple AI writing assistant for individuals", price: 0, priceFree: true, priceVerificationStatus: "verified", officialWebsiteUrl: "https://solowriter.example/" },
  { name: "UnverifiedWriter", slug: "unverifiedwriter", cat: "AI Assistants", bestFor: "Solo writing and learning assistant", desc: "Simple AI writing assistant for individuals", price: 0, priceFree: true, priceVerificationStatus: "unverified", officialWebsiteUrl: "https://unverifiedwriter.example/" }
];

test("discovery query translates selected goals and priorities into catalog language", () => {
  const query = buildDiscoveryQuery({
    goal: ["Research with sources"],
    team: "Just me",
    priority: "Trust & security"
  }).toLowerCase();
  assert.match(query, /research/);
  assert.match(query, /citations/);
  assert.match(query, /solo/);
  assert.match(query, /security/);
});

test("guided discovery returns catalog-backed matches with reasons and official URLs", () => {
  const result = findDiscoveryMatches(catalog, {
    goal: ["Research with sources"],
    team: "2–10 people",
    budget: "Under $25 / month",
    priority: "Integrations"
  });
  assert.ok(result.results.length > 0);
  assert.equal(result.results[0].slug, "sourcescout");
  assert.ok(result.results[0].matchReasons.length > 0);
  assert.equal(result.results[0].officialWebsiteUrl, "https://sourcescout.example/");
});

test("budget boosts are applied only to price records marked verified", () => {
  const result = findDiscoveryMatches(catalog, {
    goal: ["Work with an AI assistant"],
    team: "Just me",
    budget: "Free or freemium",
    priority: "Easy to learn"
  });
  const verified = result.results.find(item => item.slug === "solowriter");
  const unverified = result.results.find(item => item.slug === "unverifiedwriter");
  assert.ok(verified);
  assert.ok(unverified);
  assert.ok(verified.relevanceScore > unverified.relevanceScore);
  assert.ok(verified.matchReasons.some(reason => /verified free plan/i.test(reason)));
  assert.ok(!unverified.matchReasons.some(reason => /verified free plan/i.test(reason)));
});

test("missing answers return no recommendations instead of arbitrary catalog results", () => {
  assert.deepEqual(findDiscoveryMatches(catalog, {}).results, []);
});

test("discovery results never replace missing official websites with affiliate links", () => {
  const record = { name: "NoOfficialSite", slug: "no-official", cat: "AI Assistants", bestFor: "AI assistant", affiliateUrl: "https://affiliate.example/" };
  const result = findDiscoveryMatches([record], { goal: ["Work with an AI assistant"] });
  assert.equal(result.results.length, 1);
  assert.equal(result.results[0].officialWebsiteUrl, null);
});
