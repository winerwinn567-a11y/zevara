# D1.6 official-source reconciliation — IDs 961–970 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten incident-response, observability and academic-research products. IDs 961–965 were found in the 956–965 manifest; IDs 966–970 were found in the 966–975 manifest. Existing profiles were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 961 | PagerDuty | [Official pricing](https://www.pagerduty.com/pricing/) lists PD Reliability Platform Starter $2,800/year (10 seats), Essential $12,000/year (25 seats), Plus $48,000/year (50 seats), Ultimate custom (500 seats). Incident Management Professional is $25/user/month monthly or $21 annual equivalent. Trial CTA appears on all tiers; duration/card requirements not stated. | Removed stale Free plan from the current lineup; refreshed platform tiers and separate Incident Management product. Currency remains text-only. |
| 962 | incident.io | [Official pricing](https://incident.io/pricing) lists Basic free forever; Team $15/user/month annual or $19 monthly, plus On-call $10; Pro $25/user/month, plus On-call $20; standalone On-call $20; Enterprise custom. | Refreshed free and paid tiers, on-call add-ons and standalone pricing. |
| 963 | Rootly | [Official pricing](https://rootly.com/pricing) lists Incident Response $20/user/month, On-Call $20/user/month, AI SRE custom and requiring Incident Response. Prices are additive; eligible startups may receive discounts up to 50% or pay-what-you-can from $1. | Refreshed current product prices and startup programs; amounts remain text-only. |
| 964 | FireHydrant | [Official pricing](https://firehydrant.com/pricing/) lists Free up to 10 responders, 2 runbooks, one public status page and 3 integrations; Pro $25/responder/month billed annually; Enterprise custom. Pro has a 14-day full-access trial, no card; unupgraded trials convert to a limited free-forever plan. | Refreshed free/pro/enterprise tiers, trial and alert-volume billing. |
| 965 | Auvik | [Official pricing](https://www.auvik.com/pricing/) is custom per billable network/infrastructure/edge device; many access points, printers, UPS, cameras and IoT devices can be monitored without extra license cost. Volume discounts and MSP packages available. 14-day all-feature trial, no card; currencies USD/CAD/EUR/GBP/AUD. | Refreshed billable-device model, supported currencies and no-card trial. |
| 966 | LogicMonitor | [Official pricing](https://www.logicmonitor.com/pricing) lists USD $19/Hybrid Unit/month Essentials, $37 Advanced and $50 Signature. Starting list prices are based on standard minimum quantities/terms; volume and contract can change total. 14-day trial. | Refreshed USD pricing and Hybrid Unit billing basis. |
| 967 | Elicit | [Official pricing](https://elicit.com/pricing) lists Basic Free; Industry Plus $11/user/month ($132/year), Pro $39 ($468/year), Scale $89 ($1,068/year), Enterprise custom. An alternate academic/education pricing view is also available. | Added Scale tier and refreshed annualized prices; dollar symbols remain text-only. |
| 968 | Consensus | [Official subscription plans](https://help.consensus.app/en/articles/10087865-subscription-plans) lists Free; Pro $20/month or $144/year ($12/month equivalent); Deep $65/month or $540/year ($45/month equivalent); Teams custom for 2–200 users; Enterprise custom above 200. Shared usage allowance; optional overage billed monthly. | Refreshed monthly/annual options, team thresholds and usage billing. |
| 969 | Scite | [Official pricing](https://scite.ai/pricing) lists Basic $12/month billed yearly, Pro $40/month billed yearly, Enterprise custom by users/usage. Basic and Pro show a 7-day free trial with no charge today. | Refreshed plans and 7-day trial; API credit offer noted as limited-time. |
| 970 | Litmaps | [Official pricing](https://www.litmaps.com/pricing) lists Free up to 20 inputs, 2 Litmaps and 100 articles/map; Pro Education/Commercial $10/month or $120/year; Team custom. Education requires academic email; country discounts may apply. | Refreshed Free/Pro/Team and annual price; currency remains text-only. |

## Validation and safeguards

- IDs 961–965 were already present in `pricing-2026-12-official-source-956-965-001.json`; IDs 966–970 were already present in `pricing-2026-12-official-source-966-975-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- PagerDuty's old Incident Management Free plan is no longer shown on the current pricing page; current PD Reliability and Professional tiers were retained separately.
- USD was normalized only for LogicMonitor, whose official page explicitly states USD. Other dollar-symbol prices remain descriptive.
- Trial durations remain unknown where the official source only shows a Start Free Trial CTA.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 971–980 against all existing manifests and `features/catalog.json` before source review. Do not repeat 961–970.
