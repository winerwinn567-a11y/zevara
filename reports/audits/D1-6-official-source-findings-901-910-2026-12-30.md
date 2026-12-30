# D1.6 official-source reconciliation — IDs 901–910 (2026-12-30)

**Review date:** 2026-12-30  
**Scope:** Ten existing contact-center AI, customer experience and reputation-management profiles. IDs 901–905 were found in the 896–905 manifest; IDs 906–910 were found in the 906–915 manifest. Existing profiles were updated in place.  
**Gate:** All profiles remain `in_progress`; no claim promoted to independently verified.

## Official-source findings and structured disposition

| ID | Vendor | Current official-source finding | Disposition |
|---:|---|---|---|
| 901 | Balto | [Official pricing](https://www.balto.ai/pricing/) offers one plan, Balto Plus, priced per seat; Togo voice agent is priced by the minute. No numeric rate is published. | Reconfirmed seat and minute meters; no amount inferred. |
| 902 | Level AI | [Official site](https://www.level.ai/) describes its contact-center AI platform and sales/demo route; no public numeric price or billing unit is disclosed. | Kept pricing unknown; no quote claim inferred from the homepage alone. |
| 903 | Cresta | [Official canonical information](https://cresta.com/llm-info) says direct enterprise sales and custom pricing based on products, agent count, conversation volume, workflows, channels and language coverage. | Refreshed custom quote and its pricing drivers. |
| 904 | Regal | [Official AI instructions](https://www.regal.ai/ai-instructions) state custom-quoted pricing based on team setup, feature usage and commitment level; higher commitments may receive discounts. | Refreshed custom quote; excluded unofficial third-party per-minute rates. |
| 905 | Sprinklr | [Official brand factsheet](https://www.sprinklr.com/brand-factsheet/) says subscription-based custom enterprise pricing depends on modules, named users, channel/message volume and 12/24/36-month contract terms. No free trial or self-serve signup. | Updated from unknown to custom enterprise subscription; set free trial to no. |
| 906 | Medallia | [Official pricing](https://www.medallia.com/pricing/) uses annual Experience Data Record (EDR) tiers, not survey-response or user counts; analytics, workflows, security and self-service are included, with no separate channel charges. No numeric price is public. | Refreshed EDR pricing basis and annual quote model. |
| 907 | InMoment | [Official plans and packages](https://inmoment.com/plans-packages/) lists Integrated CX and component packages for surveys, conversational intelligence, reputation management, analytics, digital listening and employee feedback; no numeric prices. | Refreshed package lineup; retained custom quote. |
| 908 | Birdeye | [Official pricing configurator](https://birdeye.com/pricing/) requests business details to produce customized per-location/month pricing for Jay, Myna and Robin products; no numeric amount is displayed. | Reconfirmed per-location/month quote structure and product modules. |
| 909 | Podium | [Current official pricing](https://www.podium.com/pricing) says plans are tailored to business needs and directs buyers to sales; AI Employee is an add-on. No numeric plan price is displayed. | Replaced older third-party snapshots with current official quote-only page; no stale numeric price promoted. |
| 910 | Reputation | [Official pricing](https://reputation.com/pricing) lists Rep Core at $80/location/month, Rep Core + Pulse at $115, Rep Core + Surveys at $150; Enterprise is custom for 125+ locations. Currency ISO is not explicit. | Reconfirmed current public price ladder and per-location unit; amounts remain text-only. |

## Validation and safeguards

- IDs 901–905 were already present in `pricing-2026-12-official-source-896-905-001.json`; IDs 906–910 were already present in `pricing-2026-12-official-source-906-915-001.json`.
- All ten profiles were updated in place; no new catalog IDs or profile drafts were created.
- Official evidence and review dates refreshed to 2026-12-30. No profile was promoted to verified.
- Numeric prices remain null where the official page does not publish them or identify ISO currency. Reputation's dollar amounts remain descriptive.
- Podium's current official page is quote-only; older third-party snapshots were not imported as current pricing.
- Full schema validation and exact-head CI must pass before acceptance. Source capture alone is not independent verification.
- No Main merge or Production deployment was performed.

## Next

Reconcile IDs 911–920 against all existing manifests and `features/catalog.json` before source review. Do not repeat 901–910.
