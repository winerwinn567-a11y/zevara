# D1.6 pricing-signal review — Mailchimp and Brevo
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: catalog IDs 2 and 3 from the 678-profile candidate-signal review queue.
This is a signal-context review only. No catalog fields were changed and no profile was promoted to verified.

| ID | Product | Signal reconciliation | Outcome |
|---:|---|---|---|
| 2 | Mailchimp | Free plan is limited to 250 contacts. Essentials and Standard have 14-day free trials. Standard starts at $20/month at 500 contacts and includes 6,000 monthly sends (12× contact limit). Current promotional display shows $17/month for 12 months when eligible; not the standard list price. | Price $20/month, free tier, 14-day trial and 6,000 sends are supported with plan scope. $17 is temporary promo, not baseline. The generic “Free Trial” and “Try free” signals refer to the same 14-day Standard/Essentials trial and should not be double-counted as separate trial offers. Sources: https://mailchimp.com/pricing/marketing/ and https://mailchimp.com/en/pricing/marketing/compare-plans/ |
| 3 | Brevo | Free forever $0, no card/time limit; 300 emails/day, up to 100,000 stored contacts, one marketing seat. Starter starts $9/month or $97/year for 5,000 sends/month and up to 500 contacts. Standard starts $18/month or $194/year for 5,000 sends/month and up to 500 contacts. Professional starts $499/month with 150,000 sends/month; Enterprise custom. Yearly subscription is 10% discounted. | All current queue signals $9, $97/year, $18, $194/year, $499, 5,000 and 150,000 emails are supported, but only with their corresponding tier/send/contact caps. Do not treat email volume as contact count. Sources: https://help.brevo.com/hc/en-us/articles/208589409-About-Brevo-s-pricing-plans and https://www.brevo.com/pricing/ |

## Completion accounting
- 2 profile signal sets reviewed against official pricing/help pages.
- Candidate price, free-plan, trial, usage-limit and billing-interval signals reconciled.
- No profile promoted to verified; no catalog data modified.
