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

## Category taxonomy finding — release blocker for discovery quality
- The 1,250 records currently contain **1,095 distinct raw category labels**.
- **989 categories are single-record categories**; only 106 labels are used by two or more records.
- The 1,199-record expansion contributes 1,068 distinct labels, including 975 single-record labels.
- `browse/index.html` currently derives its category dropdown and chips directly from every distinct `cat`/`category` value. This creates an excessively fragmented taxonomy and makes category discovery/filtering difficult to use at global-catalog scale.
- Required remediation: introduce a reviewed, stable primary-category taxonomy (with raw vendor/product category retained as secondary metadata), map all 1,250 records deterministically, and test category counts, filter behavior, search, and sort. Do not silently infer or overwrite vendor claims.

## Evidence and pricing guardrails
- All 1,250 records remain `needs_review`; no product should be represented as fully verified merely because a plausible HTTPS URL or source reference exists.
- The 51 legacy records contain historical/unverified price values. Browse must continue to avoid presenting these as current verified prices.
- The 1,199 expansion records must remain candidates until identity, active status, product scope, regional availability, and any displayed pricing are checked against directly relevant evidence.
- Source URLs and `checkedAt` dates are provenance metadata, not proof that the referenced page was fetched successfully or that every claim was checked.

## Required remediation
1. Build and review a controlled primary-category taxonomy; preserve the existing raw category text.
2. Map all 1,250 records to a primary category with explicit tests for unknown/unmapped values.
3. Verify vendor identity and canonical official domains, rather than relying only on URL syntax.
4. Check product status and product-scope claims against the vendor's own pages.
5. Check pricing separately by plan, billing period, currency, and target region (USA, UK, Canada, Australia); use null when a current price cannot be confirmed.
6. Record dated official evidence for product identity, pricing, and material feature claims separately.
7. Keep `needs_review` until the evidence threshold is met; never publish unverified prices, ratings, BENITEZH scores, testimonials, or unsupported comparisons.
8. Check duplicates by normalized product name, canonical domain, and product identity, not slug alone.

## Method and limitations
This audit checked the committed JSON structure and category distribution. It did not visit the 1,250 official URLs, validate HTTP response codes, inspect live vendor pages, independently verify product features, test region-specific pricing, or perform browser-based production QA. The 1,250-record count and category statistics are reproducible from the current `main` catalog.

## Release status
- The Stage 1 catalog quality-gate change is merged into `main` by PR #137.
- The PR's recorded CI run reported **362 passed, 0 failed**.
- The Vercel deployment attempt was blocked by the account's daily free-plan deployment limit. The merged source is in `main`; Production activation remains unconfirmed and must not be claimed.
