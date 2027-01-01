# D1.6 107-profile integrity and consistency audit — 2026-12-30

## Scope

Audited all catalog IDs 1144–1250 (107 profiles) across 14 existing pricing enrichment JSON files. This is a non-duplicative integrity pass over already captured data; no vendor page was recaptured and no new pricing claim was asserted.

## Results

- 107/107 profile records found exactly once across the 14 files.
- 107/107 remain `reviewState: in_progress`; none were promoted to verified.
- 107/107 contain a pricing object and a plan array.
- 150 existing evidence entries inspected.
- 0 duplicate evidence IDs.
- 0 dangling plan-to-evidence references.
- 0 incomplete evidence records (URL, checked date and support text present).
- 0 priced plans missing currency or billing interval.
- Queue/profile field consistency: 0 mismatches across pricing model, free plan, free trial, starting price, currency and billing interval after treating queue null and profile `unknown` as equivalent.

## Clarification

An initial local integrity heuristic incorrectly flagged ProfitWell Metrics (ID 1223) because the top-level `pricing.currency` is null while its $0 free plan has `currency: USD`. The plan row is correct: its numeric zero-price value requires an ISO 4217 currency code under the repository's validator, while the top-level currency remains null because there is no paid starting price. The plan's USD value was retained/restored; this was not a profile defect.

## Scope boundaries

- This audit validates record integrity and internal consistency, not the truth of every pricing claim against a freshly captured vendor page.
- No external source was recaptured. Firecrawl remaining credit was insufficient for another 100-page capture.
- No independent reviewer was invented. All 107 records remain `in_progress`.
- No merge to Main or Production deployment.
