# D1.6 official pricing recheck — catalog IDs 271–280

Date: 2026-12-30  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Scope: ten existing profiles checked against official vendor pricing/product sources. This is not final independent reviewer sign-off.

## Existing record reconciliation

- IDs 271–275 already existed in `pricing-2026-12-official-source-045.json`.
- IDs 276–280 already existed in `pricing-2026-12-official-source-046.json`.
- All ten IDs were found exactly once in the checked manifests. No new profile records were created.

## Current official-source findings

| ID | Vendor | Rechecked facts | Disposition |
|---:|---|---|---|
| 271 | MyCase | Basic $50/user/month annual or $60 monthly; Pro $100/$120; Advanced $130/$150. 10-day full-access trial, no card. MyCase Accounting is a separate $39/user/month add-on on Pro/Advanced. | Added current pricing/trial evidence; no free plan claimed. |
| 272 | PracticePanther | Solo $49, Essential $69, Business $89, Business Pro $114 per user/month. Annual prepayment saves $120/user/year ($39/$59/$79/$104 monthly equivalents). 7-day no-card trial; after trial solo practitioners can remain on a limited free-for-life plan for 3 clients/matters. | Added current pricing and free-solo evidence; corrected freePlan from no to limited. |
| 273 | Vanta | Current page asks for a free demo and personalized quote; no numeric price. Essentials, Plus, Professional and Enterprise remain the published tier names. | Added current evidence; no numeric price inferred. |
| 274 | Drata | Foundation, Advanced and Enterprise; Foundation includes up to 50 FTEs and one pre-mapped framework. Advanced adds custom connections/tests; Enterprise adds advanced risk and compliance capabilities. No public price. | Added current plan evidence; no numeric price inferred. |
| 275 | Secureframe | Fundamentals displays starting at $7,500/year; Complete and Defense require quotes. Dollar symbol is shown but ISO currency is not explicit. | Added current evidence; numeric price/currency fields remain null pending currency confirmation. |
| 276 | Wiz | Direct pricing remains custom. AWS Marketplace reference: Essential $24,000/12 months for 100 cloud workloads; Advanced $38,000/12 months for 100 workloads; Sensor $28,000/100 sensors; Code $58,500/100 licenses; Defend $18,000/300GB/month logs. AWS infrastructure costs may apply; marketplace marks a free trial with no duration. | Added current direct and marketplace evidence plus add-on reference plans; marketplace rates are not treated as universal direct pricing. |
| 277 | CrowdStrike | Falcon Go $7.99/device/month or $59.99/year; Pro $14.99/month or $99.99/year; Enterprise $19.99/month or $184.99/year; Complete custom. 15-day no-card trial includes Prevent, Device Control and Mobile; this is not a permanent free tier. | Added current pricing/trial evidence; corrected old note that could imply a permanent Falcon Free plan. |
| 278 | Hootsuite | Essentials $69/month equivalent (one seat), Standard $99/user/month, Professional $199, Advanced $399, all annual billing; Enterprise custom. 14-day trial; daily post limits 10–20 and no bulk scheduling during trial. | Added current pricing evidence and linked no-free-plan status to the current paid-tier page. |
| 279 | Sprout Social | Current tiers Standard $199/seat/month, Professional $299, Advanced $399, annual billing; Enterprise custom. 30-day no-card trial. Essentials $79 annual equivalent/$99 monthly is no longer listed and is retained as legacy. | Added current pricing/trial evidence; marked Essentials as legacy and updated starting price to $199. |
| 280 | Later | Starter $18.75/month equivalent, Growth $37.50, Scale $82.50, billed yearly. Starter 1 Social Set/8 profiles/1 user/30 posts per profile; Growth 2 sets/16 profiles/2 users/180 posts; Scale 6 sets/48 profiles/4 users/unlimited posts. 14-day trial; prior-trial/paid accounts are ineligible. | Added current pricing/help evidence. Old Later Social Free entry is marked legacy/limited and free-plan status left unknown; Later Creator free sign-up is a separate product. |

## Official source URLs

- MyCase: https://www.mycase.com/pricing/
- PracticePanther pricing: https://www.practicepanther.com/pricing/
- PracticePanther free solo: https://support.practicepanther.com/en/articles/479931-free-subscription-for-one-user
- Vanta: https://www.vanta.com/pricing
- Drata: https://drata.com/plans
- Secureframe: https://secureframe.com/pricing
- Wiz direct pricing: https://www.wiz.io/pricing
- Wiz AWS Marketplace: https://aws.amazon.com/marketplace/pp/prodview-ibgbkrqusncsm
- CrowdStrike: https://www.crowdstrike.com/en-us/pricing/
- CrowdStrike trial: https://www.crowdstrike.com/en-us/products/trials/try-falcon/
- Hootsuite: https://www.hootsuite.com/plans
- Sprout Social: https://sproutsocial.com/pricing/
- Later: https://later.com/pricing/
- Later plan help: https://help.later.com/en/articles/14681473

## Files changed

- `pricing-2026-12-official-source-045.json` — IDs 271–275.
- `pricing-2026-12-official-source-046.json` — IDs 276–280.
- This audit report.

## Acceptance and remaining work

Scoped structural validation found all ten IDs exactly once, with no broken evidence references or current pricing URL/date mismatches. All ten profiles remain `in_progress`; no claim was promoted to verified.

Next: exact-head CI for the data/report commits. Do not merge PR #208 or deploy Production based on this batch alone.
