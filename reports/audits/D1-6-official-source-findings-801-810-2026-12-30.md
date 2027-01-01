# D1.6 official-source reconciliation — IDs 801–810 (2026-12-30)

**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** Ten existing enterprise procurement, spend management and payments profiles. Current official pricing/product pages and vendor/marketplace listings rechecked; two existing batch files updated.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Duplicate and manifest reconciliation
- IDs 802–805 already existed in `pricing-2026-12-official-source-796-805-001.json`.
- ID 801 (Coupa) existed in `features/catalog.json` but was absent from all enrichment batch records. A single in-progress draft profile was added to the existing 796–805 batch; no duplicate catalog ID was created.
- IDs 806–810 already existed in `pricing-2026-12-official-source-806-815-001.json`.
- No public catalog entry was promoted or replaced.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 801 | Coupa | [Coupa Total Spend Management on AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-6m4z7clvco2aa), sold by Coupa Software, states a specific 36-month offer starting at $50,000 billed annually for 3- or 5-year terms ($150,000 total); pricing depends on contract duration/terms and AWS infrastructure may be extra. Coupa's site does not expose a universal list-price table. | Added the missing ID 801 draft; kept requires_confirmation, currency null and amount text-only because this is a marketplace-specific offer, not a universal Coupa price. |
| 802 | Tipalti | [Official pricing](https://tipalti.com/pricing/) shows Accounts Payable from $99/month and Mass Payments from $249/month; unlimited users and self-service portal included. Transaction fees per invoice/payment and optional modules may add cost; standard implementation included, complex services extra. Official FAQ says no free tier. | Reconfirmed starting signals; retained numeric fields null because currency ISO is not explicit; set freePlan to no. |
| 803 | Stampli | [Official pricing](https://www.stampli.com/pricing/) remains Request a Quote. AP includes invoice capture, matching, vendor workflows, insights, onboarding and support; Procurement, Direct Pay, cards and advanced vendor management are optional modules. | Retain custom quote; no public numeric rate or trial inferred. |
| 804 | Procurify | [Official pricing](https://www.procurify.com/pricing/) says every customer starts with Purchasing; AP, Expense & Card and add-ons are modular. Quotes depend on products, add-ons, users and integrations; Basic users are unlimited while Pro users determine pricing. | Retain modular custom quote; no numeric rate inferred. |
| 805 | Precoro | [Official pricing](https://precoro.com/pricing) lists Core from $499/month billed annually, Automation from $999/month, standalone AP Module from $499/month and Enterprise custom. Dollar symbols are shown without explicit ISO currency code. | Reconfirmed current plan ladder; amounts retained as text, no numeric price field. |
| 806 | Order.co | [Official vendor information](https://www.order.co/ai-info) explicitly states USD $1,000–$5,000/month on an annual contract, a flat fee based on business scale (not users, locations or order volume), plus a one-time USD $2,000 implementation fee. Unlimited users/locations; no free plan or standard trial. | Updated to current USD range, startingPrice $1,000/month and no free plan/trial. |
| 807 | Zip | [Official demo route](https://zip.com/request-demo) remains sales-led; official public pages reviewed do not publish numeric subscription pricing, public tiers or trial terms. | Retain custom quote; no numeric price inferred. |
| 808 | Airbase by Paylocity | [Current Paylocity Finance page](https://www.paylocity.com/products/finance/) presents Expense Management, Corporate Cards, AP Automation, Guided Procurement and Headcount Planning; prospects request a demo. Modules can be implemented in whole or in part; no public Airbase-specific rate. | Reconfirmed Paylocity for Finance transition and quote-only pricing. |
| 809 | PayPal Business | [Official US fees](https://www.paypal.com/us/business/fees) lists Expanded Checkout card processing 2.89% + USD $0.29; standard card via PayPal Checkout 2.99% + $0.49; PayPal/Venmo 3.49% + $0.49; Pay Later 4.99% + $0.49; card-present/QR 2.29% + $0.09; international commercial surcharge 1.50%. | Reconfirmed transaction-based pricing and separated methods; USD explicit. |
| 810 | Braintree | [Official US Braintree fee page](https://www.paypal.com/us/enterprise/paypal-braintree-fees) still shows the published rate card last updated Jan 13, 2025: cards/wallets 2.89% + USD $0.29; foreign-issued cards and non-USD presentment each +1%; Venmo 3.49% + $0.49; ACH 0.75% capped at $5; chargeback $15. | Keep requires_confirmation because the published US rate card is dated 2025-01-13, not a newly updated 2026 rate. |

## Batch disposition
- IDs 801–810: 10/10 catalog IDs now have a corresponding existing or newly added in-progress profile draft; no duplicate catalog IDs created.
- ID 801 was the only missing batch profile and was added to the existing 796–805 batch after confirming its presence in the 1,250-record catalog.
- All ten profiles remain `in_progress`; this is official-source context review, not independent verification.
- Full-catalog queue rebuild/persistence was not run in this pass. The 2026-12-29 queue snapshot may be stale; do not claim it is refreshed.
- No Main merge, Production deployment or public verified promotion.

## Next
Reconcile IDs 811–820 against the existing 806–815 and 816–825 batch manifests and all older batch files before source work. Confirm each ID against `features/catalog.json` and search all batch manifests before updating.
