# BENITEZH catalog enrichment baseline — 2026-12-05

## Scope

Read-only inventory of `features/catalog.json` on `main` (1,250 records). This document defines the evidence-led enrichment order. It does not mark any product facts as verified and does not change public catalog records.

## Current field coverage

| Field | Populated records | Coverage | Notes |
|---|---:|---:|---|
| Product name | 1,250 | 100% | Present |
| Slug / ID | 1,250 | 100% | Structural presence only |
| Primary category (`cat` / `category`) | 1,250 | 100% | Category mapping already handled separately |
| Description | 1,250 | 100% | Content accuracy not independently checked |
| Best for | 1,250 | 100% | Content accuracy not independently checked |
| Official website URL | 1,250 | 100% | HTTPS syntax is not proof of correct destination or reachability |
| Source records | 1,250 | 100% | Evidence relevance and currentness still require review |
| Pros | 51 | 4.1% | 1,199 missing/empty |
| Cons | 51 | 4.1% | 1,199 missing/empty |
| Alternatives | 51 | 4.1% | 1,199 missing/empty |
| Price value | 51 | 4.1% | 1,199 not populated; existing values are unverified |
| Pricing URL | 46 | 3.7% | Must be checked against vendor's current pricing page |
| G2 link | 51 | 4.1% | Link presence does not imply rating data is collected |
| Capterra link | 51 | 4.1% | Link presence does not imply rating data is collected |
| Affiliate URL | 2 | 0.16% | Only 2 records currently have a URL; program approval/status must be checked separately |
| Verified status | 0 | 0% | All records currently require review; do not promote automatically |
| Verified date | 0 | 0% | No record currently has a verification date |

## Required enrichment model

Each product profile should be enriched from authoritative, directly relevant sources. Keep values separate from their evidence and verification metadata.

1. **Identity:** vendor/legal brand name, official product name, official homepage, product-specific URL, product status (active, acquired, renamed, discontinued).
2. **Use and fit:** factual one-sentence summary, primary job-to-be-done, best-fit team/company size, industries only when vendor evidence supports them.
3. **Capabilities:** core features, meaningful limitations, supported workflows, native integrations, API availability, supported platforms, deployment options.
4. **Pricing:** free plan vs free trial vs demo, plan names, list price, currency, billing interval, per-seat/usage basis, region, included limits, custom quote status, price-check date and source.
5. **Trust and operations:** security/compliance claims only with specific evidence, data residency if published, support channels, documentation/status page.
6. **Market context:** alternatives selected by genuine category/use-case overlap, third-party ratings only with source, rating count, platform and retrieval date.
7. **Monetization:** affiliate program status (not applied / applied / approved / rejected / paused / unknown), approved destination, disclosure requirement. A normal official link remains available regardless of affiliate status.
8. **Evidence:** source URL, source type, exact checked date, fact(s) supported, reviewer/method, confidence/evidence tier, next review date.

## Rules

- Never infer a current price from an old catalog value, a promotion, a search snippet, or a third-party directory.
- Never describe a free trial as a free plan.
- Never invent pros/cons. Strengths may be derived from documented capabilities; limitations require reliable evidence or hands-on testing.
- Keep unknown values null/unknown rather than filling them with guesses.
- A source URL being syntactically valid does not prove it is official, reachable, current, or relevant.
- Do not use ratings without the named review platform, rating value, review count, and retrieval date.
- Do not display an affiliate badge or affiliate CTA unless program participation and destination are confirmed.
- Preserve a visible **Visit Official Website** action for every valid listing, independent of affiliate participation.

## Recommended execution order

- **Batch 1 — highest-visibility records:** the first 51 legacy profiles with existing pros/cons/pricing/review links; audit them first because they already contain more claims and commercial links.
- **Batch 2 — highest-intent categories:** CRM, email marketing, accounting, ecommerce, project management, analytics, security, automation and developer infrastructure.
- **Batch 3 — remaining catalog:** enrich by category and traffic/transaction potential, not arbitrary alphabetical order.
- **Batch 4 — maintenance:** schedule re-checks for pricing, product status, official URLs and affiliate status.

Each batch must have source-backed changes, tests, a reviewable diff, and a dated audit. Keep records at `needs_review` until evidence is inspected. Do not merge or publish a batch solely because fields are non-empty.

## Baseline source

- Repository file: `features/catalog.json` on `main`.
- Structural audit helper: `features/catalog-quality.js`.
- Existing tests: `tests/catalog-quality.test.js` and `tests/catalog-foundation-gates.test.js`.

## Completion criteria

A profile is complete only when required fields are populated or explicitly unavailable, high-value claims have directly relevant evidence, pricing is region/currency/billing-period specific or clearly marked custom/unknown, alternatives are defensible, affiliate status is accurate, and a human-review date is recorded. Catalog-wide completion is not achieved by setting all records to `verified`.
