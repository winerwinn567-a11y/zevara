# D1.6 official-source reconciliation — IDs 701–710 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing patient-engagement, EHR and telehealth profiles. Current official vendor pricing, product and help pages rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 701–705 already existed in `pricing-2026-12-official-source-696-705-001.json`.
- IDs 706–710 already existed in `pricing-2026-12-official-source-706-715-001.json`.
- No new catalog records were created. Existing profiles were updated in place only.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 701 | Solutionreach | [Official pricing](https://www.solutionreach.com/pricing) says pricing starts at $199, but Patient Connect, Practice Efficiency and Practice Growth all require quotes; Enterprise is for 6+ locations. Starting figure has no explicit billing unit or ISO currency code. | Keep custom package pricing and retain $199 as text only; no numeric startingPrice inferred. |
| 702 | Phreesia | [Official pricing](https://www.phreesia.com/pricing/) offers full access to all Intake products at no cost through May 31, 2027, but the same page says standard pricing begins May 1, 2027. Post-offer pricing is custom by organization size/workflows/products; no per-message fees. | Kept requires_confirmation because the free-offer end date and standard start date overlap. Temporary offer is not a permanent free plan. |
| 703 | RXNT | [Official pricing](https://www.rxnt.com/pricing/) confirms EHR $126/provider/month, Practice Management $213, Full Suite $335, and standalone E-Prescribing $665/provider/year. Annual payment gets 10% discount; annual contract billed monthly is available. EPCS identity proofing adds $85/year. | Reconfirmed prices and contract/discount details; kept amounts as text because the page does not explicitly identify an ISO currency code. |
| 704 | Elation Health | [Official pricing](https://www.elationhealth.com/contact-us/pricing/) routes practices to a personalized quote based on specialty/payment model/clinician count; no numeric EHR rate. It mentions free native-AI solutions, not a general EHR trial. Service Agreement allows Free Services/pilots but does not establish a universal trial. | Kept custom quote; changed trial status to unknown rather than infer a standard public trial. |
| 705 | Practice Fusion | [Official pricing](https://practicefusion.com/pricing/) is $199/month/provider with an annual commitment; taxes excluded. One provider license includes three signing staff and unlimited non-signing staff. [Official page](https://practicefusion.com/pricing/) confirms a complimentary two-week trial with no upfront cost or card. | Reconfirmed price and structured 14-day no-card trial; currency remains unnormalized. |
| 706 | Healthie | [Official pricing](https://www.gethealthie.com/healthie-pricing) shows Essentials $49.99/month or $45 annual-billed; Plus $129.99/$115; Group $149.99+/$135, with extra provider seats $50/month; Enterprise custom. 14-day trial, no card. | Reconfirmed rates, annual equivalents and trial; dollar symbol remains without explicit ISO code. |
| 707 | IntakeQ | [Official pricing](https://forms.intakeq.com/pricing) shows Forms Only $54.90/month (+$20 per additional practitioner) and Practice Management $84.90/month (+$30 per additional practitioner). Both offer a free trial with no card; current page gives no fixed duration. Older low-volume plans are no longer listed. | Updated canonical pricing URL, seat add-ons and trial details; kept old low-volume options unconfirmed. |
| 708 | DrFirst | [Price Transparency page](https://drfirst.com/price-transparency) describes patient-specific prescription-benefit information, not DrFirst subscription pricing. Organizational solutions remain sales-led; no public numeric subscription price or trial. | Removed the product page from the pricingPageUrl field; retain custom quote and distinguish product feature from vendor pricing. |
| 709 | Doxy.me | [Official pricing article](https://doxy.me/site/en/media/doxy-me-pricing) confirms Free $0, Premium $35/user/month or $29/month equivalent billed annually ($348/year), Interpreter App $0.99/minute and Stripe 2.9% + $0.30 USD/transaction. A 30-day trial CTA does not identify plan/card requirements. | Reconfirmed free and Premium rates; documented the ambiguous trial scope and kept subscription currency unnormalized. |
| 710 | OhMD | [Official pricing](https://www.ohmd.com/pricing) confirms Communicate from $300/month, Automate + AI from $500/month, Enterprise custom. Calling usage is separate and minimums apply; no free plan/trial terms shown. | Reconfirmed current tier starts and separate usage; currency remains null. |

## Batch disposition
- IDs 701–710: 10/10 existing records reconciled; no duplicate records created.
- Two existing JSON batch files updated in place with dated official evidence and corrections.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 711–720 against the existing 706–715 and 716–725 batch manifests and prior reports before any source pass. Do not recreate IDs 711–715 already present in the 706–715 batch.
