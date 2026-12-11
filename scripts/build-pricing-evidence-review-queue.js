"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { buildPricingEvidenceReviewQueue } = require("../features/pricing-evidence-review-queue.js");

function runCli() {
  const root = path.resolve(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const audit = JSON.parse(fs.readFileSync(path.join(root, "reports/d1-6-official-source-audit.json"), "utf8"));
  const batchDir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(batchDir, file), "utf8"))
  }));
  const report = buildPricingEvidenceReviewQueue({ catalog, audit, batches });
  const output = path.join(root, "reports/d1-6-pricing-evidence-review-queue.json");
  fs.writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ output: path.relative(root, output), ...report.summary }, null, 2));
}

if (require.main === module) runCli();
module.exports = { runCli };
