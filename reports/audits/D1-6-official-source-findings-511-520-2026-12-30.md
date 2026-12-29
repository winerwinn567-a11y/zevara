# D1.6 official-source reconciliation — IDs 511–520
**Review date:** 2026-12-30  
**Scope:** Ten reporting/marketing analytics profiles; current official pricing pages, trial terms and structured profile corrections.  
**Files updated:** `pricing-2026-12-official-source-092.json`, `pricing-2026-12-official-source-093.json`, `pricing-2026-12-official-source-006.json`.  
**Gate:** records remain `in_progress`; no claim promoted to independently verified.

## Findings

| ID | Vendor | Current official-source result | Disposition |
|---:|---|---|---|
| 511 | Rockerbox | [Official site](https://www.rockerbox.com/) describes a Marketing Data Foundation and separate MTA, MMM and incrementality testing methodologies, with a Request a Demo path; no public monetary rate card is displayed. | Kept custom-quote pricing and numeric price unknown. Free-plan/trial status remains unknown; absence of a public price is not proof of no free option. |
| 512 | TapClicks | [Pricing](https://www.tapclicks.com/pricing): SmartStory, SmartReports, SmartAnalytics and SmartSuite are all custom quote, scaled by clients/accounts, data sources, add-ons and setup. Every plan includes 10 clients. 14-day trial, no card. | Updated trial terms and quote basis; free-plan status changed to unknown because the page only establishes a trial, not an explicit permanent-free-plan answer. |
| 513 | Whatagraph | [Current pricing](https://whatagraph.com/pricing) has changed plan structure: Data Hub €38/month billed annually with 10 sources; Intelligence Hub from €399/month billed annually with 25 sources. 7-day Data Hub trial, up to 10 sources. | Replaced legacy Max (€699) and Prime custom capture with current Data Hub/Intelligence Hub tiers. Trial card requirement remains unknown. This is a material product/pricing-page change. |
| 514 | AgencyAnalytics | [Pricing](https://agencyanalytics.com/pricing): Core USD 20 per managed client/month billed annually; 20% annual saving; 14-day trial, no card. Unlimited data sources, reports/dashboards and staff accounts per client; volume pricing at 25+ clients. | Refreshed per-client basis, trial and included limits; free-plan status unknown rather than inferred. |
| 515 | Swydo | Existing official pricing check from 2026-12-26 already covers Connect USD 29/month, Pro USD 69/month, included sources, source overage, regional currency and 14-day no-card trial. | No duplicate refresh; retained the existing fresh evidence. |
| 516 | Databox | [Pricing](https://databox.com/pricing): Business USD 499/month or USD 399/month billed annually (USD 4,788/year), up to 10 users/30 sources; Agency starts USD 79/month billed annually plus USD 20/month per account pack (1 account, 5 sources, 50 AI credits). No free plan; 14-day Business trial, no card. Custom managed build starts at USD 15,000 as a fixed-quote engagement. | Added monthly/annual Business options and Agency pack basis; kept custom implementation amount separate from subscription pricing. |
| 517 | Geckoboard | [Pricing](https://www.geckoboard.com/pricing/): Essentials from USD 79/month billed annually (2 dashboards, 1 editor, 1 screen); Performance from USD 319/month billed annually (20 dashboards, 3 editors, 5 screens); Enterprise custom. Official help confirms 14-day paid-feature trial; card requirement not stated. | Refreshed prices and structured 14-day trial; free-plan status unknown. |
| 518 | Klipfolio | [Pricing](https://www.klipfolio.com/pricing): Base USD 120/month annual or USD 140 monthly; Grow USD 190/$220; Team USD 310/$350; Team+ USD 600/$690. Unlimited users and 130+ integrations; dashboards/refresh rates vary. 14-day trial, no card. | Refreshed pricing and trial evidence; retained the published monthly/annual price pairs. |
| 519 | Power My Analytics | Existing official billing FAQ and pricing page checked 2026-12-26 already cover Free Sample Data restrictions, Business/Grow/Pro monthly and annual rates, 16% annual discount, and 14-day no-card trial. | No duplicate refresh; retained the existing fresh evidence. |
| 520 | Supermetrics | [Pricing](https://supermetrics.com/pricing): Starter USD 59 monthly or USD 44/month billed yearly; Growth USD 222 monthly or USD 177/yearly equivalent; Enterprise custom. Fixed subscription based on destination, sources, users and accounts. 14-day trial for connectors/destinations, no card; no usage fees based on query volume or data transfer. | Refreshed price options and trial evidence; free-plan status remains unknown pending an explicit official statement. |

## Important corrections

1. **Whatagraph's legacy price card is obsolete:** Max/Prime were replaced on the current public page by Data Hub and Intelligence Hub. Do not continue to show €699 Max as current.
2. **TapClicks quote-only does not mean price is zero:** all four plans remain custom quote; 10 clients are included and the 14-day no-card trial is separate.
3. **Databox custom build fee:** USD 15,000 is a fixed-quote managed engagement, not a recurring subscription tier.
4. **Rockerbox, AgencyAnalytics and Geckoboard free-plan state:** marked unknown where the current page does not explicitly settle the question; do not infer a negative from absence.
5. **Trial conditions:** Where the source states trial length but not card requirement (Whatagraph, Geckoboard), card requirement stays unknown.
6. **Freshness reuse:** Swydo (515) and Power My Analytics (519) were not reworked because their Dec 26 evidence already exists; this avoids duplicating a fresh review.

## Batch disposition
- IDs 511–520: 10/10 reconciled against queue and existing profile history; 8 structured profiles refreshed, 2 retained from recent checks (515 and 519).
- No price claim is independently verified; all profiles remain `in_progress`.
- Next: IDs 521–530 only after checking prior source findings and batch history. Keep PR #208 Draft; no Main merge or Production deployment.
