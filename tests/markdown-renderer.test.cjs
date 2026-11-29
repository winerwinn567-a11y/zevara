const test = require("node:test");
const assert = require("node:assert/strict");
const renderMarkdown = require("../markdown-renderer.js");

test("renders root-relative Markdown links as same-tab internal links", () => {
  const html = renderMarkdown("[Brevo review](/article/brevo-review-2026-pricing-email-marketing-automation)");
  assert.match(html, /<a href="\/article\/brevo-review-2026-pricing-email-marketing-automation">Brevo review<\/a>/);
  assert.doesNotMatch(html, /target="_blank"/);
});

test("does not turn protocol-relative URLs into links", () => {
  const html = renderMarkdown("[external](//example.com/path)");
  assert.match(html, /\[external\]\(\/\/example\.com\/path\)/);
  assert.doesNotMatch(html, /<a\s/);
});

test("keeps external links opening separately with safe rel attributes", () => {
  const html = renderMarkdown("[ActiveCampaign](https://www.activecampaign.com/pricing)");
  assert.match(html, /target="_blank"/);
  assert.match(html, /rel="noopener noreferrer"/);
});

test("marks recognized affiliate links with an ad label and sponsored rel", () => {
  const html = renderMarkdown("[ActiveCampaign](https://try.activecampaign.com/)");
  assert.match(html, /ActiveCampaign \[Ad\]/);
  assert.match(html, /rel="nofollow sponsored noopener noreferrer"/);
});
