# D1.6 official-source review — catalog IDs 1207–1218

Date: 2027-01-01  
PR: #208 — Draft / unmerged  
Branch: `work/d1-6-missing-profiles-160-170-20261219`  
Data commit: `058b6a057603c17b72222394c019ee1f9f1ed619`

## Scope and no-repeat boundary

This is a current official-source refresh for the 1207–1218 catalog range, not creation of new profiles. The persisted 2026-12-31 queue shows candidate signals on several of these existing records. Before checking pages, the source URLs were reconciled against prior reports:

- ID 1213 Eventbrite uses the same canonical `https://www.eventbrite.com/organizer/pricing/` page already reviewed for Eventbrite Organizer ID 918 in `D1-6-official-source-findings-911-920-2026-12-30.md`. Reused; no new fetch or profile write.
- ID 1214 Hopin is the legacy identity for RingCentral Events and points to `https://www.ringcentral.com/pricing/events`, already reviewed for ID 929 in `D1-6-official-source-findings-921-930-2026-12-30.md`. Reused; no new fetch or profile write.
- IDs 1208 Bettermode and 1210 Tribe refer to the same current Bettermode product and canonical pricing page. One current page review supports both catalog aliases; do not count these as two distinct vendors.

## Current official-source findings

| Catalog ID | Product | Current source finding | Profile disposition |
|---:|---|---|---|
| 1207 | Circle | Official pricing page lists Professional USD 89/month, Business USD 199/month, Scale USD 419/month (displayed monthly equivalents based on annual billing), and Circle Plus custom. Prices exclude applicable taxes. Trial is 14 days, no card required. Circle Plus includes Email Hub with 10,000 contacts. | Corrected canonical pricing URL from a product/marketing page to `https://circle.so/pricing`; refreshed trial-card terms and Circle Plus contact detail. |
| 1208 | Bettermode | Starter USD 149/month billed yearly (USD 1,788/year) or USD 199/month billed monthly; Growth USD 1,500/month billed yearly (USD 18,000/year) or USD 1,750/month billed monthly; Premium custom. Starter/Growth have 14-day no-card trials. Starter limit: 10,000 members/5 collaborators; Growth: 25,000 members/10 collaborators. | Refreshed current pricing/trial evidence. |
| 1209 | Discourse | Official page states all prices are USD: hosted Free; Pro USD 100/month; Business USD 500/month; Enterprise custom. Staff seats: 2/5/15/unlimited; storage: 5/20/100/200+ GB; monthly emails: 20k/100k/300k/1.5M+; monthly page views: 500k/500k/500k/1M+. Trial CTA exists, but duration and card terms at trial start are not stated; page says no card required up front. | Updated canonical URL to `https://www.discourse.org/pricing.html`; preserved trial duration/card as unknown. Kept hosted service separate from free self-hosted open-source software. |
| 1210 | Tribe | Bettermode's current pricing page and company identity page establish that Tribe is the former name of Bettermode. Current prices/trial are the same as ID 1208. | Reused the same canonical page evidence as ID 1208; retained as a legacy catalog alias, not a distinct active vendor. |
| 1211 | Geneva | Current official About page describes the group-chat/community app. Official acquisition announcement confirms Bumble acquired Geneva and said existing groups would continue to be supported during an invite-only transition. No public subscription price, paid plan or trial terms are published in the checked official material. | Kept all numeric pricing null, pricing status `not_public`, free-plan and trial status unknown; removed the misleading pricing-page URL because the checked URL is a product page, not a pricing page. |
| 1212 | Luma | Official page states Free forever, unlimited events and guests, 500 weekly invite/newsletter sends, and 5% platform fee on paid events. Luma Plus is USD 59/month billed annually, with 0% platform fee and 5,000 weekly sends. Additional weekly-send bundles: 10k USD 50/month; 25k USD 200; 50k USD 400; 75k USD 600; 100k USD 800, billed annually. Stripe processing is typically 2.9% + USD 0.30 and is separate from the platform fee. | Refreshed pricing evidence and added the five official send-volume add-on options. Trial remains unknown; no trial inferred. |
| 1215 | EasyWebinar | Current holiday offer supersedes the expired Dec 22 offer. Through Saturday Jan 2, 2027 at 11:59 PM Pacific, annual plans paid upfront are 50% off: Launch USD 264 (regular USD 528), Growth USD 696 (regular USD 1,392), Pro USD 1,188 (regular USD 2,376), Scale USD 2,094 (regular USD 4,188). Monthly billing is 30% off for the first 3 months: USD 30.80 / 81.20 / 138.60 / 244.30, then standard monthly rates. Seven-day full-access trial requires a card. A separate 14-day money-back guarantee applies only to eligible annual-offer purchases. Overage: USD 0.78 per extra live attendee and USD 0.078 per extra automated viewer. | Replaced stale promotion expiry; added separate annual and monthly promotional price options, trial card requirement, refund distinction and overage terms. |
| 1216 | HeySummit | Current page confirms Starter USD 39 monthly or USD 32.50/month billed annually (USD 390/year); Growth USD 79 or USD 65.83 annual equivalent (USD 790/year); Success USD 189 or USD 157.50 annual equivalent (USD 1,890/year); Enterprise starts USD 10,000/year. 14-day trial; transaction fees 4%/2%/1% for Starter/Growth/Success. | Refreshed annual/monthly and plan-limit/fee evidence. Card requirement remains unknown. |
| 1217 | SponsorStack | Both Club Portal and Brand Portal have free tiers. Club Portal Pro GBP 19.99/month, Elite GBP 39.99/month; Brand Portal Elite GBP 19.99/month. Marketplace listing is free to seller; 15% booking fee is added for sponsor. Separate managed sponsor-finding service for selected clubs/athletes charges 25% on deals up to GBP 1,000, 22% up to GBP 2,000, 18% up to GBP 4,000, and 15% above GBP 4,000; commission is added on top of asking price. | Refreshed portal prices and separated marketplace/managed-service commissions from SaaS subscription fees. No trial terms stated; status kept unknown. |
| 1218 | Passionfroot | Current creator pricing page says creator core product is free and brand pays a 2% transaction fee; matched brand deals incur 15%. Help Center says 5% is charged to partners on creator-sourced deals and 15% applies to Partner Network deals, while labelling its fee schedule “Pricing as of Feb 2024”. It also says brands need a paid plan after a free trial, but amount/duration are not stated. USD 1,000 / USD 850 in the help article is an illustrative sponsorship/payout example, not a subscription price. | Set pricing status to `requires_confirmation` because current official pages conflict on the creator-sourced transaction fee (2% vs 5%). Preserved free creator product; brand trial exists but terms remain unknown. No fee selected as definitive. |

## Files changed

- `reports/enrichment-batches/pricing-2026-12-official-source-1206-1215-001.json` — IDs 1207–1215 (excluding ID 1213, reused prior evidence).
- `reports/enrichment-batches/pricing-2026-12-official-source-1216-1225-001.json` — IDs 1216–1218 (IDs 1219–1225 untouched).
- This report.

Ten existing profile records were refreshed in place (IDs 1207–1212, 1215–1218). IDs 1213 and 1214 were deliberately not rewritten because their exact canonical pricing URLs were already reviewed in the 911–920 and 921–930 reports. IDs 1208/1210 share one current Bettermode product/source. No new profile records were created.

## Validation and safeguards

- Every changed record retains `reviewState: in_progress`; no profile or claim was promoted to `verified`.
- Conflicting Passionfroot fees remain held as `requires_confirmation`.
- Geneva remains without a numeric price or inferred free tier.
- EasyWebinar's time-limited offer and 14-day money-back guarantee are not represented as a free trial; the separate seven-day trial is card-required.
- No Main merge, Production deployment, paid upgrade, subscription or purchase was performed.
- Exact-head CI and schema/regression validation are required before this data refresh can be accepted.
