# D1.6 independent pricing-context review — cohort 101–200
**Review date:** 2026-12-30  
**Packet source:** `reports/d1-6-pricing-review-packets.json` on `d1-6-audit-reports` (snapshot generated 2026-12-12)  
**Scope:** 100 profiles, contextual analysis of existing captured claims, and current official-page cross-checks for selected vendors.  
**Gate:** no profile JSON changed; no claim promoted to verified by this report.

## Cohort inventory

- 100 catalog profiles (IDs 101–200).
- 525 candidate claims in the historical packet.
- 52 profiles have no extracted claims.
- State distribution in the packet: 48 `needs_claim_review`, 42 `needs_source_discovery`, 10 `pricing_source_reachable_no_signal`.
- Candidate claim types: 178 price, 43 free-trial, 94 usage-limit, 133 billing-interval, 62 custom-quote, 15 free-plan.
- The packet is a dated capture. Treat every value as a candidate until rechecked for date, currency, billing period, plan, region and usage basis.

## Official-source cross-checks (selected profiles)

| ID | Vendor | Current official-page finding | Review disposition |
|---:|---|---|---|
| 101 | Metabase | https://www.metabase.com/pricing — Open Source is free with unlimited users; Starter $100/month or $1,080/year (displayed promo $90/mo); first 5 users included, then $6/user/month; 14-day trial. | Historical packet's $100/$90/$1,080 values are consistent, but distinguish list price, promotional display, annual total, included seats and incremental seats. Do not call $90 the monthly list price. |
| 102 | Qlik | https://www.qlik.com/us/da/pricing/starter — Starter $300/month billed annually for 10 users and 10 GB Data for Analysis; additional users can be bought, capacity cannot be expanded on Starter. | The $300 signal is a fixed annual-commitment entry bundle, not per-user pricing. Historical URL variants and other tiers must not be conflated. |
| 112 | Crazy Egg | https://www.crazyegg.com/pricing and https://www.crazyegg.com/faq — Starter $29/month; Plus $99/month; paid plans have a 30-day free trial (card required, no charge until trial ends). | Historical $29/$99 signals and trial are supported. Distinguish plan scope: heatmaps/recordings start at $29; A/B testing, popup CTAs and error tracking start at $99. |
| 115 | LaunchDarkly | https://launchdarkly.com/pricing/ — Developer is $0/month with 5 service connections and 1,000 client-side MAU; Foundation usage charges include $10/service connection and $8.33 per 1,000 client-side MAU billed yearly, or $12 and $10 monthly. | Do not treat $10/$12 as a general starting subscription price; these are usage-meter rates above free allowances. The free plan includes more than a nominal trial. |
| 116 | Statsig | https://statsig.com/pricing/ — Developer Free includes 2M events/month, unlimited flag/config checks and 50,000 session replays; Pro is $150/month with 5M events then $0.05 per 1K events. | $150/month is supported for Pro; retain event allowance and overage unit. Free is a permanent Developer tier, not merely a trial. |
| 117 | GrowthBook | https://www.growthbook.io/pricing — Starter Free (up to 3 users, 1 project); Pro $40/seat/month (up to 30 users, 3 projects); Enterprise custom. | $40 is per seat per month, not a flat plan price. Distinguish Cloud vs self-hosted and managed-warehouse usage charges. |
| 118 | Flagsmith | https://www.flagsmith.com/pricing — Free $0 with 50,000 requests/month and 1 team member; Start-Up currently displayed $40/month in yearly view and $45/month in monthly view, with a 14-day trial. | Historical $40/$45 signals are billing-view alternatives, not two separate tiers. Include 1M request allowance and 3 team members in Start-Up; don't lose monthly/yearly toggle context. |
| 129 | Ghost(Pro) | https://ghost.org/pricing/ — Starter $18 USD/month billed yearly; Publisher $29 USD/month billed yearly; prices are tied to audience/member limits. | Candidate prices supported as annual-billing effective monthly amounts. Store audience limit and annual billing explicitly; do not describe as month-to-month rates. |
| 131 | Sanity | https://www.sanity.io/pricing — Free $0 forever with up to 20 seats; Growth $15/seat/month with up to 50 seats; Enterprise custom. | Candidate $15/seat/month supported. Free has fixed included seats; Growth is seat-priced. Separate Sanity Content OS from the distinct Sanity Context product and its pricing table. |
| 132 | Strapi | https://strapi.io/pricing-cms — historical capture shows Community and Growth $45/month, 3 users included, extra users $15/month; AI credits and SSO add-ons have separate prices. | Treat the $45 as the managed Growth offering, not the free/open-source Community edition. Add-ons must not be counted as base plan. Reconfirm current plan page before publishing exact values. |
| 133 | Storyblok | https://www.storyblok.com/pricing — Starter Free; Growth $99/month (or $90.75/month annual-billing display); Growth Plus $349/month (or $319.91 annual-billing display); 45-day Growth Plus trial. | Historical $99/$90.75 and $349/$319.91 signals supported. Preserve monthly vs annual billing display, plan limits and the 45-day trial. |
| 166 | Descript | https://www.descript.com/pricing — Hobbyist $16 monthly / $24 annual-billing display per person/month; Creator $24/$35 per person/month. | The two values in the capture are billing-toggle alternatives, not duplicate price points. Store per-person basis and billing selection. |
| 167 | Riverside | https://riverside.com/pricing — Pro + Live Studio $29 monthly / $24 annual effective monthly (billed $288 annually); Grow+ Live Studio $39/$34 (billed $408 annually); Business custom. | Historical $288/$408 are annual totals, not monthly amounts. Preserve annual total, effective monthly amount, and plan identity separately. |
| 168 | StreamYard | https://streamyard.com/pricing — Free plan exists; Core pricing differs by monthly vs annual selection and offers a 7-day trial. | Historical $14/$18.99 signals are incomplete/ambiguous: current page shows a different Core tier and toggle; re-capture current plan names, billing selection and displayed price before writing data. |
| 170 | Wistia | https://wistia.com/pricing — Free $0/month; Business $79/month billed annually; Business + Signals $329/month billed annually. | Keep the Free plan separate from paid starting price. $79 is an annual-billing effective monthly amount; record annual billing and seat/storage limits. |
| 176 | Otter | https://otter.ai/pricing — Basic Free; Pro $16.99/user/month monthly or $8.49/user/month annual effective (51% savings); Business $30 or $24/user/month with 3-month promotional discount. | Historical $16.99/$8.49 values supported; retain per-user basis and annual vs monthly selection. Business $24 is promotional and should not replace list price. |
| 178 | Fathom | https://www.fathom.ai/pricing — Individual Free forever; Premium $16 monthly / $20 annual effective monthly per user; Team $15/$19 per user/month with 2-user minimum; Business $25/$34 with 2-user minimum. | Historical capture's $15/$19 is Team tier, not universal starting price. Distinguish Individuals vs Teams, billing view and 2-user minimum. |
| 180 | Five9 | https://www.five9.com/pricing — Digital bundle $119 USD per seat/month; other bundles have separate rates and feature sets. | $119 is a per-seat Digital bundle, not a platform-wide entry price. Keep bundle/channel scope and USD basis. |
| 198 | Dialpad | https://www.dialpad.com/pricing/ — Contact Center Essentials $89/user/month, Advanced $119, Premium $149. | Captured values align with current contact-center bundle; do not conflate with Dialpad's other product families (e.g. business communications). Preserve product family and per-user basis. |
| 200 | Aircall | https://aircall.io/pricing/ — Essentials $30/license/month, Professional $50/license/month, Enterprise custom; minimum 3 users. | $30/$50 supported as per-license pricing; the minimum 3-user commitment means practical minimum spend is not the per-seat figure alone. Keep Voice Agents add-on/offer distinct. |

## High-risk extraction patterns

1. **Annual totals mistaken for monthly prices:** Riverside $288/$408 are annual totals; Ghost $18/$29, Storyblok, Wistia, Otter, Descript and StreamYard show annual-billing effective monthly prices.
2. **Per-unit price mistaken for flat starting price:** GrowthBook ($40/seat), Sanity ($15/seat), Dialpad ($89/user), Five9 ($119/seat), Aircall ($30/license) and Metabase additional-user fees.
3. **Usage metering mistaken for plan price:** LaunchDarkly service connections and MAU; Statsig event overages; Metabase extra users/AI/transforms.
4. **Suite/product-family ambiguity:** Sanity Content OS vs Sanity Context; Dialpad contact center vs other Dialpad offerings; Qlik analytics vs data integration.
5. **Promotional or trial claims:** Crazy Egg requires a card for its 30-day trial; Storyblok advertises a 45-day Growth Plus trial; Otter Business includes a temporary discount. Trial and promo must be independent fields with conditions.
6. **Plan-level limits are essential:** Qlik 10 users/10 GB; Metabase included seats; Flagsmith request/team quotas; Fathom 2-user team minimum; Aircall 3-license minimum.

## Remaining work in IDs 101–200

- 42 profiles still require pricing-source discovery and 10 have a reachable source but no extracted pricing signal in the historical packet.
- 48 profiles have claims to review; selected checks above do not close all 525 candidate claims.
- Do not infer pricing from generic FAQ navigation, “Try free” CTAs, unrelated support pages, product-family pages or promotional banners without plan-specific context.
- Continue source discovery and claim-level review for the remaining IDs, retaining `unknown` or `requires_confirmation` where evidence is absent.
- No catalog profile JSON was modified and no claim is marked verified by this report.
