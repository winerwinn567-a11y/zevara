# D1.6 official-source reconciliation — IDs 821–830 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing spend-management and business-travel profiles. The IDs were found in the existing 816–825 and 826–835 batch manifests; profiles were refreshed in place, not recreated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 821 | Payhawk | [Official US pricing](https://payhawk.com/en-us/pricing-and-plans) keeps core platform pricing modular/quote-led, based on modules, card requirements and activity. It separately lists AI agents from $449/month (Financial Controller), $449/month (Procurement), and $299/month (Travel); these are not the base platform price. | Preserved custom core quote; captured AI-agent offers separately, without normalizing currency from a bare dollar symbol. |
| 822 | Spendesk | [Official pricing](https://www.spendesk.com/pricing/) states a fixed monthly platform fee plus variable transaction fees; unlimited users, no active-user fee, no card-order/monthly card fee. No numeric platform price is public. | Retained quote-only platform price and refreshed billing dimensions. |
| 823 | Pleo | [US pricing](https://www.pleo.io/us/pricing) shows Build at $14/user/month and Optimise at $18/user/month billed yearly, both with a three-user minimum. Existing UK GBP plans remain separate. | Added US evidence as text-only because the captured dollar symbol does not explicitly identify an ISO currency; did not overwrite UK plan amounts. |
| 824 | PayEm | [AWS Marketplace listing](https://aws.amazon.com/marketplace/pp/prodview-a7opgzjgkleya), sold by PayEm, lists 12-month Basic Plus at $5,000 and Advanced at $100,000; additional AWS infrastructure may apply. | Captured marketplace-specific offers as text-only; currency ISO and universal applicability are not confirmed, so status is `requires_confirmation`. |
| 825 | Mesh Payments | [Official pricing](https://meshpayments.com/pricing) lists Pro at no cost for up to three users, Premium at $13/user/month and Enterprise custom. Cashback requires at least $50,000 monthly spend and is subject to exclusions. | Refreshed plan limits and fee notes; $13 remains text-only because ISO currency is not explicit. |
| 826 | Navan | [Official pricing](https://navan.com/pricing) says Navan Business travel is free for companies up to 300 employees; Expense is free for the first five monthly users, then USD $15/user/month; enterprise is quote-only. | Reconfirmed eligibility and separated travel from expense-user pricing. |
| 827 | Perk | [North America pricing](https://www.perk.com/pricing/) lists Travel Starter $0 platform + 5%/booking; Premium $99/month + 3%; Pro $299/month + 3%. Combined Travel & Spend starts $6 or $8 per active user/month + 3%/booking; Spend-only starts $9 or $11 per active user/month. | Refreshed plan ladder and kept platform fees, active-user fees and booking percentages separate. Booking fee thresholds apply. |
| 828 | SAP Concur | [Official US pricing](https://www.concur.com/about/pricing) lists Base from USD $7/report, Plus from USD $11/report, and Premium custom; price can vary with monthly commitment. | Updated canonical pricing URL and per-report plan amounts; Premium remains custom. |
| 829 | Egencia | Official Egencia travel-program guidance describes program cost as transaction costs and fees (excluding VAT), but no universal numeric schedule was found in the public official materials reviewed. | Kept custom quote; no third-party pricing estimates or numeric rates imported. |
| 830 | Spotnana | [Official corporate FAQ](https://www.spotnana.com/products/travel-buyers/cloud-for-corporations/faq/) says TMC partners manage pricing for corporate customers; no universal public numeric rate is shown. | Updated to partner-managed custom pricing; no fixed per-trip or subscription amount inferred. |

## Validation and safeguards

- IDs 821–825 were already present in `pricing-2026-12-official-source-816-825-001.json`; IDs 826–830 were already present in `pricing-2026-12-official-source-826-835-001.json`.
- All records were updated in place; no new catalog IDs or profile drafts were created.
- Evidence and review dates were refreshed to 2026-12-30 where a current official source was captured. No profile was promoted to verified.
- Currency codes were not inferred from bare dollar symbols. Pleo US and PayEm marketplace amounts remain text-only; Payhawk agent offers are separate from core platform pricing.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 831–840 against all existing manifests and `features/catalog.json` before source review. Do not repeat 821–830.
