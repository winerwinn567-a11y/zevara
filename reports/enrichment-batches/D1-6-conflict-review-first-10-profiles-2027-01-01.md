# D1.6 conflict review — first 10 profiles from refreshed queue
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 1, 8, 10, 11, 14, 18, 21, 22, 23, 24 selected from the latest 199-item conflict bucket.
Review standard: current vendor-owned pricing/support pages only. This note is evidence reconciliation, not a full plan-by-plan catalog rewrite. No catalog values are changed here.

## Findings

| ID | Product | Current official-source findings | Reconciliation decision |
|---:|---|---|---|
| 1 | ActiveCampaign | 14-day free trial, no credit card; 1,000 contacts annual prices start at $15/month, monthly prices start at $19/month. Paid plan prices vary by contacts and tier; trial permits up to 100 email sends and 1 user. | Trial is supported, but no free plan. Do not map paid-tier email sends (e.g. 12,000/15,000) to the trial. Starting price must retain contact count, plan and annual/monthly basis. Sources: https://www.activecampaign.com/free and https://www.activecampaign.com/about/faq |
| 8 | Zoho CRM | Free edition for up to 3 users. Standard starts at $14/user/month billed annually or $20 monthly; other tiers also have distinct annual/monthly prices. Paid editions can be tried for 15 days. | Free plan and trial are distinct. $14 is a Standard annual rate, not an all-plans monthly starting price. Preserve 3-user Free cap. Sources: https://www.zoho.com/crm/complete-feature-list.html and https://help.zoho.com/portal/en/kb/crm/crm-reference/introduction-to-zoho-crm/articles/specifications-zoho-crm |
| 10 | monday.com | Free forever for up to 2 seats. Basic starts at $9/seat/month billed annually (display varies with seat count and discounts). | Free plan and $9 annual Basic rate supported. Record seat count and annual billing; do not treat promotional discounts or team total as list price. Source: https://monday.com/pricing |
| 11 | Asana | Personal is $0 forever for up to 2 users. Starter is $10.99/user/month annually or $13.49 monthly; Advanced $24.99 annually or $30.49 monthly; Enterprise custom. | Existing $10.99 annual value supported; Free plan cap is 2 users. Source: https://asana.com/pricing?locale=en |
| 14 | Canva | Free plan is $0. Pro standard price shown as $18/month for one person; page also displays a temporary first-three-month promotion at $9/month. | Free plan supported. Store standard $18 price and keep promotional price separate with dates/eligibility; no generic $9 starting price. Sources: https://www.canva.com/pricing/ and https://www.canva.com/id_id/harga/ |
| 18 | Slack | Free is $0. Pro is $7.25/active user/month annually or $8.75 monthly. Business+ is $15 annually or $18 monthly. Enterprise+ custom. | Existing $8.75 monthly starting price supported for Pro; preserve annual rate, active-user basis and promo discounts separately. Sources: https://slack.com/pricing and https://slack.com/pricing/paid-vs-free |
| 21 | ChatGPT | Official pricing page lists Free at $0/month, Go at $8/month and Plus at $20/month (USD display). | Free/freemium status supported. Do not combine API credits or business/enterprise pricing with consumer plan starting price. Pro pricing was not independently reconciled in this pass. Source: https://chatgpt.com/pricing/ |
| 22 | Grammarly | Free is $0. Pro is $12/member/month billed annually or $30 monthly. Enterprise is Contact Sales. | Existing $12 annual value supported. Trial button is present, but this pass does not approve a trial duration or card requirement. Sources: https://www.grammarly.com/pro and https://www.grammarly.com/plans |
| 23 | Google Analytics | Standard Google Analytics is described by Google as free of charge. | Free standard product supported. Do not assign usage-based price or imply Analytics 360 is free; separate paid Analytics 360 commercial terms require their own source. Source: https://marketingplatform.google.com/about/analytics/ |
| 24 | Hotjar | Hotjar has merged into Contentsquare. New users cannot create a Hotjar account; new sign-up is via Contentsquare. Contentsquare offers a Free plan and 15-day Growth trial, no credit card. | Legacy Hotjar pricing/trial claims should not be represented as current new-customer Hotjar offers. Re-map current commercial offering to Contentsquare or clearly mark Hotjar as legacy/migrated. Sources: https://contentsquare.com/hotjar/ and https://support.contentsquare.com/hc/en-us/articles/37271913608721-Hotjar-is-now-part-of-Contentsquare-Plans-and-Pricing |

## QA notes
- 10/10 conflict records were checked against official vendor-owned sources or official vendor support.
- No price was treated as universal where seats, contacts, plan tier, region, term or promotion changes the amount.
- Hotjar requires product identity/availability correction, not merely a price refresh.
- ChatGPT Pro and Google Analytics 360 commercial terms remain unconfirmed in this pass.
- No profile was promoted to verified and no catalog data file was edited.
