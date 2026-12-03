(function(root) {
  "use strict";

  const STATUSES = ["draft","pending-approval","policy-review","awaiting-security-review","approved","rejected","ordered","received","cancelled"];

  function requireActor(actor) {
    const value = String(actor || "").trim();
    if (!value) throw new Error("An actor is required for every procurement action.");
    return value;
  }

  function requireText(value, field) {
    const result = String(value || "").trim();
    if (!result) throw new Error(field + " is required.");
    return result;
  }

  function validTimestamp(value, field) {
    const date = new Date(value);
    if (!value || Number.isNaN(date.getTime())) throw new Error(field + " must be a valid timestamp.");
    return date.toISOString();
  }

  function event(action, actor, at, note) {
    const item = { action, actor, at: validTimestamp(at || new Date().toISOString(), "Event timestamp") };
    if (note) item.note = String(note).trim();
    return item;
  }

  function createProcurementRequest(input) {
    const data = input || {};
    const amount = Number(data.amount);
    if (data.amount === "" || data.amount === null || data.amount === undefined || !Number.isFinite(amount) || amount <= 0) {
      throw new Error("A procurement amount greater than zero is required.");
    }
    const currency = requireText(data.currency, "A currency").toUpperCase();
    if (!/^[A-Z]{3}$/.test(currency)) throw new Error("Currency must be a three-letter ISO-style code.");
    const owner = requireText(data.owner, "An owner");
    const createdAt = validTimestamp(data.createdAt || new Date().toISOString(), "Created date");
    const request = {
      id: requireText(data.id || "proc-" + createdAt.replace(/\D/g, "").slice(0, 14), "A request ID"),
      vendor: requireText(data.vendor, "A vendor"),
      item: requireText(data.item, "A requested item"),
      category: requireText(data.category, "A category"),
      owner,
      justification: requireText(data.justification, "A business justification"),
      amount,
      currency,
      securityReviewRequired: data.securityReviewRequired === true,
      status: "draft",
      approvalsRequired: 0,
      approvals: [],
      securityReview: data.securityReviewRequired === true ? "required" : "not-required",
      createdAt,
      updatedAt: createdAt,
      auditTrail: []
    };
    request.auditTrail.push(event("created", owner, createdAt));
    return request;
  }

  function transitionProcurementRequest(current, action, actor, options) {
    if (!current || typeof current !== "object" || !STATUSES.includes(current.status)) {
      throw new Error("A valid procurement request is required.");
    }
    const who = requireActor(actor);
    const opts = options || {};
    const at = validTimestamp(opts.at || new Date().toISOString(), "Action timestamp");
    const next = {
      ...current,
      approvals: Array.isArray(current.approvals) ? current.approvals.map(item => ({ ...item })) : [],
      auditTrail: Array.isArray(current.auditTrail) ? current.auditTrail.map(item => ({ ...item })) : []
    };
    const append = (note) => {
      next.updatedAt = at;
      next.auditTrail.push(event(action, who, at, note || opts.note));
      return next;
    };

    switch (action) {
      case "submit": {
        if (current.status !== "draft") throw new Error("Only draft requests can be submitted.");
        const policy = opts.policy || {};
        const policyCurrency = String(policy.currency || "").toUpperCase();
        if (policyCurrency !== current.currency) {
          next.status = "policy-review";
          next.approvalsRequired = null;
          return append("Currency differs from the configured policy currency; manual policy review is required.");
        }
        const tiers = Array.isArray(policy.approvalTiers) ? policy.approvalTiers.slice() : [{ minAmount: 0, approvals: 1 }];
        if (!tiers.length || tiers.some(tier => !Number.isFinite(Number(tier.minAmount)) || Number(tier.minAmount) < 0 ||
          !Number.isInteger(Number(tier.approvals)) || Number(tier.approvals) < 1)) {
          throw new Error("Approval policy tiers must contain non-negative thresholds and positive whole-number approval counts.");
        }
        tiers.sort((a, b) => Number(a.minAmount) - Number(b.minAmount));
        const matching = tiers.filter(tier => current.amount >= Number(tier.minAmount));
        if (!matching.length) throw new Error("The approval policy has no tier covering this request.");
        next.approvalsRequired = Number(matching[matching.length - 1].approvals);
        next.status = "pending-approval";
        return append("Submitted for " + next.approvalsRequired + " approval(s).");
      }
      case "resolve-policy": {
        if (current.status !== "policy-review") throw new Error("Only requests in policy review can be resolved.");
        const required = Number(opts.approvalsRequired);
        if (!Number.isInteger(required) || required < 1 || required > 5) throw new Error("A policy reviewer must set between one and five required approvals.");
        if (who === current.owner) throw new Error("The requester cannot resolve their own policy exception.");
        next.approvalsRequired = required;
        next.status = "pending-approval";
        return append("Policy exception reviewed; approval requirement explicitly set.");
      }
      case "approve": {
        if (current.status !== "pending-approval") throw new Error("This request cannot be approved in its current status.");
        if (who === current.owner) throw new Error("Requester self-approval is not allowed.");
        if (next.approvals.some(item => item.actor === who)) throw new Error("This actor has already approved the request.");
        next.approvals.push({ actor: who, at });
        if (next.approvals.length >= current.approvalsRequired) {
          next.status = current.securityReviewRequired ? "awaiting-security-review" : "approved";
        }
        return append("Approval recorded (" + next.approvals.length + "/" + current.approvalsRequired + ").");
      }
      case "security-approve": {
        if (current.status !== "awaiting-security-review") throw new Error("A completed procurement approval is required before security review.");
        if (who === current.owner || next.approvals.some(item => item.actor === who)) {
          throw new Error("The requester and procurement approvers cannot perform the independent security review.");
        }
        next.securityReview = "approved";
        next.status = "approved";
        return append("Independent security review approved.");
      }
      case "security-reject": {
        if (current.status !== "awaiting-security-review") throw new Error("This request is not awaiting security review.");
        if (who === current.owner || next.approvals.some(item => item.actor === who)) {
          throw new Error("The requester and procurement approvers cannot perform the independent security review.");
        }
        next.securityReview = "rejected";
        next.status = "rejected";
        return append("Independent security review rejected.");
      }
      case "reject": {
        if (!["pending-approval","awaiting-security-review"].includes(current.status)) throw new Error("This request cannot be rejected in its current status.");
        if (who === current.owner) throw new Error("The requester cannot reject their own request.");
        next.status = "rejected";
        return append();
      }
      case "order": {
        if (current.status !== "approved") throw new Error("Only approved requests can be ordered.");
        next.status = "ordered";
        return append();
      }
      case "receive": {
        if (current.status !== "ordered") throw new Error("Only ordered requests can be marked received.");
        next.status = "received";
        return append();
      }
      case "cancel": {
        if (!["draft","pending-approval","policy-review","awaiting-security-review","approved"].includes(current.status)) {
          throw new Error("This request can no longer be cancelled.");
        }
        next.status = "cancelled";
        return append();
      }
      default:
        throw new Error("Unsupported action: " + String(action));
    }
  }

  function summarizeProcurementPipeline(requests) {
    const items = Array.isArray(requests) ? requests : [];
    const byStatus = {};
    const amountsByCurrency = {};
    items.forEach(request => {
      if (!request || !STATUSES.includes(request.status)) throw new Error("Pipeline contains an invalid procurement request.");
      byStatus[request.status] = (byStatus[request.status] || 0) + 1;
      const currency = String(request.currency || "").toUpperCase();
      if (!/^[A-Z]{3}$/.test(currency)) throw new Error("Pipeline request has an invalid currency.");
      amountsByCurrency[currency] = (amountsByCurrency[currency] || 0) + Number(request.amount || 0);
    });
    return { totalRequests: items.length, byStatus, amountsByCurrency };
  }

  const api = { createProcurementRequest, transitionProcurementRequest, summarizeProcurementPipeline };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.BENITEZHEnterpriseProcurement = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
