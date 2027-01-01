# D1.6 official pricing recheck — catalog IDs 211–219

Date: 2026-12-30  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Scope: nine existing profile records; official vendor pricing pages only. This is an evidence refresh, not final independent reviewer sign-off.

## Reconciliation and duplicate control

- IDs 211–212 were already present in `pricing-2026-12-official-source-034.json`.
- IDs 213–217 were already present in `D1-6-pricing-profiles-121-140.json`; they were not missing profiles and were not recreated.
- IDs 218–219 were already present in `pricing-2026-12-official-source-035.json`.
- ID 220 (Drip) already exists in `email-marketing-002.json`; it was excluded and not edited.
- All nine profiles remain `in_progress`. No claims were promoted to `verified`.

## Current official-source findings

| ID | Vendor | Rechecked facts | Data handling |
|---:|---|---|---|
| 211 | 6sense | Quote-based; Revenue Marketing, Sales Intelligence and 6sense Intelligence are distinct starting solutions. Add-ons include credits, data packs, sandbox, services and advanced security. No public numeric price. | Added 2026-12-30 official evidence; price and currency remain null. |
| 212 | Demandbase | Sales & Marketing pricing uses a platform fee plus a flat per-user fee. Advertising and Data can be starting solutions; no public numeric rates. | Existing same-day evidence retained; no duplicate record added. |
| 213 | Chili Piper | Growth: $1,250/month equivalent / $15,000/year, 15 seats and 45,000 AI credits/year; Scale: $3,500/month equivalent / $42,000/year, 30 seats and 150,000 credits/year. Platform plans are annual-only. ChiliCal standalone is $12/user/month. | Added 2026-12-30 evidence; preserved annual contract basis. Removed the unsupported 200-seat minimum from the current ChiliCal plan record because the current page does not state it. |
| 214 | Highspot | Current packages: Good (Equip and engage), Better (Train and practice), Best (Coach and reinforce). All are contact-sales; no public numeric price or billing cadence. | Added current evidence; removed unsupported USD currency assumption. |
| 215 | Seismic | Current packages: Essential, Advanced and Ultimate. Capability tiers are described, but no public numeric prices or billing cadence. | Added current evidence; removed unsupported USD currency assumption. |
| 216 | Showpad | Current packages: Professional, Advanced and Expert. Licensing is per user and packages are customizable; all require a quote, with no public numeric rate. | Corrected the profile to reflect all three currently named packages and per-user custom pricing; removed unsupported USD currency assumption. |
| 217 | Braze | Editions: Go, Select, Pro and Enterprise. Pricing depends on edition, Monthly Active Users, profiles, Action Credits and services. No public numeric price and no free plan. Separate official trial page confirms a 14-day trial with no credit card required. | Added Enterprise package, exact 14-day/no-card trial evidence and trialDetails; removed unsupported USD currency assumption. |
| 218 | Iterable | Pricing is tailored to audience size, channels and required features; buyer must request a demo/quote. No public numeric price. | Added 2026-12-30 official evidence; free-plan/trial remain unknown. |
| 219 | Customer.io | Flex is free to start/pay-as-you-go: 250 active profiles, 250 stored profiles, 50 segments, 2 workspaces, 100k LLM credits, 100k AI Agent credits, unlimited seats/push/in-app/Slack. Email $0.55/1,000 sends; webhooks $0.55/1,000 calls; active profiles above 250 $0.02/profile; stored-profile packs from $30/month. Premium starts $1,000/month billed yearly and offers a 14-day trial; Enterprise is custom. | Refreshed usage limits, current Flex/Premium terms and trialDetails; preserved separate usage meters and did not infer a per-seat price. |

## Official source URLs

- 6sense: https://6sense.com/pricing
- Demandbase: https://www.demandbase.com/pricing/
- Chili Piper: https://www.chilipiper.com/pricing
- Highspot: https://www.highspot.com/pricing/
- Seismic: https://www.seismic.com/pricing/
- Showpad: https://www.showpad.com/pricing
- Braze pricing: https://www.braze.com/pricing
- Braze trial: https://www.braze.com/free-trial
- Iterable: https://iterable.com/marketing-automation/
- Customer.io: https://customer.io/pricing/

## Files changed

- `reports/enrichment-batches/D1-6-pricing-profiles-121-140.json` — refreshed IDs 213–217.
- `reports/enrichment-batches/pricing-2026-12-official-source-034.json` — refreshed ID 211; ID 212 already had 2026-12-30 evidence.
- `reports/enrichment-batches/pricing-2026-12-official-source-035.json` — refreshed IDs 218–219; Drip 220 untouched.
- This audit report.

## Acceptance and remaining work

This batch confirms current official pricing-page statements, not independent claim verification or hands-on product testing. All nine profile review states remain `in_progress`; reviewer fields remain unset; no profile is marked complete. Currency, price, contract duration, trial scope or eligibility remain unknown wherever the official source does not explicitly publish them.

Next: run the profile schema/structural validator and exact-head CI; then continue with the next non-overlapping queue segment. Do not merge PR #208 or deploy Production based on this batch alone.
