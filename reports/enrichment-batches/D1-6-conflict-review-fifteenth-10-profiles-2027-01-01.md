# D1.6 conflict review — fifteenth 10-profile batch
Date: 2027-01-01
Branch: work/d1-6-missing-profiles-160-170-20261219
Scope: IDs 815, 824, 835, 839, 842, 850, 876, 921, 926, 927 from the refreshed conflict bucket.
This report records official-source findings. No catalog profile fields were edited and no profile is promoted to verified.

## Findings

| ID | Product | Official-source findings | Reconciliation decision |
|---:|---|---|---|
| 815 | Worldpay | Official UK ecommerce page uses custom pricing; fees depend on transaction type, payment method and commercial agreement. | Usage/transaction-based model supported; leave starting price unknown and preserve GBP/UK source context. Source: https://www.worldpay.com/en-GB/products/worldpay-ecommerce |
| 824 | PayEm | AWS Marketplace listing shows Basic Plus $5,000 per 12-month contract and Advanced $100,000 per 12-month contract (contact vendor for quote); contract durations of 12/24/36 months. | These are contract-level AWS Marketplace SKU prices, not monthly subscription prices. Preserve product tier, 12-month total and marketplace source; do not convert to generic monthly startingPrice. Source: https://aws.amazon.com/marketplace/pp/prodview-a7opgzjgkleya |
| 835 | Emburse Spend | Basic $8/user/month; Plus $12/user/month; Custom quote. Basic has a “Check Trial Eligibility” flow; Plus uses Book a Demo. | $8/$12 supported as per-user monthly prices. Do not mark a universal free trial; Basic eligibility must be checked. Source: https://www.emburse.com/products/spend/pricing |
| 839 | Checkfront | $99/month operator subscription plus 3% fee on online bookings; no fee on offline bookings. | Subscription and transaction fee must be separate. Region/currency may change price; no free plan/trial confirmed in current official pricing page. Sources: https://www.checkfront.com/pricing/ and https://www.checkfront.com/support/faq/ |
| 842 | Xola | No subscription fees; partner fee is 2.39% plus $0.30 per transaction in the US; rates vary outside the US. | Usage/transaction-based pricing supported. The $0.30 signal is the fixed component, not a standalone subscription price. Source: https://www.xola.com/pricing/ |
| 850 | SiteMinder | Two independent-property plans, SiteMinder and SiteMinder Plus; price is monthly per property and based on a 5-room property, but actual numeric amount is quote-led on current page. 14-day free trial. | Trial and per-property monthly model supported. Keep AUD market context; numeric starting price remains unknown because current page renders blank amount. Source: https://www.siteminder.com/pricing/ |
| 876 | REVIEWS.io | Free plan is limited to Shopify app users (25 review invites/month). Essentials $29/month, Start-Up $79/month, Grow from $175/month, Plus $500/month; 14-day trial and 20% annual discount. | Limited Free and trial supported. Keep Shopify-only eligibility and monthly invite caps; distinguish USD support-plan rates from localized AUD pricing display. Sources: https://www.reviews.io/front/pricingplans and https://support.reviews.io/en/articles/15862829-what-s-included-in-each-reviews-io-subscription-plan |
| 921 | Whova | Event App & Organizer Tools typically $2,800–$15,000 per event; Comprehensive Event Management $10,000–$30,000 per event. Attendee app is free; no mandatory annual subscription. | Per-event custom pricing supported. Do not store event-package prices as monthly subscription; preserve event size and selected-feature dependence. Source: https://whova.com/faq/who-pay-for-whova-how-much-it-cost/ |
| 926 | WebinarJam | Basic trial is $1 for 14 days (500 attendees, 2 hosts); Starter $39/month billed annually ($468/year) or $49 monthly. Annual discount up to 22%; 30-day money-back guarantee. | Queue's $1 is a paid trial fee, not startingPrice. Trial is 14 days, not free; money-back guarantee is separate. Source: https://webinarjam.com/plans_and_pricing/ |
| 927 | Livestorm | Permanent Free plan with no day limit: 30 attendee credits/year, 30-minute duration, 30 active contacts/month, up to 10 events per organization. | Free plan is supported; queue's no-free-plan value is incorrect. Paid plan price not established in this pass. Source: https://support.livestorm.co/article/23-trial-free-plan |

## QA notes
- 10/10 profiles have useful official-source findings or explicit unknown pricing.
- Main corrections: PayEm amounts are annual AWS Marketplace contract totals; Emburse Basic trial requires eligibility; Checkfront and Xola separate subscription from transaction fees; SiteMinder is per-property and quote-led; REVIEWS.io Free is Shopify-only; WebinarJam trial costs $1; Livestorm has a permanent limited Free plan.
- No profile was promoted to verified and no catalog data file was edited.
