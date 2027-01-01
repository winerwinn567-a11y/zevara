# D1.6 conflict review — sixth 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 133, 135, 136, 139, 141, 142, 143, 146, 149, 155 from the refreshed conflict bucket.
This report records official-source findings. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 133 | Storyblok | Starter is free forever; Growth $99/month or $90.75/month annual rate; Growth Plus $349/month or $319.91/month annual rate. Every new space gets a 45-day Growth Plus trial, no card required. | Free plan, paid prices and 45-day trial supported. Preserve Starter seat/traffic/API limits and separate monthly vs annual price. Source: https://www.storyblok.com/pricing |
| 135 | BigCommerce | Core is $39/month month-to-month or $29/month billed annually; Growth $105 monthly or $79 annual; Scale $399 monthly or $299 annual. Free trial CTA is present, but duration is not shown in the retrieved page. | Existing $39 value supported as monthly Core price, but $29 is annual effective rate. No permanent free plan evidenced. Trial duration remains unconfirmed. Source: https://www.bigcommerce.com/pricing/ |
| 136 | Adyen | No setup fee or monthly fee; pay per transaction. Published processing fee is $0.13 plus a payment-method-specific fee (e.g., card/interchange or local method). | Usage/transaction-based model supported; no fixed starting subscription price. Do not encode $0.13 as a universal all-in rate. Source: https://www.adyen.com/pricing/ |
| 139 | Recurly | A current official pricing page result was not obtained in this pass. Queue signals show $249/month and usage-related $40/$1/$0.19 candidates, but these were not independently verified. | Leave all price and billing fields unconfirmed. Do not use third-party sources or infer a price from the candidate text. Existing queue source: https://recurly.com/pricing/ |
| 141 | Lemon Squeezy | Ecommerce has no monthly charge; transaction fee is 5% + $0.50 per sale. Email marketing is $0/month up to 500 subscribers, then subscriber-based charges. Vendor says free to start, no trial or contract. | Do not mark a generic recurring free plan or monthly starting price. Model as transaction-fee-based ecommerce plus a separate subscriber-based email product. Source: https://www.lemonsqueezy.com/pricing |
| 142 | Dropbox Sign | Essentials $15/month or $10.05/month billed annually ($120.60/year). Standard $25/user/month or $17.50/user/month billed annually; Premium custom quote. Trial CTA available. | Existing $15 and $10.05 candidates are supported but represent different billing terms. No permanent free plan established; trial duration not confirmed. Source: https://www.dropboxsign.com/products/dropbox-sign/pricing |
| 143 | signNow | Business $20/user/month monthly or $8/user/month annually; Business Premium $30 monthly or $15 annually; Enterprise $50 monthly or $30 annually. Free trial is offered. | Existing $8 annual price supported. Preserve per-user and annual/monthly distinctions; trial duration not confirmed by source excerpt. Source: https://www.signnow.com/features/signnow-plans-and-pricing |
| 146 | Tray.ai | Free $0, no time limit, one workspace and one-time $100 starter usage credit. Pro $500/month with $100 monthly usage included; Team from $2,000/month with $250 monthly usage included; Enterprise custom. No seat charges. | Free plan and paid pricing supported. The $100 figure is a one-time starter credit, not a monthly subscription price. Source: https://tray.ai/pricing/ |
| 149 | SE Ranking | Core $129/month monthly or $103.20/month billed annually; 14-day free trial, no credit card. Growth $279 monthly or $223.20 annual. | Existing $103.20/$129 candidates supported as annual/monthly Core rates. Preserve 14-day trial and no-card condition. Source: https://seranking.com/subscription.html |
| 155 | Lucidchart | Free plan includes 3 editable documents and 60 shapes per document. 7-day free trial; Individual plan $9/month plus tax. | Free plan, 7-day trial and $9/month Individual price supported. Source: https://lucid.co/lucidchart/trial |

## QA notes
- 9/10 profiles have useful official-source findings; Recurly remains unconfirmed.
- Critical distinctions: BigCommerce monthly vs annual Core rates; Adyen's fee is per transaction plus payment method fee; Lemon Squeezy has no monthly ecommerce fee but charges transaction fees; Tray's $100 free credit is one-time; Dropbox Sign and signNow are per-user/per-seat products.
- No profile was promoted to verified and no catalog data file was edited.
