"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { buildCatalogPricingGapReport } = require("../features/catalog-pricing-gap-report.js");

function runCli() {
  const root = path.resolve(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const batchDir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(batchDir, file), "utf8"))
  }));
  const sourceAuditPath = path.join(root, "reports/d1-6-official-source-audit.json");
  const sourceAudit = fs.existsSync(sourceAuditPath)
    ? JSON.parse(fs.readFileSync(sourceAuditPath, "utf8"))
    : null;
  const report = buildCatalogPricingGapReport({ catalog, batches, sourceAudit });
  const output = path.join(root, "reports/catalog-pricing-gap-report.json");
  fs.writeFileSync(output, JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ output: path.relative(root, output), ...report.summary }, null, 2));
}

if (require.main === module) runCli();
module.exports = { runCli };
