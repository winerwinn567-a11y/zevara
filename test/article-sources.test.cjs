const test = require("node:test");
const assert = require("node:assert/strict");
const { parseSourceUrls, hasInlineSourcesHeading } = require("../lib/article-sources.js");

test("keeps the letter n inside a source URL", () => {
  assert.deepEqual(
    parseSourceUrls("https://www.activecampaign.com/pricing"),
    ["https://www.activecampaign.com/pricing"]
  );
});

test("splits source URLs only on semicolons and real line breaks", () => {
  assert.deepEqual(
    parseSourceUrls("https://www.activecampaign.com/pricing\nhttps://www.pipedrive.com/en/pricing"),
    ["https://www.activecampaign.com/pricing", "https://www.pipedrive.com/en/pricing"]
  );
  assert.deepEqual(
    parseSourceUrls("https://www.activecampaign.com/pricing;https://www.pipedrive.com"),
    ["https://www.activecampaign.com/pricing", "https://www.pipedrive.com/"]
  );
});

test("deduplicates valid HTTPS URLs and rejects malformed or non-HTTPS sources", () => {
  assert.deepEqual(
    parseSourceUrls("https://www.activecampaign.com/pricing\nhttps://www.activecampaign.com/pricing\nhttp://example.com\nnot a URL\nhttps://localhost/path"),
    ["https://www.activecampaign.com/pricing"]
  );
});

test("detects an existing Markdown Sources section to avoid duplicating it", () => {
  assert.equal(hasInlineSourcesHeading("Article body\n\n## Sources\n- [Official pricing](https://example.com/pricing)"), true);
  assert.equal(hasInlineSourcesHeading("Article body\n\n### Sources and further reading\n- Link"), true);
  assert.equal(hasInlineSourcesHeading("Article body\n\n## Official sources and further reading\n- Link"), true);
  assert.equal(hasInlineSourcesHeading("Article body\n\n## Source notes\n- Link"), false);
});
