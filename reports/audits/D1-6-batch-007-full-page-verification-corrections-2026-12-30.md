# D1.6 Batch 007 — full-page verification corrections

Date: 2026-12-30
Firecrawl job: `job_cc22083f42174d9be6cafcd4`
Related capture report: `D1-6-official-pricing-page-capture-batch-007-2026-12-30.md`

This addendum records exact source text from full page captures. It supersedes any compressed summary in the batch report where the detail differs. It remains evidence triage only; no profile JSON was changed and no claim is marked verified.

## Corrections and exact plan context

| Catalog ID | Product | Exact official-page context | Interpretation |
|---:|---|---|---|
| 968 | Consensus | Free $0/mo with limited usage; Pro $12/mo or $144 annually; Deep $45/mo or $540 annually. | The paid tiers are explicitly named Pro and Deep. The monthly and annual values are both displayed; do not infer an annual commitment requirement from the display alone. Student/faculty/clinician discounts are conditional. |
| 1006 | Langfuse Cloud | Hobby Free with 50k units/month, 2 users and 30 days data access. Core $29/month with 100k units/month included; Pro $199/month with 100k units/month included; Enterprise $2,499/month with 100k units/month included. Additional usage starts at $8/100k units with graduated volume rates. Optional Teams add-on $300/month. | Correct prior compressed summary: Hobby has 50k units, not 100k. Distinguish Cloud plans from free self-hosted open-source edition; paid-plan usage is separate from base price. Yearly commitment is optional subject to minimum contract value. |
| 7 | Pipedrive | Lite US$14, Growth US$39, Premium US$59, Ultimate US$79 per seat/month billed annually; 14-day trial, no credit card required. | VAT excluded; preserve annual billing and per-seat unit. |
| 15 | QuickBooks Online | Standard displayed list prices: Simple Start $38/mo, Essentials $85/mo, Plus $140/mo, Advanced $340/mo. Page simultaneously displays a $1/month for 3 months promotion, with promotional plan amounts $19, $42.50, $70 and $170/mo. A separate QuickBooks Free product is also listed. | Store recurring/list price and time-limited promotion separately; do not merge QuickBooks Free with paid tier pricing. |
| 329 | Firebase | Spark is no-cost with product-specific usage limits; Blaze is pay-as-you-go. $300 credit is conditional (“if eligible”). Product rows have individual quotas/rates. Cloud SQL for PostgreSQL has a product-specific 3-month no-cost trial, with later cost varying by region/configuration. | Not a single fixed monthly SaaS subscription. Record product-specific usage rates and trial conditions only. |
| 333 | Prisma | Free $0/mo, Starter $10/mo, Pro $49/mo, Business $129/mo. Free includes 360 GB-hours, 4 vCPU-hours and 10 GB; paid tiers have overage rates. | Monthly price labels are explicit; usage limits/overages are separate. |
| 655 | CallTrackingMetrics | Marketing Lite $65/mo billed yearly (or $79 billed monthly); Marketing Pro $149 yearly (or $179 monthly); Sales Engage $274 yearly (or $329 monthly); Enterprise $1,999 billed monthly. First-month plan-fee promotion; usage charges additional. | Preserve monthly equivalent and billing cadence; promotional $0 plan fee for first month is not the recurring plan price. |
| 999 | Box | Developer free tier includes 10K API calls/month; a separate Free collaboration plan is for one user. Business starts at $70/user/month, annual billing only, minimum 3 users. API/AI/e-signing usage charges are separate. | Do not treat Developer free, one-user collaboration Free, or metered API rates as one tier. |
| 1067 | LottieFiles | Individual tiers $9.99 and $19.99 per user/month billed annually; Team+ $24.99 per user/month billed annually; enterprise contact sales. | Per-user annual billing. Free animation library/preview access is not necessarily the same as a full paid plan. |

## CI evidence

For capture-report commit `48325d9fddbf6413de2b74bce42529bce324d77a`:
- BENITEZH regression tests run `52606286349`: success.
- Retained-site source regression tests run `52606286467`: success.

These are documentation/report commits, so they do not substitute for a new full-catalog audit. No data-profile mutation was included in this commit.

## Guardrails

- Captures: 40 total, 39 HTTP 200, 1 HTTP 404 (DeepL Write candidate URL).
- No profile JSON changed.
- No `verified=true` claims created.
- The 706-profile / 2,052-signal review queue remains open.
- Refresh the 1,250-profile full-catalog audit after future profile-data changes.
