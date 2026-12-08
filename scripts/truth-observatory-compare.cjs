"use strict";
// Decides whether a proposed Truth Observatory report differs from the published one.
// Every run rewrites timestamp fields (generatedAt, checkedAt, lastAttemptAt, ...). A key ending in
// "At" is ignored only when its value is an ISO 8601 timestamp or null, so a non-time field that
// happens to share the suffix still counts toward the comparison. Arrays keep their order, and a
// reordered array counts as a change. A missing or unreadable file counts as changed.
const fs = require("node:fs");

const ISO_TIMESTAMP = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

function isTimestampField(key, value) {
  return /At$/.test(key) && (value === null || (typeof value === "string" && ISO_TIMESTAMP.test(value)));
}

function withoutTimestamps(value) {
  if (Array.isArray(value)) return value.map(withoutTimestamps);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value)
        .filter(([key, item]) => !isTimestampField(key, item))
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
