# D1.6 official-source reconciliation — IDs 1051–1060 (2026-12-31)

**Review date:** 2026-12-31  
**Scope:** Ten existing note-taking, productivity and developer-tool products. Nine profiles were refreshed in place. ID 1057 (Height) was deliberately skipped because its existing profile already records the product as discontinued; no duplicate review or new pricing claim was introduced.

## Reconciliation

- IDs 1051–1055 are in `pricing-2026-12-official-source-1046-1055-001.json`.
- IDs 1056–1060 are in `pricing-2026-12-official-source-1056-1065-001.json`.
- All ten catalog IDs already existed. No new profile JSON records were created.
- Existing product names and catalog IDs were preserved.

## Official-source findings

| ID | Product | Current official-source finding | Structured disposition |
|---:|---|---|---|
| 1051 | SiYuan | [Official pricing](https://b3log.org/siyuan/en/pricing.html): local use free for life; own S3/WebDAV sync and backup displayed $64 lifetime; SiYuan Cloud 8 GB displayed $148 lifetime as a limited-time offer. Currency code is not explicit. Cloud trial option appears in the app; duration/card terms are not stated. | Kept lifetime amounts text-only with null currency/price; separated free local use, own-storage and hosted cloud. Trial duration remains unknown. |
| 1052 | Joplin | [Official plans](https://joplinapp.org/plans/): Cloud Basic €2.99/month (annual equivalent €2.40/month, €28.69/year); Pro €5.99 (€4.79 annual equivalent, €57.48/year); Pro 100 GB €9.99 (€7.99, €95.88/year); Teams €7.99/user/month (€6.69 annual equivalent; minimum 2 users). Server Business is self-hosted and billed annually per user by seat band. 14-day trial. | Confirmed EUR; separated managed Cloud from self-hosted Server Business and recorded monthly/annual options and seat minimums. |
| 1053 | Standard Notes | [Official plans](https://standardnotes.com/plans): Standard free; Productivity displayed $90/year; Professional $120/year. The page says there is no trial. Refund windows are 14 days and 90 days respectively. | Kept paid numeric values text-only because ISO currency is not explicit. Refund windows are not represented as trials. |
| 1054 | Morgen | [Official pricing](https://www.morgen.so/pricing): 14-day full-feature trial, no card. Pro usual $15/month billed yearly or $30 monthly; current New Year offer $12/month yearly-equivalent or $24 monthly if subscribed by 2027-02-14. Teams $10/seat/month yearly or $25 monthly, minimum 2 seats. 30-day money-back guarantee is separate. | Kept localized dollar amounts text-only; recorded the limited-time offer, billing cadence, team minimum and trial separately from refund policy. |
| 1055 | Routine | [Official pricing](https://routine.co/pricing): Free; Personal displayed $5/month; Professional $10/month; Business $15/seat/month; Enterprise custom. Free includes 250 AI credits; paid tiers include 500, 7,000 and 10,000/seat respectively. | Refreshed tier and usage details; currency remains null because the captured page does not explicitly identify an ISO currency. No trial inferred. |
| 1056 | TickTick | [Official US pricing](https://ticktick.com/upgrade?language=en_us): Free US$0; Premium US$49.99/year. Premium raises list/task limits and adds calendar views, duration, email reminders and AI features. | Normalized USD from explicit US$ label; no trial inferred. |
| 1057 | Height | Existing profile already records Height as discontinued after its 2025 shutdown; historical plans are marked legacy and not purchasable. | Skipped; no repeat research or profile mutation. |
| 1058 | Warp | [Official Warp Agent pricing](https://www.warp.dev/pricing?product=warp): Free, Build displayed $20/month, Max $200/month, Business $50/seat/month and Enterprise custom. Included agent usage is a metered allowance at API rates, not unlimited inference. Business supports up to 25 seats. Warp Agent and Warp Factories have separate pricing surfaces. | Refreshed current plan and usage distinctions; retained dollar amounts as text-only because ISO currency is not explicit. |
| 1059 | Zed | [Official pricing](https://zed.dev/pricing): Personal free; Pro displayed $10/month with $5 monthly hosted-model credit; Business $30/seat/month with organization controls. Pro trial is 14 days or until the $5 trial balance is used, whichever comes first; no card required. Student plan is free for one year, but new applications are paused. | Refreshed tier and usage terms; retained dollar amounts as text-only because ISO currency is not explicit. |
| 1060 | Lapce | [Official repository](https://github.com/lapce/lapce) identifies the editor as open source under Apache-2.0. No official paid subscription price was identified. | Kept free OSS status; no commercial price or trial inferred. |

## Validation and safeguards

- Nine profiles (1051–1056, 1058–1060) were updated in place across the two existing manifests; ID 1057 was not modified.
- New evidence IDs `official-pricing-refresh-{1051..1056,1058..1060}-2026-12-31` were added to existing records and linked to their plan entries.
- Currency normalization was limited to sources explicitly identifying EUR or USD. Ambiguous dollar symbols remain unnormalized.
- Product boundaries preserved: SiYuan local vs cloud; Joplin Cloud vs self-hosted Server Business; Morgen trial vs refund guarantee; Warp Agent vs Warp Factories; Zed included token credit vs additional metered usage.
- All refreshed profiles remain `in_progress`; no claim was promoted to verified. Exact-head schema/CI checks remain required. No Main merge or Production deployment performed.

## Next

Reconcile IDs 1061–1070 against every existing manifest and the catalog before refreshing. Do not duplicate prior records or assume the next ten IDs are missing.


## QA evidence-reference correction — 2026-12-31

- First BENITEZH regression run found one audit error: Joplin Cloud Teams monthly/annual price options did not each carry their own evidence reference. Added the 1052 official-source evidence ID to both options.
- The same correction pass linked the 2026-12-31 evidence ID to the explicit trial-status field for all nine refreshed profiles, including no-trial/unknown cases, so the status itself is source-backed.
- No prices, currencies, trial terms or lifecycle states were changed by this QA-only correction.
- Correction commits: `b2a39a43b781262a1e025414ff19be070d46d1a7` and `4125fb9be210447f32412c5ef96c6b7bd965fb81`. Exact-head CI must be rechecked before acceptance.


## Catalog-audit correction — 2026-12-31

- The first post-refresh BENITEZH audit surfaced one error for Lapce (1060): a GitHub repository URL had been stored as a current pricing page, but no official pricing page exists. The record is now correctly marked `not_public` with `pricingPageUrl=null`; the repository remains product/licensing evidence only.
- This is a status/URL classification correction only. Lapce remains free open-source; no paid price is inferred.
- Correction commit: `abe6e2e60ef0f5df7e54359d96a06f043f19fcd5`. Exact-head CI and full catalog audit must be rechecked.


## Schema correction — 2026-12-31

- The first schema-validation run found five records with `trialDetails=null` (1053, 1055, 1056, 1058 and 1060). The profile contract requires a structured trial-status object even when a timed trial is absent or unknown.
- Replaced nulls with explicit objects preserving `durationDays=null`, `creditCardRequired=unknown`, `trialType=unknown`, and the evidence reference. This does not convert a no-trial or unknown status into a trial claim.
- Correction commits: `f12b62d575285825c1835df2b79420b528576ba3` and `9335a7ebdad437caca034de2321bf47bcb0fc80e`. Exact-head schema and regression CI must pass before acceptance.
