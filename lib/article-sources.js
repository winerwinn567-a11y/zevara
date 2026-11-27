function parseSourceUrls(value) {
  if (typeof value !== "string") return [];
  const candidates = value.split(/[;\r\n]+/);
  const urls = new Set();

  for (const candidate of candidates) {
    try {
      const url = new URL(candidate.trim());
      const labels = url.hostname.split(".");
      const topLevelDomain = labels[labels.length - 1] || "";
      if (
        url.protocol !== "https:" ||
        url.username ||
        url.password ||
        labels.length < 2 ||
        !/^[a-z0-9-]{2,}$/i.test(topLevelDomain)
      ) continue;
      urls.add(url.href);
    } catch {
      // Ignore malformed source values instead of publishing broken links.
    }
  }

  return [...urls];
}

function hasInlineSourcesHeading(content) {
  return String(content || "").split(/\r?\n/).some((line) =>
    /^#{1,3}\s+(?:official\s+)?sources(?:\s|$)/i.test(line.trim())
  );
}

module.exports = { parseSourceUrls, hasInlineSourcesHeading };
