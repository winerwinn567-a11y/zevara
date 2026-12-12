# D1.6 per-tool pricing review queue

The full-catalog source audit and pricing-gap report are joined by stable catalog ID. Each catalog entry receives a live-source disposition, even if the vendor pricing page cannot be reached.

For each reachable pricing page, extracted signals are attached to their source URL with bounded context. These are research leads only: every claim remains `verified: false` and `candidate_needs_review`. A page with no extracted signal still requires manual review; it is not proof that the vendor has no price or free plan.

The report is generated at `reports/catalog-pricing-gap-report.json` and persisted beside the raw source audit on `d1-6-audit-reports`. The report records explicit next actions for each catalog ID. It does not publish prices or modify Supabase or the public catalog.
