# D1.6 cohort 511–540 — independent pricing context review
**Review date:** 2026-12-30  
**Queue snapshot:** `reports/d1-6-pricing-evidence-review-queue.json`, generated 2026-12-29 20:44:33 UTC.  
**Scope:** 30 catalog profiles, 241 extracted candidate signals, 22 current official-source cross-checks, and targeted updates to 22 existing profile records.  
**Gate:** profiles remain in progress; no candidate claim was promoted to independently verified.

## Cohort inventory
- 30/30 catalog IDs (511–540) mapped to existing profile-batch records.
- 241 candidate signals: 86 price, 28 free-trial, 65 billing-interval, 45 usage-limit, 14 custom-quote, 3 free-plan.
- Queue states: 23 `candidate_signals_needs_review`; 3 `requires_confirmation`; 2 `homepage_only_needs_pricing_source`; 1 `pricing_page_reachable_no_signals`; 1 `profile_evidence_matched_pending_independent_review`.
- Queue is a dated worklist, not publishable data. The queue snapshot is 2026-12-29; source checks below are 2026-12-30.

## Official-source cross-checks and structured-profile updates

| ID | Vendor | Current official evidence | Profile action / disposition |
|---:|---|---|---|
| 512 | TapClicks | https://www.tapclicks.com/pricing — SmartStory, SmartReports, SmartAnalytics and SmartSuite are custom quoted by clients, connectors/data, add-ons and setup. First 10 clients are included; 14-day trial with no card. | Updated existing profile; no fixed price invented. |
| 513 | Whatagraph | https://whatagraph.com/pricing — current lineup is Data Hub from €38/month billed annually (10 sources) and Intelligence Hub from €399/month billed annually (25 sources). Data Hub has a 7-day trial up to 10 sources. | Replaced stale Max/Prime matrix with Data Hub/Intelligence Hub; old Max €699 / Prime quote not carried forward. |
| 514 | AgencyAnalytics | https://agencyanalytics.com/pricing — USD 20 per managed client/month billed annually; 20% annual saving; 14-day trial with no card; 25+ clients can request volume pricing. | Updated per-client basis and trial; exact monthly-billed rate not captured, so not inferred. |
| 515 | Swydo | https://www.swydo.com/pricing/ — Connect USD 29/month monthly or USD 26 annual equivalent; Pro USD 69 monthly or USD 62 annual equivalent. Both include 10 sources and unlimited clients/users; 14-day no-card trial. Extra source fees vary by plan and volume. | Updated annual/monthly price options, source quotas and metered source fees. |
| 516 | Databox | https://databox.com/pricing — Agency starts at USD 79/month billed annually plus USD 20/month account packs; Business USD 499 monthly or USD 399/month billed annually ($4,788/year). 14-day Business trial, no card. Custom services from $15,000 are not a subscription fee. | Updated account-pack model and monthly/annual Business prices; separated custom implementation from subscription. |
| 520 | Supermetrics | https://supermetrics.com/pricing — Starter USD 59 monthly or USD 44/month billed yearly; Growth USD 222 monthly or USD 177/yearly equivalent; Enterprise custom; 14-day no-card trial. | Updated monthly and annual price options and destination/source basis. |
| 521 | Funnel | https://funnel.io/pricing and https://help.funnel.io/en/articles/6172404-flexpoints — Starter from USD 300/month billed annually; Business from USD 600/month billed annually; 14-day trial. Plans start at 400 recurring flexpoints and capacity is added in 100-point increments. Flexpoints are recurring capacity, not consumable credits and do not roll over. | Updated current price/usage model; add-on flexpoint bundle price remains unknown. |
| 522 | Windsor.ai | https://windsor.ai/pricing/ — 30-day trial starts with 1 user, 10 sources, 15 accounts and 5 destination tasks; afterward Forever Free is 1 user, 1 source and 1 account. Basic $23 monthly/$19 annual; Standard $118/$99; Plus $299/$249; Professional $598/$499; Enterprise custom. | Refreshed trial-to-free transition and monthly/annual rates. |
| 523 | Mediatool | https://camphouse.io/pricing — current pricing page is branded Camphouse; advertiser Pro/Plus/Enterprise and agency X Plan are custom quote. Agency X Plan is an annual fee per market; annual commitment saves 20%. No public numeric rate. | Updated quote-only terms, but catalog name Mediatool vs current Camphouse brand remains `requires_confirmation`; no silent identity rename. |
| 524 | Adverity | https://www.adverity.com/pricing — vendor explicitly uses customized quotes rather than rigid public plans. No public numeric subscription price or trial duration in the captured page. | Preserved quote-only pricing and unknown trial; no numeric price invented. |
| 525 | Improvado | https://improvado.io/pricing — MCP Only USD 100/month; Starter from USD 20,000/year; Growth from USD 41,700/year; Enterprise custom. Managed plans include connectors/destinations and scale by row volume/processing, not connector count. | Updated distinct MCP-only and managed plans, data/action quotas and billing units. |
| 526 | Planview ProjectPlace | https://www.planview.com/products-solutions/products/projectplace/projectplace-pricing/ — vendor page describes one full-functionality plan and contact-for-pricing; fully functional 30-day trial. AWS Marketplace separately lists USD 240/user for a 12-month contract. | Kept price `requires_confirmation`: marketplace listing is channel-specific and is not assumed to be the universal vendor list price. |
| 527 | Scoro | https://www.scoro.com/pricing/ — configurable mix of eight core apps, from €15/user/month, minimum 5 users; 14-day trial, no card. | Updated configurable-app model and minimum seats; €15 is a starting price, not an all-app bundle. |
| 528 | Productive | https://productive.io/pricing/ — Essential USD 10/user/month monthly selector or USD 12 yearly selector; Professional USD 29 monthly or USD 25 yearly; Ultimate quote. But the page simultaneously displays USD 90/month for 10 Essential users and USD 240/month for 10 Professional users in both views, inconsistent with per-user headlines. 14-day no-card trial. | Set `requires_confirmation`; preserved the per-user/total arithmetic conflict rather than calculating or guessing a definitive total. |
| 531 | TeamGantt | https://www.teamgantt.com/pricing — Base $59/month or $589/year; Business $120/month or $1,140/year; Builder $199/month or $1,908/year. Business extra projects $24/month or $228/year. 14-day full-featured trial requires a card and automatically bills the selected plan at expiry unless cancelled. | Updated monthly/annual totals, project caps and trial/card/auto-bill terms; free downgrade details remain unknown. |
| 532 | GanttPRO | https://ganttpro.com/pricing/ — Core $7, Advanced $10, Business $17 per user/month billed annually; Enterprise $25 annual / $35 monthly per user, minimum 5 users. 14-day full-featured trial, no card. | Updated annual prices, Enterprise minimum and no-card trial. Monthly rates for Core/Advanced/Business not inferred. |
| 533 | Paymo | https://www.paymoapp.com/pricing/ and https://help.paymoapp.com/en/articles/11340-howmuchdoespaymocost — Free (1 user, 1 client, 2 projects, 1GB); Solo $9.90 monthly/$5.90 annual; Plus $15.90/$10.90; Pro $23.90/$16.90. 15-day no-card trial. | Updated Free limits, billing options, paid-seat distinction and trial. |
| 534 | Plaky | https://plaky.com/pricing — Free has unlimited users; Pro $3.99/seat/month annual or $4.99 monthly; 7-day paid-feature trial, no card. CAKE.com bundle pricing is separate. | Updated free/pro and seat rules; did not conflate bundle with Plaky standalone. |
| 536 | Quire | https://quire.io/pricing — Professional $7.65 annual/$10.95 monthly; Premium $13.95/$18.95; Enterprise $19.95/$24.95 per member/month. AI Plan and one-time credit packs are separate products. | Refreshed core plan prices and separated AI credit products. |
| 537 | Proposify | https://www.proposify.com/pricing — Build $49 monthly/$39 annual per user; Grow $65 annual; Scale $12,800/year includes 10 users, extra $780/user/year. Build trial 14 days, no card. $2,000 launch kit is a separate service. | Refreshed current price and billing structure; separated launch kit from subscription. |
| 538 | Qwilr | https://qwilr.com/pricing/ — Starter $35/user/month annual or $49 monthly; Growth $55 annual, minimum 5 users; Scale $75 annual, minimum 10 users. API usage and QwilrPay application fees are separate. | Refreshed current rates, minimum seats and transaction/API fee context. Trial duration continues to rely on earlier trial evidence. |
| 540 | Nusii | https://nusii.com/pricing/ — Freelancer $29/month for 1 user; Agency $49/month for 3 users (extra $19/user); Business $129/month for 5 users (extra $29/user); 14-day trial; annual billing gives two months free. | Refreshed seat allowances and trial; currency code/region remain unconfirmed, so numeric currency fields remain null. |

## Not re-written in this pass
- ID 511 Rockerbox: source discovery still needed; no numeric public price inferred.
- ID 517 Geckoboard, 518 Klipfolio and 519 Power My Analytics: existing dated evidence retained; not re-scraped in this pass.
- ID 529 Accelo and 530 Kantata: no new source verification; quote/unknown status retained.
- ID 535 Pumble: currency code remains unconfirmed; `requires_confirmation` retained.
- ID 539 Better Proposals: existing dated evidence retained; not re-scraped in this pass.

## Disposition
- 22 existing profile records updated with current official-source evidence and structured pricing/trial details.
- Productive (528), Planview ProjectPlace (526), Camphouse/Mediatool identity (523), and Nusii currency scope (540) remain explicitly unresolved where the source does not settle the issue.
- No candidate claim was promoted to independently verified; no catalog Main/Production changes were made.
- The source queue snapshot remains the 2026-12-29 version. The PR-triggered catalog workflow skips live official-source audit, queue rebuild and audit-report persistence; a fresh queue still needs a push/authorized audit run.
- Keep PR #208 Draft until independent claim-level review, profile contract validation, catalog tests and mobile/desktop QA all pass.
