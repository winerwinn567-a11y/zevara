# D1.6 official-source reconciliation — IDs 651–660 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing customer-success, call-tracking and appointment-management profiles. Current official vendor pricing pages and official documentation rechecked; six existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 651–660 already existed in six files under `reports/enrichment-batches/pricing-2026-12-official-source-566-665-*.json`.
- Existing mapping: 651/652/654 in batch 013; 653 in batch 015; 655 in batch 014; 656/659 in batch 012; 657/660 in batch 002; 658 in batch 004.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 651 | Custify | [Official pricing](https://www.custify.com/pricing) describes flexible pricing, guided implementation and dedicated support; no numeric rates or trial terms published. | Retain custom quote; no amount, free plan or trial inferred. |
| 652 | CallRail | [Official pricing](https://www.callrail.com/pricing) now exposes Lead Tracking $50/month, Lead Tracking Complete $95, Lead Conversion $150 and Lead Conversion Complete $195, plus usage. Each starts with 5 numbers and 250 local minutes; annual billing saves up to 10%; 14-day trial. Dollar symbol has no explicit ISO currency code. | Corrected stale profile that did not expose current base prices; kept currency null and usage separate. |
| 653 | Invoca | [Official pricing](https://www.invoca.com/pricing) lists quote-only Pro (6,000 annual numbers/5 Signals), Enterprise (12,000/50) and Elite (18,000/100); separate Performance packages serve pay-per-call/affiliate use cases. | Keep quote-only; preserve annual number/Signal allowances and separate product family. |
| 654 | WhatConverts | [Official pricing](https://www.whatconverts.com/pricing) lists single-account Call Tracking $40, Plus $60, Pro $100 and Elite $160/month; Agency Plus $500, Pro $800 and Elite $1,250/month. Single-account plans include $30 monthly usage credit; agency credits vary by tier. [Official trial documentation](https://www.whatconverts.com/help/docs/getting-started/try-whatconverts-for-free/) confirms 14 days; annual billing advertises 20% savings. Dollar symbol has no explicit ISO code. | Refreshed price ladder, credits, annual discount and trial; currency remains null. |
| 655 | CallTrackingMetrics | [Global pricing](https://www.ctm.com/plans-pricing/global) lists Marketing Lite $79/month or $65 annual-billed equivalent; Marketing Pro $179/$149; Sales Engage $329/$274; Enterprise $1,999/month. Country selector and usage charges apply. A separate signup offer waives subscription fees for 30 days but charges a $35 starting balance immediately; usage/numbers/taxes/service packages remain billable. | Preserved region and usage caveats; explicitly did not label the $35-upfront offer a zero-cost trial. |
| 656 | Mindbody | [US pricing](https://www.mindbodyonline.com/business/pricing) starts at USD $79/month per location; Accelerate and Ultimate are sales-led. The page also advertises an Accelerate + Branded Mobile App bundle at USD $99/month/location. [Fee guide](https://www.mindbodyonline.com/business/education/blog/mindbody-fees-explained) documents payment processing, excess SMS, new-client marketplace and add-on costs. | Reconfirmed USD/location basis and separated the $99 bundle from Starter; added fee caveats. |
| 657 | Vagaro | [US pricing](https://www.vagaro.com/pro/pricing) shows Standard $23.99/month for the first 6 months (regular $30); a conditional credit-card-processing option can reduce subscription to $0 when sufficient merchant volume is processed, with a platform fee up to 3%. Multi-Location is custom; 30-day trial advertised. | Clarified promotional vs regular rate and conditional $0 option; retained unknown ISO currency code. |
| 658 | Fresha | [Official pricing](https://www.fresha.com/pricing) now lists paid Independent and Team monthly subscriptions, with prices/currency localized by country; Enterprise is custom for 20+ team members. Team businesses get a 7-day trial without a card. Direct bookings via the business website, Instagram and Facebook have no per-booking fee; marketplace fees and add-ons vary by region/usage. | Corrected stale “free plan” interpretation: the core subscription is not universally free. No global starting price copied from a localized page; country-specific pricing remains null pending a fixed market selection. |
| 659 | Zenoti | [Official pricing](https://www.zenoti.com/pricing-zenoti) keeps Zenoti OS and AI Workforce quote-led; multi-location scope is customized and communications are usage-billed. The [official Zenoti Marketplace](https://marketplace.zenoti.com/) separately lists AI Workforce (10 agents) starting at USD $199/month per center. | Kept Zenoti OS quote-based; recorded the $199 AI Workforce add-on separately, not as the platform starting price. |
| 660 | Jane App | [USD pricing selector](https://jane.app/pricing?currency=usd) shows Balance $59/month (one practitioner, 20 appointments), Practice $79 and Thrive $99. Add-ons include Insurance Billing ($20 + $5/month/license), AI Scribe ($15/month/opted-in practitioner) and Group Telehealth ($15/month/opted-in practitioner). | Refreshed current USD plan amounts and add-ons; no trial inferred. |

## Batch disposition
- IDs 651–660: 10/10 existing records reconciled; no duplicates created.
- Six existing JSON batch files updated in place with dated official evidence and corrections.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 661–670 against existing batch manifests and profile files before starting another source pass. Continue using the existing 566–665 and 666–675 batches; do not create duplicate catalog records.
