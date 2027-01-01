# D1.6 independent-review preparation capture — 2026-12-30

## Purpose
A targeted follow-up capture of the 34 profiles in the persisted review queue whose candidate signals were all classified as `profile_evidence_matched_pending_independent_review`. This is a distinct claim-review preparation cohort, not a new pricing-source discovery batch.

## Execution
- Firecrawl job: `job_7bc2fa2ba33170b01c01e50b`
- Tag: `independent-review-fully-matched-20261230`
- Operations: 34 official-source page scrapes
- Result: 34/34 completed; 0 failures; 0 HTTP errors; all returned HTTP 200.
- Usage: 34 list credits; 33.55 billed credits; 0.45 discount credits; 0 third-party credits; 0 Alexandria credits. No purchase or upgrade was made.
- Cache state: 32 responses were cache hits and 2 were cache misses (Planview ID 526 and Principle ID 1188). A cache hit is not a live re-fetch and must not be represented as current live validation.

## Catalog IDs covered
43 Airtable; 75 Trello; 202 Acuity Scheduling; 214 Highspot; 247 LearnUpon; 312 Qdrant; 345 Budibase; 363 Prezi; 365 Slido; 390 Gumloop; 405 Applitools; 412 Checkmarx; 458 ZipBooks; 526 Planview; 547 Zoho Inventory; 619 SAP Sales Cloud; 640 Sysdig; 646 Gainsight; 666 Guesty; 671 Nearpod; 675 GoGuardian; 683 Coursera for Business; 690 DrChrono; 724 Procore; 740 Lawmatics; 749 Everlaw; 881 Junip; 892 Athos Commerce; 909 Podium; 916 LivePerson; 939 EventMobi; 965 Auvik; 1188 Principle; 1231 CSS Design Awards.

## Review result and limits
- This capture set is useful for triaging the existing matched candidate signals, but it is not independent human review.
- The returned page text was checked for simple literal presence of the queue's extracted signal labels. Literal matching is only a triage aid: formatting, case, currency spacing, dynamic rendering and page context can produce false negatives or false positives.
- Examples of literal-match caveats observed: Zoho Inventory prices are rendered with a space after the currency symbol (e.g. `$ 29`), while queue labels may use `$29`; case-sensitive text matching can miss terms such as `monthly` vs `Monthly`; Trello and Prezi page extracts need contextual inspection rather than a string-only decision.
- No profile JSON was changed. No claim was promoted to `verified`. No values were inferred or normalized from this capture alone.
- These 34 IDs are now explicitly excluded from repeating this same capture/review-preparation operation. They remain pending actual claim-level independent review.

## Next action
For each profile, inspect the exact plan, amount, currency, billing basis, eligibility, usage limit and regional context against the page text; record conflicts or unknowns explicitly. A reviewer must independently approve each claim before any status can change. Do not count this capture batch as 34 independently verified profiles.

## Signal-text triage — 2026-12-30

A literal, case-insensitive text-presence pass was run against the captured markdown for the 34-page cohort:
- 34/34 page captures returned HTTP 200.
- 78 extracted signal labels were compared; 73 were literal matches and 5 were not found by the simple matcher.
- Manual-context flags (not automatic claim failures): Trello ID 75 — `Free plan`; Acuity Scheduling ID 202 — `monthly`; Prezi ID 363 — `FREE trial`; Zoho Inventory ID 547 — `1 user`; Lawmatics ID 740 — `Contact sales`.
- These are only text-matcher discrepancies. They may arise from case, wording, formatting, rendered content or context. They must be checked against the actual page meaning before deciding whether a candidate signal is supported.
- The other 73 literal matches are not claim verification either; matching a phrase does not prove plan scope, currentness, currency, billing cadence or eligibility.
- The full Firecrawl job returned 34 completed operations (indices 0–33); the status endpoint's inline response limit exposed only 32 in the first aggregate extraction, so the final two records were checked separately.
