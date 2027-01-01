# D1.6 batch 141–640 — official source capture status (2026-12-26)

## Scope
- Catalog IDs: 141–640 (500 profiles).
- This work is a source-capture and discovery pass, not independent verification and not a completion claim.
- No catalog profile was marked Verified; Main and Production were not changed.

## Source retrieval
- Existing candidate-source batch: 408/408 scrape operations completed successfully (job `job_59e0a9047117c034482aca66`; billed 373.45 credits).
- The review queue initially showed 94/500 profiles with no candidate URL.
- Official-domain search for those 94 profiles: 94/94 completed (job `job_2c6647a863e42573983a93a2`; billed 175.45 credits).
- Official-domain searches for 94 profiles completed; 93 result URLs were fetched. Cross-check against the original profile JSON shows 59 URLs already present, 7 equivalent after slash/query normalization, and 27 materially different candidates. Of those 27, 13 appear to be help/docs/blog/legal/signup/homepage/product pages rather than dedicated pricing pages and need claim-level review. ID 586 (Outranking) remains unresolved: official host `outranking.io` returned a Cloudflare 522 timeout; third-party lookalikes were excluded.
- New source excerpts and search-discovery reports were committed under `reports/enrichment-batches/D1-6-*` on the PR head branch.
- Existing 500-profile review queue remains the source for profile identity, candidate signal, and original field status. Search results/snippets and scraped excerpts are evidence candidates only; they are not themselves independent reviewer approval.

## QA and branch safety
- PR #208 remains Open and Draft; not merged.
- Head branch: `work/d1-6-missing-profiles-160-170-20261219`.
- Base branch: `work/d1-6-next-pricing-research-1106-1115-20261219` (not Main).
- Latest head: `76f8499c2f319a536f27acb0b0d2862a2306bfd9`.
- Four GitHub check runs on that head passed: test, regression-tests, catalog-tests, test.
- Main and Production untouched.
- No Firecrawl paid upgrade or additional purchase was made; usage was from included credits.

## Remaining work (not yet complete)
1. Reconcile the source excerpts against all 500 existing profile records and their exact claims.
2. Add/repair structured pricing, plan, limit, feature and integration fields only where supported by official evidence.
3. Resolve conflicting vendor sources; keep unsupported currency, region, price, card requirement and trial duration unknown.
4. Add field-level evidence references and perform independent review.
5. Resolve ID 586 by retrying the official host later or locating vendor-owned documentation.
6. Run schema/catalog/regression tests after data changes; keep PR Draft and profiles in_progress until review passes.

## Continuation rule
Do not repeat catalog identity inventory or source-structure scans already recorded for IDs 141–640. Continue with source-to-profile reconciliation and field-level QA.