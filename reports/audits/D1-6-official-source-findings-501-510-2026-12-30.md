# D1.6 official-source reconciliation — IDs 501–510
**Review date:** 2026-12-30  
**Scope:** Ten advertising, media buying and attribution profiles; current official pricing/billing pages; targeted corrections in `pricing-2026-12-official-source-091.json`.  
**Gate:** profiles remain `in_progress`; no claim promoted to independently verified.

## Profile findings

| ID | Vendor | Official-source result | Disposition |
|---:|---|---|---|
| 501 | AdRoll | [Pricing](https://www.adroll.com/pricing) says Self-Service Ads are pay-as-you-go, Managed Services are tied to qualifying ad spend, and Advanced Package is an annual commitment with ad credits/services. [Pricing model help](https://help.adroll.com/hc/en-us/articles/360049671671-AdRoll-Pricing-Model) confirms dynamic CPM. The pricing page says no overall minimum spend, while [budget help](https://help.adroll.com/hc/en-us/articles/212676017-Campaign-Budget-Spend) sets a USD 2.50 minimum daily budget. | Added the important distinction: no overall campaign minimum does not mean a zero daily minimum. No fixed software subscription price. |
| 502 | Criteo | [Advertiser page](https://www.criteo.com/business/advertisers/) states insertion-order pricing with CPC or CPM; manual max CPC and AI-driven ROAS/sales/visit optimization are supported. | Current page confirms the existing model; monetary rates remain order-form/contract dependent and unpublished. |
| 503 | Taboola | [Official 2026 UK sponsored-content terms](https://policies.taboola.com/wp-content/uploads/2026/03/Taboola-UK-Sponsored-Content-TC-V-3.0.pdf) describe CPC and, for video, CPM, vCPM and CPCV. Bids are dynamic and agreed through an insertion order. | Updated model evidence; source is explicitly UK regional terms and must not be generalized to every market. No fixed SaaS subscription price or universal bid minimum inferred. |
| 504 | Outbrain | [Advertiser billing help](https://www.outbrain.com/help/advertisers/pricing-billing-model/) confirms CPC billing, up to 20% spend above the campaign budget cap due to late clicks on already-served content, and card processing around 3% for most accounts (4% Brazil). | Existing profile remains usage-based with no fixed subscription amount. Refreshed official billing evidence. |
| 505 | StackAdapt | [Plans and packages](https://www.stackadapt.com/plans-and-packages) lists self-serve, managed and hybrid support; says no minimum advertising spend and no hidden tech fees; self-serve access is application/approval based. | Kept monetary platform fee unknown because the page publishes no fixed price. Updated the support/access and no-minimum-spend terms. |
| 506 | The Trade Desk | Existing official homepage evidence identifies the DSP but no public pricing page/rate card or fixed monetary fee was found in the checked sources. | Remains `unknown`; no price or trial inferred. Requires official commercial-source discovery or vendor quote. |
| 507 | Smartly | Existing official product evidence describes the advertising platform but does not establish public pricing or a rate card. | Remains `unknown`; no price or trial inferred. Requires a current official commercial source or vendor quote. |
| 508 | Madgicx | [Pricing](https://madgicx.com/pricing) lists Pro Complete rates by monthly ad-spend band and billing cadence: below USD 1,000 spend, USD 45 monthly / USD 38 quarterly equivalent / USD 32 annual equivalent; higher bands are USD 99, 119, 129, 229 and 329 monthly; USD 30K+ is in-app. Tracking Pro add-on is USD 49/month per ad account and has the same quarterly/annual discount percentages. A 7-day trial is advertised. | Refreshed rate table and trial evidence. Set free-plan status to unknown because “start free with Madgicx AI” is not enough to establish a permanent free plan. Ad spend is separate from the software fee. |
| 509 | Triple Whale | [Pricing](https://www.triplewhale.com/pricing) says paid Foundation/Automate/Enterprise plans are based on annual GMV and package, are 12-month subscriptions, and can be billed monthly or annually prepaid with two months free. [Free page](https://www.triplewhale.com/free) says Free is completely free and requires no card. | Added current pricing and Free evidence. Paid monetary prices remain quote/GMV dependent; no public fixed amount inferred. |
| 510 | Northbeam | [Pricing](https://www.northbeam.io/pricing) labels plans contact-for-quote; its FAQ states typical starting rates of USD 1,500/month for Starter and USD 3,500/month for Professional. Actual price depends on pageviews/data volume, channels and stores. Starter can be month-to-month for qualifying Shopify brands; Professional and Enterprise use annual terms; Growth and Enterprise custom. | Kept $1,500/$3,500 as starting rates, not guaranteed prices. Set free-plan status to unknown because the pricing page does not explicitly state there is no free plan. |

## Corrections and controls

1. **AdRoll minimum spend:** resolved the apparent conflict by separating no overall campaign minimum from the USD 2.50 minimum daily budget.
2. **Taboola geography:** the current terms evidence is specifically UK sponsored-content terms; do not apply it as a universal global rate card.
3. **Madgicx free entry point:** “Start free with Madgicx AI” is not sufficient proof of a permanent free software plan; free-plan status is unknown.
4. **Triple Whale:** the permanent Free plan and the paid 12-month GMV-based subscriptions are separate products/billing tracks.
5. **Northbeam:** published starting figures are not guaranteed quotes; pageview/data-volume adjustments and contract eligibility matter.
6. The Trade Desk and Smartly remain unknown rather than being assigned guessed pricing.

## Batch disposition
- IDs 501–510: 10/10 contextual source reconciliations recorded; 8 profiles received updated dated evidence/notes, 506–507 intentionally remain unknown without a current public price source.
- This is official-source reconciliation, not independent claim-level approval. All records remain `in_progress`.
- Next: proceed to IDs 511–520 only after checking their prior official-source findings and batch history. Keep PR #208 Draft; no Main merge or Production deployment.
