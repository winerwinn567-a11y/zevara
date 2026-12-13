# D1.6 — Official pricing source review (catalog IDs 201–205)

- Review date: 2026-12-13
- Catalog baseline: 1,250 tools
- Previous draft inventory: 195 profiles (IDs 1–195)
- Scope: source-research checkpoint only; not completed profile enrichment.
- Branch base: `work/d1-6-next-pricing-source-review-20261213`
- State: `research_ready`; every claim requires evidence reconciliation before profile creation or publication.

## Catalog identity verified

| ID | Exact catalog name | Category |
|---:|---|---|
| 201 | CloudTalk | Business Calling & Contact Center |
| 202 | Acuity Scheduling | Appointment Scheduling & Booking |
| 203 | SavvyCal | Scheduling & Calendar Management |
| 204 | Cal.com | Scheduling & Appointment Booking |
| 205 | Apollo.io | Sales Intelligence & Engagement |

## Official vendor source review

| ID | Product | Official source | Pricing/trial evidence captured | Cautions before structured enrichment |
|---:|---|---|---|---|
| 201 | CloudTalk | https://www.cloudtalk.io/Pricing/ | Vendor page shows per-user subscription plans; Essential is €29/user/month billed annually or €39 monthly on the captured page. The page also describes plan pricing from €25/user/month, numbers/minutes and AI voice agents as separate cost components, and an Expert 14-day trial with no card required. | Preserve plan name and selected locale/currency. Calling bundles, numbers, taxes, US/Canada recovery fee, AI agent usage and minimum contract can materially change total cost. Do not reduce total cost to a single starting price. |
| 202 | Acuity Scheduling | https://www.acuityscheduling.com/pricing | Page explicitly states all prices are USD and excludes applicable taxes. Starter $16/month annual-billing rate ($20 monthly), Standard $27 ($34 monthly), Premium $55 ($69 monthly). Seven-day trial, no credit card required. Calendar limits are 1, 6 and 36 respectively. | Store account-based pricing, annual/monthly rate separately, US-dollar locale as shown, and calendar limits. Text-message reminders have global availability qualifications. |
| 203 | SavvyCal | https://savvycal.com/pricing | Basic $10/user/month billed annually ($12 monthly); Premium $17/user/month annually ($20 monthly). Free account can connect calendars and set up links, but booking from links requires a paid plan. No self-serve free trial; 30-day money-back guarantee. | Do not label the free account as a full free booking plan. Do not misclassify refund guarantee as a trial. Seat unit applies to hosts; preserve annual and monthly rates separately. |
| 204 | Cal.com | https://cal.com/pricing | Individuals free forever for one user. Teams $12/user/month annual or $16 monthly; Organizations $28 annual or $37 monthly; Enterprise custom, annual pricing. Teams and Organizations show 14-day trials. | Preserve one-user limit on free plan, team/organization feature boundaries, billing cadence, and trial applicability. Add-ons/usage costs should be separately evidenced rather than silently included in base plan. |
| 205 | Apollo.io | https://www.apollo.io/pricing | Official pricing page shows Free $0 with 900 credits per seat/year granted monthly; Basic $49/seat/month billed annually with 30,000 credits/year; Professional $79/seat/month billed annually with 48,000 credits/year; Organization custom annual pricing. Basic and Professional show 14-day trial CTAs. | Credits are metered and unused credits do not roll over. Monthly billing prices were not reliably captured in this review. Critical use restriction: pricing page states standard plans are for internal business use; powering external products, sharing data with customers or resale is not permitted under standard terms. BENITEZH must not represent Apollo data as reusable marketplace/customer-facing data without written vendor authorization. |

## Evidence and interpretation rules

1. Prefer the vendor-owned pricing page and vendor billing documentation. Do not use third-party price summaries to populate numeric price fields.
2. Keep price, currency, region, billing interval and billing unit together. If any of those cannot be safely represented, retain a null structured numeric price and explain the source limitation.
3. A free account, free plan, free trial, demo, money-back guarantee and free feature tier are distinct states.
4. Separate base subscription fees from telephony usage, add-ons, credits, taxes, number rental and other variable charges.
5. No profile is marked `reviewed` or `verified` from this source scan alone. New profile records remain `in_progress` pending evidence references and independent review.
6. Apollo's internal-use-only restriction is a material licensing and product-compliance warning for BENITEZH's marketplace / external data use concept.

## Next implementation step

- Build the next five profile drafts against the repository schema only after checking current schema-required evidence fields and tests.
- Update baseline-dependent audit fixtures and expected counts before changing the 195-profile inventory.
- Run schema validation, duplicate-ID checks, official-source completeness checks, pricing consistency checks and full regression tests.
- Do not merge to Main, write Supabase or deploy Production as part of this research checkpoint.

## Integrity statement

This report records source findings for catalog IDs 201–205 only. It does not create five enriched profiles and does not increase the completed draft-profile count beyond 195.
