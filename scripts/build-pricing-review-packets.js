"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { buildPricingReviewPackets } = require("../features/pricing-review-packets.js");

function runCli() {
  const root = path.resolve(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const audit = JSON.parse(fs.readFileSync(path.join(root, "reports/d1-6-official-source-audit.json"), "utf8"));
  const report = buildPricingReviewPackets({ catalog, audit });
  const output = path.join(root, "reports/d1-6-pricing-review-packets.json");
  fs.writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ output: path.relative(root, output), ...report.summary }, null, 2));
  return report;
}

if (require.main === module) {
  try { runCli(); } catch (error) { console.error(error); process.exitCode = 1; }
}
module.exports = { runCli };
