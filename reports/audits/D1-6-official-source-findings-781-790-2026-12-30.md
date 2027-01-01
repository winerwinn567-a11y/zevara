# D1.6 official-source reconciliation — IDs 781–790 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing restaurant operations, reservations and Zoho HR/finance products. Current official vendor pricing, help and product pages rechecked; three existing batch files updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 781–785 already existed in `pricing-2026-12-official-source-776-785-001.json`.
- IDs 786–788 and 790 already existed in `pricing-2026-12-official-source-786-795-001.json`.
- ID 789 (Zoho Expense) was already stored in earlier `pricing-2026-12-official-source-003.json`; it was not recreated in the later 786–795 batch.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 781 | Crunchtime Ops Execution | [Official demo page](https://www.crunchtime.com/ops-execution/demo) identifies Ops Execution as formerly Zenput, for multi-unit restaurant/convenience-store operators; tasks, audits, incidents, food safety and real-time reporting. Sales demo route; no public price. | Reconfirmed legacy Zenput relationship and quote-only pricing. |
| 782 | OpenTable for Restaurants | [Current plans](https://www.opentable.com/restaurant-solutions/plans/) lists Core $299/month and Pro $499/month plus $1/network cover; prepaid experiences/ticketing 2% service fee. A separate US-only Basic page variant shows $149/month and different cover/website reservation fees. One-year contract auto-renews; 30-day notice required. | Kept requires_confirmation for Basic page-variant availability; currency not ISO-coded. |
| 783 | Tock | [Official Tock plans URL](https://www.exploretock.com/join/plans-pricing/) now redirects to Resy and says Tock is part of the Resy network. Destination is Book a Demo; no public numeric price. | Preserve Tock catalog identity and record network transition; do not transfer Resy pricing to Tock. |
| 784 | SevenRooms | [Official pricing](https://sevenrooms.com/pricing/) lists Starter, Growth and Premium. Starter includes CRM/guest profiles, branded reservations/waitlist, table management, reputation management and basic marketing automation. Add-ons include Email Marketing, Event Management, Voice AI, WhatsApp/Text, API/Integrations and Group Portal. All quote-based. | Reconfirmed quote-only packages and separate add-ons. |
| 785 | Olo | [Official demo page](https://www.olo.com/contact/request-demo) presents an end-to-end modular restaurant platform; sales consultation after demo request. No public numeric price. | Retain custom quote. |
| 786 | ResDiary | [Official pricing](https://resdiary.com/pricing) describes a low monthly core fee with commission-free bookings; UK add-ons £35/month (Pre-orders, Gift Vouchers, ResPhone, Event Manager) and £10/month (SMS, Group Reservations, POS/PMS, CRM/Marketing). 20% VAT; payment surcharges 1.2% deposits/payments and 3% gift vouchers. APAC rates are separate USD amounts and must not be mixed with UK. | Reconfirmed region-specific add-ons and VAT/surcharges; core remains quote-based. |
| 787 | Zoho Recruit | [Official US pricing](https://www.zoho.com/recruit/plan-comparison.html?autoCC=US) explicitly USD: Free $0; Standard $25/recruiter/month annual or $30 monthly (100 active jobs); Professional $50/$60 (250 jobs); Enterprise $75/$90 (750 jobs). 15-day free trial and separate 45-day money-back guarantee. | Reconfirmed prices and corrected Standard active-job limit to 100; refund guarantee is not a trial. |
| 788 | Zoho People | [Official US pricing](https://www.zoho.com/people/zohopeople-pricing.html) standalone tiers: Free up to 5 users; Essential HR $1.25 annual/$1.50 monthly; Professional $2/$2.50; Premium $3/$3.50; Enterprise $4.50/$5 per user/month. Paid editions have a 30-day trial. Separate Zoho People Plus bundle cards show Essential HR $3, Workforce $5, Talent $5 and Enterprise $8; these include other Zoho apps and are not the standalone plan ladder. | Rebuilt plan array around standalone pricing and kept People Plus bundles distinct; free cap has a 3-vs-5 page variant, status requires_confirmation. |
| 789 | Zoho Expense | [Official US pricing](https://www.zoho.com/us/expense/pricing/) confirms Free for up to 3 users; Standard $4 monthly/$3 annual; Premium $6/$5; 14-day full-featured trial without card; no contract. Travel self-booking $9.99/trip, Premium Support from $490/year and Jumpstart $500. | Reconfirmed current rates and no-card trial; currency remains unnormalized where only dollar symbols appear. |
| 790 | Zoho Payroll | [Official US pricing](https://www.zoho.com/us/payroll/pricing/) and FAQ confirm Standard $39/org/month monthly or $29 annual plus $6/$5 per employee; Professional $59/$49 plus $8.50/$7 per employee. 14-day trial, no card; separate payroll-service and exception fees. | Reconfirmed rates and structured no-card trial; currency remains unnormalized. |

## Batch disposition
- IDs 781–790: 10/10 existing records reconciled; no duplicate records created.
- ID 789 remained in its earlier batch file; all other records stayed in their existing batch manifests.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 791–800 against the existing 786–795 and 796–805 batch manifests and all older batch files before source work. Search each catalogId globally; do not assume the numbered batch file contains every ID.
