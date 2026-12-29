# D1.6 full-catalog source-audit trigger

Date: 2026-12-30
Reason: The persisted full-catalog audit and per-tool evidence queue were generated before the latest pricing QA corrections and matched-cohort context-review reports. They must be rebuilt from the exact current PR head rather than edited by hand or treated as current.

This commit intentionally includes the phrase `source audit` in its commit message so the existing Catalog foundation workflow runs:
1. Catalog/source discovery queue generation.
2. Pricing gap report generation.
3. Full D1.6 official-source audit.
4. Per-tool pricing evidence review queue rebuild.
5. Persistence of the refreshed audit and queue to the dedicated `d1-6-audit-reports` branch.

No pricing profile is marked verified by this trigger. The audit is a discovery/reconciliation step; claims still require evidence review and the formal verification gate.
