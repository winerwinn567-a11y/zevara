# D1.6 Independent Pricing Claim Review — Catalog IDs 11–20

Review date: 2026-12-30  
Scope: official vendor-owned pricing sources, claim context and billing/seat/region caveats.  
No catalog profile JSON was changed. This note does not mark scraped claims `verified=true`; only explicitly supported findings are recorded.

| ID | Vendor | Official-source findings | Review disposition / correction |
|---:|---|---|---|
| 11 | Asana | Official pricing page shows Personal $0 for up to 2 users; Starter $10.99/user/month billed annually; Advanced $24.99/user/month billed annually; Enterprise contact sales. | Supported facts: Personal free plan and two-user limit; paid prices must retain per-user and annual-billing context. Source: https://asana.com/pricing?locale=en |
| 12 | ClickUp | Official pricing page shows Free Forever $0; Core $9/user/month billed yearly (regular price displayed as $12); Business $17/user/month billed yearly (regular price displayed as $25); Enterprise custom. | Supported facts: free plan and annual-billed paid prices. Promotional/discounted display must be distinguished from regular price and monthly billing. Source: https://clickup.com/pricing ; https://clickup.com/faqs |
| 13 | Figma | Official pricing page shows Starter Free; Professional Full seat $16/mo, Dev seat $12/mo, Collab seat $3/mo; Organization and Enterprise are billed annually and have separate seat prices. | Supported facts: Starter free and Professional seat-type prices. Never store one generic Figma price without seat type, plan, and billing mode. Source: https://www.figma.com/pricing/ |
| 14 | Canva | Official pricing page shows Free $0/month for one person; Pro $18/month for one person; Business $25/month per person. Promotional discounts may appear separately. | Supported facts: free tier and listed Pro/Business prices. Keep individual vs per-person Business distinction; do not copy temporary introductory discount as standard price. Source: https://www.canva.com/pricing/ ; https://www.canva.com/help/about-canva-teams/ |
| 15 | QuickBooks Online | Official US pricing page shows Simple Start regular $38/month with a displayed 50%-off promotion ($19/month) for the first 3 months. | Supported facts: regular list price and limited promotion are distinct. Store $38/month as regular price only if catalog's region is US; capture eligibility and promotion dates separately. Other tiers need their own direct capture. Source: https://quickbooks.intuit.com/pricing/ |
| 16 | Xero | No sufficiently detailed current official pricing result was obtained in this review pass. | Keep price, free plan/trial and billing interval as `requires_confirmation`; do not reuse third-party price summaries or old values. Official pricing page needs a direct capture: https://www.xero.com/us/pricing-plans/ |
| 17 | Wave | Official Wave page shows Starter $0 and Pro $19 USD/month billed monthly; a first-three-month promotional rate is separately displayed. | Supported facts: Starter free and Pro standard price $19 USD/month. Keep US vs Canada currency separate and do not replace list price with the temporary offer. Source: https://www.waveapps.com/accounting |
| 18 | Slack | Official Slack pricing page shows Free $0 forever; Pro $8.75/user/month monthly or $7.25/user/month annually; Business+ $18/user/month monthly or $15/user/month annually. Limited-time promotions are separately displayed. | Supported facts: free tier and standard paid rates with billing cadence. Store per-active-user billing basis; promotional price is not list price. Source: https://slack.com/pricing ; https://slack.com/pricing/paid-vs-free |
| 19 | Shopify | Official US page shows Basic $39/month monthly or $29/month annual; Grow $105 monthly or $79 annual; Advanced $399 monthly or $299 annual; Plus starts at $2,300/month. A separate Indonesia-localized page has IDR prices and must not be mixed into US target catalog. | Supported facts: US list prices and billing cadence. Target-market region is critical; don't mix IDR/local pricing into US values or temporary trial offers into recurring list price. Source: https://www.shopify.com/pricing ; localized reference only: https://www.shopify.com/id/pricing |
| 20 | WooCommerce | Official WooCommerce page describes core platform as free/open source with no monthly platform subscription and no revenue share. Hosting is estimated at $25–$350/month for most stores; extensions are commonly $29–$299/year each. | Supported facts: core platform has no subscription fee. Do not call the total solution cost-free: hosting, payment processing and optional extensions are separate variable costs. Source: https://woocommerce.com/pricing/ |

## Outcome

- 10 additional vendors reviewed; cumulative reviewed scope in this series: IDs 1–20.
- Xero price fields deliberately remain unresolved pending direct official capture.
- Product scope, region, currency, seat type, user count, billing cadence and temporary promotions must remain explicit.
- No profile JSON or verified flags were changed. This is a claim-review evidence note, not a completed catalog data mutation.
- Next: continue with IDs 21–30 in a non-overlapping block.
