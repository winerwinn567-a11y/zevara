"use strict";
// Chooses and checks the Truth Observatory source baseline.
//
// Selection order: the state file on main (the reviewed baseline), then the state file on the
// legacy branch truth-observatory-state (history kept from before the reviewed-PR design). An empty
// baseline is used only when the legacy branch is confirmed absent and main has no state yet.
// Anything unreadable or invalid stops the run; it is never replaced by an empty baseline.
//
// Verification: the monitor never deletes a source entry, so every entry of the baseline must still
// be present after a run. Losing one means the state was damaged, and the run must not be proposed.
const fs = require("node:fs");

const EVENT_LOG_LIMIT = 500;
const SKELETON = Object.freeze({ schemaVersion: 1, lastRunAt: null, sources: {}, events: [] });

function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

// The monitor records a source in two shapes: a fetched snapshot (sha256 + checkedAt), or a source that
// has only failed so far (lastAttemptAt + lastError, no sha256). Both are valid baseline entries.
function hasValidFingerprint(entry) {
  return typeof entry.sha256 === "string" && /^[a-f0-9]{64}$/.test(entry.sha256);
}

function hasAttemptRecord(entry) {
  return typeof entry.lastAttemptAt === "string" || typeof entry.lastError === "string";
}

function validateState(state) {
  const errors = [];
  if (!isPlainObject(state)) return ["state is not an object"];
  if (state.schemaVersion !== 1) errors.push("schemaVersion must be 1");
  if (!isPlainObject(state.sources)) {
    errors.push("sources must be an object keyed by URL");
  } else {
    for (const [url, entry] of Object.entries(state.sources)) {
      if (!isPlainObject(entry)) errors.push("source " + url + " is not an object");
      else if (entry.url !== url) errors.push("source " + url + " does not match its url field");
      else if (!hasValidFingerprint(entry) && !hasAttemptRecord(entry)) errors.push("source " + url + " has neither a valid sha256 nor a recorded fetch attempt");
    }
  }
  if (state.events !== undefined && !Array.isArray(state.events)) errors.push("events must be an array when present");
  if (state.lastRunAt !== undefined && state.lastRunAt !== null && typeof state.lastRunAt !== "string") errors.push("lastRunAt must be a string or null");
  return errors;
}

function parseAndValidate(text, label) {
  let state;
  try {
    state = JSON.parse(text);
  } catch (error) {
    throw new Error(label + " is not valid JSON: " + error.message);
  }
  const errors = validateState(state);
  if (errors.length) throw new Error(label + " is invalid: " + errors.join("; "));
  if (Object.keys(state.sources).length < 1) throw new Error(label + " has no sources; refusing to treat it as a baseline");
  return state;
}

// mainText: contents of main's state file, or null when the file is absent.
// legacyText: contents of the legacy branch's state file, or null.
// legacyStatus: "present" | "absent" (branch confirmed missing). Anything else stops the run.
function selectBaseline({ mainText, legacyText, legacyStatus }) {
  if (mainText !== null && mainText !== undefined) {
    return { source: "main", state: parseAndValidate(mainText, "Baseline on main") };
  }
  if (legacyStatus === "present") {
    if (legacyText === null || legacyText === undefined) throw new Error("Legacy state branch exists but its state file could not be read.");
    return { source: "legacy-state-branch", state: parseAndValidate(legacyText, "Legacy baseline") };
  }
  if (legacyStatus === "absent") {
    return { source: "bootstrap-empty", state: JSON.parse(JSON.stringify(SKELETON)) };
  }
  throw new Error("Legacy state branch status is unknown (" + legacyStatus + "); stopping.");
}

// Checks a state written by a run against the baseline it started from.
function verifyNextState(baseline, next) {
  const errors = validateState(next);
  if (errors.length) return errors;
  for (const url of Object.keys(baseline.sources || {})) {
    if (!Object.prototype.hasOwnProperty.call(next.sources, url)) errors.push("baseline source is missing from the new state: " + url);
  }
  if (Array.isArray(baseline.events)) {
    const minimum = Math.min(baseline.events.length, EVENT_LOG_LIMIT);
    const count = Array.isArray(next.events) ? next.events.length : 0;
    if (count < minimum) errors.push("event history shrank from at least " + minimum + " to " + count);
  }
  return errors;
}

function readOptional(file) {
  return file && file !== "-" && fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
}

module.exports = { validateState, selectBaseline, verifyNextState, SKELETON, EVENT_LOG_LIMIT };

if (require.main === module) {
  const [command, ...args] = process.argv.slice(2);
  try {
    if (command === "select") {
      const [mainPath, legacyPath, legacyStatus, outPath, githubOutput] = args;
      const { source, state } = selectBaseline({ mainText: readOptional(mainPath), legacyText: readOptional(legacyPath), legacyStatus });
      fs.writeFileSync(outPath, JSON.stringify(state, null, 2) + "\n");
      if (githubOutput) fs.appendFileSync(githubOutput, "baseline_source=" + source + "\n");
      console.log("Baseline source: " + source + " (" + Object.keys(state.sources).length + " sources)");
    } else if (command === "verify") {
      const [baselinePath, nextPath] = args;
      const baseline = JSON.parse(fs.readFileSync(baselinePath, "utf8"));
      const next = JSON.parse(fs.readFileSync(nextPath, "utf8"));
      const errors = verifyNextState(baseline, next);
      if (errors.length) {
        console.error("New state does not keep the baseline:\n - " + errors.join("\n - "));
        process.exitCode = 1;
      } else {
        console.log("New state keeps all " + Object.keys(baseline.sources).length + " baseline sources.");
      }
    } else {
      throw new Error("Usage: select <mainStatePath|-> <legacyStatePath|-> <present|absent> <outPath> [githubOutput] | verify <baselinePath> <nextStatePath>");
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
