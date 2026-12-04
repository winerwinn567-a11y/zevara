"use strict";

/*
 * Truth Observatory foundations.
 * This module detects recorded changes and organizes review work. It does
 * not fetch external pages, interpret semantic changes, or certify claims.
 */
(function(root) {
  const PRIORITY = Object.freeze({
    "conflicting-evidence": "high",
    "orphan-claim": "high",
    "source-content-changed": "high",
    "stale-source": "medium",
    "unused-source": "low"
  });

  function httpsUrl(value) {
    let url;
    try { url = new URL(String(value || "")); }
    catch (_) { throw new Error("Source URL must be a valid HTTPS URL."); }
    if (url.protocol !== "https:" || !url.hostname) {
      throw new Error("Source URL must use HTTPS.");
    }
    return url.href;
  }

  function normalizeContent(value) {
    return String(value == null ? "" : value).replace(/\r\n?/g, "\n").trim().replace(/\s+/g, " ");
  }

  // Small deterministic non-cryptographic fingerprint for change comparison.
  // It is not a security hash or proof of publisher identity.
  function fingerprintContent(value) {
    const content = normalizeContent(value);
    let hash = 0x811c9dc5;
    for (let i = 0; i < content.length; i++) {
      hash ^= content.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return (hash >>> 0).toString(16).padStart(8, "0");
  }

  function validTimestamp(value, label) {
    const raw = String(value || "");
    if (!raw || Number.isNaN(Date.parse(raw))) {
      throw new Error(label + " must be a valid ISO date-time.");
    }
    return new Date(raw).toISOString();
  }

  function createSnapshot(input) {
    const x = input || {};
    const url = httpsUrl(x.url);
    const content = normalizeContent(x.content);
    if (!content || content.length > 100000) {
      throw new Error("Snapshot content is required and must be 100,000 characters or fewer.");
    }
    return {
      url,
      capturedAt: validTimestamp(x.capturedAt || new Date().toISOString(), "Capture date"),
      fingerprint: fingerprintContent(content),
      contentLength: content.length,
      excerpt: content.slice(0, 1200),
      excerptTruncated: content.length > 1200,
      captureMethod: "user-or-integrated-fetch",
      verified: false
    };
  }

  function compareSnapshots(previous, current) {
    if (!previous || !current) throw new Error("Provide both previous and current source snapshots.");
    const previousUrl = httpsUrl(previous.url);
    const currentUrl = httpsUrl(current.url);
    if (previousUrl !== currentUrl) throw new Error("Snapshots must refer to the same source URL.");
    const previousFingerprint = String(previous.fingerprint || fingerprintContent(previous.content || ""));
    const currentFingerprint = String(current.fingerprint || fingerprintContent(current.content || ""));
    const changed = previousFingerprint !== currentFingerprint;
    return {
      url: previousUrl,
      changed,
      changeType: changed ? "content-changed" : "unchanged",
      previousFingerprint,
      currentFingerprint,
      previousCapturedAt: previous.capturedAt || null,
      currentCapturedAt: current.capturedAt || null,
      previousExcerpt: typeof previous.excerpt === "string" ? previous.excerpt : null,
      currentExcerpt: typeof current.excerpt === "string" ? current.excerpt : null,
      semanticConclusion: null,
      requiresHumanReview: changed,
      verified: false
    };
  }

  function buildReviewQueue(graph, options) {
    const g = graph || {};
    const o = options || {};
    const todayValue = String(o.today || new Date().toISOString().slice(0, 10));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(todayValue) || Number.isNaN(Date.parse(todayValue + "T00:00:00Z"))) {
      throw new Error("Today must use a valid YYYY-MM-DD date.");
    }
    const staleAfterDays = Number(o.staleAfterDays == null ? 90 : o.staleAfterDays);
    if (!Number.isInteger(staleAfterDays) || staleAfterDays < 1 || staleAfterDays > 3650) {
      throw new Error("Stale-source window must be a whole number from 1–3,650 days.");
    }

    const items = [];
    const seen = new Set();
    const add = item => {
      const key = [item.code, item.nodeId || "", item.sourceUrl || ""].join("|");
      if (seen.has(key)) return;
      seen.add(key);
      items.push({
        ...item,
        priority: item.priority || (item.severity === "high" ? "high" : item.severity === "low" ? "low" : null) || PRIORITY[item.code] || "medium",
        status: "needs-human-review",
        verified: false
      });
    };

    (Array.isArray(g.alerts) ? g.alerts : []).forEach(alert => {
      add({
        code: String(alert.code || "review-needed"),
        nodeId: alert.nodeId || null,
        sourceUrl: alert.sourceUrl || null,
        title: String(alert.title || "Evidence review needed"),
        detail: String(alert.detail || "")
      });
    });

    const claims = Array.isArray(g.claims) ? g.claims : [];
    const sourceMap = new Map();
    claims.forEach(claim => {
      (Array.isArray(claim.evidence) ? claim.evidence : []).forEach(source => {
        if (source && source.id) sourceMap.set(String(source.id), source);
      });
    });
    (Array.isArray(g.sources) ? g.sources : []).forEach(source => {
      if (source && source.id) sourceMap.set(String(source.id), source);
    });

    const todayMs = Date.parse(todayValue + "T00:00:00Z");
    sourceMap.forEach(source => {
      const checkedAt = String(source.checkedAt || "");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(checkedAt)) {
        add({
          code: "stale-source",
          nodeId: String(source.id),
          sourceUrl: source.url || null,
          title: "Source check date missing",
          detail: "Record a valid last-checked date and review the source."
        });
        return;
      }
      const checkedMs = Date.parse(checkedAt + "T00:00:00Z");
      const ageDays = Math.floor((todayMs - checkedMs) / 86400000);
      if (ageDays > staleAfterDays || ageDays < 0) {
        add({
          code: "stale-source",
          nodeId: String(source.id),
          sourceUrl: source.url || null,
          title: ageDays < 0 ? "Source check date is in the future" : "Source check may be stale",
          detail: ageDays < 0 ? "Confirm the recorded date." : "Recheck the source; last check was " + ageDays + " days ago."
        });
      }
    });

    (Array.isArray(g.changes) ? g.changes : []).forEach(change => {
      if (change && change.changed) {
        add({
          code: "source-content-changed",
          nodeId: change.nodeId || null,
          sourceUrl: change.url || null,
          title: String(change.title || "Source content changed"),
          detail: String(change.detail || "Review the new snapshot and update affected claims if needed.")
        });
      }
    });

    const rank = { high: 0, medium: 1, low: 2 };
    items.sort((a, b) => rank[a.priority] - rank[b.priority] || a.code.localeCompare(b.code) || String(a.nodeId || "").localeCompare(String(b.nodeId || "")));
    const highPriority = items.filter(item => item.priority === "high").length;
    return {
      items,
      metrics: {
        total: items.length,
        highPriority,
        mediumPriority: items.filter(item => item.priority === "medium").length,
        lowPriority: items.filter(item => item.priority === "low").length,
        verifiedClaims: claims.filter(claim => claim.verified === true).length
      },
      methodology: "This queue prioritizes recorded evidence issues for human review. It does not fetch pages, infer the meaning of changes, or establish whether a claim is true."
    };
  }

  const SNAPSHOT_STORAGE_KEY = "benitezh.truth-observatory.snapshots.v1";
  const MAX_SNAPSHOTS = 100;

  function readSnapshotHistory(storage) {
    try {
      const target = storage || (typeof localStorage !== "undefined" ? localStorage : null);
      if (!target) return [];
      const raw = target.getItem(SNAPSHOT_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(item => {
        if (!item || typeof item.url !== "string" ||
            typeof item.fingerprint !== "string" ||
            !/^[0-9a-f]{8}$/i.test(item.fingerprint) ||
            typeof item.capturedAt !== "string" ||
            Number.isNaN(Date.parse(item.capturedAt)) ||
            !Number.isInteger(item.contentLength) || item.contentLength < 1 ||
            item.verified !== false ||
            (item.excerpt !== undefined && (typeof item.excerpt !== "string" || item.excerpt.length > 1200)) ||
            (item.excerptTruncated !== undefined && typeof item.excerptTruncated !== "boolean")) return false;
        try { return new URL(item.url).protocol === "https:"; }
        catch (_) { return false; }
      }).slice(-MAX_SNAPSHOTS);
    } catch (_) {
      return [];
    }
  }

  function recordSnapshot(input, storage) {
    const snapshot = createSnapshot(input);
    const target = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!target) throw new Error("Snapshot storage is unavailable in this browser.");
    const history = readSnapshotHistory(target);
    const previous = history.filter(item => item.url === snapshot.url).slice(-1)[0] || null;
    const comparison = previous ? compareSnapshots(previous, snapshot) : null;
    const nextHistory = history.concat(snapshot).slice(-MAX_SNAPSHOTS);
    target.setItem(SNAPSHOT_STORAGE_KEY, JSON.stringify(nextHistory));
    return { snapshot, comparison, history: nextHistory };
  }


  const REVIEW_STORAGE_KEY = "benitezh.truth-observatory.reviews.v1";
  const MAX_REVIEW_EVENTS = 50;

  function reviewItemKey(item) {
    const x = item || {};
    return fingerprintContent([x.code || "", x.nodeId || "", x.sourceUrl || "", x.title || ""].join("|"));
  }

  function readReviewDecisions(storage) {
    try {
      const target = storage || (typeof localStorage !== "undefined" ? localStorage : null);
      if (!target) return {};
      const raw = target.getItem(REVIEW_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
      const clean = {};
      Object.keys(parsed).forEach(key => {
        const item = parsed[key];
        if (!/^[0-9a-f]{8}$/i.test(key) || !item || !["open", "reviewed", "needs-correction", "source-unavailable", "dismissed"].includes(item.decision) ||
            typeof item.reviewedAt !== "string" || Number.isNaN(Date.parse(item.reviewedAt)) ||
            typeof item.note !== "string" || item.note.length > 500 || item.verified !== false) return;
        const history = Array.isArray(item.history) ? item.history.filter(event =>
          event && ["open", "reviewed", "needs-correction", "source-unavailable", "dismissed"].includes(event.decision) &&
          (event.previousDecision === null || ["open", "reviewed", "needs-correction", "source-unavailable", "dismissed"].includes(event.previousDecision)) &&
          typeof event.reviewedAt === "string" && !Number.isNaN(Date.parse(event.reviewedAt)) &&
          typeof event.note === "string" && event.note.length <= 500 && event.verified === false
        ).slice(-MAX_REVIEW_EVENTS) : [];
        clean[key] = { ...item, history };
      });
      return clean;
    } catch (_) {
      return {};
    }
  }

  function recordReviewDecision(item, input, storage, reviewedAt) {
    const x = input || {};
    if (!["open", "reviewed", "needs-correction", "source-unavailable", "dismissed"].includes(x.decision)) throw new Error("Review decision must be open, reviewed, needs-correction, source-unavailable, or dismissed.");
    const note = String(x.note || "").trim();
    if (note.length > 500) throw new Error("Review note must be 500 characters or fewer.");
    if (x.decision === "dismissed" && !note) throw new Error("A review note is required when dismissing an item.");
    const target = storage || (typeof localStorage !== "undefined" ? localStorage : null);
    if (!target) throw new Error("Review decision storage is unavailable in this browser.");
    const key = reviewItemKey(item);
    const decisions = readReviewDecisions(target);
    const previous = decisions[key] || null;
    const timestamp = validTimestamp(reviewedAt || new Date().toISOString(), "Review date");
    const event = {
      previousDecision: previous ? previous.decision : null,
      decision: x.decision,
      note,
      reviewedAt: timestamp,
      verified: false
    };
    const history = (previous && Array.isArray(previous.history) ? previous.history : []).concat(event).slice(-MAX_REVIEW_EVENTS);
    const entry = { decision: x.decision, note, reviewedAt: timestamp, history, verified: false };
    decisions[key] = entry;
    target.setItem(REVIEW_STORAGE_KEY, JSON.stringify(decisions));
    return { key, ...entry };
  }

  const api = { fingerprintContent, createSnapshot, compareSnapshots, buildReviewQueue, readSnapshotHistory, recordSnapshot, reviewItemKey, readReviewDecisions, recordReviewDecision };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BENITEZHTruthObservatory = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
