# D1.6 official-source reconciliation — selected profiles in IDs 541–640 (continued)

**Audit date:** 2026-12-27 local / 2026-12-26 UTC evidence date  
**Scope:** 10 profiles (104 candidate signals represented) checked against current vendor-owned pricing pages; one profile held pending regional source confirmation.

| ID | Product | Current official facts reconciled | Source |
|---:|---|---|---|
| 545 | Zoho Projects | Free up to 5 users, 3 projects, 5 GB and 50 workflow actions/month; Premium USD 4 annual/$5 monthly, 5K actions; Enterprise USD 9/$10, 50K actions; Ultimate USD 14/$15, 500K actions. 15-day paid-plan trial, no card. | https://www.zoho.com/projects/zohoprojects-pricing.html |
| 546 | Zoho Sprints | Free 3 users/3 projects/500 MB; Starter 12–100 users/50 projects/20 GB; Elite/Premier/Enterprise unlimited projects with 50/100/250 GB. 15-day Enterprise-feature trial, no card. Starter annual charges 12 months; Elite/Premier charge 10 months. | https://www.zoho.com/sprints/pricing.html |
| 548 | Zoho Creator | Added regional monthly and annual per-user price options for USD, GBP, CAD, AUD and IDR. USD Standard $12/$8 annual, Professional $30/$20, Enterprise $37/$25; UK £10/£6.42, £24/£16, £30/£20; Canada C$15/C$10, C$38/C$25, C$46/C$31.25; Australia A$18.70/A$12.38, A$46.20/A$30.99, A$57.20/A$38.77; Indonesia Rp166,000/Rp110,417, Rp414,000/Rp276,000, Rp511,000/Rp345,000. Free edition one custom app. | https://www.zoho.com/creator/pricing.html |
| 549 | Zoho Analytics | Existing USD price fields retained but held at `requires_confirmation`: canonical pricing URL geo-redirected to Indonesia during current check, so current US/UK/Canada/Australia prices could not be reconfirmed. IDR pricing was not substituted for target regions. | https://www.zoho.com/analytics/pricing.html |
| 552 | Odoo | One App Free $0/unlimited users; Standard USD 24.90 annual-monthly equivalent and $31.10 monthly first 12 months, renewing at $31.10/$38.90; Custom USD 49 annual equivalent and $61.10 monthly first year, renewing at $61/$76.20. Initial-user discounts last 12 months; Odoo.sh/implementation/in-app credits separate. | https://www.odoo.com/pricing?currency=USD |
| 561 | Fishbowl | Essentials USD 229/month, Growth $429, Scale $729, all billed annually; Advanced Warehouse from $595/month and Advanced Manufacturing from $675/month. Corrected Essentials included DTC shipments to 15,000/year (not 25,000); overage prepaid from $0.30 or pay-as-you-go $0.36. | https://fishbowl.ai/pricing |
| 563 | Sortly | Advanced USD 49 monthly or $24/month equivalent annual ($288/year first year); Ultra $149/$74 ($888/year); Premium $299/$149 ($1,788/year); Enterprise custom. 50% annual discount first year for new customers, then 20% annual discount; 14-day trial requires card and auto-starts unless canceled. | https://www.sortly.com/pricing/ |
| 568 | ShipHero | Core starts USD 15,000/year and includes 15,000 DTC shipments/year and 10 store connections; Growth/Enterprise custom. Extra DTC shipments prepaid from $0.30/pay-as-you-go $0.36; wholesale $2.00 prepaid/$2.10 pay-as-you-go; extra store connections from $20/month. | https://www.shiphero.com/pricing |
| 576 | Sudowrite | Hobby & Student USD 19 monthly/$120 annual; Professional $29/$264; Max $100/$900. Monthly credits 300K/1.5M/6M; rollover 0/6/12 months. Free trial with no card; duration not stated. | https://sudowrite.com/pricing |
| 577 | Wordtune | Basic free (10 rewrites/day, 3 summaries/month); Advanced USD 6.99/month billed annually; Unlimited USD 9.99/month billed annually. 3-day trial requires payment info, no charge until trial ends. ISO currency remains unconfirmed due region-specific dollar display. | https://www.wordtune.com/plans |

## Scope accounting

- Profiles updated/held: 10/100 in IDs 541–640.
- Candidate claim signals represented: 104.
- Nine profiles received current official-source corrections; Zoho Analytics was held at `requires_confirmation` pending a region-specific source.
- Zoho Creator now contains 30 regional price options across USD/GBP/CAD/AUD/IDR and monthly/annual billing.
- Sortly now distinguishes monthly list rates from first-year annual promotion and renewal discount.
- ShipHero and Fishbowl shipment allowances were corrected to the current official limits.
- All profiles remain `in_progress`; no independent reviewer was recorded.

## Validation

Automated validation passed on profile-data commit `76688169022f4c6540dd763fcbdb80f9b4a9db43`:
- Catalog foundation: run `52000847465` passed.
- BENITEZH regression: run `52000847483` passed.
- Zevara source regression: run `52000847488` passed.

Test baselines reflect +36 price options (30 Zoho Creator regional options, 6 Sortly billing options) and +7 usage-limit records (Zoho Projects workflow actions, Fishbowl shipments, ShipHero shipments/store connections). No test assertions were removed or weakened. Vercel Preview is READY on older commit `34f8ea6a6438f51314d27adcf0b7be0ece040739`; no Preview deployment was returned for `76688169...`. Production/Main unchanged.
