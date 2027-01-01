# D1.6 conflict review — fourth 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 93, 96, 99, 100, 101, 103, 104, 106, 107, 108 from the refreshed conflict bucket.
This report records official-source findings. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 93 | Postman | Free $0; Solo $9/month billed annually; Team $19/user/month billed annually; Enterprise custom. | Free plan and paid prices supported. The page reviewed does not establish a free-trial duration; do not infer trial from “Get started.” Source: https://www.postman.com/pricing/ |
| 96 | Deel | Product-specific prices: ATS from $14/worker/month; Contractor from $49/contractor/month; Contractor of Record from $325/hire; EOR from $599/employee/month; PEO from $125/employee/month. | Do not store one generic starting price for Deel. Keep product/module and charging unit distinct; sales/demo-led purchase flow is not a free trial. Source: https://www.deel.com/pricing/ |
| 99 | FreshBooks | Standard USD list prices in the 2026 price-change notice: Lite $23/month, Plus $43/month, Premium $70/month; current page also displays an 80%-off 3-month promotion. | Existing $23 starting price supported as Lite list price, but separate standard and promotional price fields. Do not treat 30-day money-back guarantee as a free trial. Sources: https://www.freshbooks.com/pricing and https://www.freshbooks.com/2026-faq-price-change |
| 100 | Ramp | Ramp Free core card/expense software is free. Ramp Plus can be tried for 30 days. | Free plan and 30-day Plus trial supported. Paid Plus pricing was not exposed in the retrieved official excerpt; leave numeric price unknown. Sources: https://ramp.com/pricing/ and https://support.ramp.com/ramp-pricing-overview/ |
| 101 | Metabase | Open Source is free with unlimited users. Cloud Starter is $100/month with first 5 users included, plus $6/user/month after that; 14-day trial. Pro is $575/month plus $12/user/month after 10 included users. | The old $100 value is Cloud Starter, not a universal Metabase starting price; free self-hosted Open Source is separate. The $1.84 signal is not a plan price and should not be used as startingPrice. Sources: https://www.metabase.com/pricing and https://www.metabase.com/articles/start-free-open-source-or-cloud |
| 103 | Snowflake | Consumption-based pricing; self-service trial lasts 30 days or until $400 free credits are depleted, whichever comes first. AI features are disabled by default until a card is added. | Trial and usage-based billing supported. No permanent free plan established; $400 is trial credit, not cash price or recurring allowance. Sources: https://docs.snowflake.com/en/user-guide/admin-trial-account and https://www.snowflake.com/en/pricing-options/ |
| 104 | Databricks | Pay-as-you-go with product-specific DBU/CU rates. Work trial offers up to $400 in credits, typically 28 days/four weeks; Free Edition is a separate limited personal learning option. | Usage-based pricing supported. Distinguish commercial trial from personal Free Edition; cloud provider resource charges may still apply when using own cloud. Sources: https://www.databricks.com/product/pricing and https://www.databricks.com/try-databricks |
| 106 | Amplitude | Free plan has 2M events/month, 10K monthly session replays, unlimited seats and no card/time limit. Plus starts at $0 for first 2M events and then scales by event volume; Growth/Enterprise custom. | Free plan supported; freeTrial=no is consistent with the vendor saying this is not a trial. Usage-based model should be retained. Sources: https://amplitude.com/pricing |
| 107 | Mixpanel | Free forever; up to 1M events/month, 10K session replays/month and 1K monthly experiment users. Paid usage pricing starts at $0 with higher volume tiers. | Free plan supported; usage-based pricing supported. Do not treat “starts at $0” as a fixed paid subscription price. Source: https://mixpanel.com/pricing/ |
| 108 | PostHog | Free monthly allowances include 1M analytics events, 5K session replays, 1M feature-flag requests and more; pay-as-you-go above limits, no minimum spend or annual commitment required. | Free usage allowance and usage-based billing supported. The monthly reset applies to usage allowances, not a monthly subscription price. Sources: https://posthog.com/pricing and https://posthog.com/pricing?plan=free |

## QA notes
- 10/10 profiles checked against official vendor pages or documentation.
- Main corrections: Deel must be split by product and charging unit; FreshBooks promotions separated from list prices; Metabase free self-hosted vs paid Cloud; Snowflake/Databricks trial credits are not prices; Amplitude/Mixpanel/PostHog are usage-metered and should not be flattened into monthly subscription prices.
- No profile was promoted to verified and no catalog data file was edited.
