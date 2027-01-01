# D1.6 live official-source review — batch 001 (2026-12-29)

## Scope and evidence boundary

- Primary work: GitHub PR #208, branch `work/d1-6-missing-profiles-160-170-20261219`.
- Source-review batch: `job_d1b12b8e4d15909f5826985c`.
- 100 candidate URLs were initially queued from the conflict and no-extracted-signal queue. The first 29 completed before review found that several candidate URLs were not pricing pages; the remaining 71 queued operations were cancelled to avoid wasting requests.
- Batch outcome: 29 completed, 71 cancelled, 0 failed, 1 HTTP 403 response. Completed requests consumed 28.8 existing tool credits; no paid upgrade or purchase was made.
- This is a fresh source-page review, not independent claim verification. No record is promoted to `verified` by this report.

## Page-level findings

| Catalog ID | Vendor | Current page result | Evidence captured / disposition |
|---:|---|---|---|
| 1 | ActiveCampaign | Pricing page reachable | At 1,000 contacts: Starter $15/month equivalent billed yearly (monthly option $19); Plus $49/$59; Pro $79/$99; Enterprise $145/$179. Sends shown as 10,000 / 10,000 / 12,000 / 15,000 per month; seats 1 / 1 / 3 / 5. Pricing scales with contact count. Trial CTA is present; keep trial duration/card terms tied to separate official FAQ evidence. |
| 8 | Zoho CRM | Pricing page reachable | Free $0 for up to 3 users; Standard US$14/user/month; Professional US$23/user/month; Enterprise US$40/user/month. Bigin is a separate product family and must not be mixed into Zoho CRM plan records. Annual-vs-monthly billing toggle needs explicit capture before choosing a billing basis. |
| 18 | Slack | Candidate URL is an editorial article, not the pricing page | Article discusses Slackbot fixed per-person pricing on Enterprise+, but it is not adequate evidence for Slack plan prices. Do not update Slack plan amounts from this URL; use the canonical `https://slack.com/pricing` page. |
| 21 | ChatGPT | Pricing page reachable | Free $0/month; Go $8/month; Plus $20/month; Pro from $100/month. Page states Go/Plus/Business monthly and Business/Enterprise annual billing. Retain country/currency qualification when writing numeric fields. |
| 22 | Grammarly | Plans page reachable | Page displays a $0-today Pro trial and $12 price; the extracted page also states an email reminder two days before the trial ends. Trial duration and renewal cadence must be read from the surrounding terms before publishing a final numeric plan field. |
| 38 | Dropbox | Plans page reachable | Extracted plans show $7.99/month, $12/user/month and $19.20/user/month with yearly billing language. Currency/market was not explicit in the extracted lines; keep regional price unconfirmed until locale/checkout is confirmed. |
| 63 | Mistral Le Chat | Pricing page reachable | Page displays $14.99, $24.99, $50 and $74.99 price points and a Free plan. Do not assign these amounts to plans or billing terms without matching the complete plan labels/table columns; model API token prices are separate from Le Chat subscription plans. |
| 68 | Sentry | Official support article reachable, not the pricing page | Article explains Team at $26/month equivalent on annual commitment ($312/year) versus $29/month monthly; Business $80/month equivalent annually ($960/year) versus $89/month monthly. Treat as support-policy evidence and cross-check the canonical Sentry pricing page before changing plan fields. |
| 71 | Discord | Nitro page reachable | Nitro Basic $2.99/month and Nitro $9.99/month. Region and platform-specific checkout differences still need to be respected. |
| 72 | Salesforce | CRM pricing page reachable | Extracted US prices include $25 USD/user/month and $100 USD/user/month; page labels the latter as starting price, billed annually, contract required. Other currencies (EUR, AUD, GBP, JPY, SEK) appear separately and must not be converted or merged into US pricing. |
| 77 | Freshsales | CRM pricing page reachable | $9, $39 and $59 per user/month, billed annually. Official page describes a 14-day trial; after expiry users must select a paid plan to continue. |
| 85 | Tidio | Pricing page reachable | Free $0; StarterAI $33/month; GrowthAI starts at $63/month; PlusAI starts at $300/month; Premium contact sales. Paid plans have a 7-day free trial. Free plan includes 50 human conversations and 100 Flows visitors/month plus a one-time 50 Lyro AI conversations. Conversation quotas are selectable from 50 through 1,000/month. |
| 101 | Metabase | Pricing page reachable | Extracted cloud/self-hosted prices include $100/$90 per month for one tier and $575/$517.50 per month for Pro; first 5 or 10 users included depending on plan; 14-day trial. Enterprise starts at $20,000/year. Keep deployment mode and promotional/annual amounts separate. |
| 106 | Amplitude | Candidate URL is an account signup route, not a pricing page | No pricing claims extracted. Replace with canonical Amplitude pricing page before review. |
| 122 | WorkOS | Pricing page reachable | Page shows usage/credit-based and per-unit amounts ($65/$80/$100/$125 per unit in extracted content) and an annual-credit model. Do not treat these as a universal monthly subscription price; plan labels, units and billing context need matching. |
| 123 | Supabase | Pricing page reachable | Free $0; Pro $25/month; compute add-ons start at $10/month; additional usage is metered. The page also shows Enterprise pricing and compute tiers. Separate base subscription from compute/usage add-ons. |
| 126 | Redis Cloud | Pricing page reachable | Free $0; Essentials from $0.007/hour; Pro from $0.014/hour with a stated $200/month minimum; page also mentions first $200 free. This is usage-based/hourly pricing, not a flat starting monthly price. |
| 128 | WordPress.com | Candidate URL is an authenticated purchases page | No public pricing evidence. Replace with the public WordPress.com pricing page; do not infer from account purchase history. |
| 131 | Sanity | Pricing page reachable | Free $0 forever; Growth $15/seat/month; additional usage/add-ons include $299/month and other separately priced add-ons. Keep seat pricing, usage pricing and add-ons distinct. |
| 132 | Strapi | Cloud pricing page reachable | Extracted plan prices $35, $90 and $450; page also exposes API request, asset storage and bandwidth quotas plus add-on prices. Confirm exact plan labels and billing cadence from the pricing table before promotion. |
| 133 | Storyblok | Pricing page reachable | Starter Free; Growth $99/month monthly or $90.75/month billed annually; Growth Plus $349/month monthly or $319.91/month billed annually; Premium/Elite custom. Page describes a 45-day Growth Plus trial. API request, traffic, seats and AI credits are plan-specific limits. |
| 139 | Recurly | Pricing page reachable | Current page displays Starter $249/month plus 0.9% of billing volume, with first $40K of billings included monthly; a 90-day trial CTA; All-Access less than 1% of billing volume billed annually with a $1M billing-volume minimum; Shopify route 0.65% + $0.19/order. Currency code is not explicit in the extracted text. This fresh capture conflicts with the earlier note that fixed amounts were not currently disclosed; resolve against the current page and retain currency uncertainty. |
| 141 | Lemon Squeezy | Pricing page reachable | Ecommerce processing is $0/month to start and 5% + $0.50 per transaction; no trial or contract. Separate Email Marketing Free content is not established by this ecommerce page and must not be merged into the ecommerce plan. Currency code for the 50¢ amount is not explicit in the extracted text. |
| 142 | Dropbox Sign | Pricing page reachable | Essentials $15 USD/month or $10.05/month equivalent billed yearly; Standard $25 USD/user/month or $17.50 annual equivalent; Premium custom quote. Page shows a free-trial CTA; existing 30-day trial duration remains tied to the official FAQ evidence. |
| 143 | signNow | Pricing page reachable | Business $20/user/month monthly or $8 billed annually; Business Premium $30 monthly or $15 annually; Enterprise $50 monthly or $30 annually; Site License $1.50/signature invite. Official page states 7-day free trial and 100 signature invites/user/year. Currency code is not explicit in the extracted page text. |
| 146 | Tray.ai | Pricing page reachable | Free $0 with a one-time $100 starter credit; Pro $500/month with $100 monthly usage included; Team from $2,000/month with $250 monthly usage included; Enterprise custom. Usage credits are shared across Tasks, HCUs and document-AI pages; no per-seat pricing. Currency code is not explicit in the extracted page text. |
| 149 | SE Ranking | Subscription page reachable | Page shows $129 and $279 list amounts and $103.20/$223.20 discounted amounts, with free-trial CTAs and API credits/page-audit limits. Match each amount to its exact plan, billing term and promotion eligibility before changing numeric fields. |
| 155 | Lucidchart | Official trial page reachable | Free plan and a 7-day trial are shown; Individual $9/month plus tax. A Team amount appears elsewhere in Lucid content but its billing cadence is not stated in this capture; keep Team numeric amount withheld. |
| 156 | Lucidspark | Candidate URL is an editorial guide, not the current pricing page | Page includes guide comparisons, not authoritative current billing terms. Replace with canonical Lucid pricing page; do not use this guide as current price evidence. |

## Queue hygiene and next actions

1. Keep the 4 unsuitable candidate URLs (Slack ID 18, Amplitude ID 106, WordPress.com ID 128, Lucidspark ID 156) out of claim-level review until canonical public pricing URLs are captured.
2. Keep the Sentry ID 68 support article as secondary official policy evidence only; cross-check canonical pricing.
3. Do not mark any of the 29 profiles independently verified. All extracted facts remain source candidates until plan identity, billing cadence, currency/region, promotional eligibility and usage basis are independently reviewed.
4. Refresh the full 1,250-profile source audit and review queue after this review. The current report-only queue snapshot predates this 29-page scrape.
5. Continue in non-overlapping batches of at least 100 valid canonical pricing URLs, not 100 arbitrary candidate URLs. Do not repeat already reviewed source pages.
6. Keep PR #208 Draft/unmerged; do not merge to Main or deploy Production. PR #209 remains a separate diverged branch and must not be merged blindly.


## Canonical-source correction follow-up — 2026-12-29

The four candidate URL problems were checked against the current vendor-owned public routes. Three profile records were corrected and one remains price-unknown:

| Catalog ID | Vendor | Current canonical source | Correction now recorded |
|---:|---|---|---|
| 18 | Slack | https://slack.com/pricing | Replaced the editorial article as the evidence source. Current page: Free $US0; Pro $US8.75/user/month monthly or $US7.25 annually; Business+ $US18 monthly or $US15 annually; Enterprise+ custom. The 50% offer is limited to eligible online monthly Pro/Business+ purchases within the first 7 days after team creation, for 3 months; annual and Enterprise+ are excluded. |
| 106 | Amplitude | https://www.amplitude.com/pricing | Replaced the signup route as the pricing evidence source. Free: 2M events/month, 10K session replays/month, unlimited seats, no credit card. Plus starts at $0 with first 2M events free, requires a card and scales by event volume; Growth/Enterprise custom. |
| 128 | WordPress.com | https://wordpress.com/pricing/ | Replaced the authenticated purchases route. Corrected annual equivalents: Personal $4/month, Premium $8, Business $25, Commerce $45; monthly prices are $9/$18/$40/$70. Two- and three-year terms have lower equivalents; tax excluded. The earlier $9/$18/$40 figures were monthly prices, not annual. |
| 156 | Lucidspark | https://lucid.co/pricing | Replaced the old blog guide as the active pricing URL. The canonical route redirected to Lucid app pricing but exposed no readable current numeric prices. The current Lucid Help Center plan overview lists Free, Individual, Team and Enterprise across Lucidchart/Lucidspark; Enterprise requires sales. Historical blog values ($9 Individual/$10 Team) lack billing cadence and remain withheld. |

The corresponding profile JSON files were updated in the D1.6 branch with dated evidence, explicit billing/promotion terms and preserved `requires_confirmation` / `in_progress` review status. No profile was promoted to `verified`. Sentry ID 68 remains supported only by an official Help Center article; canonical pricing-page cross-check is still required.
