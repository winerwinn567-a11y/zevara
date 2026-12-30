# D1.6 official pricing source review — catalog IDs 211–219
Date: 2026-12-31
Branch: work/d1-6-missing-profiles-160-170-20261219
Base context: PR #208 head 028b90de70f084568bdaf43381a586982a5ab116 (review artifact only).

## Reconciliation outcome
The existing batch files do not contain all records named in their scope:
- `pricing-2026-12-official-source-034.json` scope names IDs 211–215, but records only IDs 211 (6sense) and 212 (Demandbase).
- `pricing-2026-12-official-source-035.json` scope names IDs 216–219, but records only IDs 218 (Iterable) and 219 (Customer.io).
- ID 220 (Drip) already exists in `email-marketing-002.json`; do not duplicate it.
This report fills the evidence-research gap for IDs 213–217, but does not create or alter canonical profile JSON.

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
- This is independent source research, not a completed profile batch.
- No profile JSON was changed, no pricing claim was promoted to verified, and no reviewState was changed.
- IDs 213–217 are confirmed as absent from the two declared batch record arrays at this branch head; create their missing profile records only after matching each catalog ID/name against the canonical catalog and running the profile schema validator.
- IDs 211, 212, 218 and 219 remain in_progress and need field-level reconciliation against their existing JSON records. ID 220 remains excluded because its record already exists.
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
