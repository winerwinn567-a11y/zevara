"use strict";

const fs = require("node:fs");
const path = require("node:path");

function resolveLocalRef(ref, rootSchema) {
  if (typeof ref !== "string" || !ref.startsWith("#/")) {
    throw new Error("Only local JSON Schema references are supported: " + ref);
  }
  return ref.slice(2).split("/").map(part =>
    part.replace(/~1/g, "/").replace(/~0/g, "~")
  ).reduce((node, part) => node && node[part], rootSchema);
}

function isValidDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function isSecureAbsoluteUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && Boolean(url.hostname);
  } catch (_) {
    return false;
  }
}

function validateAgainstSchema(value, schema, rootSchema, dataPath) {
  const errors = [];
  const at = dataPath || "$";

  if (schema.$ref) {
    const target = resolveLocalRef(schema.$ref, rootSchema);
    if (!target) return [at + ": unresolved schema reference " + schema.$ref];
    return validateAgainstSchema(value, target, rootSchema, at);
  }

  if (schema.const !== undefined && value !== schema.const) {
    errors.push(at + ": must equal " + JSON.stringify(schema.const));
  }
  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(at + ": must be one of " + schema.enum.join(", "));
  }

  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actual = value === null ? "null" :
      Array.isArray(value) ? "array" :
      Number.isInteger(value) ? "integer" :
      typeof value === "number" ? "number" :
      typeof value;
    const valid = allowed.some(type =>
      type === actual ||
      (type === "number" && (actual === "number" || actual === "integer")) ||
      (type === "integer" && actual === "integer")
    );
    if (!valid) return [at + ": expected " + allowed.join("|") + ", received " + actual];
  }

  if (typeof value === "string") {
    if (schema.minLength !== undefined && value.length < schema.minLength)
      errors.push(at + ": must contain at least " + schema.minLength + " characters");
    if (schema.maxLength !== undefined && value.length > schema.maxLength)
      errors.push(at + ": must contain at most " + schema.maxLength + " characters");
    if (schema.pattern && !(new RegExp(schema.pattern)).test(value))
      errors.push(at + ": does not match pattern " + schema.pattern);
    if (schema.format === "uri" && !isSecureAbsoluteUrl(value))
      errors.push(at + ": must be an absolute HTTPS URI");
    if (schema.format === "date" && !isValidDate(value))
      errors.push(at + ": must be a real YYYY-MM-DD date");
  }

  if (typeof value === "number") {
    if (schema.minimum !== undefined && value < schema.minimum)
      errors.push(at + ": must be >= " + schema.minimum);
    if (schema.exclusiveMinimum !== undefined && value <= schema.exclusiveMinimum)
      errors.push(at + ": must be > " + schema.exclusiveMinimum);
  }

  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems)
      errors.push(at + ": must contain at least " + schema.minItems + " items");
    if (schema.uniqueItems) {
      const seen = new Set();
      value.forEach((item, index) => {
        const key = JSON.stringify(item);
        if (seen.has(key)) errors.push(at + "[" + index + "]: duplicate array item");
        seen.add(key);
      });
    }
    if (schema.items) value.forEach((item, index) => {
      errors.push(...validateAgainstSchema(item, schema.items, rootSchema, at + "[" + index + "]"));
    });
  }

  if (value && typeof value === "object" && !Array.isArray(value)) {
    for (const required of schema.required || []) {
      if (!Object.prototype.hasOwnProperty.call(value, required))
        errors.push(at + ": missing required property " + required);
    }
    const properties = schema.properties || {};
    for (const [key, child] of Object.entries(value)) {
      if (properties[key]) {
        errors.push(...validateAgainstSchema(child, properties[key], rootSchema, at + "." + key));
      } else if (schema.additionalProperties === false) {
        errors.push(at + ": unknown property " + key);
      } else if (schema.additionalProperties && typeof schema.additionalProperties === "object") {
        errors.push(...validateAgainstSchema(child, schema.additionalProperties, rootSchema, at + "." + key));
      }
    }
  }

  if (schema.if && schema.then) {
    const conditionErrors = validateAgainstSchema(value, schema.if, rootSchema, at);
    if (conditionErrors.length === 0) {
      errors.push(...validateAgainstSchema(value, schema.then, rootSchema, at));
    }
  }

  return errors;
}

function collectEvidenceReferenceErrors(profile, location) {
  const evidence = Array.isArray(profile.evidence) ? profile.evidence : [];
  const evidenceIds = new Set(evidence.map(item => item && item.id).filter(Boolean));
  const errors = [];
  const visit = (value, at) => {
    if (!value || typeof value !== "object") return;
    if (!Array.isArray(value) && Array.isArray(value.evidenceRefs)) {
      value.evidenceRefs.forEach(ref => {
        if (!evidenceIds.has(ref)) errors.push({
          location: at,
          evidenceRef: ref,
          message: "Evidence reference does not resolve inside this profile"
        });
      });
    }
    if (Array.isArray(value)) value.forEach((item, index) => visit(item, at + "[" + index + "]"));
    else Object.entries(value).forEach(([key, child]) => visit(child, at + "." + key));
  };
  visit(profile, location);
  return errors;
}

function host(value) {
  if (!value) return "";
  try { return new URL(value).hostname.toLowerCase().replace(/^www\./, ""); }
  catch (_) { return ""; }
}

function auditEnrichmentBatches({ catalog, batches, schema }) {
  if (!Array.isArray(catalog) || !Array.isArray(batches))
    throw new TypeError("catalog and batches must be arrays");
  const catalogById = new Map();
  const duplicateSourceCatalogIds = [];
  for (const record of catalog) {
    const id = String(record.id);
    if (catalogById.has(id)) duplicateSourceCatalogIds.push(id);
    else catalogById.set(id, record);
  }
  const seenIds = new Set();
  const report = {
    catalogCount: catalog.length,
    uniqueCatalogCount: catalogById.size,
    profileCount: 0,
    matchedCatalogIds: 0,
    coveredCatalogIds: 0,
    missingProfileCatalogIds: [],
    duplicateSourceCatalogIds,
    coveragePercent: 0,
    isCatalogComplete: false,
    schemaErrors: [],
    missingCatalogIds: [],
    duplicateCatalogIds: [],
    unresolvedEvidenceRefs: [],
    identityWarnings: [],
    reviewStates: {}
  };

  for (const batch of batches) {
    const records = batch.data && Array.isArray(batch.data.records) ? batch.data.records : [];
    for (const record of records) {
      report.profileCount++;
      const location = (batch.file || "batch") + ":catalogId=" + record.catalogId;
      const id = String(record.catalogId);
      if (seenIds.has(id)) report.duplicateCatalogIds.push({ location, catalogId: id });
      seenIds.add(id);

      const catalogRecord = catalogById.get(id);
      if (!catalogRecord) {
        report.missingCatalogIds.push({ location, catalogId: id, name: record.name });
      } else {
        report.matchedCatalogIds++;
        const profileName = record.profile && record.profile.identity && record.profile.identity.productName;
        const warnings = [];
        if (record.name && catalogRecord.name &&
            record.name.trim().toLowerCase() !== catalogRecord.name.trim().toLowerCase())
          warnings.push("batch_name_differs_from_catalog_name");
        if (profileName && catalogRecord.name &&
            profileName.trim().toLowerCase() !== catalogRecord.name.trim().toLowerCase())
          warnings.push("profile_product_name_differs_from_catalog_name");
        const profileUrl = record.profile && record.profile.identity && record.profile.identity.officialHomepageUrl;
        if (profileUrl && catalogRecord.officialWebsiteUrl && host(profileUrl) !== host(catalogRecord.officialWebsiteUrl))
          warnings.push("official_domain_differs_from_catalog");
        if (warnings.length) report.identityWarnings.push({
          severity: "warning", location, catalogName: catalogRecord.name,
          batchName: record.name, profileProductName: profileName, warnings
        });
      }

      const profile = record.profile;
      if (!profile || typeof profile !== "object") {
        report.schemaErrors.push({ location, errors: ["profile object is missing"] });
        continue;
      }
      report.reviewStates[profile.reviewState] = (report.reviewStates[profile.reviewState] || 0) + 1;
      const errors = validateAgainstSchema(profile, schema.properties.profile, schema, location + ".profile");
      if (errors.length) report.schemaErrors.push({ location, errors });
      report.unresolvedEvidenceRefs.push(...collectEvidenceReferenceErrors(profile, location));
    }
  }
  report.coveredCatalogIds = [...seenIds].filter(id => catalogById.has(id)).length;
  report.missingProfileCatalogIds = [...catalogById.keys()]
    .filter(id => !seenIds.has(id))
    .sort((a, b) => Number(a) - Number(b));
  report.coveragePercent = report.catalogCount
    ? Math.round((report.coveredCatalogIds / report.catalogCount) * 10000) / 100
    : 100;
  report.isCatalogComplete = report.missingProfileCatalogIds.length === 0 &&
    report.duplicateSourceCatalogIds.length === 0 &&
    report.duplicateCatalogIds.length === 0;
  return report;
}

function runCli() {
  const root = path.resolve(__dirname, "..");
  const schema = JSON.parse(fs.readFileSync(path.join(root, "schemas/catalog-profile.schema.json"), "utf8"));
  const catalog = JSON.parse(fs.readFileSync(path.join(root, "features/catalog.json"), "utf8"));
  const batchDir = path.join(root, "reports/enrichment-batches");
  const batches = fs.readdirSync(batchDir).filter(name => name.endsWith(".json")).sort().map(file => ({
    file, data: JSON.parse(fs.readFileSync(path.join(batchDir, file), "utf8"))
  }));
  const report = auditEnrichmentBatches({ catalog, batches, schema });
  console.log(JSON.stringify(report, null, 2));
  const requireComplete = process.argv.includes("--require-complete");
  if (report.schemaErrors.length || report.missingCatalogIds.length ||
      report.duplicateCatalogIds.length || report.duplicateSourceCatalogIds.length ||
      report.unresolvedEvidenceRefs.length ||
      (requireComplete && !report.isCatalogComplete)) process.exitCode = 1;
}

if (require.main === module) runCli();

module.exports = {
  validateAgainstSchema,
  auditEnrichmentBatches,
  collectEvidenceReferenceErrors
};
