# D1.6 Batch 008A — structured profile evidence updates

Date: 2026-12-30
Capture job: `job_bcff8074cd40b2ade6a6bcb6`
Base capture report: `D1-6-batch-008A-nine-official-pricing-captures-2026-12-30.md`

## Profile files updated

New official-page evidence was appended to the nine corresponding profile records. All records remain `reviewState: in_progress`; no profile was marked verified.

| Catalog ID | Product | Profile file | Evidence ID | Data action |
|---:|---|---|---|---|
| 1145 | Typst | `pricing-2026-12-official-source-007.json` | `typst-price-live-capture-2026-12-30` | Added live capture evidence; left numeric currency/interval normalization unknown where source locale is not established. |
| 1155 | Visme | `pricing-2026-12-official-source-1146-1155-001.json` | `visme-pricing-live-capture-2026-12-30` | Added official capture confirming free, annual per-user Starter/Business, education pricing and free-plan limits. |
| 1160 | InVideo | `pricing-2026-12-official-source-1156-1165-001.json` | `invideo-pricing-live-capture-2026-12-30` | Added current page evidence and corrected normalized billing interval from `monthly` to `annually` for annual-billed per-seat monthly-equivalent prices. |
| 1161 | Pictory | `pricing-2026-12-official-source-005.json` | `pictory-pricing-live-capture-2026-12-30` | Added current 14-day trial and annual-vs-monthly plan-price evidence; retained null numeric normalization because the captured page did not establish ISO currency. |
| 1178 | Activepieces | `pricing-2026-12-official-source-1176-1185-001.json` | `activepieces-pricing-live-capture-2026-12-30` | Added current free/Plus/Team/Ultimate/Embed pricing, credit allowances and overage evidence. |
| 1205 | Podia | `pricing-2026-12-official-source-1196-1205-001.json` | `podia-pricing-live-capture-2026-12-30` | Added current Mover/Shaker/Earthquaker annual equivalents, transaction-fee distinctions and 14-day no-card trial evidence. |
| 1245 | Icons8 | `pricing-2026-12-official-source-1236-1245-001.json` | `icons8-pricing-live-capture-2026-12-30` | Added distinct AI-only, Icons-only, AI+graphics and Unlimited bundle prices and AI credit overage evidence. |
| 1246 | The Noun Project | `pricing-2026-12-official-source-1246-1250-001.json` | `noun-pricing-live-capture-2026-12-30` | Added Noun Pro/Pro Plus/Team evidence and explicit distinction that the Icon API 30-day trial is a separate product. |
| 1247 | Font Awesome | `pricing-2026-12-official-source-1246-1250-001.json` | `fontawesome-pricing-live-capture-2026-12-30` | Added Free/Starter/Solo/Team/Enterprise evidence and annual-vs-monthly feature entitlement differences. |

## Integrity and validation

- 9 new evidence entries appended; existing evidence retained.
- 9 profiles remain `in_progress`; no `verified=true` values or reviewer identities were added.
- Only InVideo's billing interval enum was corrected: the recorded starting price is a monthly equivalent that is billed annually.
- Ambiguous currencies, promotions, separate product trials, credit usage, per-seat units and custom pricing remain explicitly qualified.
- The 1,250-profile audit queue has not yet been regenerated after these data commits. The prior 2026-12-29 queue snapshot is stale for the changed profiles; do not use its counts as current until a new full-catalog audit completes.
- CI status for the final data commit is not yet available. No merge to Main or Production deployment.
