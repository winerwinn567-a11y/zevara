# D1.6 official-source reconciliation — IDs 1041–1050 (2026-12-31)

**Review date:** 2026-12-31  
**Scope:** Ten audio, knowledge-management and workspace products. Nine profiles refreshed in place; ID 1043 was skipped because it already had a current official-source review dated 2026-12-29.

## Official-source findings

| ID | Product | Official-source finding | Structured disposition |
|---:|---|---|---|
| 1041 | PlayHT | [Current pricing](https://playht.co/pricing/): Starter free with 10,000 credits/month and no card; Creator $9.99/month or $8.33/month equivalent billed annually ($99.99/year); Studio $34.99/month or $29.16/month equivalent billed annually ($349.90/year); Scale custom. No timed trial; 7-day money-back guarantee. Prepaid credits never expire. | Updated plan tiers, credits and trial distinction. Dollar symbol remains text-only; refund policy is not a free trial. |
| 1042 | Auphonic | [Official pricing](https://auphonic.com/pricing): free 2 hours/month, free outputs include jingle; recurring S 9h, M 21h, L 45h, XL 100h, XXL 250h/month; one-time packs 5h–3,000h+ never expire. Currency selector EUR/USD; page prices are dynamic and not exposed in the captured text. [FAQ](https://auphonic.com/help/web/pricing_faq.html) confirms no card for free signup and 3-minute billing minimum. | Refreshed recurring/one-time units, free signup and billing rules; no price or currency inferred. |
| 1043 | LALAL.AI | Existing official-source review refreshed 2026-12-29. | Skipped to avoid repeating completed work. |
| 1044 | Capacities | [Official pricing](https://capacities.io/pricing) explicitly labels USD: Basic Free forever/no card; Pro USD $9.99/month billed yearly; Believer from USD $12.49/month billed yearly; optional Plus AI add-on USD $8.33/month billed yearly. Pro free trial in app with no card; duration not stated. | Updated USD, free tier, trial and AI add-on. Plus remains an add-on, not a base plan. |
| 1045 | Anytype | [Official pricing](https://anytype.io/pricing/): Free 100 MB remote storage; Plus $4/month with 1 GB; Pro $8/month with 10 GB; Ultra $16/month with 100 GB. 30-day money-back guarantee. Self-hosted network requires no membership; Business is separate. | Updated storage tiers; dollar symbol not ISO-qualified. Money-back guarantee not treated as a free trial. |
| 1046 | Tana | [Official pricing](https://tana.inc/pricing): Free $0/no card; Pro $15/member/month billed yearly; Business from $30/member/month billed yearly; Enterprise custom. Pro and Business have 14-day free trial without a card. | Updated current meeting-context positioning, plans and trial. Dollar symbol not ISO-qualified. |
| 1047 | Heptabase | [Pricing](https://heptabase.com/pricing): annual equivalents Pro USD $8.99/month, Premium $17.99/month, Premium+ $53.99/month. [Official help center](https://support.heptabase.com/en/articles/12990121-plans-and-pricing) dated 2026-11-04 explicitly states USD and monthly rates $11.99/$23.99/$71.99; annual totals $107.88/$215.88/$647.88. Seven-day trial; AI credits do not roll over. | Updated monthly and annual USD options, AI-credit tiers and 7-day trial. |
| 1048 | AFFiNE | [Official pricing](https://affine.pro/pricing): Free Cloud Basic; Pro displayed $6.75/month; Team $10/seat/month billed annually (self-hosted Team $10/seat annual or $12 monthly); Believer $499.99 one-time; Enterprise and commercial code licenses custom; AFFiNE AI add-on $8.90/month billed annually. Editor/most client code MIT; backend/native server components source-available under EE license. | Updated plan details and corrected component-license nuance. Dollar symbols remain text-only. AI feature trial is not a full subscription trial. |
| 1049 | AppFlowy | [Official pricing](https://appflowy.com/pricing): Personal $0/month with one workspace owner, 100 MB storage and 7-day history; Pro $12/member/month billed annually ($144/year) or $16/member/month billed monthly. AI meeting notes/transcript/responses are limited-trial features on Personal, not a Pro subscription trial. | Updated billing basis and limited AI-feature trial distinction. Dollar symbols remain text-only. |
| 1050 | Logseq | [Official Open Collective](https://opencollective.com/logseq) confirms desktop/web app requires no commercial license for personal or company use. Voluntary Backer $5 USD/month and Sponsor $15 USD/month contributions grant early access to insider builds and Logseq DB/RTC sync beta; these are donations, not a software subscription. | Kept core app free; recorded supporter tiers as voluntary contributions, not paid software plans. Pricing status remains requires_confirmation because there is no dedicated current product pricing page. |

## Validation and safeguards

- IDs 1041, 1042 and 1044–1050 were updated in place in existing manifests; ID 1043 was not touched.
- New evidence IDs `official-pricing-refresh-{1041,1042,1044,1045,1046,1047,1048,1049}-2026-12-31` and `official-product-refresh-1050-2026-12-31` were added and linked to existing plans.
- Currency normalized to USD only where the official source explicitly states USD (Capacities and Heptabase; Logseq contribution page explicitly labels USD). Other dollar-symbol prices remain text-only.
- Distinctions preserved: PlayHT refund guarantee vs trial; Auphonic recurring vs one-time credits; Capacities Plus add-on; Anytype refund vs trial; AFFiNE editor vs backend licensing; AppFlowy feature trial vs paid-plan trial; Logseq donations vs subscription.
- All refreshed profiles remain `in_progress`; no claim promoted to verified. Exact-head schema/CI checks required. No merge to Main or Production deployment performed.

## Next
Reconcile IDs 1051–1060 against all existing manifests and `features/catalog.json`; 1051–1055 may already exist in the 1046–1055 manifest. Do not duplicate records.
