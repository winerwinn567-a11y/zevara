"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { auditProfileEvidence } = require("../features/profile-evidence-audit.js");

function runCli() {
  const root = path.resolve(__dirname, "..");
  const todayArg = process.argv.find(arg => arg.startsWith("--today="));
  const today = todayArg ? todayArg.slice("--today=".length) : new Date().toISOString().slice(0, 10);
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const batchDir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file,
    data: JSON.parse(fs.readFileSync(path.join(batchDir, file), "utf8"))
  }));
  const requireCatalogCoverage = process.argv.includes("--require-catalog-coverage");
  const report = auditProfileEvidence({ catalog, batches, today, requireCatalogCoverage });
  console.log(JSON.stringify(report, null, 2));
  if (report.errors.length) process.exitCode = 1;
}

if (require.main === module) runCli();

module.exports = { runCli };
