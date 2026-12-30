# D1.6 official pricing source review — catalog IDs 211–219
Date: 2026-12-31
Branch: work/d1-6-missing-profiles-160-170-20261219
Base context: created on the existing PR #208 work branch as a supplementary source-review note. This file is not a profile batch and does not supersede the Notion execution tracker.

## Reconciliation correction — do not treat this as a new batch
A narrow inspection of batch files 034 and 035 showed that their `scope` text overstates the records actually embedded in those two JSON files. That observation alone was not a global search and did not prove IDs 213–217 were missing from the repository.

The authoritative D1.6 Notion tracker was then fetched. It records that Chili Piper (ID 213) was already refreshed in live source review batch 002 on 29 December 2026. Therefore this report must not be used to repeat ID 213 work or to claim it was missing. The repository-wide manifest reconciliation for IDs 214–217 has not yet been completed. ID 220 (Drip) is already present in `email-marketing-002.json` and remains excluded from duplication.

The findings below are supplementary official-source notes only. Do not copy them into profiles or mark any ID complete until the current 911–920 execution queue and all existing manifests have been reconciled against `features/catalog.json`.

## Official source findings

| ID | Vendor | Official source | Findings | Unresolved / safe handling |
|---:|---|---|---|---|
| 211 | 6sense | https://6sense.com/pricing/ | Pricing is customized to the buyer's GTM journey; quote required. Product entry points include Revenue Marketing, Sales Intelligence and 6sense Intelligence. | No public numeric amount, currency, billing interval, seat minimum, free plan or trial duration established. Keep custom quote; do not invent amounts. |
| 212 | Demandbase | https://www.demandbase.com/pricing/ | Official page says Sales & Marketing pricing has a platform fee plus a flat per-user fee. Advertising and Data solutions may be purchased as starting points / standalone data solutions. | No public numeric platform fee or per-user amount, contract minimum, billing cadence, free plan or trial duration. Do not infer one blended per-seat price. |
| 213 | Chili Piper | https://www.chilipiper.com/pricing | Growth starts at $1,250/month ($15,000/year), includes 15 seats and 45,000 AI credits/year; additional seats $45/seat/month. Scale starts $3,500/month ($42,000/year), includes 30 seats and 150,000 AI credits/year; additional seats $50/seat/month. Enterprise for 250+ seats is quote/volume priced. ChiliCal standalone is $12/user/month with 200-seat minimum. Official page says all plans are billed annually; no monthly billing. | Preserve distinction between displayed monthly equivalent and annual contract billing. Do not treat displayed monthly amount as monthly-cancellable billing. Confirm whether currency code is explicit in the page locale before populating ISO currency. Additional AI credit bundle price not public. |
| 214 | Highspot | https://www.highspot.com/pricing/ | Official page describes package tiers/capability bundles and directs buyers to Contact Sales for the top-tier package. | Public numeric prices, currency, billing interval, seat minimum, free plan and trial not established in captured official content. Keep quote-only / requires confirmation; do not infer tier amounts. |
| 215 | Seismic | https://www.seismic.com/pricing/ | Official pricing page lists Essential, Advanced and Ultimate capability tiers, plus optional add-ons such as Enablement Strategy, Programs & Advanced Learning, Advanced Data Tools & BI Access, and Meeting Intelligence in Programs. | Captured page does not expose numeric price, billing cadence, seat basis, free plan or trial. Do not assume every add-on is included in tier price. |
| 216 | Showpad | https://www.showpad.com/pricing | Official page lists Professional, Advanced and Expert packages, all Request a Quote. FAQ states packages are licensed per user and customizable; additional license types exist for adjacent teams. | No numeric per-user rate, billing interval, minimum quantity, free plan or trial established. Per-user licensing is not equivalent to public per-seat price. |
| 217 | Braze | https://www.braze.com/pricing | Official page lists Braze Go, Select and Pro platform editions. Pricing scales with Monthly Active Users (MAU); Action Credits are shared across channels and certain BrazeAI products. Page says no free plan; trials/startup programs/tailored entry plans may be available by discussion. | No public numeric price or standard trial duration. Preserve MAU and Action Credits as separate usage dimensions; do not infer a free trial from “Try Braze for free” CTA. |
| 218 | Iterable | https://iterable.com/request-a-demo/ and https://iterable.com/marketing-automation/ | Official sales/product information describes tailored pricing based on audience size, channels used and required features; demo/quote required. | No public numeric price, named self-serve plan, free plan or trial established in captured sources. Do not infer seat-only or MAU-only billing. |
| 219 | Customer.io | https://customer.io/pricing | Flex is free to start/pay-as-you-go, with 250 active profiles and 250 stored profiles included; unlimited seats. Email is $0.55/1,000 sends, webhooks $0.55/1,000 calls, SMS at carrier rates; active profiles beyond included quantity are priced per profile. Premium starts at $1,000/month billed yearly, with custom profile/email volume; 14-day trial. Enterprise is custom. | Keep Flex metered components distinct from Premium annual contract. Trial applies to Premium; do not label Flex as a free trial. Premium price is monthly equivalent billed yearly. |

## Decision / status
- This is supplementary source research only, not a completed profile batch.
- No profile JSON was changed, no pricing claim was promoted to verified, and no reviewState was changed.
- ID 213 was already refreshed in batch 002 per the authoritative Notion tracker; do not repeat it.
- IDs 214–217 have not been globally reconciled in this report and must not be labelled missing until all manifests and `features/catalog.json` are checked.
- Do not redirect work to IDs 211–220: the latest Notion execution tracker says the next D1.6 cohort is 911–920 after completed 811–910. This supplementary note does not change that queue.
- ID 220 remains excluded because its record already exists.
- Currency codes must be recorded only where the official page explicitly establishes them. "$" alone is not sufficient evidence of ISO currency.
- No merge to Main and no Production deployment is authorized by this report.

## Sources
All sources above are vendor-owned pricing or sales pages, checked 2026-12-31:
- 6sense: https://6sense.com/pricing/
- Demandbase: https://www.demandbase.com/pricing/
- Chili Piper: https://www.chilipiper.com/pricing
- Highspot: https://www.highspot.com/pricing/
- Seismic: https://www.seismic.com/pricing/
- Showpad: https://www.showpad.com/pricing
- Braze: https://www.braze.com/pricing
- Iterable: https://iterable.com/request-a-demo/ ; https://iterable.com/marketing-automation/
- Customer.io: https://customer.io/pricing
