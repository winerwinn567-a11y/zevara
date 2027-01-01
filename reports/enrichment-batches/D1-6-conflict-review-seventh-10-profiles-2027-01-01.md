# D1.6 conflict review — seventh 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 156, 167, 171, 173, 174, 176, 177, 178, 179, 180 from the refreshed conflict bucket.
This report records official-source findings. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 156 | Lucidspark | Free plan exists. Lucid's official plan guide distinguishes Free, Individual, Team and Enterprise; official Lucid product guide lists Individual at $9 and Team at $10/user/month. | Free plan supported; preserve plan type and seat basis. Trial CTA/eligibility not independently established by Lucid's current pricing docs in this pass. Sources: https://help.lucid.co/hc/en-us/articles/360056903132-Lucid-Plans and https://lucid.co/blog/the-ultimate-lucidspark-guide |
| 167 | Riverside | Current official pricing includes Free $0, Standard $19/month or $15/month billed annually, Pro $35/month or $24/month annually, Grow $45/$34, Webinar $99/$79. Pro/Grow/Webinar trial is 14 days. | Free plan exists in current pricing; older claims that Riverside has no free plan are outdated. Candidate $19 and $15 correspond to Standard monthly/annual, not one price. Sources: https://riverside.com/pricing/switch and https://support.riverside.com/hc/en-us/articles/5444564283549-Upgrade-or-change-your-subscription-plan |
| 171 | Synthesia | Basic Free $0/month with 500 credits/month and 10 minutes Studio video. Starter $19/month or $14/month billed annually; Pro $89/month or $59/month annually; Team from $99/month; Enterprise custom. | Free plan supported; preserve credits and annual/monthly distinction. No trial duration established. Sources: https://www.synthesia.io/pricing and https://www.synthesia.io/faqs |
| 173 | ElevenLabs | Free $0/month with 10K credits/month. Starter $6/month after first-month promo or $60/year (effective $5/month); Creator $22/month or $220/year; temporary introductory discounts are separately displayed. | Free plan supported; $6 monthly/$60 annual is Starter, not a universal starting price. Separate first-month promo from standard price. Source: https://elevenlabs.io/pricing |
| 174 | Murf AI | Free $0/month, no card; Creator $19/month or $228/year; Business $66/month or $792/year; Enterprise custom. | Free plan and paid prices supported. The “Try Business Plan for free” text does not establish trial duration or eligibility; do not mark trial yes without detail. Source: https://murf.ai/pricing |
| 176 | Otter | Basic Free $0 with 300 transcription minutes/month. US pricing shows Pro $16.99/user/month monthly or $8.49 annual effective rate; Business $30/user/month (promotional discount may be displayed). | Free plan supported. Preserve region, billing cycle and promotional pricing; do not collapse $8.49/$16.99 into one amount. Source: https://otter.ai/pricing?geo=US |
| 177 | Fireflies.ai | Free forever; Pro $10/user/month annual or $18 monthly; Business $19 annual or $29 monthly; Enterprise $39/user/month annual-only. | Free plan and per-seat paid prices supported. Preserve billing period; Enterprise is annual-only. Sources: https://fireflies.ai/pricing and https://guide.fireflies.ai/articles/3734844560-learn-about-the-fireflies-pricing-plans |
| 178 | Fathom | Free forever for individuals. Premium $16/user/month annual or $20 monthly; Team $15/user/month annual or $19 monthly (2-seat minimum); Business $25 annual or $34 monthly (2-seat minimum); Enterprise $35 annual. | Free plan supported. Queue $15/$19 signals map to Team, not the individual Premium plan; record minimum seat count and billing cycle. Source: https://www.fathom.ai/pricing |
| 179 | Genesys Cloud CX | Genesys Cloud CX 1 starts at $75/user/month billed annually; licensing can be Named, Concurrent or Hourly Interacting Charges. | Existing $75 annual starting price supported, but price basis depends on license type. Source: https://www.genesys.com/pricing |
| 180 | Five9 | Digital bundle $119/month/seat; Core $159/month/seat; Plus contact sales. | Existing $119 supported as Digital monthly seat price. Preserve seat basis and do not generalize to all bundles. Source: https://www.five9.com/pricing |

## QA notes
- 10/10 profiles have current vendor-source findings; Lucidspark's exact trial terms remain unconfirmed.
- Key corrections: Riverside now shows a Free tier; Otter and Fathom have distinct individual/team pricing; ElevenLabs and Synthesia display promotions alongside standard rates; Genesys license basis and Five9 per-seat basis must be retained.
- No profile was promoted to verified and no catalog data file was edited.
