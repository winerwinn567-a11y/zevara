"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../alternatives/discovery-engine.js");

const catalog = [
  { name:"ActiveCampaign", cat:"Email Marketing", alternatives:["Brevo","MailerLite"], affiliateUrl:"https://activecampaign.com/pricing", desc:"Automation CRM" },
  { name:"Brevo", cat:"Email Marketing", alternatives:["ActiveCampaign"], affiliateUrl:"https://brevo.com", desc:"Email marketing" },
  { name:"MailerLite", cat:"Email Marketing", alternatives:[], affiliateUrl:"https://mailerlite.com", desc:"Simple newsletters" },
  { name:"HubSpot", cat:"CRM", alternatives:["Salesforce"], affiliateUrl:"https://hubspot.com", desc:"CRM platform" },
  { name:"Salesforce", cat:"CRM", alternatives:[], affiliateUrl:"https://salesforce.com", desc:"Enterprise CRM" },
  { name:"Not Listed", cat:"Email Marketing", alternatives:[], affiliateUrl:"", desc:"Unverified link" }
];

test("uses only explicitly catalogued alternatives first and explains their relationship", () => {
  const result = engine.findAlternatives(catalog, "ActiveCampaign");
  assert.deepEqual(result.matches.map(x => x.tool.name), ["Brevo", "MailerLite"]);
  assert.ok(result.matches.every(x => x.relationship === "listed-alternative"));
});

test("never recommends the selected product as its own alternative", () => {
  const result = engine.findAlternatives(catalog, "Brevo");
  assert.ok(result.matches.every(x => x.tool.name !== "Brevo"));
});

test("uses same-category discoveries only when no curated alternatives resolve", () => {
  const result = engine.findAlternatives(catalog, "MailerLite");
  assert.ok(result.matches.every(x => x.relationship === "category-discovery"));
  assert.ok(result.matches.every(x => x.tool.cat === "Email Marketing"));
});

test("does not recommend tools without a usable vendor destination", () => {
  const result = engine.findAlternatives(catalog, "MailerLite");
  assert.ok(result.matches.every(x => x.tool.affiliateUrl));
});

test("returns a clear empty state for unknown source tools", () => {
  const result = engine.findAlternatives(catalog, "Unknown");
  assert.equal(result.sourceTool, null);
  assert.deepEqual(result.matches, []);
});
