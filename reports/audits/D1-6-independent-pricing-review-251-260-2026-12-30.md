# D1.6 official pricing recheck — catalog IDs 251–260

Date: 2026-12-30  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Scope: ten existing profile records checked against official vendor sources. This is not final independent reviewer sign-off.

## Existing record reconciliation

- ID 251 Thinkific already existed in `pricing-2026-12-official-source-008.json`.
- IDs 252–255 already existed in `pricing-2026-12-official-source-041.json`.
- IDs 256, 258, 259 and 260 already existed in `pricing-2026-12-official-source-042.json`.
- ID 257 Dext already existed in `D1-6-pricing-profiles-101-120.json`.
- No new profile records were created; no catalog ID was duplicated.

## Current official-source findings

| ID | Vendor | Rechecked facts | Disposition |
|---:|---|---|---|
| 251 | Thinkific | Current public plans: Start $109/month or $82 annual equivalent; Grow $219/$164; Expand $499/$374. Basic is a legacy plan for existing customers only ($54 monthly or $40 annual equivalent); not shown on current acquisition page. 30-day trial; no free plan. | Added current pricing and pricing-update evidence; added Basic as a legacy plan, not a current acquisition tier. |
| 252 | Kajabi | Basic $179/month or $1,716/year ($143 monthly equivalent); Growth $249/$2,388 ($199 equivalent); Pro $499/$4,788 ($399 equivalent). Parked is a limited $29/month state, not a full plan. 14-day trial and separate 30-day money-back guarantee. | Added current pricing and help evidence; USD and annual upfront totals reconfirmed. |
| 253 | LearnWorlds | Starter $49/$44 annual equivalent; Pro Trainer $99/$79; Learning Center $299/$249; Corporate custom. Starter: 1,000 monthly active learners, 1 admin, 300 regular AI credits and $5 enrollment fee; Pro Trainer: 2,000 learners/5 admins/500 credits; Learning Center: 2,000/25/1,000. 30-day trial, no card, but some commercial features unlock only after purchase. | Added current evidence; ISO currency remains unconfirmed, so numeric price fields remain null. Temporary 15% monthly discount and 10x AI-credit promotion are not treated as standard pricing. |
| 254 | Sage UK | Sage Sole Trader Free £0; Sole Trader £7/month; Accounting Start £20, Standard £43, Plus £59; VAT excluded. Start/Standard/Plus offer one month free; 90% discount for the first three months is a separate promotion. | Added current pricing and trial evidence; kept Sole Trader Free distinct from the paid-product trial and Sage Intacct. |
| 255 | Zoho Books US | Free $0/org/month (1 user + 1 accountant; annual revenue threshold $50,000); Standard $20/$15 annual, Professional $50/$40, Premium $70/$60, Elite $150/$120, Ultimate $275/$240. Paid user limits 3/5/10/10/15; invoice limits 5k/10k/25k/100k/100k yearly; Premium 3 locations, Elite/Ultimate 8. 14-day paid-plan trial. | Added current price and plan-limit evidence; kept Free plan distinct from paid-plan trial. |
| 256 | Expensify | Submit free/no card; Collect $5 per unique member/month; Control custom from $9/member/month. Collect/Control have 30-day trials. Control has separate pay-per-use and annual commitment rates; qualifying Expensify Card use can reduce rates. | Added current pricing and Help Center evidence; added Control annual/overage and card-discount limits. |
| 257 | Dext | Business $25.21/month equivalent, $302.50 billed annually, 250 documents/month and 5 users. AI Assist $10.50/month promo through Jan 31, 2027; Commerce Lite from $7.50; Vault free to 100MB then from $4; Line Item and Supplier Statement Extraction from $20.50/month or $0.50/document; Bank Statement Extraction from $13/month or $0.32/document. Trial is a couple of weeks/no card; exact duration unstated. | Added current pricing evidence and add-on/usage records. Permanent free-plan status left unknown; free trial remains separate from free add-ons/credits. |
| 258 | BILL | Spend & Expense Partner is free-to-use for accounting partners and their clients; AP & AR Essentials $49/user/month, Team $65, Corporate $89, Enterprise custom. Paid AP & AR trial available in most cases; duration unspecified. | Added current evidence; free-plan status changed to limited/partner-only, not a universal self-serve free tier. |
| 259 | Brex | Essentials $0/user/month; Premium $12/user/month; Enterprise and Smart Card custom. No trial duration is stated. | Added current pricing evidence; free Essentials and paid Premium kept distinct. |
| 260 | Airwallex | US pricing page: Explore $0/month with $10,000 combined Wallet/Yield balance or $29/month without; up to 5 free Spend users. Grow $12/active Spend user/month plus platform fee, up to 250 users; Accelerate custom. One-month Explore subscription-fee trial. A recent official blog instead says $0 with no minimum balance and up to 10 free Spend users. | Added both current official sources and retained the conflict explicitly; do not silently choose one. Transaction fees remain separate from subscription fees. |

## Official source URLs

- Thinkific pricing: https://www.thinkific.com/pricing/
- Thinkific 2026 plan update: https://support.thinkific.com/hc/en-us/articles/41582716364567-Thinkific-s-2026-Plan-Pricing-Update-What-It-Means-for-You
- Kajabi pricing: https://www.kajabi.com/pricing
- Kajabi plan help: https://help.kajabi.com/en/articles/18440112-kajabi-plans-and-pricing
- LearnWorlds: https://www.learnworlds.com/pricing/
- Sage UK pricing: https://www.sage.com/en-gb/pricing/
- Sage UK trials: https://www.sage.com/en-gb/products/free-trials/
- Zoho Books US: https://www.zoho.com/us/books/pricing/
- Expensify: https://www.expensify.com/pricing
- Expensify billing guide: https://help.expensify.com/articles/new-expensify/billing-and-subscriptions/explore-plans-subscriptions-and-pricing/Understand-Expensify-Pricing
- Dext US: https://dext.com/us/business/pricing
- BILL: https://www.bill.com/product/pricing
- Brex: https://www.brex.com/pricing
- Airwallex US: https://www.airwallex.com/en-us/pricing
- Airwallex US free-account article: https://www.airwallex.com/en-us/blog/does-airwallex-offer-a-free-business-account

## Files changed

- `pricing-2026-12-official-source-008.json` — ID 251.
- `pricing-2026-12-official-source-041.json` — IDs 252–255.
- `pricing-2026-12-official-source-042.json` — IDs 256, 258–260.
- `D1-6-pricing-profiles-101-120.json` — ID 257.
- This audit report.

## QA and acceptance

Scoped structural validation found all ten IDs exactly once in the checked manifests, with no broken evidence references or current pricing URL/date mismatches. All ten review states remain `in_progress`; no claim was promoted to verified.

Exact-head CI at `486660bb3798754c8599a4077d061a3305aade33`:
- Catalog foundation: 560/560 passed.
- BENITEZH push regression: 560/560 passed.
- BENITEZH PR regression: 560/560 passed.
- Zevara source PR regression: 623/623 passed.

No Vercel deployment was returned for this data-only commit; do not claim a fresh Preview for this head. Live official-source audit, evidence queue rebuild and persistence remain skipped; the full-catalog queue snapshot is stale. PR #208 remains Draft/open/unmerged; PR #209 remains a separate Draft. Main and Production unchanged.
