# D1.6 official-source reconciliation — IDs 921–930 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten webinar and event-platform profiles. IDs 921–925 were found in the 916–925 manifest; IDs 927–930 were found in the 926–935 manifest. **ID 926 (WebinarJam) already existed in D1-6-pricing-profiles-101-120.json. It was re-reviewed and updated in place there; a duplicate draft that I had temporarily added to the 926–935 manifest was removed after CI identified the cross-manifest duplicate.**  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 921 | Whova | [Official pricing FAQ](https://whova.com/faq/who-pay-for-whova-how-much-it-cost/) says attendees use the app free, while organizers pay. Event App & Organizer Tools typically $2,800–$15,000/event; Comprehensive Event Management $10,000–$30,000/event. Actual quote depends on event size/features; multi-event and multi-year packages available. | Updated event-based price ranges as text-only; no ISO currency inferred; no mandatory annual subscription. |
| 922 | Airmeet | [Official pricing](https://www.airmeet.com/hub/pricing/) lists Premium Webinars from $167/month yearly or $199 monthly; Events custom quote; Agency zero platform fee with attendee-based payment; Brand Conference from $4,999/event. Free-trial CTA has no stated duration. | Refreshed product-specific pricing and trial terms; dollar symbols remain text-only. |
| 923 | Goldcast | [Official pricing](https://www.goldcast.io/pricing) lists Events, Content Lab, Recording Studio and custom bundles. Content Lab has a free-trial CTA, but duration/card requirements are unstated; Events/Recording Studio are demo-led. | Scoped the trial to Content Lab; no universal free plan or numeric rate inferred. |
| 924 | ON24 | [Official pricing](https://www.on24.com/pricing/) lists Essentials, Standard and Advanced and directs buyers to request pricing; packages are customizable. No numeric price is public. | Reconfirmed custom package pricing. |
| 925 | Demio | [Official pricing](https://www.demio.com/pricing) lists Starter $45/month per single host paid yearly, Growth $117/host/month yearly, Premium $196/host/month yearly; annual billing saves 30%. Earlier official capture showed Starter $63 monthly. 14-day trial with Growth features, 20 attendees and one-hour limit. | Refreshed annual prices and trial limits; currency remains text-only. |
| 926 | WebinarJam | [Official pricing](https://webinarjam.com/plans_and_pricing/) lists Starter $49 monthly/$39 annual equivalent (100 attendees), Basic $99/$79 (500), Professional $299/$229 (2,000), Enterprise $499/$379 (5,000). A $1 Basic trial lasts 14 days; a separate 30-day money-back guarantee applies. | Added the missing catalog profile to the existing 926–935 manifest. All prices remain text-only because ISO currency is not explicit; the $1 trial is not classified as a free trial. |
| 927 | Livestorm | [Official pricing](https://livestorm.co/pricing) and [official help](https://support.livestorm.co/article/attendee-based-pricing) confirm Pro/Enterprise attendee-credit billing based on actual attendees; no charges for registrations, no-shows or team members. Earlier official capture lists €2.50/credit, but current page capture does not restate the amount. | Marked rate `requires_confirmation`; preserved the earlier EUR capture without claiming it was reverified. |
| 928 | BigMarker | [Official pricing](https://get.bigmarker.com/pricing-plans) lists Webcast Basic, Professional and Enterprise, plus registration licenses and per-event packages with volume pricing. No numeric prices are published. | Reconfirmed quote-led tiers and per-event options. |
| 929 | RingCentral Events | [Official pricing](https://www.ringcentral.com/pricing/events) lists Events Pro $99 annual/$119 monthly, Pro+ $199/$239 and Enterprise $299/$359 per organizer/month. All plans include unlimited events/registrations; monthly option still has annual commitment. Currency ISO is not explicit. | Refreshed three-tier per-organizer pricing as text-only. |
| 930 | Swapcard | [Official pricing](https://www.swapcard.com/pricing) combines annual platform license, attendee/exhibitor volume, registration/onsite services and branding. All plans annual; no monthly or per-event pricing. Starter has 200 attendees/year and cannot exceed 1,000; Professional/Enterprise custom. | Refreshed annual license/volume model; older $610 self-service capture not restated as current. |

## Validation and safeguards

- IDs 921–925 were already present in `pricing-2026-12-official-source-916-925-001.json`; IDs 927–930 were already present in `pricing-2026-12-official-source-926-935-001.json`.
- **ID 926 was already present** in `D1-6-pricing-profiles-101-120.json`. Its existing profile was updated in place with the current official WebinarJam pricing evidence; the temporary duplicate draft in `pricing-2026-12-official-source-926-935-001.json` was removed. The 926–935 manifest now intentionally starts at ID 927.
- No other catalog IDs or profile drafts were created. All ten profiles remain `in_progress`.
- Currency was not inferred from dollar symbols. Demio, WebinarJam, Whova, Airmeet, RingCentral Events and Bizzabo-style dollar prices remain descriptive; Livestorm's older EUR rate is pending reconfirmation.
- The WebinarJam $1/14-day Basic trial is a paid trial, not a free trial; the 30-day money-back guarantee is separate.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 931–940 against all existing manifests and `features/catalog.json` before source review. Do not repeat 921–930.
