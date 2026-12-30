# D1.6 official-source reconciliation — IDs 761–770 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing restaurant POS and hourly-workforce management profiles. Current official pricing/product pages rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 761–765 already existed in `pricing-2026-12-official-source-756-765-001.json`.
- IDs 766–770 already existed in `pricing-2026-12-official-source-766-775-001.json`.
- IDs 761, 762, 764 and 765 already had current official evidence dated 2026-12-30; no duplicate evidence was added for them.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 761 | Toast POS | [Official pricing](https://pos.toasttab.com/pricing) lists Starter Kit at $0/month, Point of Sale at $69/month, and Custom quote; processing and hardware fees are separate. | Existing 30-Dec evidence retained; no universal hardware/processing rate inferred. |
| 762 | Square for Restaurants | [Official pricing](https://squareup.com/us/en/point-of-sale/restaurants/pricing) confirms Free $0, Plus $60/location/month and Premium custom; processing, hardware and add-ons are separate. | Existing 30-Dec evidence retained; no free trial inferred. |
| 763 | Lightspeed Restaurant | [Official pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/) explicitly labels USD: Starter $69/month, Essential $189 and Premium $399; Enterprise custom. Kitchen Display System $30/screen/month; reservations/integrations may be add-ons. | Reconfirmed USD plan prices and KDS add-on. |
| 764 | TouchBistro | [Official pricing](https://www.touchbistro.com/pricing/) remains quote-based per terminal/month; free demo, no public rate card or self-serve trial. | Existing 30-Dec evidence retained; demo is not a trial. |
| 765 | SpotOn Restaurant | [Official pricing](https://www.spoton.com/restaurant/pricing/) confirms Core $0/month plus payment processing, Counter-service $99/terminal/month and Full-service $135/terminal/month; no long-term contract, 24/7 support. | Existing 30-Dec evidence retained; preserve processing fee basis. |
| 766 | Clover | [Official pricing](https://www.clover.com/pricing/station-pricing) no longer publishes universal Starter/Standard/Advanced prices; monthly software fee and processing depend on business type and hardware. New merchant offer waives monthly fee for 30 days; Virtual Terminal without hardware has fee waived 90 days then $14.95/month. | Corrected stale universal plan prices to custom quote; promotions are fee waivers, not a general free trial. |
| 767 | Revel Systems | [Current page at revelsystems.com](https://revelsystems.com/pricing/) now labels the POS offering as SkyTab and directs buyers to Get Demo; it advertises $0 upfront cost but publishes no subscription/terminal rate or processing schedule. | Kept quote-only; do not treat $0 upfront as $0 subscription or transfer third-party $99/terminal estimates. |
| 768 | 7shifts | [Official pricing](https://www.7shifts.com/pricing/) confirms Comp free (single location, up to 15 employees); Essentials $44.99 monthly/$39.99 annual-billed; Pro $89.99/$79.99; Premium $149.99/$134.99 per location. 14-day Pro trial, no card; after trial users may stay on Comp. | Reconfirmed plan limits, annual/monthly prices and trial; add-ons recorded separately. |
| 769 | Homebase | [Official pricing](https://www.joinhomebase.com/pricing) confirms Basic $0/location/month (1 location, up to 10 employees), Essentials $30, Plus $70 (currently $0 for 6 months with Payroll), All-in-One $120. All-in-One has 14-day trial, no card. Payroll after promotion $49 base + $6/employee; other add-ons separate. | Corrected old plan prices and captured current conditional Plus promotion and All-in-One trial. |
| 770 | Deputy | [Official pricing](https://www.deputy.com/pricing) explicitly labels USD: Lite $5, Core $6.50 and Pro $9/user/month; annual billing saves 10%. Monthly invoice minimums vary by currency/region. HR, Messaging+ and Analytics+ add-ons have separate 30-day trials; Lite/Core show free-trial CTA but no duration. | Reconfirmed USD prices and separate add-on trial terms; did not infer a main-plan trial duration. |

## Batch disposition
- IDs 761–770: 10/10 existing records reconciled; no duplicate records created.
- IDs 761, 762, 764 and 765 already had current evidence; IDs 763 and 766–770 received refreshed official evidence in the two existing JSON batch files.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 771–780 against the existing 766–775 and 776–785 batch manifests and prior reports before any source pass. Do not recreate IDs 771–775 already present in the 766–775 batch.
