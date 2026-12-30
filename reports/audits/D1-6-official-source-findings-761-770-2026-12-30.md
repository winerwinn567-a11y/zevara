# D1.6 official-source reconciliation — IDs 761–770 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing restaurant POS and insurance-agency software profiles. Current official pricing/product pages rechecked; two existing batch files updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 761–765 already existed in `pricing-2026-12-official-source-756-765-001.json`.
- IDs 766–770 already existed in `pricing-2026-12-official-source-766-775-001.json`.
- No new catalog records were created. Existing records were preserved by catalog ID and updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 761 | Indio | [Official site](https://www.useindio.com/) describes digital insurance submissions, renewal workflows and agency-client collaboration. Indio is part of Applied Systems; official product inquiry/demo route, no standalone numeric subscription price. | Retain custom quote; no standalone rate inferred. |
| 762 | Toast | [Official pricing](https://pos.toasttab.com/pricing) lists Starter Kit USD $0/month for eligible single-location businesses, Restaurant POS from USD $69/month and Build Your Own custom. Hardware, onboarding, processing, payroll and add-ons are separate; Starter Kit uses higher processing rates. | Reconfirmed freemium model and separate processing/hardware charges. |
| 763 | Lightspeed | [Official Restaurant pricing](https://www.lightspeedhq.com/pos/restaurant/pricing/) explicitly labels USD: Starter $69/month, Essential $189, Premium $399; Enterprise custom. Retail plans remain Basic $89, Core $149, Plus $289/month. KDS is $30/screen/month; other add-ons may apply. | Reconfirmed Restaurant and Retail price families; retained USD and add-on separation. |
| 764 | Clover | [Official pricing](https://www.clover.com/pricing/station-pricing) says software fees and processing vary by business type and hardware/software bundle; no universal plan price. Direct industry pages show vertical-specific bundles. New merchants may receive no monthly software fee for 30 days; selected Essentials/Services Growth plans had a 90-day software-fee trial through Dec 31, 2026. Virtual Terminal without hardware has a separate 90-day fee waiver then $14.95/month. | Keep requires_confirmation; retain vertical-specific examples and separate the distinct fee-waiver/trial offers. |
| 765 | TouchBistro | [Official pricing](https://www.touchbistro.com/pricing/) lists POS from $69/month and Essentials Bundle $119/month, while the homepage lists Essentials at $99/month. Custom Setup is quote-based; hardware, payment processing and add-ons are extra. | Keep requires_confirmation due $99 homepage vs $119 pricing-page discrepancy. |
| 766 | SpotOn | [Official pricing](https://www.spoton.com/pricing/) lists All-In at $0/station/month with hardware, higher processing and a two-year minimum; POS Essentials $55/station/month with month-to-month flexibility; Build Your Own custom. | Preserve current All-In and POS Essentials plans, processing/contract caveats. |
| 767 | NCR Voyix | [Official Aloha POS page](https://www.ncr.com/platform/restaurant-applications/ordering-fulfillment/point-of-sale) says price varies by deployment, locations, capabilities and services; sales quote required. No public rate, free plan or trial. | Retain custom quote. |
| 768 | Oracle Food & Beverage | [Official Simphony Essentials PDF](https://www.oracle.com/a/ocom/docs/industries/food-beverage/simphony-essentials-pos-restaurants.pdf) starts at $55/month; restrictions apply and callback required. Enterprise is quote-based. $1 POS hardware is a hardware offer, not a software price. | Reconfirmed starting price as text; keep currency null and separate hardware promotion. |
| 769 | Epos Now | [Current US homepage](https://www.eposnow.com/us/) promotes countertop hardware from $399 and directs enterprise/multisite customers to custom quote; it does not publish a complete current software subscription price list. Historical US terms show Basic $129 and Plus $99/month but are not accepted as current rates. | Keep requires_confirmation; do not publish old terms prices as current. |
| 770 | Loyverse | [Official US pricing](https://loyverse.com/en-us/pricing) confirms core POS is free; Unlimited Sales History USD $7/month/store, Employee Management USD $25 and Advanced Inventory USD $25. Each paid add-on has a 14-day trial without a card; taxes excluded, no contracts/cancellation fees. | Reconfirmed free core and USD add-ons/trials. |

## Batch disposition
- IDs 761–770: 10/10 existing records reconciled; no duplicate records created.
- IDs 761, 762, 765, 767 and 769 already had recent official-source captures; IDs 763, 764, 766, 768 and 770 received dated source updates in the existing batch files.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 771–780 against the existing 766–775 and 776–785 batch manifests and prior reports before any source pass. Do not recreate IDs 771–775 already present in the 766–775 batch.
