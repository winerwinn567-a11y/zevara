# D1.6 official-source reconciliation — IDs 711–720 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing ambient clinical AI and field-service management profiles. Current official vendor pricing/product pages rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 711–715 already existed in `pricing-2026-12-official-source-706-715-001.json`.
- IDs 716–720 already existed in `pricing-2026-12-official-source-716-725-001.json`.
- IDs 711–713 already had current official-source evidence dated 2026-12-30; no duplicate evidence was added for them.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 711 | Abridge | [Official site](https://www.abridge.com/) positions an enterprise clinical AI platform for health systems, payers and life-sciences organizations and routes prospects to Contact Us; no public rate card or standard trial. | Retain custom quote; current official evidence already dated 30-Dec. |
| 712 | Suki | [Official site](https://www.suki.ai/) remains sales/demo-led for its clinical assistant; no numeric price, permanent free plan or self-serve trial is published. | Retain custom quote; third-party price estimates excluded. |
| 713 | ServiceTitan | [Official pricing](https://www.servicetitan.com/pricing-page-1) lists Starter, Essentials and The Works on per-technician pricing, each with Request Pricing; no public numeric rate or trial. | Retain per-technician quote model; current official evidence already dated 30-Dec. |
| 714 | Jobber | [Official pricing](https://www.getjobber.com/pricing/) confirms standard USD annual-prepaid rates: Core $29, Connect $99, Grow $149, Plus $399/month equivalent; 14-day Plus trial, no card. New-customer offer through Dec 31, 2026 reduces Core to $22, Connect to $75 and Grow to $112/month for the first 12 months, then standard renewal. | Reconfirmed standard and expiring promotional rates; trial details structured. |
| 715 | Housecall Pro | [Official pricing](https://www.housecallpro.com/pricing/) confirms Basic USD $59 annual-billed/$79 monthly; Essentials $149/$189; MAX $299/$329; additional MAX users $35/month. 14-day trial, no card. | Reconfirmed all prices, user counts and no-card trial. |
| 716 | FieldEdge | [Official pricing](https://fieldedge.com/pricing/) keeps Select, Premier and Elite quote-based by technician/team size and add-ons. Official FAQ explicitly says there is no free trial; a free demo is available. | Changed freeTrial to no; do not confuse demo with trial. |
| 717 | ServiceM8 | [Official US pricing](https://www.servicem8.com/us/pricing) explicitly lists USD: Free $0 (1 user/30 jobs), Starter $29 (50 jobs), Growing $79 (150), Premium $149 (500), Premium Plus $349 (1,500+); paid plans allow unlimited users. 14-day trial, no card. | Reconfirmed USD price ladder, job caps and no-card trial. |
| 718 | Workiz | [Official pricing](https://www.workiz.com/pricing-plans/) keeps Standard, Pro and Ultimate quote-based on annual contracts; 7-day free trial, no card. Workiz Phone and Genius Answering may incur separate usage charges. | Corrected trial duration to 7 days and preserved quote-only base pricing. |
| 719 | FieldPulse | [Official pricing](https://www.fieldpulse.com/pricing) states pricing is seat-based and customized to team/workflow needs; optional premium products are separate. A free demo is available; no free software trial is confirmed. | Retain custom quote and unknown trial; demo is not a trial. |
| 720 | Service Fusion | [Official pricing](https://www.servicefusion.com/pricing) monthly selector lists Starter $225, Plus $350 and Pro $575; unlimited users and month-to-month contracts. The same page shows conflicting annual amounts ($192/$298/$489 versus $220/$339/$552) and another monthly display ($259/$399/$649). A free demo is offered; no trial stated. | Set requires_confirmation; keep standard monthly rates in text and do not normalize conflicting annual amounts. |

## Batch disposition
- IDs 711–720: 10/10 existing records reconciled; no duplicate records created.
- IDs 711–713 already had current evidence; IDs 714–720 received updated official evidence in the two existing JSON batch files.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 721–730 against the existing 716–725 and 726–735 batch manifests and prior reports before another source pass. Do not recreate IDs 721–725 already present in the 716–725 batch.
