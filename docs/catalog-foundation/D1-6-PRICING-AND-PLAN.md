# D1.6 — Pricing & Plan

Date: 2026-12-12
Status: Pricing model/audit foundation (PR #173) and source-backed enrichment (PR #174) merged to Main on 2026-12-12. Factual review remains in progress.
Dependency: D1.5 completed and merged to Main (PR #172).

## Objective

Represent software pricing as plan-level, time-bound, region-aware evidence. Distinguish advertised plans from numeric prices, free plans from free trials, usage limits from plan names, and unknown prices from custom quotes.

## Existing baseline — 59 profile drafts

A read-only audit of the nine enrichment batches found:

- 59 profiles and 225 plan records.
- 192 plans marked `available`; 33 marked `custom_quote`.
- 167 plans have numeric prices; 58 have no numeric price. Of those, 26 are marked available and need price confirmation; 32 are explicitly custom quote. One custom-quote plan also carries a numeric price and is flagged for human confirmation.
- 38 profile-level pricing statuses are `current`; 21 are `requires_confirmation`.
- Free plan: 36 `yes`, 17 `no`, 6 `limited`.
- Free trial: 24 `yes`, 6 `no`, 29 `unknown`.
- All 225 plan records already have evidence references. D1.5 checks that references resolve; five plan records do not cite an official pricing-page source and are flagged for source review.
- No structured regional pricing records or structured limit records currently exist in the 59 profiles.
- The current data includes pricing evidence notes describing trial terms, free tiers, seat limits, quotas and regional caveats, but the profile model does not yet capture those as dedicated fields.

## Implemented in this branch

- Extended `schemas/catalog-profile.schema.json` with:
  - `freePlanEvidenceRefs` and `freeTrialEvidenceRefs`.
  - `trialDetails`: duration, credit-card requirement, trial type, notes, and evidence references.
  - `limits`: structured plan/free-plan/trial limits with metric, value, unit, period, applicability, status and evidence references.
  - `regionalPricing`: region, ISO country code, currency, status, pricing URL, checked date, starting price, billing interval, plan breakdown and evidence references.
- Added `features/profile-pricing-audit.js` for a read-only pricing quality audit.
- Added `scripts/audit-profile-pricing.js` as a reproducible CLI.
- Added tests for plan prices, currency, billing intervals, free-plan/trial evidence, trial details, limits, regional source/date matches, duplicate country records, schema constraints, read-only behavior, all 59 profiles, and the CLI.

## Audit behavior

- A numeric plan price requires a three-letter currency code and an explicit billing interval/basis.
- An available plan without a numeric price remains unknown and is sent to review; the auditor does not fill a value.
- A custom-quote plan remains distinct from a numeric published price.
- Free-plan and free-trial claims require field-level evidence references before they can be treated as evidence-linked.
- A claimed free trial without structured duration/credit-card/trial-type details remains a review item.
- A limited free plan should have structured limits.
- Regional prices require a unique country record, evidence references, and—when marked current—a matching official pricing source URL and checked date.
- Warnings do not automatically change plan status, price, trial state, or verification status.

## Safety boundaries

- No live catalog data, `features/catalog.json`, Supabase rows, migrations, homepage, chatbot, newsletter, or Production data are changed by this stage.
- The 59 profile batches remain drafts; no values are promoted to verified.
- No vendor pricing is inferred from plan names or from missing prices.
- A source URL and date are necessary structural evidence, not proof that the page currently displays the same price.
- Regional pricing is not assumed to be the same across US, UK, Canada, Australia or other markets.
- The existing Price Observatory remains separate; it is for dated price observations and comparison, not an automatic source of verified plan prices.

## Acceptance

- [x] Pricing schema supports field-level free-plan and trial evidence.
- [x] Pricing schema supports trial duration/type/credit-card details.
- [x] Pricing schema supports structured plan limits and regional prices.
- [x] Audit flags available plans without numeric prices without inventing values.
- [x] Numeric plan prices require currency and billing basis.
- [x] Regional current pricing requires a matching dated official source.
- [x] Full 59-profile audit and CLI are covered by tests.
- [x] Fresh CI passes on the final PR head: 524/524 catalog tests, 524/524 BENITEZH regression tests, and 587/587 Zevara source regression tests.
- [ ] Human review queue is reconciled; unsupported values remain unknown.
- [x] PR #173 (pricing model/audit) and PR #174 (source-backed draft enrichment) merged to Main.
- [x] Final PR #174 CI: 528/528 catalog tests, 528/528 BENITEZH regression tests, 591/591 Zevara source regression tests; post-merge tests pass (528/528 and 591/591). Production deployment is READY; the homepage and updated schema endpoint were smoke-checked.

## Remaining review work

The audit is intended to expose missing facts, not hide them. The following remain unconfirmed until a reviewer checks the cited official pages:

- 26 available plans without numeric prices.
- 59 free-plan statuses without field-level evidence links.
- 30 non-unknown free-trial statuses without field-level evidence links.
- 24 claimed trials without structured trial detail records.
- 6 limited free plans without structured limit records.
- Regional pricing and plan limits are not yet populated as structured records.

D1.6 must not be marked complete while these material review items remain unresolved. Keep all source drafts and live catalog records intact.
