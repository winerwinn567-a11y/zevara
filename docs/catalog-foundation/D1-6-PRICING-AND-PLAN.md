# D1.6 — Pricing & Plan

Date: 2026-12-12
Status: Pricing model/audit foundation (PR #173) and first source-backed enrichment (PR #174) are merged to Main. This follow-up corrects the stale baseline and records the remaining full-catalog work. D1.6 is NOT complete.
Dependency: D1.5 evidence foundation merged to Main (PR #172).

## Objective

Represent software pricing as plan-level, time-bound, region-aware evidence. Distinguish advertised plans from numeric prices, free plans from free trials, usage limits from plan names, and unknown prices from custom quotes. The scope is every existing catalog tool (1,250 at this baseline), not only the initial pilot profile drafts.

## Current verified scope

- Main catalog contains 1,250 tool records.
- Fifty-five enrichment batches now contain 93 draft profiles. Batch 003 added Freshsales, Sanity, Draftbit and Zoho Expense; batch 004 added Metabase, Speechmatics, MarginEdge and Proton Pass; batch 005 added Pumble, Overleaf, Zulip and Pictory; batch 006 added Dropbox Sign, Klipfolio, Harvest and Balsamiq; batch 007 added Typst, Plane, Nusii and Filestack. All twenty additions remain in_progress and are not publishable.
- The pricing model and read-only pricing auditor are implemented in PR #173.
- PR #174 added a first source-backed enrichment pass to selected profiles and structured price options, pricing formulas and usage limits.
- The current automated pricing test asserts 93 profiles and 352 plan records: 307 available and 45 custom-quote plans.
- The same test asserts 56 available plans without a numeric current price or explicit formula, 16 formula-priced plans, 39 price options, 112 structured limit records, and 1 regional pricing record.
- The global source-discovery CI run covers all 1,250 catalog IDs: 1,250 catalog records have HTTPS homepage URL candidates, 46 have same-domain pricing URL candidates, 1,204 have no catalog pricing URL candidate, and 93 draft profiles have primary evidence references (not necessarily pricing-page evidence).
- The full pricing-gap CI report assigns every ID a disposition: 1,157 `needs_source_discovery`, 52 `in_progress_needs_independent_review`, and 41 `requires_confirmation`. The twelve new draft profiles across batches 003–005 add pricing-model values, eight free-plan claims, six free-trial claims, three explicit starting prices, twelve plan sets, twelve official pricing-page evidence references, six trial-detail records, and 45 structured limit records. These are draft-presence counts, not independent verification or publishability. These are draft-presence counts, not independent verification or publishability.
- The audit test asserts zero structural errors for the 85 draft profiles. This does not mean all pricing claims were independently verified or that all warnings/review work are resolved.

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
- Added tests for numeric prices, currency, billing intervals, price options, promotions, formula pricing, free-plan/trial evidence, trial details, limits, regional source/date matches, duplicate country records, schema constraints, read-only behavior, the 93-profile fixture, and the CLI.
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

The latest full-catalog live scan (2026-12-12) processed all 1,250 catalog IDs. It reached 936 homepages and 752 pricing pages, discovered 1,423 pricing-like links, and extracted 6,242 pricing signals from 668 tools. Signal counts: 1,956 text-based amount/price candidates, 1,481 billing-interval candidates, 942 usage-limit candidates, 488 custom-quote candidates, 386 free-trial candidates, 158 free-plan candidates, 712 Schema.org structured price candidates, 116 structured price-range candidates, and 3 HTML metadata price candidates. The scan recorded 307 tools with no reachable page, 191 homepage-only tools, 14 fetch-error pages, 2 non-HTML pages, and 38 external redirects that were not followed.

The source scanner now probes up to four common pricing paths (`/pricing`, `/plans`, `/billing`, `/pricing-plans`) on the exact official HTTPS host when no declared or homepage-linked pricing page is reachable. These are discovery leads only; a successful response is not proof of pricing claims.

The scanner also reads common product/OG and Schema.org `meta` price/currency tags. A currency is paired only when the vendor page explicitly supplies an ISO currency; price-only metadata remains currency-unknown. These matches are review candidates, not verified prices.

The live scanner now also reads Schema.org JSON-LD `Offer`, `AggregateOffer` and `PriceSpecification` blocks from reachable pricing pages. These structured matches are retained as unverified candidates and never promoted automatically.

The detailed live report, per-tool evidence review queue and per-tool pricing gap report are retained on the `d1-6-audit-reports` branch at `reports/d1-6-official-source-audit.json`, `reports/d1-6-pricing-evidence-review-queue.json`, and `reports/catalog-pricing-gap-report.json`. The queue covers 1,250 unique IDs: 93 have draft profiles and 1,157 do not; 640 are in candidate-signal review, 81 have a reachable pricing page but no extracted signal, 185 have only a reachable homepage, 303 have no reachable source, and 41 have an existing pricing conflict requiring confirmation. It retains 1,042 candidate evidence pages and 6,242 extracted claim candidates, including 828 JSON-LD structured price/price-range candidates and 3 HTML metadata price candidates. All structured and metadata candidates remain unverified. The pricing gap report gives every ID a disposition: 1,157 `needs_source_discovery`, 52 `in_progress_needs_independent_review`, and 41 `requires_confirmation`. All extracted candidates remain unverified. A reachable page or extracted amount is not sufficient evidence that the price is current, applies to the listed product/region, or represents the correct billing basis.

## Remaining work — mandatory before D1.6 can be closed

1. Independently inspect the 1,042 candidate evidence pages and all 6,242 extracted signals; confirm product identity, current plan names, amounts, billing intervals, free/trial terms, limits and availability from vendor-owned pages.
2. Resolve the 640 candidate-signal review packets and 41 `requires_confirmation` records. Do not treat a text match as a verified claim.
3. Discover and verify vendor-owned pricing/help sources for the 185 homepage-only tools and 303 tools with no reachable source; distinguish genuine 404/retired products from temporary blocks and network failures.
4. Mark unsupported facts `unknown`, `requires_confirmation` or `not_applicable`; never fill missing prices or trial terms by inference.
5. Reconcile stale prices, promotions, annual-vs-monthly terms, per-seat/usage billing, minimum seats, taxes, currency and country-specific checkout differences.
6. Add structured regional records only when the vendor explicitly publishes the region/currency/price. Otherwise record the region as unknown or not published.
7. Run the full pricing auditor, resolve structural errors and warnings, and publish only profiles whose claims meet the evidence and freshness gates.

## Safety boundaries

- Rp0 implementation: no paid API, subscription, database upgrade or external service is authorized by this stage.
- Do not write to Supabase, alter live catalog records, or promote profiles to verified without explicit approval and evidence.
- Do not mutate homepage, chatbot, newsletter or production UX as part of D1.6.
- The 93 enrichment profiles remain review artifacts; they do not replace public catalog records.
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
- [x] Updated pricing auditor tests to expect 93 profiles, 352 plans, 307 available plans, 112 structured limit records and 7.44% catalog profile coverage.
- [x] CI and Vercel Preview passed on the PR #174 merge checks.
- [x] Added a deterministic per-catalog-ID pricing gap report generator and CI execution; it records explicit pricing review states and missing/unknown fields for all 1,250 IDs. Generated report is retained on a dedicated internal report branch, not Main or public data.
- [ ] Independently verify official pricing-page access, identity and claim-level evidence for every candidate; discover vendor-owned pricing/help sources for the remaining tools.
- [x] Live official-source audit covers all 1,250 catalog IDs and retains per-tool page outcomes.
- [x] Per-tool pricing evidence review queue covers all 1,250 unique catalog IDs, including explicit no-source and homepage-only states.
- [x] Extracted candidate claims retain page URL/context and remain explicitly unverified; no numeric price is promoted automatically.
- [x] Full-catalog pricing gap report covers all 1,250 IDs and records explicit draft/unknown states for pricing model, free plan/trial, starting price, currency, billing interval, plans, evidence, limits, regional pricing and checked date; retained as `reports/catalog-pricing-gap-report.json` on `d1-6-audit-reports`.
- [ ] Plan-level pricing values and evidence are independently reconciled for all 1,250 IDs.
- [ ] Official pricing, free-plan, trial, usage-limit and regional evidence reviewed for all 1,250 tools.
- [ ] Human review queue reconciled; unsupported values remain explicitly unknown.
- [ ] Final CI, release and production smoke checks pass after full-catalog review.

D1.6 remains IN PROGRESS until all 1,250 catalog IDs have a completed pricing disposition, every supported claim is independently evidenced and checked, conflicts and stale data are resolved, unknowns are explicit, and the full-catalog pricing auditor passes. The 93 draft profiles and 6,242 candidate signals are review inputs, not verified or publishable pricing profiles.
