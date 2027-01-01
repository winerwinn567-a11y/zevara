# D1.6 conflict review — twelfth 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 471, 523, 526, 528, 535, 540, 549, 550, 582, 658 from the refreshed conflict bucket.
This report records official-source findings. ID 526 is reconciled to prior completed research and is not re-researched. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 471 | Soda | A current official Soda pricing page with a public plan/price table was not found in this pass. | Keep plan, free status, trial and price unconfirmed. Do not infer from unrelated “Soda” products or third-party listings. |
| 523 | Mediatool / Camphouse | The supplied Mediatool URL resolves to Camphouse pricing. Camphouse uses dynamic pricing by advertiser/agency scale and product modules; its public page routes buyers to contact sales rather than listing a universal starting price. | Resolve product identity/rebrand mapping and keep pricing custom quote. Candidate $10/$500 values are not supported as general list prices. Source: https://camphouse.io/pricing |
| 526 | Planview | Prior completed source review exists for Planview and Projectplace; current queue still shows a free-trial candidate. | Do not repeat vendor research. Reconcile the existing saved review and evidence against the current profile; keep pending until catalog status is updated. Existing official source: https://www.planview.com/products-solutions/products/projectplace/projectplace-pricing/ |
| 528 | Productive | Official pricing is per paid seat with a minimum of 3 seats; 14-day free trial. Essential/Professional prices vary with monthly/annual billing and seat count. The retrieved pricing page shows $12/month and a 10-user total of $90/month on annual billing; monthly pricing page shows a $10/month entry display. | Preserve per-seat basis, minimum seats, billing cycle and seat total. The queue's $10 should not be stored as an unqualified one-user subscription price. Trial is 14 days. Sources: https://productive.io/pricing/ and https://help.productive.io/en/articles/2179591-how-billing-and-subscriptions-work |
| 535 | Pumble | Free plan available. Pro is $2.49/seat/month billed annually or $2.99/seat/month monthly. | Free plan supported; current Pro price is $2.49 annual effective or $2.99 monthly. Keep per-seat and billing period. Source: https://website.pumble.com/pricing |
| 540 | Nusii | Freelancer $29/month (1 user), Agency $49/month (3 users), Business $129/month (5 users). 14-day trial requires a card; 60-day money-back guarantee is separate. | Candidate $29/$49/$129 supported; $290 is not a plan price. Preserve included user/proposal limits and card-required trial. Sources: https://nusii.com/pricing/ and https://nusii.com/docs/account-settings/plans-and-billing/ |
| 549 | Zoho Analytics | Always Free: 2 users, 5 workspaces, 10,000 rows. Basic $24/month annual or $30 monthly; Standard $48/$60; Premium $115/$145; Enterprise $455/$575. 15-day trial, no card. | Free plan, $24 annual starting rate and 15-day trial supported. Keep user/row limits and monthly/annual rates. Sources: https://www.zoho.com/analytics/pricing.html and https://www.zoho.com/analytics/pricing-comparison.html |
| 550 | Zoho Campaigns | Free up to 500 contacts, 2,000 emails/month and 5 users. Standard starts at $3/month billed annually; Professional from $4.50/month annual. 14-day trial, no card. | Free plan, $3 annual effective starting price and 14-day trial supported. Price scales with contact count; keep contact and send caps. Source: https://www.zoho.com/campaigns/pricing.html |
| 582 | MarketMuse | No current official public price table was retrieved in this pass. | Leave pricing model, free plan, trial and starting price unconfirmed until official vendor evidence is captured. |
| 658 | Fresha | Independent plan $19.95/month; Team $14.95 per bookable team member/month; 7-day trial. Marketplace new-client acquisition commission is 20% (minimum $6); returning clients are free. Payment processing and terminal fees are separate. | Subscription and marketplace transaction fees must be separate fields. Do not claim the whole service is free because marketplace listings have no upfront fee. Sources: https://www.fresha.com/pricing and https://www.fresha.com/for-business/features/marketplace |

## QA notes
- 8 profiles have useful current official-source findings; Soda and MarketMuse remain unconfirmed.
- Planview was deliberately not re-researched because prior work exists.
- Main corrections: Mediatool URL maps to Camphouse; Productive's pricing is seat/minimum-seat dependent; Pumble $2.49 is annual-effective, $2.99 monthly; Zoho plans are contact/row/user-limited; Fresha has distinct subscriptions, payment fees and new-client marketplace commission.
- No profile was promoted to verified and no catalog data file was edited.
