(function(root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.BENITEZHDecisionCollaboration = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function() {
  const ROLES = ["owner","contributor","reviewer","approver","observer"];
  const STATUSES = ["draft","in-review","approved","rejected","resolved"];
  function text(value, label, max) {
    const result = String(value || "").trim();
    if (!result) throw new Error(label + " is required.");
    if (result.length > max) throw new Error(label + " must be " + max + " characters or fewer.");
    return result;
  }
  function validTime(value, label) {
    const date = new Date(value);
    if (!value || Number.isNaN(date.getTime())) throw new Error(label + " must be a valid timestamp.");
    return date.toISOString();
  }
  function memberFor(record, actor) {
    const id = String(actor || "").trim();
    if (!id) throw new Error("An actor is required.");
    const member = record.members.find(item => item.id === id);
    if (!member) throw new Error("Actor is not a member of this decision workspace.");
    return member;
  }
  function event(action, actor, at, note, metadata) {
    const item = { action, actor, at };
    if (note) item.note = String(note).trim();
    if (metadata && Object.keys(metadata).length) item.metadata = { ...metadata };
    return item;
  }
  function createDecisionRecord(input) {
    const x = input || {};
    const members = Array.isArray(x.members) ? x.members.map(member => ({
      id: text(member && member.id, "Member ID", 100),
      role: String(member && member.role || "")
    })) : [];
    if (!members.length) throw new Error("The decision owner must be included as a workspace member.");
    if (members.some(member => !ROLES.includes(member.role))) throw new Error("Members must use supported workspace roles.");
    if (new Set(members.map(member => member.id)).size !== members.length) throw new Error("Workspace member IDs must be unique.");
    const owner = text(x.owner, "Decision owner", 100);
    if (!members.some(member => member.id === owner && member.role === "owner")) throw new Error("The decision owner must be listed with the owner role.");
    const options = Array.isArray(x.options) ? x.options.map(item => text(item, "Decision option", 200)) : [];
    if (options.length < 2 || options.length > 10) throw new Error("A decision must include two to ten options.");
    const requiredApprovals = Number(x.requiredApprovals === undefined ? 1 : x.requiredApprovals);
    const approverCount = members.filter(member => member.role === "approver").length;
    if (!Number.isInteger(requiredApprovals) || requiredApprovals < 1 || requiredApprovals > 5 || requiredApprovals > approverCount) {
      throw new Error("Required approvals must be between one and the number of assigned approvers (maximum five).");
    }
    const createdAt = validTime(x.createdAt || new Date().toISOString(), "Created date");
    const record = {
      id: text(x.id, "Decision ID", 100),
      title: text(x.title, "Decision title", 180),
      owner,
      context: text(x.context, "Decision context", 2000),
      options,
      members,
      requiredApprovals,
      approvals: [],
      assignee: null,
      status: "draft",
      createdAt,
      updatedAt: createdAt,
      auditTrail: []
    };
    record.auditTrail.push(event("created", owner, createdAt));
    return record;
  }

  function applyDecisionAction(current, action, actor, options) {
    if (!current || !STATUSES.includes(current.status) || !Array.isArray(current.members)) throw new Error("A valid decision record is required.");
    const member = memberFor(current, actor), opts = options || {};
    const at = validTime(opts.at || new Date().toISOString(), "Action time");
    const lastEvent = current.auditTrail && current.auditTrail[current.auditTrail.length - 1];
    if (lastEvent && at < lastEvent.at) throw new Error("Audit events must remain chronological.");
    const next = {
      ...current,
      members: current.members.map(item => ({ ...item })),
      options: current.options.slice(),
      approvals: current.approvals.map(item => ({ ...item })),
      auditTrail: current.auditTrail.map(item => ({ ...item, metadata: item.metadata ? { ...item.metadata } : undefined }))
    };
    const addEvent = (note, metadata) => {
      next.updatedAt = at;
      next.auditTrail.push(event(action, member.id, at, note || opts.note, metadata));
      return next;
    };
    const requireRole = roles => {
      if (!roles.includes(member.role)) throw new Error("This workspace role does not have permission for that action.");
    };

    switch (action) {
      case "submit":
        requireRole(["owner","contributor"]);
        if (current.status !== "draft") throw new Error("Only draft decisions can be submitted.");
        next.status = "in-review";
        return addEvent("Decision submitted for review.");
      case "comment":
        requireRole(["owner","contributor","reviewer","approver"]);
        if (current.status === "resolved" || current.status === "rejected") throw new Error("Comments are closed for this decision.");
        return addEvent(text(opts.note, "Comment", 2000));
      case "assign": {
        if (member.id !== current.owner || member.role !== "owner") throw new Error("Only the decision owner can assign this review.");
        if (current.status !== "in-review") throw new Error("Only decisions in review can be assigned.");
        const assignee = memberFor(current, opts.assignee);
        if (assignee.role === "observer") throw new Error("An observer cannot be assigned an action.");
        next.assignee = assignee.id;
        return addEvent("Decision review assigned.", { assignee: assignee.id });
      }
      case "approve":
        if (member.id === current.owner) throw new Error("Owner self-approval is not allowed.");
        requireRole(["approver"]);
        if (current.status !== "in-review") throw new Error("Only decisions in review can be approved.");
        if (next.approvals.some(item => item.actor === member.id)) throw new Error("This member has already approved the decision.");
        next.approvals.push({ actor: member.id, at });
        if (next.approvals.length >= current.requiredApprovals) next.status = "approved";
        return addEvent("Approval recorded (" + next.approvals.length + "/" + current.requiredApprovals + ").");
      case "reject":
        if (member.id === current.owner) throw new Error("Owner self-rejection is not allowed.");
        requireRole(["approver"]);
        if (current.status !== "in-review") throw new Error("Only decisions in review can be rejected.");
        next.status = "rejected";
        return addEvent();
      case "resolve":
        requireRole(["owner"]);
        if (current.status !== "approved") throw new Error("Only approved decisions can be resolved.");
        next.status = "resolved";
        return addEvent("Decision outcome recorded.");
      case "reopen":
        requireRole(["owner"]);
        if (current.status !== "resolved") throw new Error("Only resolved decisions can be reopened.");
        next.status = "in-review";
        next.approvals = [];
        next.assignee = null;
        return addEvent("Decision reopened; previous approvals remain in the audit history.");
      default:
        throw new Error("Unsupported action: " + String(action));
    }
  }

  function summarizeDecisionAudit(records) {
    const items = Array.isArray(records) ? records : [];
    const byStatus = { draft: 0, "in-review": 0, approved: 0, rejected: 0, resolved: 0 };
    const participants = new Set();
    let approvals = 0, comments = 0;
    items.forEach(record => {
      if (!record || !STATUSES.includes(record.status)) throw new Error("Portfolio contains an invalid decision record.");
      byStatus[record.status]++;
      (record.auditTrail || []).forEach(item => {
        if (item.actor) participants.add(item.actor);
        if (item.action === "approve") approvals++;
        if (item.action === "comment") comments++;
      });
    });
    return { totalDecisions: items.length, byStatus, approvals, comments, participants: participants.size };
  }

  function csvCell(value) {
    let raw = String(value == null ? "" : value);
    if (/^[\s\u0000-\u001f]*[=+@-]/.test(raw)) raw = "'" + raw;
    return '"' + raw.replace(/"/g, '""').replace(/\r?\n/g, " ") + '"';
  }
  function exportDecisionAuditCsv(record) {
    if (!record || !Array.isArray(record.auditTrail)) throw new Error("A decision audit trail is required.");
    const columns = ["decisionId","decisionTitle","action","actor","at","note"];
    const rows = record.auditTrail.map(item => [
      record.id, record.title, item.action, item.actor, item.at, item.note || ""
    ]);
    return [columns.map(csvCell).join(","), ...rows.map(row => row.map(csvCell).join(","))].join("\r\n");
  }

  return { createDecisionRecord, applyDecisionAction, summarizeDecisionAudit, exportDecisionAuditCsv, ROLES, STATUSES };
});
