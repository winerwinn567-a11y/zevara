# D1.6 pricing-signal review — eight profiles with matched evidence
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: catalog IDs 9, 12, 16, 17, 20, 32, 35 and 36 from the 678-profile candidate-signal review queue.
This pass uses the existing captured official pricing-page contexts and does not repeat full vendor research. No catalog fields were changed and no profile was promoted to verified.

## Findings

| ID | Product | Signal reconciliation | Outcome |
|---:|---|---|---|
| 9 | Notion | Free $0/seat/month; Plus $10/seat/month; Business $20/seat/month; Enterprise custom. Free file upload limit is 5 MB per file, while storage is 512 MB. Plus storage 256 GB + 5 GB/added seat; Business 512 GB + 10 GB/added seat. Page history: 7 days Free, 30 days Plus, 90 days Business. | Price signals supported. The 5 GB signal is not the Free upload limit; it refers to paid upload capability. Distinguish per-file upload limit from total workspace storage. Source: https://www.notion.com/pricing |
| 12 | ClickUp | Free Forever $0; Core $9/user/month billed yearly (regular monthly $12); Business $17/user/month billed yearly (regular monthly $25). Free includes 60 MB storage, unlimited tasks and unlimited free members. | $9/$12 and $17/$25 are annual-effective vs monthly prices. “$20 value” is a marketing value for included features, not a subscription price. Preserve per-user basis and AI credit quotas. Source: https://clickup.com/pricing |
| 16 | Xero | Indonesia-localized pricing page shows Starter $32/month, Standard $54/month, Premium $82/month after a 90%-off first-3-month promotion ($3.20/$5.40/$8.20). | Queue price signals are promotional entry amounts and standard prices from a localized market page. Do not publish them as US/global rates; store region, promo period and renewal price separately. Source: https://www.xero.com/id/pricing-plans/ |
| 17 | Wave | Starter $0; Pro $19 USD/month (US) or $25 CAD/month (Canada). Temporary promo is $9.50/month for first 3 months. Card processing 2.9% + $0.60; Amex 3.4% + $0.60. | Free plan and $19 Pro price supported; promo must be separate. Transaction fees are not plan subscription prices. Source: https://www.waveapps.com/pricing |
| 20 | WooCommerce | Core platform is free with no monthly platform subscription and no revenue share. Hosting typically $25–$350/month; extensions $29–$299/year each; payment processor fees are separate. “Try it free” refers to a cost calculator, not a product trial. | Free model supported. $25–$350 is hosting cost range, not WooCommerce subscription; $29–$299 are annual extension costs. No time-limited free trial inferred. Source: https://woocommerce.com/pricing/ |
| 32 | Semrush | SEO Starter $139/month monthly or $117.33/month annual effective; SEO Starter + AI $199 monthly or $165.17 annual effective; Advanced $299 monthly or $248.17 annual effective. Starter includes 5 websites and 500 daily tracked keywords. | Price and billing signals supported. The “Try for free” CTA is not enough to assert a trial duration; leave duration unconfirmed unless separate terms are captured. Source: https://www.semrush.com/pricing/seo-ai-search/ |
| 35 | Make.com | Free plan includes 1,000 credits/month and 15-minute minimum run interval. Core $12/month ($1.20/1,000 credits), Pro $21/month ($2.10/1,000 credits); annual billing saves 25%. | $12/$21 paid tiers and 1,000 free credits supported. The 10,000 credits/month text is the calculator's selected volume, not the Free plan allowance. Preserve credit unit and schedule interval. Source: https://www.make.com/pricing |
| 36 | Buffer | Free: up to 3 channels, 10 scheduled posts/channel, 1 user. Essentials $5/month per channel ($60 billed yearly); Team $10/month per channel ($120 billed yearly). Paid plans offer 14-day free trial. | Free plan, paid prices and 14-day trial supported. $60/$120 are annual totals per channel; don't confuse them with monthly plan price. 1,000 API requests is a monthly API allowance, not an account seat limit. Source: https://buffer.com/pricing |

## Completion accounting
- 8 profile signal sets reconciled using already captured official source context.
- Corrected key category confusions: Notion per-file upload vs total storage; Make's calculator slider vs Free credits; WooCommerce hosting/extension costs vs platform fee; Xero localized promo vs renewal rate.
- No profile promoted to verified; no catalog data modified.
