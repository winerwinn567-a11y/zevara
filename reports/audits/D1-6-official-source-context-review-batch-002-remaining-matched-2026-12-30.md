# D1.6 official-source context review — batch 002 (remaining matched cohort)

Date: 2026-12-30
Branch: `work/d1-6-missing-profiles-160-170-20261219`
Scope: Review the remaining 15 entries in the existing `independent_review_profile_evidence` queue. Filevine (ID 738) was already reconciled and context-reviewed earlier on 2026-12-30; its existing capture and review are reused, not repeated.

## Results

### Current official pages support the queued signal context

| Catalog ID | Product | Signal-level finding |
|---:|---|---|
| 312 | Qdrant | Current official page confirms Free Tier is free forever with 1 GB RAM and 4 GB disk; Standard is usage-based; Premium requires minimum spend. No numeric Standard rate is published. |
| 683 | Coursera for Business | Current page confirms Team is for up to 499 users, pricing is per user/year (amount is dynamically loaded in the page response), and Enterprise is for 500+ users with Contact Sales. The annual contract condition is also stated for some enterprise services. |
| 690 | DrChrono | Current official pricing page shows Request A Quote and describes the Foundation platform; no fixed public subscription price is exposed in the page response. |
| 724 | Procore | Current US page confirms annual contracts, an upfront annual fee based on selected products and Annual Construction Volume, and a custom quote process. |
| 740 | Lawmatics | Current page confirms Essential includes 500 contacts, Premium includes 10,000 contacts, and plans are tailored/custom-quoted. Enterprise explicitly uses Contact sales. |
| 892 | Athos Commerce | Current FAQ confirms Onsite Discovery and Offsite Discovery can be standalone annual plans; the vendor offers tailored quotes rather than a universal public list price. |
| 909 | Podium | Current page explicitly offers a custom quote selected by industry; no numeric plan price is exposed. |
| 916 | LivePerson | Current pricing page exposes Request a quote / Request for Proposal and Bronze, Silver and Gold tiers, without public numeric prices in the page response. |
| 939 | EventMobi | Current page confirms buyers can pay per event or subscribe to an annual package; it advertises an annual bundle subscription and a detailed price book. |
| 965 | Auvik | Current FAQ confirms a 14-day free trial including Basic and Core features; no credit card is required. |
| 1231 | CSS Design Awards | Current official submission page confirms a $50 USD site-submission fee for Solo, Studio and Agency categories. This is a one-time submission fee, not a recurring software subscription. |

### Reused prior work / held claims

| Catalog ID | Product | Result |
|---:|---|---|
| 738 | Filevine | Reused the existing 2026-12-29 official capture and the 2026-12-30 Filevine context/evidence-reference review. Current pricing FAQ confirms the free trial is for LOIS Explore only and explicitly excludes Filevine Case Management. No recapture was performed. |
| 749 | Everlaw | Current pricing page says to get a quote for the team and lists unlimited users, but the current readable page does not expose an annual billing term. Keep the queue's annual signal unconfirmed until an official source states the billing cadence. |
| 881 | Junip | Current Shopify App Store listing confirms a Free plan and a free trial, but it localizes prices to IDR estimates for the viewer's location and says billing uses the store's billing currency/exchange rate. The historical USD $29/$79/$299 amounts cannot be reasserted as current US list prices from this localized response; keep those numeric claims held pending a canonical USD source. |
| 1188 | Principle | Official pricing page currently displays $129 per computer and $99 per-computer renewal, but the available page capture is old (web crawl dated five months ago). Preserve the figures as historical evidence only until currentness is reconfirmed. |

## Coverage and integrity

- 15 remaining queue entries were reconciled; Filevine was reused from its existing review, not repeated.
- 11 products have current-page support for their queued signal context.
- 3 remain held for currentness, billing-cadence or regional-currency confirmation (Everlaw, Junip, Principle).
- One product-specific boundary was preserved: Filevine's free offer is LOIS Explore, not Filevine Case Management.
- CSS Design Awards' $50 amount is a one-time submission fee and must not be modelled as a monthly or annual subscription.
- No profile JSON was changed.
- No `reviewState` or `verified` field was changed; claims remain unverified pending the formal review/acceptance gate.
- No new Firecrawl credits, paid services, upgrades or purchases were used.

## Matched-cohort checkpoint

The two context-review reports now cover all 35 profiles in the persisted matched-evidence review queue (batch 001: 20 entries; batch 002: 15 entries). This closes the source-context pass for that queue cohort only. It does **not** mean 35 profiles are independently verified, and it does not close the broader D1.6 queue.

## Next actions

1. Refresh the full-catalog audit and review queue after the outstanding pricing QA corrections; the current persisted queue predates those fixes.
2. Reconcile the 702-profile unmatched-signal bucket, the 165 source-conflict/confirmation cases, the 115 reachable pricing pages with no extracted signals, the 78 homepage-only cases and the 155 no-reachable-source cases from the refreshed queue.
3. Keep unsupported region, price, trial, renewal and billing-cadence details unknown. Do not infer USD from a localized marketplace page.
4. Keep PR #208 Draft; no Main merge or Production deployment until evidence review, schema checks, regression CI and release QA are clear.

## Official pages checked

- Qdrant: https://qdrant.tech/pricing/
- Coursera for Business: https://www.coursera.org/business/compare-plans
- DrChrono: https://www.drchrono.com/pricing/
- Procore: https://www.procore.com/pricing
- Filevine: https://www.filevine.com/pricing/ (existing capture/review reused)
- Lawmatics: https://www.lawmatics.com/pricing
- Everlaw: https://www.everlaw.com/pricing/
- Junip: https://apps.shopify.com/junip
- Athos Commerce: https://athoscommerce.com/pricing/
- Podium: https://www.podium.com/getpricing
- LivePerson: https://www.liveperson.com/pricing/
- EventMobi: https://www.eventmobi.com/pricing/
- Auvik: https://www.auvik.com/pricing/
- Principle: https://www.principleformac.com/pricing.html
- CSS Design Awards: https://www.cssdesignawards.com/submit
