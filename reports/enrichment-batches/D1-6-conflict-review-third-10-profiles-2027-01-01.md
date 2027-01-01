# D1.6 conflict review — third 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 67, 68, 69, 71, 72, 77, 79, 80, 85, 88 from the refreshed conflict queue.
This report records source findings only. No catalog profile data was edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 67 | Cursor | Official Cursor page shows Hobby as Free with limited Agent requests and Tab completions. Regional Start pricing is surfaced in INR for India, not the US/global plan basis. | Free Hobby supported. Do not infer a US starting price from localized INR results or older Pro pricing; exact current US/global price remains unconfirmed. Source: https://cursor.com/start |
| 68 | Sentry | New accounts start with a 14-day trial, then Developer Free. Team is $29/month, Business $89/month, Enterprise custom. | Free plan and 14-day trial supported. Queue candidate $26/$80/$29 values conflict with the current pricing page; use current $29/$89 for Team/Business only after region/billing basis confirmation. Source: https://sentry.io/pricing/ |
| 69 | Framer | Free plan $0. Basic $10/month and Pro $30/month on yearly billing; Enterprise custom with a Request Trial CTA. | Free plan and paid tier pricing supported. Trial is only explicitly shown for Enterprise in the excerpt; don't generalize it to all plans. Source: https://www.framer.com/pricing |
| 71 | Discord | Queue has candidate $2.99 and $9.99 Nitro prices, but an official current pricing page result was not obtained in this review. | Leave both prices and free-plan status unconfirmed; no third-party price substituted. Existing queue source: https://discord.com/nitro |
| 72 | Salesforce CRM | Free Suite $0 with 2 user licenses and no contract/card; Starter Suite $25/user/month billed monthly or annually; Pro Suite $100/user/month annually with contract. Free trial available without credit card. | Existing $25 value supported as Starter, but a permanent Free Suite now also exists. Do not conflate free tier with trial. Sources: https://www.salesforce.com/crm/free-crm/ and https://www.salesforce.com/crm/pricing/ |
| 77 | Freshsales | Free plan $0 up to 3 users; Growth $9/user/month annually; Pro $39; Enterprise $59. Freshsales Suite advertises a 14-day trial, no card required. | Queue's $9 is supported; $19 and $49 candidate values are stale/mismatched against current $39/$59. Distinguish Freshsales from Freshsales Suite. Sources: https://www.freshworks.com/crm/pricing-compare/ and https://www.freshworks.com/crm/signup/ |
| 79 | Copper | Basic $23/seat/month billed annually or $29 monthly; Professional $59 annually or $69 monthly; Business $99 annually or $134 monthly. Pricing page says start free/no credit card and offers a free trial. | Existing $23 annual Basic price supported. No permanent free plan is shown in the current pricing result; free trial is distinct. Source: https://www.copper.com/pricing |
| 80 | Attio | Free up to 3 seats. Plus starts $40/workspace/month annually or $50 monthly (includes 1 seat); Pro $100 annually or $125 monthly (includes 1 seat); additional seats priced separately. | Free plan supported. Do not use workspace totals as per-seat prices; preserve annual/monthly and included-seat basis. Source: https://attio.com/pricing |
| 85 | Tidio | Free plan $0; every new account starts with a 7-day Growth trial, no card. With Lyro AI, Starter $39/month or $390/year; Growth from $75/month or $750/year. Human-only Starter $29/month or $290/year; Growth $49/month or $490/year. | Queue's $33/$63 values are stale or plan-mixed. Reconcile prices by Lyro vs human-only and billing term. Source: https://help.tidio.com/articles/pricing/ |
| 88 | Wrike | Official page confirms Free at $0/user/month, no credit card required. | Free plan supported. Paid starting price and trial duration were not established by the retrieved official page excerpt; leave them unconfirmed. Source: https://www.wrike.com/price/ |

## QA notes
- 9 profiles have useful official-source findings; Discord remains unconfirmed pending a current official page capture.
- Key corrections: Sentry price candidates are stale; Freshsales Pro/Enterprise are $39/$59 rather than $19/$49; Tidio pricing must be split by Lyro AI vs human-only; Salesforce now lists a permanent Free Suite; Attio prices are workspace-based with included seats.
- No profile was promoted to verified and no catalog data file was edited.
