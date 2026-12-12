# D1.6 — Pricing & Plan

Date: 2026-12-12
Status: Pricing model/audit foundation (PR #173) and first source-backed enrichment (PR #174) are merged to Main. This follow-up corrects the stale baseline and records the remaining full-catalog work. D1.6 is NOT complete.
Dependency: D1.5 evidence foundation merged to Main (PR #172).

## Objective

Represent software pricing as plan-level, time-bound, region-aware evidence. Distinguish advertised plans from numeric prices, free plans from free trials, usage limits from plan names, and unknown prices from custom quotes. The scope is every existing catalog tool (1,250 at this baseline), not only the initial pilot profile drafts.

## Current verified scope

- Main catalog contains 1,250 tool records.
- Eleven enrichment batches contain 73 draft profiles (66 earlier profiles plus 7 official-pricing-page profiles for catalog IDs 54–59 and 62). These are a pilot/sample, not full catalog coverage.
- The pricing model and read-only pricing auditor are implemented in PR #173.
- PR #174 added a first source-backed enrichment pass to selected profiles and structured price options, pricing formulas and usage limits.
- The current automated pricing test asserts 73 profiles and 272 plan records: 237 available and 35 custom-quote plans.
- The same test asserts 7 available plans without a numeric current price or explicit formula, 16 formula-priced plans, 21 price options, 41 structured limit records, and 1 regional pricing record.
- The global source-discovery CI run covers all 1,250 catalog IDs: 1,250 have HTTPS official homepages, 46 have same-domain pricing URL candidates, 1,204 have no pricing URL candidate, and 73 draft profiles have primary evidence references (not necessarily pricing-page evidence).
- The full pricing-gap CI report assigns every ID a disposition: 1,177 `needs_source_discovery`, 48 `in_progress_needs_independent_review`, and 25 `requires_confirmation`. It found draft pricing-model values for 73 tools, free-plan values for 71, free-trial values for 34, starting prices for 64, plan records for 73, official pricing-page evidence references for 72, trial details for 8, structured limits for 15, and regional pricing records for 1. These are draft-presence counts, not independent verification or publishability.
- The audit test asserts zero structural errors for those 73 draft profiles. This does not mean all pricing claims were independently verified or that all warnings/review work are resolved.

## Important correction to earlier baseline notes

The pre-enrichment PR #173 baseline reported 26 available plans without numeric prices, no structured plan-limit records, and no regional pricing records. Those figures are historical and must not be presented as the current post-PR-174 state. The post-PR-174 test baseline is recorded above. Field-level evidence and human-review counts must be regenerated from the current batches before publication; do not carry forward old counts as current.

## Implemented

- Extended `schemas/catalog-profile.schema.json` with:
  - `freePlanEvidenceRefs` and `freeTrialEvidenceRefs`.
  - `trialDetails`: duration, credit-card requirement, trial type, notes, and evidence references.
  - `limits`: structured plan/free-plan/trial limits with metric, value, unit, period, applicability, status and evidence references.
  - `regionalPricing`: region, ISO country code, currency, status, pricing URL, checked date, starting price, billing interval, plan breakdown and evidence references.
  - `priceOptions` and `priceFormula` for dated billing/promotional options and usage-based or formula pricing.
- Added `features/profile-pricing-audit.js` and `scripts/audit-profile-pricing.js`.
- Added tests for numeric prices, currency, billing intervals, price options, promotions, formula pricing, free-plan/trial evidence, trial details, limits, regional source/date matches, duplicate country records, schema constraints, read-only behavior, the 73-profile fixture, and the CLI.
- PR #173 and PR #174 are merged to Main.

## Audit rules

- A numeric price requires an explicit ISO currency and billing basis/interval where applicable.
- An available plan without a numeric price or supported formula remains unknown and is sent to review; never infer a price from a plan name or marketing copy.
- A custom quote is distinct from a published numeric price.
- Promotional prices must retain duration and eligibility/terms; never represent them as standard list prices.
- Free-plan and free-trial claims require field-level evidence references.
- A claimed free trial without structured duration, card requirement and trial type remains a review item.
- Limited free plans should have structured, evidence-backed limits.
- Current regional prices require a unique country record and a matching dated official pricing source.
- Unknown or unavailable regional prices remain unknown; do not copy US pricing into UK, Canada, Australia, Indonesia or other markets.
- Structural evidence matching does not prove that a vendor's live checkout currently offers the same price. Recheck official pages and checkout context before publication.

## Full-catalog live source scan baseline

The latest live scan processed all 1,250 catalog IDs and is retained on `d1-6-audit-reports` at `reports/d1-6-official-source-audit.json`. It reached 935 homepages and 749 pricing pages, discovered 1,416 pricing-like links, and extracted 5,369 pricing text signals from 658 tools: 1,942 amount candidates, 1,469 billing-interval candidates, 935 usage-limit candidates, 484 custom-quote candidates, 381 free-trial candidates, and 158 free-plan candidates. It recorded 308 tools with no reachable page, 193 homepage-only tools, 14 fetch-error pages, 2 non-HTML pages, and 38 external redirects that were not followed.

The report contains 1,250 unique IDs; all page URLs are HTTPS; all 5,369 signals remain `candidate_needs_review` with `verified: false`. No extracted value is promoted to a confirmed price or term. This is a source-discovery result, not a finished pricing profile.

## Remaining work — mandatory before D1.6 can be closed

1. Generate one pricing-review packet for every catalog ID from the live scan, including tools with no reachable pricing source. Each extracted signal must retain its source URL, page context and explicit unverified state.
2. Reconcile the per-ID packet against the pricing schema and profile drafts: plans, numeric/formula/custom-quote prices, currency, billing basis, free-plan status, trial terms, usage limits, regional pricing, source URL and checked date.
3. Independently inspect each official vendor pricing/help page and confirm product identity, plan names, amounts, billing intervals, limits and availability. Text extraction alone is not verification.
4. Mark unsupported facts `unknown`, `requires_confirmation` or `not_applicable`; never fill missing prices or trial terms by inference.
5. Reconcile stale prices, promotions, annual-vs-monthly terms, per-seat/usage billing, minimum seats, taxes, currency and country-specific checkout differences.
6. Add structured regional records only when the vendor explicitly publishes the region/currency/price. Otherwise record the region as unknown or not published.
7. Run the full 1,250-ID pricing auditor, resolve structural errors and warnings, and publish only profiles whose claims meet the evidence and freshness gates.

## Safety boundaries

- Rp0 implementation: no paid API, subscription, database upgrade or external service is authorized by this stage.
- Do not write to Supabase, alter live catalog records, or promote profiles to verified without explicit approval and evidence.
- Do not mutate homepage, chatbot, newsletter or production UX as part of D1.6.
- The 66 enrichment profiles remain review artifacts; they do not replace public catalog records.
- Keep unknown facts visible in internal reports; do not disguise missing evidence as a successful audit.

## Acceptance

- [x] Pricing schema supports field-level free-plan and trial evidence.
- [x] Pricing schema supports trial duration/type/credit-card details.
- [x] Pricing schema supports structured plan limits and regional prices.
- [x] Audit flags available plans without numeric prices or formulas without inventing values.
- [x] Numeric plan prices require currency and billing basis.
- [x] Regional current pricing requires a matching dated official source.
- [x] Pricing model/audit and first source-backed enrichment merged (PR #173 and #174).
- [x] Added 7 official-pricing-page profiles for catalog IDs 52, 53, 60, 61, 63, 73 and 74 in `pricing-2026-12-official-source-001.json`.
- [x] Updated pricing auditor tests to expect 73 profiles, 272 plans, 237 available plans, 41 structured limit records and 5.84% catalog profile coverage.
- [x] CI and Vercel Preview passed on the PR #174 merge checks.
- [x] Added a deterministic per-catalog-ID pricing gap report generator and CI execution; it records explicit pricing review states and missing/unknown fields for all 1,250 IDs. Generated report is an ephemeral CI output, not a public data change.
- [ ] Independently verify official pricing-page access, identity and claim-level evidence for every candidate; discover vendor-owned pricing/help sources for the remaining tools.
- [x] Live official-source scan covers all 1,250 catalog IDs; all 5,369 extracted signals are retained as unverified candidates.
- [ ] Per-ID pricing review packet generated and structurally validated for all 1,250 catalog IDs.
- [ ] Pricing claims independently reviewed and verified where supported; unknowns and conflicts remain explicit.
- [ ] Official pricing, free-plan, trial, usage-limit and regional evidence reviewed for all 1,250 tools.
- [ ] Human review queue reconciled; unsupported values remain explicitly unknown.
- [ ] Final CI, release and production smoke checks pass after full-catalog review.

D1.6 remains IN PROGRESS until every catalog ID has an evidence-backed pricing disposition and the full-catalog audit passes. Passing a structural test for 66 draft profiles is not completion of the 1,250-tool scope.
