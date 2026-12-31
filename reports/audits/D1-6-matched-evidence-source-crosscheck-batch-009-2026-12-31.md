# D1.6 matched-evidence source cross-check — batch 009

Date: 2026-12-31
Scope: Ten queue items already marked as having official evidence matches. This is a source-context cross-check, not a human approval and not a verified-status promotion.

## Cross-check results

| Catalog ID | Product | Current official-source observation | Disposition |
|---:|---|---|---|
| 43 | Airtable | Official pricing page confirms Free at no cost, Team at USD 20 per billable collaborator/month billed annually (USD 24 monthly), Business at USD 45 annually (USD 54 monthly), and Enterprise Scale custom. Official support page states the first workspace gets a 14-day Team trial; subsequent free workspaces do not. | Existing profile values are consistent. Keep trial eligibility scoped to first workspace; do not generalize to all workspaces. |
| 75 | Trello | Official pricing page confirms Free up to 10 collaborators/workspace, Standard USD 5/user/month annual or USD 6 monthly, Premium USD 10 annual or USD 12.50 monthly, and Enterprise USD 17.50 annual / USD 210 per user/year. | Existing plan values are consistent. Premium free trial is present, but duration and card requirement remain unknown. |
| 202 | Acuity Scheduling | Official page explicitly says all prices are USD, annual billing saves 20%, Starter USD 16 annual / USD 20 monthly, Standard USD 27 / USD 34, Premium USD 55 / USD 69, and all paid plans include a 7-day trial without a card. | Existing profile values and trial terms are consistent; free plan remains unknown. |
| 214 | Highspot | Existing queue is matched to the official pricing page. Search did not return a fresh readable copy in this pass; existing 2026-12-30 evidence records Good/Better/Best and sales-led custom pricing. | No new claim added. Retain current evidence and keep trial/free-plan unknown. |
| 236 | Lever | Current official pricing page presents a customized quote, Core Platform, and separately quoted Candidate Insights and AI Screening by VONQ add-ons; no public numeric price or billing cadence. | Existing quote-only treatment is consistent. Do not normalize a currency or interval. |
| 241 | Culture Amp | Official pricing FAQ says price depends on employee count, product and service tier; all products are billed annually. No public numeric price is disclosed. | Existing annual quote-only profile is consistent. |
| 247 | LearnUpon | Official pricing page lists Employees from 100 users, Customer Education from 300 users, and Associations from 150 users; each routes to a demo/quote. No numeric price is public. | Existing user minimums and custom-quote status are consistent; no trial inferred. |
| 312 | Qdrant | Current official page confirms Free Tier forever with one node (0.5 vCPU, 1 GB RAM, 4 GB disk); Standard is usage-based; Premium requires minimum spend; Hybrid/Private Cloud are sales-led. | Existing free/usage-based/custom tier treatment is consistent. Hourly billing detail is in official billing documentation; no fixed starting price. |
| 345 | Budibase | Official pricing page has multiple published page variants in current captures. One exposes self-managed Community free, Cloud Premium from USD 299/month, 14-day Cloud trial, and custom Enterprise/Dedicated; another variant omits or rearranges Cloud rates. | HOLD: retain no new price normalization until the canonical Cloud rate-card view is stable. Keep self-managed Community separate from managed Cloud. |
| 363 | Prezi | Official pricing page search result exposes 14-day trial and annual plan cards, but captures are several days/months old and the live page open did not expose the rate card. | HOLD: existing price and free-plan fields require a fresh readable canonical capture before re-confirmation. Do not treat stale search snippets as current price evidence. |

## Scope and safeguards

- Ten queue records inspected; eight had a readable current official pricing source in this pass, while Highspot and Prezi did not yield a fresh readable page capture.
- No profile JSON changed in this batch. This prevents the report from implying a new data update.
- No evidence was promoted to verified; all profiles remain in_progress.
- Budibase and Prezi remain explicit holds; do not copy conflicting or stale page variants into numeric pricing fields.
- This report does not close any queue bucket. Rebuild the full-catalog audit queue after any future profile-data changes.
- Sources were accessed through the vendor-owned URLs listed below on 2026-12-31.

## Official source URLs

- Airtable: https://airtable.com/pricing ; https://support.airtable.com/articles/2277136852
- Trello: https://trello.com/pricing
- Acuity Scheduling: https://www.acuityscheduling.com/pricing
- Highspot: https://www.highspot.com/pricing/
- Lever: https://www.lever.co/pricing
- Culture Amp: https://www.cultureamp.com/platform/plans-and-pricing
- LearnUpon: https://www.learnupon.com/pricing/
- Qdrant: https://qdrant.tech/pricing/ ; https://qdrant.tech/documentation/cloud/pricing-payments/
- Budibase: https://budibase.com/pricing/
- Prezi: https://prezi.com/pricing/
