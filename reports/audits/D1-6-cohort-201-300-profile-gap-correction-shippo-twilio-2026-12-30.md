# D1.6 cohort 201–300 — structured profile gap correction (2026-12-30)

## Scope
This addendum follows the earlier cohort 201–300 context review and source-discovery reports. It records only new structured-profile actions and the current status of the Twilio Segment overage discrepancy. It does not repeat the 100-profile queue inventory.

## 1. Shippo (catalog ID 294) — duplicate profile reconciled into canonical batch

A later recursive-tree and exact-record check found that catalog ID 294 **already existed** in `reports/enrichment-batches/D1-6-pricing-profiles-101-120.json`. The earlier assumption in the initial gap note that this file contained no Shippo record was incorrect. A temporary standalone file `reports/enrichment-batches/shippo-pricing-001.json` was created from that incorrect assumption and caused the CI duplicate-profile failure.

Correction completed:
- Merged the newer, more complete official-source profile into the existing canonical record in `D1-6-pricing-profiles-101-120.json`.
- Removed the redundant `shippo-pricing-001.json` file.
- Added a structured usage-price formula for the higher-volume Pro tiers to avoid a misleading null-price available plan.
- Kept the canonical profile `reviewState: in_progress`; no claim is independently verified.

Current official-source reconciliation:
- Starter: permanently free up to 30 labels per 30-day subscription cycle.
- Pro entry tier: USD 19/month for 31–200 labels, up to 5 login users.
- Annual option: USD 205 prepaid for the year (10% discount), approximately USD 17.08/month effective; pricing page rounds this to USD 17/month. USD 17 is not the month-to-month subscription fee.
- Higher monthly Pro tiers: USD 29 (201–500), USD 54 (501–1,000), USD 79 (1,001–2,500), USD 139 (2,501–5,000), USD 199 (5,001–10,000). 10,001+ requires a quote.
- Pro has a 30-day free trial; Starter is a separate permanent free plan.
- Billing/label-volume periods reset every 30 days, not necessarily on the first day of a calendar month.
- Starter own-carrier labels are USD 0.05 each; over 10,000 labels/month is USD 0.08/label. Non-label API calls are billed separately.
- Card requirement for the trial is unknown.

Official sources:
- https://goshippo.com/pricing
- https://support.goshippo.com/hc/en-us/articles/360003855652-Shippo-Subscription-Plan-Overview
- https://goshippo.com/shipping/shipping-label-pricing

## 2. Twilio Segment (catalog ID 227) — overage note refined, conflict remains
Updated existing record in `reports/enrichment-batches/pricing-2026-12-official-source-036.json` (commit `c09c0766312c9f52c7ccbea7a1e6975c468175ba`).

The current official pricing page's detailed usage table and Twilio Help Center both show tiered MTU overage:
- USD 12 per 1,000 MTUs for 10,001–25,000;
- USD 11 per 1,000 MTUs for 25,001–100,000;
- USD 10 per 1,000 MTUs above 100,000.

However, the same pricing page FAQ still describes a flat USD 10 per 1,000 visitors above 10,000. The page also uses both “visitors” and “Monthly Tracked Users (MTUs)” and defines MTUs separately. Therefore the profile remains `status: requires_confirmation`; no price claim was marked verified and no conflicting basis was silently removed.

Official sources:
- https://www.twilio.com/en-us/products/connections/pricing
- https://help.twilio.com/articles/52687910022299

## 3. CloudTalk (catalog ID 201) — no duplicate work
The existing structured profile in `reports/enrichment-batches/pricing-2026-12-official-source-032.json` already includes a 2026-12-30 official-source evidence record, EUR plan prices, separate AI/calling charges, trial conditions and US/Canada surcharge context. It remains `in_progress`. No additional CloudTalk write was made.

## 4. QA and release gate
- These are internal review artifacts only.
- No public catalog/Main update or Production deployment.
- No claim in these records is marked independently verified.
- The exact PR head must be re-read after all commits; earlier workflow results do not validate a later head.
- Keep PR #208 Draft until profile contract validation, catalog/engine tests, independent claim review and mobile/desktop QA pass.
