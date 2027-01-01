# D1.6 official-source reconciliation — IDs 951–960 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten MSP, endpoint-management, ITSM and privileged-access profiles. IDs 951–955 were found in the 946–955 manifest; IDs 956–960 were found in the 956–965 manifest. Existing profiles were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 951 | ConnectWise | [Official pricing information](https://www.connectwise.com/llm-info) says pricing is quote-based by product, technician/endpoint count and service level; most products are moving to subscriptions with overage pricing. Hands-on product trials are available. | Refreshed quote model and trial availability; no universal rate inferred. |
| 952 | Kaseya | [Official VSA page](https://www.kaseya.com/products/kaseya-vsa/) says price depends on deployment model, device volume, package and capabilities. The older $129/user/month Kaseya 365 Ops capture is no longer shown on the current pricing route. | Set Kaseya 365 Ops amount to `requires_confirmation`; no stale price presented as current. |
| 953 | N-able | [Official pricing](https://www.n-able.com/pricing) is per device or per user by product, with volume discounts, annual/multi-year terms, no hidden fees and 24/7 support. Trial/demo available; no public rate card. | Refreshed billing meters and commercial terms; kept custom quote. |
| 954 | Datto RMM | [Official pricing request](https://www.datto.com/request/rmm-pricing/) asks buyers to request tailored pricing; no public numeric price. | Reconfirmed quote-only model. |
| 955 | Syncro | [Official pricing](https://syncrosecure.com/pricing/) lists Core $129/user/month annual or $159 monthly; Team $179 annual or $209 monthly; unlimited endpoints. Full-featured 14-day trial, no card. AI capabilities free through January 2027, then credit-based with no unapproved overages. | Refreshed Core/Team, endpoint model and trial; dollar symbols remain text-only. |
| 956 | SuperOps | [Official pricing](https://superops.com/pricing) bills per endpoint/month, with 150-endpoint minimum, unlimited technicians and no overage. Prime/Prime Plus require a quote. 14-day trial, no card. | Refreshed minimum, unlimited-tech model and trial. |
| 957 | HaloITSM | [Official pricing](https://www.usehalo.com/pricing) shows GBP £69/agent/month billed annually; example 10 agents £690/month (£8,280/year). All features/modules included; end users free. Onboarding bespoke. Halo Enterprise Package has unlimited licenses and funded implementation for $1M/year. | Updated GBP standard price and kept Enterprise dollar amount text-only due unspecified ISO currency. |
| 958 | InvGate Service Management | [Official pricing](https://invgate.com/pricing) lists Starter $1,499/year for 5 agents; Pro $500/agent/year from $2,500/year (5–100); Enterprise custom from $12,000/year. End users/approvers free; 30-day trial, no card. | Refreshed fixed, per-agent and custom tiers; currency remains text-only. |
| 959 | SysAid | [Official pricing](https://www.sysaid.com/pricing) lists Professional $59/agent/month; 70 agents example $4,130/month or $49,560/year billed annually. Enterprise custom from 20 agents. Full-feature trial, no card/commitment; duration not stated. | Updated current pricing example and corrected old 30-day trial assumption to unspecified duration. |
| 960 | SolarWinds Service Desk | [Official pricing](https://www.solarwinds.com/service-desk/pricing) lists Essentials $39, Advanced $99, Premier $124 per technician/month billed annually. [AWS Marketplace](https://aws.amazon.com/marketplace/pp/prodview-nq2v77jthhe5s) shows 12-month costs $468/$948/$1,188 (equivalent $39/$79/$99), conflicting for Advanced/Premier. 30-day trial. | Kept `requires_confirmation` due official-page/Marketplace price conflict; no tier price promoted as settled. |

## Validation and safeguards

- IDs 951–955 were already present in `pricing-2026-12-official-source-946-955-001.json`; IDs 956–960 were already present in `pricing-2026-12-official-source-956-965-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Kaseya 365 Ops and SolarWinds Advanced/Premier remain `requires_confirmation` due stale or conflicting public evidence.
- Currency was normalized only where the official source explicitly stated USD/GBP; other dollar symbols remain descriptive.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 961–970 against all existing manifests and `features/catalog.json` before source review. Do not repeat 951–960.
