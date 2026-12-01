"use strict";

(function (root, factory) {
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.BENITEZHMatchEngine = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const patterns = {
    solo: /solo|freelanc|creator|individual|one-person|beginner/i,
    small: /small|smb|startup|growing|team of|2-10/i,
    medium: /medium|team|business|collaborat|workflow|11-50/i,
    large: /enterprise|scale|large|advanced|organization|50\+/i,
    beginner: /easy|simple|beginner|intuitive|user-friendly|no-code|quick setup/i,
    intermediate: /flexible|custom|workflow|team|integrat|automation/i,
    expert: /advanced|powerful|technical|developer|api|customiz|scalable/i,
    value: /free|affordable|budget|value|low-cost|low cost/i,
    power: /advanced|powerful|automation|customiz|feature-rich|scalable|robust/i,
    integrations: /integrat|connect|api|workflow|sync|ecosystem/i,
    simplicity: /easy|simple|beginner|intuitive|user-friendly|no-code/i
  };

  function textOf(tool) {
    return [tool.bestFor || "", tool.desc || ""]
      .concat(Array.isArray(tool.pros) ? tool.pros : [])
      .concat(Array.isArray(tool.cons) ? tool.cons : [])
      .join(" ");
  }

  function budgetFit(tool, budget) {
    if (!budget || budget === "any") return true;
    if (tool.priceFree === true) return true;
    if (budget === "free" && tool.priceFree === false) return false;
    const price = Number(tool.price);
    if (!Number.isFinite(price)) return null;
    if (budget === "free") return false;
    const limit = budget === "under25" ? 25 : budget === "under50" ? 50 : budget === "under100" ? 100 : Infinity;
    return price <= limit;
  }

  function withinBudget(tool, budget) {
    return budgetFit(tool, budget) === true;
  }

  function rankTools(tools, profile) {
    const safeTools = Array.isArray(tools) ? tools : [];
    const p = profile || {};
    const category = safeTools.filter(tool => !p.need || tool.cat === p.need);
    let candidates = category.filter(tool => budgetFit(tool, p.budget || "any") !== false);
    const budgetFallback = candidates.length === 0 && category.length > 0;
    if (budgetFallback) candidates = category.slice();

    const matches = candidates.map((tool, index) => {
      const text = textOf(tool);
      const reasons = [];
      const cautions = [];
      let points = 0;
      const add = (condition, value, reason) => {
        if (condition) { points += value; if (reason) reasons.push(reason); }
      };

      add(Boolean(p.need) && tool.cat === p.need, 25, "Matches your selected category");
      if (p.team && p.team !== "any") {
        const fit = patterns[p.team] && patterns[p.team].test(text);
        add(fit, 15, "Its stated audience aligns with your team size");
        if (!fit) cautions.push("Team-size fit is not clearly stated in the catalog");
      } else points += 8;
      if (p.skill && p.skill !== "any") {
        const fit = patterns[p.skill] && patterns[p.skill].test(text);
        add(fit, 15, p.skill === "beginner" ? "Catalog wording suggests an approachable learning curve" : p.skill === "expert" ? "Catalog wording signals advanced capabilities" : "Catalog wording suggests room to configure workflows");
        if (!fit) cautions.push("Ease or technical depth needs checking with the vendor");
      } else points += 8;
      if (p.budget && p.budget !== "any") {
        const fit = budgetFit(tool, p.budget);
        add(fit === true, 20, "Fits the budget filter using verified catalog price fields");
        if (fit === false) cautions.push("Listed price is outside your selected budget");
        if (fit === null) cautions.push("Current pricing is not verified in the catalog; confirm it with the vendor");
      } else points += 10;
      if (p.priority && p.priority !== "balanced") {
        const fit = patterns[p.priority] && patterns[p.priority].test(text);
        add(fit, 15, p.priority === "value" ? "Has value or free-plan signals in its catalog profile" : p.priority === "power" ? "Has advanced-feature signals in its catalog profile" : p.priority === "integrations" ? "Has integration or API signals in its catalog profile" : "Has simplicity signals in its catalog profile");
        if (!fit) cautions.push("Your top priority is not strongly evidenced in the catalog");
      } else points += 8;
      if (p.mustHave && p.mustHave !== "none") {
        const fit = new RegExp(p.mustHave === "api" ? "api|integrat|connect" : p.mustHave === "automation" ? "automat|workflow" : p.mustHave === "collaboration" ? "team|collaborat|share" : "mobile|app", "i").test(text);
        add(fit, 10, "Shows a catalog signal for your must-have capability");
        if (!fit) cautions.push("Must-have capability is not confirmed in the catalog");
      } else points += 5;

      if (tool.risk === "review") cautions.push("Vendor details and current pricing need independent verification");
      if (Array.isArray(tool.cons) && tool.cons.length) cautions.push(tool.cons[0]);
      const fitScore = Math.max(35, Math.min(98, Math.round(points)));
      return { tool, fitScore, reasons: reasons.slice(0, 4), cautions: cautions.slice(0, 3), _index: index };
    }).sort((a, b) => b.fitScore - a.fitScore || a._index - b._index);

    return {
      matches: matches.slice(0, 3).map(({ _index, ...item }) => item),
      totalConsidered: candidates.length,
      categoryCount: category.length,
      budgetFallback
    };
  }

  return { rankTools, withinBudget };
});
