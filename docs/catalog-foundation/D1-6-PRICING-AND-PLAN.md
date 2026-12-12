# D1.6 — Pricing & Plan

Date: 2026-12-13
Status: Pricing model/audit foundation (PR #173) and first source-backed enrichment (PR #174) are merged to Main. This follow-up corrects the stale baseline and records the remaining full-catalog work. D1.6 is NOT complete.
Dependency: D1.5 evidence foundation merged to Main (PR #172).

## Objective

Represent software pricing as plan-level, time-bound, region-aware evidence. Distinguish advertised plans from numeric prices, free plans from free trials, usage limits from plan names, and unknown prices from custom quotes. The scope is every existing catalog tool (1,250 at this baseline), not only the initial pilot profile drafts.

## Current verified scope

- Main catalog contains 1,250 tool records.
- The enrichment batch inventory now contains 195 unique draft profiles (15.6% of the 1,250-tool catalog). All remain internal review artifacts unless explicitly marked otherwise. Batch 010 adds Trello (ID 75) and BambooHR (ID 76); both remain in_progress and are not publishable. Batch 009 adds Xano, SignWell, Invoice Ninja and Uploadcare; all four additions remain in_progress and are not publishable. Batch 003 added Freshsales, Sanity, Draftbit and Zoho Expense; batch 004 added Metabase, Speechmatics, MarginEdge and Proton Pass; batch 005 added Pumble, Overleaf, Zulip and Pictory; batch 006 added Dropbox Sign, Klipfolio, Harvest and Balsamiq; batch 007 added Typst, Plane, Nusii and Filestack; batch 008 added Proton Drive, TidyCal, Acuity Scheduling and Thinkific. All twenty-eight additions across batches 003–009 remain in_progress and are not publishable.
- The pricing model and read-only pricing auditor are implemented in PR #173.
- PR #174 added a first source-backed enrichment pass to selected profiles and structured price options, pricing formulas and usage limits.
- The updated automated pricing test baseline targets 195 profiles and 748 plan records: 601 available, 143 custom-quote and 4 unknown-status plans.
- The same test baseline targets 289 available plans without a numeric current price or explicit formula, 16 formula-priced plans, 45 price options, 435 structured limit records, and 1 regional pricing record.
- The global source-discovery CI run covers all 1,250 catalog IDs: 1,250 catalog records have HTTPS homepage URL candidates, 46 have same-domain pricing URL candidates, 1,204 have no catalog pricing URL candidate, and 195 draft profiles have primary evidence references (not necessarily pricing-page evidence).
- The full pricing-gap CI report assigns every ID a disposition; latest live audit queue before batch 026 showed 1,080 without a draft profile, 170 with a draft profile, and the remaining status distribution in the generated queue. The twelve new draft profiles across batches 003–005 add pricing-model values, eight free-plan claims, six free-trial claims, three explicit starting prices, twelve plan sets, twelve official pricing-page evidence references, six trial-detail records, and 45 structured limit records. These are draft-presence counts, not independent verification or publishability. These are draft-presence counts, not independent verification or publishability.
- The audit test is configured to check all 195 draft profiles; the latest batch's CI result is still pending. This does not mean all pricing claims were independently verified or that all warnings/review work are resolved.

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
- Added tests for numeric prices, currency, billing intervals, price options, promotions, formula pricing, free-plan/trial evidence, trial details, limits, regional source/date matches, duplicate country records, schema constraints, read-only behavior, the 97-profile fixture, and the CLI.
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

The latest full-catalog live scan (commit `315b52c` plus successful persistence fix) fetched official homepage and pricing-source candidates for all 1,250 catalog IDs. It reached 936 homepages and 761 pricing pages, discovered 1,420 pricing-like links, and extracted 5,474 text signals from 672 tools. Signal counts: 1,997 amount/price candidates, 1,496 billing-interval candidates, 960 usage-limit candidates, 485 custom-quote candidates, 381 free-trial candidates, and 155 free-plan candidates.

The detailed 15.5 MB JSON report is retained on the `d1-6-audit-reports` branch at `reports/d1-6-official-source-audit.json`; the per-tool evidence review queue is retained alongside it. All 5,474 signals are explicitly unverified review candidates. A reachable page or extracted amount is not sufficient evidence that the price is current, applies to the listed product/region, or represents the correct billing basis.

## Remaining work — mandatory before D1.6 can be closed

1. Extend the pricing audit from the 85 pilot profiles to all 1,250 catalog IDs. Every catalog ID must receive an explicit pricing review state, even when no reliable pricing information is published.
2. Create a gap report per catalog ID for plans, numeric/formula/custom-quote prices, currency, billing basis, free-plan status, trial terms, usage limits, regional pricing, source URL and checked date.
3. Investigate each product from official vendor pricing/help pages. Record source URLs and dates at the claim/field level. Distinguish official pricing pages from product pages, reseller pages, search snippets and independent commentary.
4. Mark unsupported facts `unknown`, `requires_confirmation` or `not_applicable`; never fill missing prices or trial terms by inference.
5. Reconcile stale prices, promotions, annual-vs-monthly terms, per-seat/usage billing, minimum seats, taxes, currency and country-specific checkout differences.
6. Add structured regional records only when the vendor explicitly publishes the region/currency/price. Otherwise record the region as unknown or not published.
7. Run the audit across all 1,250 IDs, review warnings, run CI, and publish only profiles whose claims meet the evidence and freshness gates.

## Safety boundaries

- Rp0 implementation: no paid API, subscription, database upgrade or external service is authorized by this stage.
- Do not write to Supabase, alter live catalog records, or promote profiles to verified without explicit approval and evidence.
- Do not mutate homepage, chatbot, newsletter or production UX as part of D1.6.
- The 195 enrichment profiles remain review artifacts; they do not replace public catalog records.
- Keep unknown facts visible in internal reports; do not disguise missing evidence as a successful audit.

## Latest batch 009 validation checkpoint — 2026-12-12

- Batch 009 adds Xano, SignWell, Invoice Ninja and Uploadcare; all four remain `in_progress`.
- Catalog coverage at the batch 026 checkpoint was 180/1,250 (14.4%); 1,070 IDs lacked a product-specific draft profile at that point.
- CI initially exposed stale hard-coded 97-profile assertions in the schema validator, pricing queue and audit tests. Those expectations have been updated to 101; the operational queue remains 50 slices of 25 catalog IDs.
- Re-run CI on the latest branch head before calling the batch validated. Vercel Preview is not a release gate for this data-only change; no deployment is requested.

## Acceptance

- [x] Pricing schema supports field-level free-plan and trial evidence.
- [x] Pricing schema supports trial duration/type/credit-card details.
- [x] Pricing schema supports structured plan limits and regional prices.
- [x] Audit flags available plans without numeric prices or formulas without inventing values.
- [x] Numeric plan prices require currency and billing basis.
- [x] Regional current pricing requires a matching dated official source.
- [x] Pricing model/audit and first source-backed enrichment merged (PR #173 and #174).
- [x] Added 7 official-pricing-page profiles for catalog IDs 52, 53, 60, 61, 63, 73 and 74 in `pricing-2026-12-official-source-001.json`.
- [x] Updated pricing auditor tests to expect 97 profiles, 370 plans, 324 available plans, 135 structured limit records and 7.76% catalog profile coverage.
- [x] CI and Vercel Preview passed on the PR #174 merge checks.
- [x] Added a deterministic per-catalog-ID pricing gap report generator and CI execution; it records explicit pricing review states and missing/unknown fields for all 1,250 IDs. Generated report is retained on a dedicated internal report branch, not Main or public data.
- [ ] Independently verify official pricing-page access, identity and claim-level evidence for every candidate; discover vendor-owned pricing/help sources for the remaining tools.
- [ ] Pricing audit covers all 1,250 catalog IDs.
- [ ] Official pricing, free-plan, trial, usage-limit and regional evidence reviewed for all 1,250 tools.
- [ ] Human review queue reconciled; unsupported values remain explicitly unknown.
- [ ] Final CI, release and production smoke checks pass after full-catalog review.

D1.6 remains IN PROGRESS until every catalog ID has an evidence-backed pricing disposition and the full-catalog audit passes. Passing a structural test for 85 draft profiles is not completion of the 1,250-tool scope.


## Batch 010 validation checkpoint — 2026-12-13

- Added Trello (catalog ID 75) and BambooHR (catalog ID 76) from official vendor pricing/help pages. Both remain `in_progress`; neither is marked verified.
- Trello records the Free, Standard, Premium and Enterprise tiers, US-dollar annual/monthly pricing, a 14-day Premium Workspace trial, and selected official free-plan limits.
- BambooHR records Core, Pro and Elite. Core numeric price is intentionally null because the official pricing card displays $10 USD* while its FAQ states $10.25 USD per employee/month; this conflict requires confirmation. Pro and Elite are recorded from the FAQ at $17.50 and $25 USD per employee/month.
- Profile inventory is now 122/1,250 (9.76%); 1,128 catalog IDs remain without a draft profile. Automated test expectations were updated for 122 profiles, 474 plans, 405 available plans, 120 available plans without a numeric price, and 223 structured limits.
- The latest full-catalog live audit and report persistence both passed in GitHub Actions run `49000731093`; this confirms the scan pipeline, not claim-level verification for all vendors.


## Batch 011 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Microsoft Power BI (ID 64), Tableau (ID 65), Linear (ID 66), and Cursor (ID 67). All four remain `in_progress` and are not publishable.
- Power BI price amounts remain unknown because the vendor page uses a currency-selector glyph and warns that displayed pricing varies by region. Tableau's USD annual starting prices are explicitly labeled by the vendor; the edition and role-based license prices still need reconciliation. Linear's dollar amounts are not assigned an ISO currency. Cursor's current official pricing page and legacy official docs show different plan sets, so its numeric price fields remain null pending identity/plan-transition review.
- Catalog coverage is 107/1,250 (8.56%); 1,143 catalog IDs still have no draft profile. Current structural metrics: 414 plan records, 357 available, 57 custom quote, 95 available plans without numeric price, and 177 limit records.
- Batch 011 tests initially exposed an incorrect expected count for available plans without numeric prices; corrected to 95. Re-run all CI on the latest head before accepting the batch.


## Batch 012 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Squarespace (ID 70), Discord (ID 71), Salesforce CRM (ID 72), Close (ID 78), and Copper (ID 79). All five remain `in_progress` and are not publishable.
- Squarespace has a 14-day no-card trial and no free plan; its pricing currency is not explicitly identified in the captured page text, so prices remain raw text. Discord's US reference prices are sourced from Discord's official blog, while localized prices require checkout confirmation. Salesforce Starter and Pro Suite have explicit USD pricing and a 30-day trial; Enterprise/Unlimited remain unpriced. Close has a 14-day no-card trial and no free plan, but price currency is not explicit. Copper explicitly labels USD and publishes annual/monthly seat pricing plus contact limits.
- Catalog coverage is 112/1,250 (8.96%); 1,138 catalog IDs remain without a draft profile. Current structural metrics: 431 plan records, 372 available, 57 custom quote, 2 unknown-status plans, 103 available plans without numeric price, and 180 limit records.
- All profiles remain draft-only; no profile is marked verified and no public catalog or production data is changed.


## Batch 013 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Attio (ID 80), folk (ID 81), Gorgias (ID 83), Tidio (ID 85), and LiveChat (ID 86). All five remain `in_progress` and are not publishable.
- Attio and folk expose currency selection or an unlabelled dollar sign, so numeric prices remain unknown; their official plan limits and folk's 14-day no-card trial are captured. Gorgias uses billable-ticket pricing and the official explainer provides the plan/ticket tiers plus a 7-day trial. Tidio's official Help Center provides explicit USD pricing, separate human-only/Lyro AI conversation tiers, a 7-day no-card trial, and free-plan quotas. LiveChat's legacy plans are kept separate from the new Text product; its legacy currency remains unconfirmed.
- Catalog coverage is 117/1,250 (9.36%); 1,133 catalog IDs remain without a draft profile. Current structural metrics: 454 plan records, 391 available, 61 custom quote, 2 unknown-status plans, 113 available plans without numeric price, and 196 limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 014 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Basecamp (ID 87), Wrike (ID 88), Smartsheet (ID 89), Teamwork (ID 90), and Todoist (ID 91). All five remain `in_progress` and are not publishable.
- Basecamp has a free one-project package and 30-day no-card trial; its displayed dollar amounts are not assigned an ISO currency. Wrike explicitly labels USD and lists Free, Team, Business, Pinnacle and Apex, with a 14-day trial. Smartsheet's multi-currency selector prevents assigning an ISO currency to the displayed dollar prices. Teamwork has a free plan and 14-day no-card trials for Basics/Accelerate; currency remains unconfirmed. Todoist explicitly labels US dollars and its official FAQ states different trial lengths for Pro and Business.
- Catalog coverage is 122/1,250 (9.76%); 1,128 catalog IDs remain without a draft profile. Current structural metrics: 474 plan records, 405 available, 67 custom quote, 2 unknown-status plans, 121 available plans without numeric price, and 223 limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 015 validation checkpoint — 2026-12-12

- Added official-source draft profiles for GitLab (ID 92), Postman (ID 93), Docker (ID 94), Rippling (ID 95), and Deel (ID 96). All five remain `in_progress` and are not publishable.
- GitLab's Free/Premium/Ultimate plans and compute/storage quotas are captured; Premium/Ultimate currency remains unconfirmed. Postman records current Free/Solo/Team/Enterprise plans and excludes legacy Basic/Professional from new-customer pricing. Docker records Personal/Pro/Team/Business with user, pull, repository and runtime limits; currency remains unconfirmed. Rippling is quote-based modular pricing from $8 per employee/month plus a monthly base fee, not a fixed all-in price. Deel's service-line prices are captured separately by worker, contractor, employee or hire; currency remains unconfirmed.
- Catalog coverage is 127/1,250 (10.16%); 1,123 catalog IDs remain without a draft profile. Current structural metrics: 492 plan records, 420 available, 70 custom quote, 2 unknown-status plans, 136 available plans without numeric price, and 241 limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 016 validation checkpoint — 2026-12-12

- Added official-source draft profiles for HiBob (ID 97), Greenhouse (ID 98), FreshBooks (ID 99), and Ramp (ID 100). The existing Metabase profile (ID 101) was refreshed in batch 004 rather than duplicated. All remain `in_progress` and are not publishable.
- HiBob and Greenhouse are quote/demo based with no public list price. FreshBooks has regular USD list prices (Lite $23, Plus $43, Premium $70 monthly) and a temporary 80%-off promotion for the first three months; the promotion is kept separate from regular pricing. Ramp Free is available and Plus has a 30-day trial, but ongoing paid pricing is not published in the captured page. Metabase records Open Source, Starter, Pro and Enterprise, including base fees, per-user fees, included user allowances and 14-day trials; numeric prices remain unstructured until currency is confirmed.
- Catalog coverage is 131/1,250 (10.48%); 1,119 catalog IDs remain without a draft profile. Current structural metrics: 504 plan records, 424 available, 77 custom quote, 3 unknown-status plans, 137 available plans without numeric price, and 245 limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 016 deduplication correction — 2026-12-12

- Audit CI caught that Metabase (catalog ID 101) already had a profile in batch 004. The duplicate record was removed from batch 016, and the existing batch 004 profile was refreshed with the latest official Metabase pricing/plan evidence.
- Unique catalog profile count is 131, not 132. This is an intentional correction to avoid duplicate product profiles. Latest structural totals: 504 plans, 424 available, 77 custom quote, 3 unknown-status, 137 available plans without numeric price, 245 structured limits.


## Batch 017 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Qlik (ID 102), Snowflake (ID 103), Databricks (ID 104), Looker (ID 105), and Amplitude (ID 106). All five remain `in_progress` and are not publishable.
- Qlik's public USD capacity tiers are captured with annual billing. Snowflake's usage-based model, four editions, USD calculator context and 30-day/$400 trial are recorded. Databricks per-DBU/CU usage prices remain raw text because the ISO currency is not explicit. Looker is annual custom-quote pricing with included users and API limits. Amplitude records the permanent Free plan, Plus's event-volume pricing, Growth/Enterprise custom pricing and no time-limited free trial.
- Catalog coverage is 136/1,250 (10.88%); 1,114 catalog IDs remain without a draft profile. Current structural metrics: 524 plan records, 437 available, 84 custom quote, 3 unknown-status plans, 147 available plans without numeric price, and 257 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 018 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Mixpanel (ID 107), PostHog (ID 108), Fullstory (ID 109), Pendo (ID 110), and UserTesting (ID 111). All five remain `in_progress` and are not publishable.
- Mixpanel Free is permanent with 1M events/month; Growth uses event-volume pricing and its online estimator is scenario-based. PostHog has a permanent free allowance per product and pay-as-you-go above limits. Fullstory Business/Advanced/Enterprise are quote/demo based. Pendo Free supports 500 MAUs, with a separate 30-day full-platform trial and custom-priced Base/Core/Ultimate. UserTesting uses test-based consumption or team-based unlimited contracts, with custom quotes and a separate free one-off website test/trial.
- Catalog coverage is 141/1,250 (11.28%); 1,109 catalog IDs remain without a draft profile. Current structural metrics: 539 plan records, 442 available, 94 custom quote, 3 unknown-status plans, 152 available plans without numeric price, and 270 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 019 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Crazy Egg (ID 112), VWO (ID 113), Optimizely (ID 114), LaunchDarkly (ID 115), and Statsig (ID 116). All five remain `in_progress` and are not publishable.
- Crazy Egg lists Free plus four annual-billed tiers and a 30-day trial; currency remains unconfirmed. VWO's Growth/Pro/Enterprise tiers are demo-led with no public prices. Optimizely Rollouts is free with one concurrent experiment; paid experimentation is custom/MAU/impression-based. LaunchDarkly Developer is free forever and Foundation is usage-based with a 14-day trial and free allowances. Statsig Developer Free includes 2M events/month; Pro is listed at $150/month with usage overages, but currency remains unconfirmed.
- Catalog coverage is 146/1,250 (11.68%); 1,104 catalog IDs remain without a draft profile. Current structural metrics: 556 plan records, 452 available, 101 custom quote, 3 unknown-status plans, 162 available plans without numeric price, and 286 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 020 validation checkpoint — 2026-12-12

- Added official-source draft profiles for GrowthBook (ID 117), Flagsmith (ID 118), Clerk (ID 119), Auth0 (ID 120), and Okta (ID 121). All five remain `in_progress` and are not publishable.
- GrowthBook is seat-based with a free Starter tier, unknown Pro price and custom Enterprise. Flagsmith has Free, Start-Up and Scale-Up with 14-day trials for paid tiers; currency remains unconfirmed. Clerk records Hobby, Pro, Business and Enterprise; it has no traditional time-limited trial. Auth0 records Free, Essentials/Professional B2C and B2B variants, Enterprise custom, and a 22-day trial before Free activation. Okta separates Workforce Identity, Customer Identity and the non-production Integrator Free plan; currency remains unconfirmed.
- Catalog coverage is 151/1,250 (12.08%); 1,099 catalog IDs remain without a draft profile. Current structural metrics: 581 plan records, 468 available, 109 custom quote, 5 unknown-status plans, 178 available plans without numeric price, and 304 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 021 validation checkpoint — 2026-12-12

- Added official-source draft profiles for WorkOS (ID 122), Supabase (ID 123), Neon (ID 124), MongoDB Atlas (ID 125), and Redis Cloud (ID 126). All five remain `in_progress` and are not publishable.
- WorkOS has free AuthKit up to 1M MAUs plus connection-based SSO/Directory Sync pricing and separate add-ons. Supabase Free/Pro/Team/Enterprise is captured with compute credits and usage add-ons separated. Neon is CU-hour/GB-month usage-based with current 100-project Free limits and no paid-plan monthly minimum. MongoDB Atlas Free/Flex/Dedicated/Infinite uses hourly pricing and region-specific rates, with 2027 changes flagged. Redis Cloud Free/Essentials/Pro uses hourly rates and minimum monthly spends.
- Catalog coverage is 156/1,250 (12.48%); 1,094 catalog IDs remain without a draft profile. Current structural metrics: 601 plan records, 486 available, 111 custom quote, 5 unknown-status plans, 193 available plans without numeric price, and 325 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 022 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Wix (ID 127), WordPress.com (ID 128), Ghost (ID 129), and Contentful (ID 130). Sanity (ID 131) already has a profile in batch 003 and was deliberately not duplicated.
- Wix's Free plan and 14-day money-back guarantee are distinct; USD prices are reference-only because actual currency/pricing varies by location. WordPress.com explicitly labels US$ and annual billing for Free, Personal, Premium and Business. Ghost separates free self-hosted open-source software from Ghost(Pro) paid hosting (USD $18/$29/$199 annually). Contentful Free is permanent; Lite is $300/month with separate usage overages and an $850/month Lite Space add-on; currency remains unconfirmed.
- Catalog coverage is 160/1,250 (12.8%); 1,090 catalog IDs remain without a draft profile. Current structural metrics: 618 plan records, 501 available, 113 custom quote, 5 unknown-status plans, 201 available plans without numeric price, and 341 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 023 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Strapi (ID 132), Storyblok (ID 133), Builder.io (ID 134), BigCommerce (ID 135), and Adyen (ID 136). All five remain `in_progress` and are not publishable.
- Strapi separates free self-hosted Community from Cloud Starter/Pro/Business and custom Enterprise; cloud quotas are captured but base prices are not public in the captured source. Storyblok Starter is free and includes a 45-day Growth Plus trial; paid tiers and quotas are captured, currency remains unconfirmed. Builder.io Free/Pro/Team/Enterprise includes monthly AI credit limits; currency remains unconfirmed. BigCommerce explicitly labels USD and has a 50%-off first-year annual promotion through Dec 31, 2026, separate from regular list prices. Adyen is transaction-based with $0.13 USD fixed processing plus payment-method fees and no setup/monthly fee.
- Catalog coverage is 165/1,250 (13.2%); 1,085 catalog IDs remain without a draft profile. Current structural metrics: 638 plan records, 515 available, 119 custom quote, 5 unknown-status plans, 211 available plans without numeric price, and 362 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 024 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Paddle (ID 137), Chargebee (ID 138), Recurly (ID 139), Zuora (ID 140), and Lemon Squeezy (ID 141). All five remain `in_progress` and are not publishable.
- Paddle uses 5% + 50¢ per checkout transaction with no monthly fee; high-volume terms are custom. Chargebee Flow has pay-as-you-go and commit pricing based on monthly invoicing volume, with CPQ/Growth add-ons separated. Recurly Starter is $249/month plus 0.9% of billing volume and a 90-day trial; All-Access and Shopify have separate usage models. Zuora is custom quote only. Lemon Squeezy uses 5% + 50¢ per ecommerce transaction and separately offers email marketing free up to 500 subscribers.
- Catalog coverage is 170/1,250 (13.6%); 1,080 catalog IDs remain without a draft profile. Current structural metrics: 654 plan records, 527 available, 123 custom quote, 5 unknown-status plans, 223 available plans without numeric price, and 367 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 025 validation checkpoint — 2026-12-12

- Added official-source draft profiles for Dropbox Sign (ID 142), signNow (ID 143), Adobe Acrobat Sign (ID 144), Workato (ID 145), and Tray.ai (ID 146). All five remain `in_progress` and are not publishable.
- Dropbox Sign Free includes three requests/month and a separate 30-day paid-feature trial; Essentials/Standard prices are explicitly USD and Premium is custom. signNow has a 7-day trial, $8/$15/$30 annual-billing tiers and a $1.50 per-invite Site License; currency remains unconfirmed. Adobe Acrobat Sign Solutions is quote-only; Acrobat Standard/Pro PDF plans are not conflated with it. Workato platform and AI Control Plane editions are quote-led with usage consumption. Tray Free includes a one-time $100 credit; Pro $500/month and Team from $2,000/month include recurring usage credits; currency remains unconfirmed.
- Catalog coverage is 175/1,250 (14%); 1,075 catalog IDs remain without a draft profile. Current structural metrics: 670 plan records, 537 available, 129 custom quote, 5 unknown-status plans, 230 available plans without numeric price, and 375 structured limit records.
- No profile is marked verified and no public catalog, Supabase or production data is changed.


## Batch 026 and data-integrity correction — 2026-12-13

- Added official pricing-page draft profiles for Synthesia (ID 171), HeyGen (ID 172), ElevenLabs (ID 173), Murf AI (ID 174), and Krisp (ID 175). All five remain `in_progress`; none is verified or publishable.
- Kept dollar-denominated values as source text where the official pages do not explicitly identify an ISO currency code. Expired Synthesia holiday promotions are excluded; Krisp's 7-day free trial is not misclassified as a permanent free plan.
- Resolved a duplicate catalog mapping for Dropbox Sign (ID 142): retained the newer, more complete profile in batch 025 and replaced the older duplicate in batch 006 with Pabbly Connect (ID 147), based on its official pricing page. Pabbly's rupee-denominated values remain raw text because the captured page does not explicitly state an ISO currency code or selected billing term.
- Current structural baseline: 180 unique profiles, 697 plans, 559 available, 134 custom quote, 4 unknown-status; 254 available plans lack numeric prices, 16 formula-priced plans, 41 price options, 409 structured limits, and 1 regional pricing record. No profile is marked verified.
- GitHub Actions passed for catalog foundation tests, BENITEZH regression tests, and retained-site regression tests on commit `8b041d1`. A fresh full-catalog live source audit and report persistence are triggered by this checkpoint commit; its results must be checked before accepting the refreshed source-discovery baseline.


## Latest full-catalog audit refresh — 2026-12-13

- Full scan and report persistence passed in GitHub Actions run `49018589006`. All 1,250 catalog records were scanned; 933 homepages and 758 pricing pages were reachable. The scan found 1,415 pricing-like links and 5,431 unverified signals across 668 vendors.
- Updated review queue: 185 profiles, 1,065 unprofiled catalog items, 591 vendor records with candidate signals needing review, 83 reachable pricing pages with no extracted signals, 181 homepage-only records needing a pricing source, 273 records with no reachable source, and 122 records requiring source/claim confirmation.
- The source scan is a discovery/accessibility pass only. It does not verify any of the 5,431 pricing claims or promote a profile.
- Catalog foundation tests, BENITEZH regression tests, and retained-site regression tests all passed on commit `8b041d1`; the audit and dedicated report-branch persistence also passed on commit `eec8975`.


## Batch 028 validation checkpoint — 2026-12-13

- Added official-source draft profiles for Sentry (ID 68), Framer (ID 69), Help Scout (ID 84), IFTTT (ID 148), and SE Ranking (ID 149). All five remain `in_progress`.
- Sentry is recorded as usage-based with a 14-day Business trial and automatic transition to free; Help Scout's free plan and trial CTA are distinguished; Framer's yearly billing selector and limits are captured; IFTTT uses the classic ifttt.com plans page rather than the separate ifttt.ai pricing product; SE Ranking's 14-day no-card trial is documented.
- Currency codes remain null for dollar-symbol pricing where the official source does not explicitly state ISO currency. Prices remain source text and are not published as numeric amounts.
- Current structural baseline is 185 unique draft profiles and 715 plan records: 573 available, 138 custom quote, and 4 unknown-status. There are 268 available plans without numeric prices, 16 formula-priced plans, 41 price options, 428 structured limits, and 1 regional pricing record.
- Catalog coverage at the batch 028 checkpoint was 185/1,250 (14.8%); 1,065 catalog IDs remained without a product-specific draft profile at that point. No profile is marked verified.
- Catalog foundation, BENITEZH regression, and retained-site regression workflows passed on commit `cbd8ed7`. A refreshed full-catalog source audit and review-queue persistence are triggered by the batch 029 checkpoint commit; the current saved queue predates batch 029 and must not be presented as current.


## Batch 029 validation checkpoint — 2026-12-13

- Added official-source draft profiles for Otter (ID 176), Fireflies.ai (ID 177), Fathom (ID 178), Genesys Cloud CX (ID 179), and Five9 (ID 180). All five remain `in_progress`.
- Otter and Genesys have explicitly labeled USD pricing and structured numeric plan amounts; Fireflies and Fathom keep dollar-denominated prices as source text because the ISO currency code is not explicit; Five9 remains quote-only because its official pricing page does not publish a numeric list price.
- The current structural baseline is 190 unique profiles and 733 plans: 589 available, 140 custom quote, and 4 unknown-status. There are 277 available plans without numeric prices, 16 formula-priced plans, 45 price options, 435 structured limits, and 1 regional pricing record.
- Catalog coverage is 190/1,250 (15.2%); 1,060 catalog IDs still lack a product-specific draft profile. No profile is marked verified.
- Catalog foundation, BENITEZH regression, and retained-site regression workflows passed on commit `01b83e2`. A fresh full-catalog audit and queue persistence are triggered by this checkpoint commit.

## Batch 030 checkpoint — 2026-12-13

- Added five official-source pricing draft profiles: ManageEngine ServiceDesk Plus (ID 191), NinjaOne (ID 192), Atera (ID 193), Microsoft Teams (ID 194), and Webex (ID 195). All remain in_progress; none is verified or publishable.
- ManageEngine's Cloud/On-Premises deployment selector and technician/asset-based pricing are kept distinct; NinjaOne remains quote-led with a 14-day trial; Atera's per-technician monthly/annual amounts remain source text because the page does not explicitly identify an ISO currency code; Microsoft Teams and Webex pricing is explicitly US-region context and dollar-symbol values remain unnormalized.
- Updated the pricing audit and review-queue regression baselines from 190 to 195 profiles. Expected structural counts are 748 plans (601 available, 143 custom quote, 4 unknown status), 289 available plans without numeric price, 16 formula-priced plans, 45 price options, 435 structured limits, and 1 regional pricing record. These are expected CI assertions, not a passed CI result.
- Catalog profile coverage is 195/1,250 (15.6%); 1,055 catalog IDs remain without a product-specific draft profile. All draft claims remain unverified.
- GitHub Actions passed on commit e823e75: catalog foundation tests (554/554), BENITEZH regression tests, and retained-site regression tests. A new full-catalog source audit and per-tool evidence review queue refresh are triggered by this source-audit checkpoint commit. Main, Supabase, public catalog data, and production UI remain unchanged.
