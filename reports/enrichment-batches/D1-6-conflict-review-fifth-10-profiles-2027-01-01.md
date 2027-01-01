# D1.6 conflict review — fifth 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 110, 122, 123, 124, 126, 127, 128, 130, 131, 132 from the refreshed conflict bucket.
This report records official-source findings. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 110 | Pendo | Pendo Free forever supports up to 500 monthly active users. A 30-day free trial provides access to the full platform. | Free plan and 30-day trial supported; preserve 500 MAU limit and distinguish free tier from trial. Source: https://www.pendo.io/pricing/ |
| 122 | WorkOS | AuthKit user management is free up to 1M monthly active users; additional 1M MAUs costs $2,500/month. SSO and Directory Sync are $125/connection/month for 1–15 connections, with volume discounts. Staging environments are free; production requires payment method. | Free tier is product-specific, not a universal free WorkOS plan. $125/$100 are per-connection prices for different volume tiers; $2,500 is per additional 1M MAUs. Source: https://workos.com/pricing |
| 123 | Supabase | Free plan $0. Pro is $25/month, includes $10/month compute credits; Micro compute is $10/month and covered by that credit. Additional compute/storage/egress may add charges. | $25 is the Pro plan price; $10 is a compute resource price/credit relationship, not a second starting subscription. Preserve project-level compute billing. Sources: https://supabase.com/pricing and https://supabase.com/kb/faqs/platform/database-only-cost |
| 124 | Neon | Free plan costs $0/month with usage allowances; Launch and Scale plans charge for usage, with no minimum monthly fee. | Free plan and usage-based pricing supported. Do not infer a fixed monthly starting price from usage rates. Source: https://neon.com/docs/introduction/plans |
| 126 | Redis Cloud | Redis Cloud Free is always $0 for a 30 MB database. Essentials paid tiers start from $0.007/hour (minimum about $5/month); Pro starts from $0.014/hour with a $200/month minimum. | Free plan and usage-based paid model supported. Preserve separate Essentials vs Pro minimums and memory-size basis. Sources: https://redis.io/pricing/ and https://redis.io/docs/latest/operate/rc/subscriptions/view-essentials-subscription/essentials-plan-details/ |
| 127 | Wix | Free plan $0. Paid Light/Core/Business/Business Elite rates vary by market and billing term; official pages display country-specific taxes/promotions and annual-billing prices. | Free plan supported. Do not store a single global USD starting price without region, term and checkout basis. Sources: https://www.wix.com/plans and https://www.wix.com/pricing |
| 128 | WordPress.com | Free plan $0 with no expiration. Personal is $4/month billed annually, $9/month billed monthly; lower effective rates apply for 2- or 3-year prepayment. | Existing $4 annual value supported. Distinguish monthly, annual and multi-year effective monthly prices. Source: https://wordpress.com/pricing/ |
| 130 | Contentful | Free $0 forever with 10 users, 100K API calls/month and 50 GB CDN bandwidth. Lite is $300/month; Enterprise custom. | Free plan and $300 Lite starting tier supported. Keep included usage/user limits; no trial duration confirmed. Source: https://www.contentful.com/pricing/ |
| 131 | Sanity | Free forever with up to 20 seats. Growth is $15/seat/month; Enterprise custom. Growth has a “Try for free” CTA, but no duration is stated in the excerpt. | Free plan and $15/seat/month Growth price supported. Do not infer trial length from CTA. Queue $299/$799 signals correspond to add-ons, not the base plan; $15 is per seat. Source: https://www.sanity.io/pricing |
| 132 | Strapi | Strapi Cloud Starter $35/project/month, Pro $90/project/month, Business $450/project/month. | Existing $35 starting price supported for Strapi Cloud Starter. Preserve per-project billing and separate Cloud from self-hosted open-source Strapi. Source: https://strapi.io/pricing-cloud |

## QA notes
- 10/10 profiles checked against official vendor pages/docs.
- Main corrections: Pendo's 500-MAU free tier; WorkOS is per-product metered; Supabase compute is distinct from Pro subscription; Neon and Redis are usage/memory based; Wix is region-dependent; Sanity add-on prices must not be confused with base plans; Strapi Cloud is per project.
- No profile was promoted to verified and no catalog data file was edited.
