# D1.6 official-source reconciliation — selected profiles in IDs 541–640

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 high-signal profiles (141 candidate signals represented) checked against current vendor-owned pricing pages and official help content.

| ID | Product | Current official facts reconciled | Source |
|---:|---|---|---|
| 547 | Zoho Inventory (US) | Free 50 orders/month, 1 user, 1 location; Standard USD 29, Premium USD 79, Plus USD 129, Enterprise USD 249 per organization/month billed annually. 14-day paid-feature trial; card requirement not stated. Add-ons separately priced. | https://www.zoho.com/us/inventory/pricing/ |
| 550 | Zoho Campaigns | At 500 contacts, Standard USD 4/month monthly or USD 3/month annual equivalent; Professional USD 6 monthly or USD 4.50 annual equivalent; 14-day trial, no card. Official pages conflict on Free allowance (500 vs 2,000 contacts; 2,000 vs 6,000 emails/month), so pricing status held at `requires_confirmation`. | https://www.zoho.com/campaigns/pricing.html |
| 571 | Copy.ai | Chat USD 29 monthly or USD 24/month billed annually; Growth USD 1,000/month annual; Expansion USD 2,000/month annual; Scale USD 3,000/month annual; Enterprise custom. Agency Launch/Studio/Partner are separate pricing family. Dollar code not explicit, so numeric currency fields remain null. | https://www.copy.ai/prices |
| 574 | Writesonic | Current platform is AI search visibility/GEO/AEO, not the retired AI-writing plans. Essentials USD 79 annual-monthly equivalent/$99 monthly; Pro USD 199/$249; Scale USD 399/$499; Enterprise custom. Separate agency Launch/Studio/Partner plans. | https://writesonic.com/pricing |
| 583 | Frase | Starter USD 55/month annual/$69 monthly; Professional USD 127/$159; Scale USD 359/$449; Enterprise custom. 7-day no-card trial; annual billing saves 20%. | https://www.frase.io/pricing |
| 585 | NeuronWriter | Bronze USD 23/month or USD 230/year; Silver USD 45/$450; Gold USD 69/$690; Platinum USD 93/$930; Diamond USD 117/$1,170. 7-day free trial on Gold terms, no card; annual billing gives two months free. | https://neuronwriter.com/pricing/ |
| 602 | Nimble | USD 29.90/seat/month billed annually or USD 35.90 monthly; 25K contacts and 2 GB storage per member. 14-day trial, no card, up to 5 licenses. Email marketing is separate USD 15/month company-wide add-on. | https://www.nimble.com/pricing/ |
| 608 | Bigin by Zoho | Free one user/500 records; Express USD 7 annual-equivalent/$9 monthly; Premier USD 12/$15; Bigin 360 USD 18/$21. 15-day trial, no card; after trial account downgrades to Free. | https://www.bigin.com/pricing.html |
| 609 | Nutshell | Foundation USD 13 annual/$19 monthly; Growth USD 25/$32; Pro USD 42/$49; Business USD 59/$67; Enterprise USD 79/$89 per user/month. AI outcomes/month 10/20/40/100/150; 14-day no-card trial. | https://www.nutshell.com/pricing |
| 615 | Vtiger | One Pilot free forever (up to 10 users, 3K records); One Growth USD 12 Standard user; Professional USD 30 Standard / USD 20 Single App; Enterprise USD 42/30; One AI USD 50/38. Free trial, no card; duration not stated. | https://www.vtiger.com/pricing/ |

## Scope accounting

- Profiles updated: 10/100 in IDs 541–640.
- Candidate claim signals represented: 141.
- Vtiger Standard and Single App prices were structured separately; no role rates were conflated.
- Zoho Campaigns was held at `requires_confirmation` due contradictory Free-plan limits on Zoho-owned pages.
- All profiles remain `in_progress`; no independent reviewer was recorded.

## Validation

Automated validation passed on profile-data commit `73114552b1967605503d0e97523335ac68ede40f`:
- Catalog foundation: run `52000528893` passed.
- BENITEZH regression (push): run `52000528948` passed.
- Zevara source regression (push): run `52000528878` passed.
- BENITEZH regression (PR): run `52000533314` passed.

Test baseline changes reflect +7 price options and four Vtiger available plan prices; no test assertions were removed or weakened. Vercel Preview remains READY on older commit `4fb570474c343893144a4290cd21a8f86490a9cd`; no Preview deployment was returned for `73114552...`. Production/Main unchanged.
