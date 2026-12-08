"use strict";
// Decides whether a proposed Truth Observatory report differs from the published one.
// Every run rewrites timestamp fields (generatedAt, checkedAt, lastAttemptAt, ...), so any key
// ending in "At" is ignored. A missing or unreadable file counts as changed, which fails toward review.
const fs = require("node:fs");

function withoutTimestamps(value) {
  if (Array.isArray(value)) return value.map(withoutTimestamps);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key]) => !/At$/.test(key))
        .map(([key, item]) => [key, withoutTimestamps(item)])
    );
  }
  return value;
}

function sameReport(published, proposed) {
  return JSON.stringify(withoutTimestamps(published)) === JSON.stringify(withoutTimestamps(proposed));
}

function unchangedFromFiles(publishedPath, proposedPath) {
  try {
    const published = JSON.parse(fs.readFileSync(publishedPath, "utf8"));
    const proposed = JSON.parse(fs.readFileSync(proposedPath, "utf8"));
    return sameReport(published, proposed);
  } catch (_) {
    return false;
  }
}

module.exports = { withoutTimestamps, sameReport, unchangedFromFiles };

if (require.main === module) {
  const [publishedPath, proposedPath, outputPath] = process.argv.slice(2);
  const same = unchangedFromFiles(publishedPath, proposedPath);
  if (outputPath) fs.appendFileSync(outputPath, "unchanged=" + (same ? "true" : "false") + "\n");
  console.log("unchanged=" + (same ? "true" : "false"));
}
