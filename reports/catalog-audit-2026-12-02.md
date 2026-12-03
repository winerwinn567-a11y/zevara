# BENITEZH catalog integrity audit — 2026-12-04

## Scope
Read-only structural audit of the current `main` branch catalog at `features/catalog.json`, covering all 1,250 records. This report supersedes the catalog-size and expansion figures in the 2026-12-02 snapshot below; it does not claim that vendor sites or product claims were live-verified.

## Current structural findings
- Catalog records: **1,250**.
- Unique, non-empty slugs: **1,250 / 1,250**.
- Missing product names: **0**.
- Missing categories: **0**.
- Missing descriptions: **0**.
- Official website fields with an absolute HTTPS-form URL: **1,250 / 1,250**.
- Records with at least one source object: **1,250 / 1,250**.
- Records with `verificationStatus: verified`: **0 / 1,250**.
- Records marked `needs_review`: **1,250 / 1,250**.
- Records with a populated price field: **51**; none is marked price-verified.
- These are structural checks only. They do not prove that a URL resolves, belongs to the named vendor, is canonical, or supports the associated product/pricing claim.

## Category taxonomy finding and implementation — 2026-12-04
- The 1,250 records contain **1,095 distinct raw category labels**.
- The merged Category Intelligence Engine introduces **23 stable primary groups**, including `Unclassified`.
- Deterministic mapping assigns **1,250 / 1,250 records (100%)** to a primary group; **0 records** remain `Unclassified`.
- Every original `cat` / `category` value remains unchanged. The mapping does not verify vendor identity, product scope, or product claims.
- Browse Tools now uses primary groups for category chips, dropdown filters, category sorting, and discovery tiles. Detail records retain the original category label.
- PR #140 (Browse integration) and PR #141 (73 explicit reviewed mappings plus regression matrix) are merged to `main`. All three GitHub Actions workflows for PR #141 completed successfully: `Zevara source regression tests`, `BENITEZH regression tests`, and `Catalog foundation tests`.
- PR #142 tightens the regression gate to require **1,250 / 1,250 mapped and 0 Unclassified** for the current catalog; all three GitHub Actions workflows completed successfully.
- The 73 labels were explicitly reviewed and added to `REVIEWED_CATEGORY_OVERRIDES`; the regression matrix checks every label, expected primary group, and preservation of the raw label.
- Remaining work: validate taxonomy assignments against product identity and use cases, and perform real browser QA on mobile and desktop after deployment.

## Evidence and pricing guardrails
- All 1,250 records remain `needs_review`; no product should be represented as fully verified merely because a plausible HTTPS URL or source reference exists.
- The 51 legacy records contain historical/unverified price values. Browse must continue to avoid presenting these as current verified prices.
- The 1,199 expansion records must remain candidates until identity, active status, product scope, regional availability, and any displayed pricing are checked against directly relevant evidence.
- Source URLs and `checkedAt` dates are provenance metadata, not proof that the referenced page was fetched successfully or that every claim was checked.

## Required remediation
1. Build and review a controlled primary-category taxonomy; preserve the existing raw category text.
2. Completed in `main`: map all 1,250 records to a primary category; preserve unknown/unmapped handling and regression coverage.
3. Verify vendor identity and canonical official domains, rather than relying only on URL syntax.
4. Check product status and product-scope claims against the vendor's own pages.
5. Check pricing separately by plan, billing period, currency, and target region (USA, UK, Canada, Australia); use null when a current price cannot be confirmed.
6. Record dated official evidence for product identity, pricing, and material feature claims separately.
7. Keep `needs_review` until the evidence threshold is met; never publish unverified prices, ratings, BENITEZH scores, testimonials, or unsupported comparisons.
8. Check duplicates by normalized product name, canonical domain, and product identity, not slug alone.

## Method and limitations
This audit checked the committed JSON structure and category distribution. It did not visit the 1,250 official URLs, validate HTTP response codes, inspect live vendor pages, independently verify product features, test region-specific pricing, or perform browser-based production QA. The 1,250-record count and category statistics are reproducible from the current `main` catalog.

## Release status
- Category Intelligence Engine and Browse integration are merged into `main` (PR #140); the 73-label review is merged (PR #141).
- The PR #141 checks completed successfully across all three repository workflows.
- A production deployment was attempted for the merged commit but Vercel returned HTTP 402 (`api-deployments-free-per-day`): the daily deployment quota is exceeded, with retry-after 86,400 seconds from the latest attempt.
- The current production Browse page was checked and still serves the older deployment; it does not yet load `/features/category-intelligence.js`. The source is merged in `main`, but this category change is **not live in Production**.
- Real mobile/desktop browser QA remains pending because the updated build is not deployed.
