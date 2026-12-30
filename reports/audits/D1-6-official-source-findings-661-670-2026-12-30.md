# D1.6 official-source reconciliation — IDs 661–670 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing property-management, salon operations and education profiles. Current official vendor pricing/product pages and official help sources rechecked; four existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 661–665 already existed in the 566–665 batch family: 661/664/665 in batch 015; 662 in batch 016; 663 in batch 012.
- IDs 666–670 already existed in `pricing-2026-12-official-source-666-675-001.json`.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 661 | Boulevard | [Official pricing](https://www.joinblvd.com/pricing) publishes Essentials $143/month equivalent billed annually (monthly option $159) for one location/up to five providers; Premier $234/month (regular $293) and Prestige $328/month (regular $410) are limited-time new-customer rates. Published plans are per location; annual billing lowers monthly price 10%. Enterprise is custom; add-ons, processing and excess communications are separate. Dollar symbol has no explicit ISO code. | Corrected stale quote-only record to published per-location plan pricing; preserved promotion/annual selector and unknown ISO currency. |
| 662 | Buildium | [Official pricing](https://www.buildium.com/pricing/) confirms Essential $65/month, Growth $202/month, Premium $420/month. Official FAQ confirms 14-day trial with sample data and no card; transaction, screening, eSignature, inspection and onboarding charges may be separate. Dollar symbol has no explicit ISO code. | Reconfirmed plan rates and no-card trial; retained currency null and add-on fee caveats. |
| 663 | AppFolio | [Official pricing](https://www.appfolio.com/pricing) confirms Core $1.49/unit/month, Plus $3.20/unit/month, Max $5.00/unit/month. Core has a 50-unit minimum and minimum spend; Plus/Max also have minimum unit/spend requirements and require quotes. | Reconfirmed per-unit prices and minimum portfolio/spend conditions; no currency code or trial inferred. |
| 664 | Yardi | [Official Investment Suite page](https://www.yardi.com/suite/investment-suite/) says pricing varies by firm-specific requirements and directs prospects to contact Yardi or request a demo. No numeric price or trial terms. | Retain quote-only. |
| 665 | Entrata | [Official demo route](https://www.entrata.com/demo) asks for property type, property count and unit count and offers a demo; no public numeric platform price or rate card is displayed. | Keep sales-led/quote-only classification; no amount inferred. |
| 666 | Guesty | [Official pricing](https://www.guesty.com/pricing/) confirms Lite for 1–3 listings from USD $9/listing/month plus 1% per reservation and a 14-day trial. Pro covers 4–199 listings and requires a quote; Enterprise is for 200+ listings. Direct booking engine reservations have no Guesty booking fee. | Reconfirmed Lite price, trial, listing bands and quote-based higher tiers. |
| 667 | Blackboard | [Official demo/contact route](https://www.blackboard.com/contact-us/demo/blackboard) directs institutional buyers to sales; no public numeric Blackboard Learn price or trial terms. | Retain institutional quote-only. |
| 668 | D2L Brightspace | [Official pricing page](https://www.d2l.com/contact-sales/pricing/) customizes price by learner/user count, required features, implementation timeline, services/support and integrations. No public numeric rate. | Retain custom quote and explicit pricing drivers. |
| 669 | ClassDojo | [Official Plus page](https://www.classdojo.com/plus/) and [official FAQ](https://help.classdojo.com/hc/en-us/articles/360018137732-ClassDojo-Plus-FAQ) confirm core ClassDojo is free, Plus is optional, prices vary by region and are shown in-app, and a 7-day trial is available. | Keep no global price; preserve regional price uncertainty and seven-day trial. |
| 670 | Seesaw | [Official pricing](https://seesaw.com/pricing-packages/) lists school/district packages with Talk to Sales and Seesaw AI with demo request. Licenses are only for schools/districts; paid individual teacher subscriptions are not offered. Current page shows no numeric price. | Retain school/district quote-only; do not treat an older USD $2,500 reference as a current list price. |

## Batch disposition
- IDs 661–670: 10/10 existing records reconciled; no duplicate records created.
- Four existing JSON batch files updated in place with dated official evidence and corrections.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 671–680 against the existing 666–675 and 676–685 batch manifests and any prior reports before another source pass. Do not recreate IDs 671–675 already present in the 666–675 batch.
