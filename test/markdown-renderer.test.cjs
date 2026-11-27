const test = require("node:test");
const assert = require("node:assert/strict");
const renderMarkdown = require("../markdown-renderer.js");

test("renders headings and paragraphs as semantic HTML", () => {
  const html = renderMarkdown("# Article title\n\nA useful introduction.");
  assert.match(html, /<h1>Article title<\/h1>/);
  assert.match(html, /<p>A useful introduction\.<\/p>/);
});

test("renders safe external links and inline emphasis", () => {
  const html = renderMarkdown("Read **the guide** and [official docs](https://example.com/docs).");
  assert.match(html, /<strong>the guide<\/strong>/);
  assert.match(html, /<a href="https:\/\/example\.com\/docs" target="_blank" rel="noopener noreferrer">official docs<\/a>/);
});

test("auto-links plain HTTP and HTTPS source URLs", () => {
  const html = renderMarkdown("Official source: https://example.com/pricing");
  assert.match(html, /<a href="https:\/\/example\.com\/pricing" target="_blank" rel="noopener noreferrer">https:\/\/example\.com\/pricing<\/a>/);
});

test("renders unordered and ordered lists", () => {
  const html = renderMarkdown("- First\n- Second\n\n1. One\n2. Two");
  assert.match(html, /<ul>[\s\S]*<li>First<\/li>[\s\S]*<li>Second<\/li>[\s\S]*<\/ul>/);
  assert.match(html, /<ol>[\s\S]*<li>One<\/li>[\s\S]*<li>Two<\/li>[\s\S]*<\/ol>/);
});

test("renders simple Markdown tables", () => {
  const html = renderMarkdown("| Plan | Price |\n| --- | --- |\n| Free | $0 |");
  assert.match(html, /<table>/);
  assert.match(html, /<th>Plan<\/th>/);
  assert.match(html, /<td>Free<\/td>/);
});

test("escapes HTML and refuses javascript links", () => {
  const html = renderMarkdown('<script>alert("x")</script> [bad](javascript:alert(1))');
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&lt;script&gt;/);
  assert.doesNotMatch(html, /href="javascript:/);
});

test("automatically marks known legacy referral URLs as sponsored", () => {
  const html = renderMarkdown(
    "[ActiveCampaign](https://try.activecampaign.com/gapqf4o50ecc) and [Systeme.io](https://systeme.io/?sa=partner123) with [official docs](https://systeme.io/pricing)."
  );
  assert.match(html, /try\\.activecampaign\\.com[^>]*rel="nofollow sponsored noopener noreferrer"[^>]*>ActiveCampaign \\[Ad\\]<\\/a>/);
  assert.match(html, /systeme\\.io[^>]*rel="nofollow sponsored noopener noreferrer"[^>]*>Systeme\\.io \\[Ad\\]<\\/a>/);
  assert.match(html, /href="https:\\/\\/systeme\\.io\\/pricing"[^>]*rel="noopener noreferrer">official docs<\\/a>/);
});
