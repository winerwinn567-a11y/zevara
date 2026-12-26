# D1.6 official-source reconciliation — selected profiles in IDs 241–340

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 high-signal profiles (151 candidate signals) checked against current vendor-owned pricing pages. This is not independent review of every signal in the 100-ID block.

| ID | Product | Current official facts reconciled | Source |
|---:|---|---|---|
| 250 | Teachable | Starter USD 39 monthly / USD 29 annual equivalent; Builder USD 89 / USD 69; Growth USD 189 / USD 139. 5/10/50 products; Starter 7.5% transaction fee, Builder/Growth 0%; 7-day trial and 30-day guarantee. Monthly and annual options added. Card requirement remains unknown. | https://www.teachable.com/pricing |
| 255 | Zoho Books (US) | Free USD 0 up to USD 50K annual revenue; Standard USD 20/$15 annual, Professional USD 50/$40, Premium USD 70/$60, Elite USD 150/$120, Ultimate USD 275/$240 per org/month. 14-day paid-plan trial; card requirement unknown. | https://www.zoho.com/us/books/pricing/ |
| 279 | Sprout Social | Essentials USD 79/seat/month annual or USD 99 monthly; Standard USD 199, Professional USD 299, Advanced USD 399 annual. All four self-serve tiers include 100 Trellis AI credits/seat/month. Trellis Plus is a separate add-on (USD 28 annual equivalent / USD 35 monthly). 30-day trial, no card. | https://sproutsocial.com/pricing/ |
| 301 | Cloudflare Workers | Free 100K requests/day and 10 ms CPU/invocation; Paid USD 5/month account minimum, 10M requests and 30M CPU ms/month included, then USD 0.30/million requests and USD 0.02/million CPU ms. Workers-only scope retained. | https://developers.cloudflare.com/workers/platform/pricing/ |
| 304 | Fly.io | Free USD 0 with USD 5 monthly usage credit (monthly credit requires card; USD 1 welcome credit can start without card); Developer USD 0 plus usage/no minimum; Team USD 250/month includes USD 150 usage; Enterprise custom. | https://fly.io/pricing/ |
| 306 | Netlify | Free USD 0 with 300 credits/month and hard limits; Personal USD 9/month with 1,000 credits; Pro USD 20/month with 3,000 credits; Enterprise custom. Added monthly credit limits. Paid unused credits roll one month; auto-recharge off by default. | https://www.netlify.com/pricing/ |
| 307 | Upsun | No fixed bundled plans: EUR 9/project/month plus metered resources. 15-day trial, no card, monthly credit covers one project fee and one user license. Resource rates and per-second billing retained. | https://upsun.com/pricing/ |
| 311 | Weaviate | Cloud Free USD 0/no card; 100K objects, 1 GB memory, 10 GB disk, 1 collection/3 tenants. Flex USD 45/month minimum pay-as-you-go; Premium prepaid custom. Query Agent is a separate paid service. | https://weaviate.io/pricing |
| 331 | Convex | Split the former combined Business & Enterprise record: Business USD 2,500 monthly minimum for 1–50 developers; Enterprise custom/unlimited developers. Free/Starter USD 0 and Professional USD 25/developer/month retained. Usage prices are region-dependent. | https://www.convex.dev/pricing and https://www.convex.dev/enterprise/pricing |
| 335 | Xano | Free USD 0 (1 workspace, 100K records, 1 GB watermarked image storage, 10 API requests/20 sec); Essential USD 85/month billed annually; Pro USD 224/month billed annually; Custom quote. Paid regions include Indonesia. | https://www.xano.com/pricing/ |

## Scope accounting

- Profiles updated: 10/100 in the 241–340 block.
- Candidate claim signals represented by those profiles: 151.
- Profile review states remain `in_progress`; no independent reviewer was recorded.
- No profile was promoted to `verified`.
- No unsupported regional extrapolation was made; Zoho Books and other explicitly US price displays remain region-scoped.
- The other 90 IDs in 241–340 and the remaining 2,759 candidate signals in this source registry still require claim-level reconciliation.

## Validation notes

Pricing fields, trial notes, usage credits and evidence references were updated in the original profile batch files. Automated validation passed on profile-data commit `170d3fa5d999bd78ceb73ed595e788c9601bb022`:
- Catalog foundation tests: run `51999194472` passed.
- BENITEZH regression (push): run `51999194329` passed.
- Zevara source regression (push): run `51999194421` passed.
- BENITEZH regression (PR): run `51999197449` passed.

Test baselines were adjusted only for measured structural changes: +1 plan (Convex Enterprise), +1 custom-quote plan, +6 price options (Teachable monthly/annual pairs), and +7 limit records (Netlify credits and Sprout Social Trellis credits). No test assertions were removed or weakened. Vercel Preview remains READY on older commit `4fb570474c343893144a4290cd21a8f86490a9cd`; no Preview deployment was returned for `170d3fa5...`. Production/Main unchanged.
