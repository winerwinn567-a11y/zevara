"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { buildCatalogSourceDiscoveryQueue } = require("../features/catalog-source-discovery.js");

function runCli() {
  const root = path.resolve(__dirname, "..");
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const batchDir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file,
    data: JSON.parse(fs.readFileSync(path.join(batchDir, file), "utf8"))
  }));
  const queue = buildCatalogSourceDiscoveryQueue({ catalog, batches });
  const output = path.join(root, "reports/catalog-source-discovery-queue.json");
  fs.writeFileSync(output, JSON.stringify(queue, null, 2) + "\n");
  console.log(JSON.stringify({ output: path.relative(root, output), ...queue.summary }, null, 2));
}

if (require.main === module) runCli();

module.exports = { runCli };
