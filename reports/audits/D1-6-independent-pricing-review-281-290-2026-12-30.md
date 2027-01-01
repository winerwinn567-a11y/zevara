# D1.6 official pricing recheck — catalog IDs 281–290

Date: 2026-12-30  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Scope: ten existing profiles checked against official vendor pricing/product sources. This is not final independent reviewer sign-off.

## Existing record reconciliation

- IDs 281–285 already existed in `pricing-2026-12-official-source-047.json`.
- IDs 286–290 already existed in `pricing-2026-12-official-source-048.json`.
- All ten IDs were found exactly once in the checked manifests. No new profile records were created.

## Current official-source findings

| ID | Vendor | Rechecked facts | Disposition |
|---:|---|---|---|
| 281 | SocialBee | Bootstrap $29/month or $24.20 annual equivalent; Accelerate $49/$40.80; Pro $99/$82.50; Pro50 $179/$149.20; Pro100 $329/$274.20; Pro150 $449/$374.20. Annual saves 16%; 14-day full Pro trial, no card; 30-day money-back guarantee separate. Add-ons: $10/user, $10/workspace, $15 per 5 profiles monthly. | Added current evidence, refreshed plan prices/limits and add-ons. |
| 282 | Planable | Basic $39/workspace/month or $390/year; Pro $59/month or $590/year; Enterprise custom, typically from $2,500/year. First 50 posts free, no time limit/no card; after that a paid plan is needed. Add-ons: Analytics $14/month, Social Inbox $9, Social Listening $99, extra posts $49 (Pro). | Added current pricing/help evidence and add-on plans; trial is limited by 50 total posts, not a permanent free plan. |
| 283 | Publer | Free forever: 1 user, 1 workspace, 3 social accounts (except X), 10 scheduled posts/account and 25 drafts. Professional $5/month or $4 annual equivalent; 7-day trial. Business $10/month or $8 annual equivalent; 14-day trial. No card; Enterprise custom. | Updated canonical pricing URL and refreshed free/trial/plan evidence. |
| 284 | Sendible | Core/Plus/Premium/Elite/Enterprise; 1/3/7/15/50 workspaces, unlimited users. Every tier has 14-day no-card trial. Premium example $199/month or $169 annual equivalent; other tier prices remain hidden in dynamic pricing controls. Extra workspaces $35/$30/$25/$20/$15 monthly; daily post limits 100/200/300/500/500 per workspace. | Added current pricing evidence and Premium price option; kept other tier prices null pending direct capture. |
| 285 | Loomly | Starter $65/month or $49 annual equivalent ($588/year), 12 social accounts/3 users; Beyond $332/month or $249 annual equivalent ($2,988/year), 60 accounts/unlimited users; Enterprise custom for 61+ accounts. "Start for free" does not state trial duration or card requirement. | Added current pricing evidence; root starting interval corrected to annual equivalent; trial and free-plan status left unknown. |
| 286 | Metricool | US USD selector: Free $0/month, 1 brand/20 scheduled posts. Starter $20/month annual equivalent or $25 monthly (5 brands; 10 brands $36 annual equivalent). Advanced $53 annual equivalent or $67 monthly (15 brands; 25 brands $85, 50 brands $159 annual equivalents). Annual savings up to 24%; add-ons extra. | Added current US USD pricing evidence and limits; EUR pricing remains separate. No free trial inferred. |
| 287 | Ecwid | Starter $5/month billed annually (10 products); Venture $35 monthly/$29 annual equivalent (100 products); Business $65/$49 (2,500 products); Unlimited $149/$119. 0% platform transaction fee; tax and app-store differences may apply. Billing currency varies by country. | Added current pricing and March 2026 price-update evidence; retained requires_confirmation for region-specific billing terms. |
| 288 | Shopware | Community Edition €0; Rise from €600/month with first 30 days free; Evolve from €2,400/month; Beyond custom. Paid prices exclude VAT; Community hosting and implementation are separate. | Added current pricing evidence and separated the Rise introductory month from the free Community Edition. |
| 289 | PrestaShop | Classic is a free self-hosted download; Hosted €29/month excluding VAT or €290/year (displayed as €24/month equivalent), includes hosting/install/support/services; 14-day free trial. | Added current offer page evidence; kept free download separate from hosted subscription/trial. |
| 290 | commercetools | Order-based, not GMV-based, with unlimited catalogs/channels/storefronts. Custom packages/add-ons include Premium Support, Audit Log Premium, B2B APIs, additional regions/connectors, performance testing and HIPAA compliance. No numeric price or universal trial published. | Added current pricing evidence; retained custom quote and no numeric price. |

## Official source URLs

- SocialBee: https://socialbee.com/pricing/
- Planable pricing: https://planable.io/pricing/
- Planable Help Center: https://help.planable.io/hc/en-us/articles/21715370520092-Questions-on-pricing
- Publer: https://publer.com/plans
- Sendible: https://www.sendible.com/pricing
- Loomly: https://www.loomly.com/pricing
- Metricool US pricing: https://metricool.com/pricing/
- Ecwid pricing: https://www.ecwid.com/pricing
- Ecwid pricing update: https://support.ecwid.com/hc/en-us/articles/25122701806108-Changes-to-the-Ecwid-plan-pricing-after-March-2-2026
- Shopware: https://www.shopware.com/en/pricing/
- PrestaShop offers: https://prestashop.com/prestashop-offers/
- PrestaShop Hosted: https://prestashop.com/prestashop-offers/hosted
- commercetools: https://commercetools.com/pricing

## Files changed

- `pricing-2026-12-official-source-047.json` — IDs 281–285.
- `pricing-2026-12-official-source-048.json` — IDs 286–290.
- This audit report.

## Acceptance and remaining work

Scoped structural validation found all ten IDs exactly once, with no broken evidence references or current pricing URL/date mismatches. All ten profiles remain `in_progress`; no claim was promoted to verified.

Next: exact-head CI for the data/report commits. Do not merge PR #208 or deploy Production based on this batch alone.
