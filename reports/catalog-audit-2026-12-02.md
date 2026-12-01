# BENITEZH catalog integrity audit — 2026-12-02

## Scope
Read-only audit of the 51 records on `main` before the current catalog-growth pull request. The 20 additions in the open PR are separate and remain in review.

## Findings
- Legacy catalog records inspected: **51**.
- Records marked `needs_review`: **51 / 51**.
- Records with a recorded source: **0 / 51**.
- Records with a verification date: **0 / 51**.
- Records with a current price verification status: all are `unverified`.
- Records must not be promoted to `verified` based only on a plausible-looking URL or a known product name.
- Several legacy pricing/features URLs are generic path assumptions and require direct vendor-page checks before they are relied upon.
- Existing numeric `price` values are historical/unverified. Browse Tools currently does not render these prices and displays a clear editorial-verification notice; keep that safeguard.
- The audit does not establish that all products remain active, that each pricing/features URL resolves, or that historical prices are current.

## Required remediation
1. Visit each official product site and confirm product identity, active status, and correct canonical domain.
2. Check pricing and feature pages independently; use `null` where a current vendor page cannot be established.
3. Record dated official sources for product identity, pricing, and material feature claims separately.
4. Confirm country/region availability for the USA, UK, Canada, and Australia where relevant.
5. Check duplicate identities by normalized product name, canonical domain, and product identity before ingestion.
6. Keep `needs_review` until the evidence threshold in the catalog contract is met.
7. Do not publish unverified prices, ratings, BENITEZH scores, testimonials, or unsupported comparisons.

## Current batch on PR #62
The PR branch contains 71 catalog entries: the original 51 plus 20 additional software products. The 20 additions remain `needs_review`; no pricing, ratings, or BENITEZH score claims are populated. Official product pages are recorded as candidate identity sources, but these entries are not fully verified for pricing, regional availability, or all feature claims. They are not public until merged and deployed successfully.

## Guardrails
No changes were made to the homepage, chatbot, newsletter, legacy content, or article automation.
