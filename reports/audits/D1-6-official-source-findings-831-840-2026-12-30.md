# D1.6 official-source reconciliation — IDs 831–840 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing travel-management, agency and booking profiles. IDs 831–835 were found in the 826–835 manifest; IDs 836–840 were found in the 836–845 manifest. Existing profiles were refreshed in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 831 | Engine | [Official pricing](https://engine.com/pricing) says core business hotel booking is free to join/use, with no membership fees, contracts or minimum spend. Optional FlexPro is USD $299/month or $2,999/year; Incidentals Coverage is USD $5 per hotel booking. | Replaced older blog citation with current official pricing page; kept optional add-ons distinct from free core service. |
| 832 | FCM Travel | [Official FCM guidance](https://www.fcmtravel.com/en-gb/travel-hub/hotel-room-upgrades) describes corporate negotiated rates, dynamic discounts and TMC rates, dependent on the company programme and supplier relationship. No universal public numeric platform fee found. | Kept custom quote; no stale generic TMC percentage imported. |
| 833 | BCD Travel | [Official mid-market page](https://www.bcdtravel.com/mid-market/) says agency pricing is tailored to the client. [Official fee glossary](https://www.bcdtravel.com/glossary/fee/) describes percentage-of-sales, fixed and per-transaction management-fee structures and other transaction/booking-tool fees. | Kept custom quote; fee models recorded descriptively, not as a universal rate. |
| 834 | Rydoo | [Official US pricing](https://www.rydoo.com/en-US/pricing/) lists Essentials at USD $9/user/month annual or $12 monthly, and Pro at USD $11 annual or $14 monthly; both start at five users. Currency selector also shows EUR and GBP schedules. | Replaced unknown pricing draft with current structured USD/EUR/GBP price options and five-user minimum. |
| 835 | Emburse | [Official Emburse Spend pricing](https://www.emburse.com/products/spend/pricing) lists Basic at $8/user/month, Plus at $12/user/month, and Custom for advanced needs. This is one product in the Emburse portfolio; ISO currency was not explicit in the capture. | Added product-specific plans as text-only; status remains `requires_confirmation` and not generalized to all Emburse products. |
| 836 | Travefy | [Official pricing](https://www.travefy.com/plans/pricing) states USD $39/month for first advisor billed annually ($49 monthly), and $20/month annual ($35 monthly) for each additional advisor. 10-day full-feature trial; no card required. | Refreshed USD price options and trial terms. |
| 837 | TravelJoy | [Official pricing](https://traveljoy.com/pricing.html) lists Starter $19/month (12 trips/year), Pro $32/month annual or $39 monthly (unlimited trips), and a 7-day trial with no card. Card processing and ACH fees vary by plan. Dollar symbol is not ISO-normalized. | Refreshed plan/trial/payment fees; kept amounts text-only. |
| 838 | WeTravel | [Official pricing](https://product.wetravel.com/pricing) lists Basic $0/month and Pro $79/month per organization; 60-day trial for new users, 30-day money-back guarantee, and no team-member fees. Currency code is not explicit in the captured text. | Refreshed plans and trial; amounts remain text-only pending ISO currency evidence. |
| 839 | Checkfront | [Official pricing](https://www.checkfront.com/pricing/) lists $99/month plus a 3% online booking fee; operator can absorb or pass the fee to guests; offline bookings have no booking fee; no setup fees. Page says regional pricing/currency may vary. | Refreshed structure; retained regional/ISO currency caveat and did not normalize the amount. |
| 840 | FareHarbor | [Official fee explanation](https://fareharbor.com/blog/does-fareharbor-take-a-booking-fee-from-my-sales/) says booking fees may depend on account setup and payment structure. Official product FAQs describe no monthly software/platform fee paid out of pocket in the standard model; a guest-facing checkout fee may apply and costs scale with confirmed bookings. | Updated to usage-based/custom quote; no universal numeric rate inferred. Provider/API/distribution fees remain contract-specific. |

## Validation and safeguards

- IDs 831–835 were already present in `pricing-2026-12-official-source-826-835-001.json`; IDs 836–840 were already present in `pricing-2026-12-official-source-836-845-001.json`.
- All ten records were updated in place; no new catalog IDs or profile drafts were created.
- Official-source evidence/review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Currency was normalized only where the official page explicitly identified USD or a currency selector. Bare dollar symbols for Emburse, TravelJoy, WeTravel and Checkfront remain text-only.
- Rydoo's annual and monthly options are kept separate; minimum quantity is five users. FareHarbor's guest-facing checkout fee is not conflated with provider/API/distribution fees.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 841–850 against all existing manifests and `features/catalog.json` before source review. Do not repeat 831–840.
