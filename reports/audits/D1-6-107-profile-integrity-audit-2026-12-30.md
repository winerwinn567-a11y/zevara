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
- One semantic normalization issue found and corrected: ProfitWell Metrics (ID 1223) was described by Paddle as completely free, while its plan row incorrectly carried `currency: USD`. The plan currency is now null because no currency-denominated charge is quoted. The top-level pricing currency was already null. No price or product model was changed.

## Changed file

`reports/enrichment-batches/pricing-2026-12-official-source-1216-1225-001.json`

Commit: `8bb1753fac02aa05454bc6bb0d6c3c52e4cab737`

## Boundaries

- This audit validates record integrity and internal consistency, not the truth of every pricing claim against a freshly captured vendor page.
- No external source was recaptured. Firecrawl remaining credit was insufficient for another 100-page capture.
- No independent reviewer was invented. All 107 records remain `in_progress`.
- No merge to Main or Production deployment.
- The full-catalog audit queue was generated before this one-field normalization; it should be refreshed again after subsequent profile changes. The normalization does not change the catalog IDs or source mapping.
