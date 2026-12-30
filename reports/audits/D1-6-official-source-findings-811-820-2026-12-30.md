# D1.6 official-source reconciliation — IDs 811–820 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing merchant payments / BNPL profiles. Existing manifest records were checked before source work; all ten IDs already existed exactly once across the 806–815 and 816–825 manifests. No new catalog IDs or profile records were created.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 811 | Authorize.Net | [US pricing](https://www.authorize.net/sign-up/pricing.html) lists All-in-One at $25/month + 2.9% + 30¢ per transaction; Gateway-only at $25/month + 10¢ per transaction + 10¢ daily batch fee. No setup or gateway early-termination fee. Dollar/cent symbols are present, but ISO currency is not explicit in the captured text. | Refreshed evidence and billing notes; numeric price/currency remain null rather than infer USD. |
| 812 | Checkout.com | [Official pricing](https://www.checkout.com/pricing) offers tailored flat-rate or interchange-plus pricing based on business profile and risk category. No setup or account-maintenance fee; registered charities may qualify for free processing in operating countries. | Retained custom quote; charity program is conditional and not a universal free plan. |
| 813 | Mollie | [UK pricing](https://www.mollie.com/gb/pricing) lists online UK domestic consumer cards at 1.20% + £0.20; commercial/EEA cards 2.90% + £0.20; other cards 3.25% + £0.20; UK domestic Amex 2.50% + £0.20. In-person Pay as you go is £0/month; Pro is £20/month per terminal on a one-year contract. | Refreshed GBP/UK distinctions; kept online transaction pricing separate from in-person terminal subscription and EUR rates. |
| 814 | GoCardless | [Official pricing](https://gocardless.com/pricing) lists UK Standard 1% + £0.20 (cap £4), Advanced 1.25% + £0.20 (cap £5), Pro 1.4% + £0.20 (cap £5.60); custom for £1m+ annual revenue or bespoke needs. VAT excluded. | Refreshed current UK rates, caps and high-volume threshold. |
| 815 | Worldpay | [Official UK eCommerce page](https://www.worldpay.com/en-GB/products/worldpay-ecommerce) supports pay-as-you-go/no monthly commitment/no setup fee. One current extraction shows Essential consumer cards at 1.5% + £0.20 and Full at 1.3% + £0.20; another current extraction of the same official page summarizes 1.3% + £0.20 without tier distinction. Commercial cards/Amex are 2.9% + £0.20 in both. | Set `requires_confirmation`; preserve the discrepancy rather than choose one rate. |
| 816 | Nuvei | [Official global payments page](https://www.nuvei.com/offers/global-payment-methods) describes local acquiring in 53 markets, 720+ alternative payment methods and 150+ currencies; merchants are directed to contact Nuvei. Nuvei's [APM pricing documentation](https://docs.nuvei.com/documentation/control-panel-docs/settings/apm-pricing-management/) describes merchant-account-specific commissions and processing fees approved in the merchant control panel. | Kept custom quote and no numeric price; updated product/pricing evidence to current official pages. |
| 817 | Klarna | [Official merchant support](https://www.klarna.com/international/enterprise/merchant-support/how-are-fees-calculated/) says fees follow the merchant contract and detailed fee information is in Merchant portal Settlements. The official 2025 annual report describes geography-dependent ad valorem, fixed per-transaction or mixed pricing. | Kept contract-specific custom pricing; no processor or third-party rate substituted. |
| 818 | Affirm | [Official merchant FAQ](https://businesshub.affirm.com/hc/en-us/articles/5995432933652-Getting-started-with-Affirm-Frequently-asked-questions-before-starting) says merchant fees comprise an MDR plus transaction fee, varying by program, business size and risk. No integration, annual or monthly fee. | Kept custom quote; no universal public rate or third-party estimate entered. |
| 819 | Afterpay | [Official merchant help](https://www.afterpay.com/en-AU/help-merchant/50384973991577-How-do-Afterpay-fees-work) says approved purchases incur a fixed plus percentage fee, varying by online/in-store channel and governed by the merchant agreement. Online settlement is typically up to five business days, net of fees. | Kept custom quote; no universal numeric merchant fee inferred. |
| 820 | Sezzle | [Official merchant support](https://merchant-help.sezzle.com/hc/en-us/articles/360040495151-How-much-does-sezzle-cost), updated 30 Oct 2026, lists percentage-plus-fixed processing, a USD $15 monthly minimum management fee if order volume is below USD $300 in 30 days, and dispute fees ($5/$10/$30 under stated conditions). The [US merchant agreement](https://legal.sezzle.com/merchant/en-us) lists a standard 6.1% + USD $0.30 transaction fee, subject to risk/industry adjustment. | Refreshed evidence and conditions; retained merchant-specific rate caveat and no setup/sign-up costs. |

## Validation and safeguards

- All IDs 811–820 were present exactly once in the existing batch manifests: 811–815 in `pricing-2026-12-official-source-806-815-001.json`; 816–820 in `pricing-2026-12-official-source-816-825-001.json`.
- Existing records were updated in place; no catalog IDs or profile drafts were created.
- Pricing/evidence checkedAt dates refreshed to 2026-12-30. No reviewState was promoted; all ten remain `in_progress`.
- ISO currency was not inferred from bare dollar symbols. UK pence/pound values are kept scoped to UK pages. Worldpay's conflicting rate extraction remains explicitly `requires_confirmation`.
- Official-source reachability and capture are not independent claim verification. Full schema validation and exact-head CI are still required before considering any profile complete.
- No Main merge or Production deployment was performed.

## Next

Continue with IDs 821–830 only after reconciling their catalog identity and all existing manifests. Do not repeat 811–820.

## Cross-cohort integrity correction discovered during CI — 30 December 2026

- A full-catalog regression run exposed a pre-existing duplicate Coupa profile (ID 801): one richer record already existed in `pricing-2026-12-official-source-181-190-801-001.json`, while a second, thinner draft had been added to `pricing-2026-12-official-source-796-805-001.json`. The AWS Marketplace evidence from the newer draft was merged into the older authoritative profile, and the duplicate was removed from the 796–805 file. ID 801 now has one enrichment record; no profile data was discarded.
- The same regression found ID 820's new evidence URL had a case-sensitive canonical URL mismatch. The evidence and pricingPageUrl were aligned to the exact official Sezzle URL.
- A separate existing mismatch on Autodesk Forma (ID 725) was also found: the current pricingPageUrl pointed to an older URL while the 30-Dec evidence referenced the canonical Site Design purchase URL. The primary URL and plan evidence references were aligned; the Buildings bundle remains separately evidenced.
- A regression run on the intermediate commit `e77dd515` still failed only on the Autodesk Forma URL/date mismatch; that mismatch was corrected in commit `2b3f9b57`. Exact-head CI for the new head must complete before any pass is claimed.
- All work remains on the existing Draft PR #208 branch. No merge or Production deployment.

## Deployment and branch state after reconciliation

- PR #208 remains Draft/open/unmerged. Latest branch head is the report-only commit `862425d156dbadd84f7bf774ce1f3ebcbfc7cf67`; latest data/profile commit is `2b3f9b57b010b2824696e09f50e7da27ac1813d2`.
- The data-head CI checks all passed: Catalog foundation 560/560; BENITEZH regression 560/560; Zevara source regression 623/623. The later report-only commit changes only this Markdown report.
- GitHub Main remains `9350088f90df8fa3f533be63171f7cb2f4247045`.
- Vercel Production's latest READY deployment is still on commit `92c2af33298c07dbe1b366b46ff462e90360e17e`, not the current Main SHA. No Production deployment was triggered by this work.
- No Vercel Preview deployment was returned for the data/profile commit `2b3f9b57`; no fresh Preview is claimed.
