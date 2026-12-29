# D1.6 batch 003 — field-level reconciliation (2026-12-29)

Status: targeted reconciliation completed for six existing profile records. This is not six new profiles, not a new 100-profile batch, and not independent verification.

## Reconciliation scope

The 100 operations in live-source batch 003 were reconciled against their original profile batch files dated 2026-12-17/18. The source-refresh report itself records that all 100 IDs already had profile/evidence records. No duplicate scrape was run.

## Profile changes applied

| ID | Product | Change | Disposition |
|---:|---|---|---|
| 941 | PheedLoop | Replaced the invalid API form as the canonical pricing URL with the vendor's public pricing page. The current page describes quote/configuration pricing and exposes no readable numeric table. Prior numeric amounts are held for confirmation; plan prices remain null. | `requires_confirmation` |
| 993 | Dropbox Paper | Repointed the Paper URL to the product page and added the official Dropbox plans page only as bundle context. Dropbox bundle prices are explicitly not attributed to Paper. Paper remains free with a Dropbox account. | `current` |
| 1022 | PydanticAI | Reclassified the docs page as official documentation, not a pricing page. Kept the open-source framework free and separated model-provider inference and optional Logfire costs. | `current` |
| 1040 | Open WebUI | Refreshed the license evidence date and clarified free original-brand/internal use versus quote-led enterprise/white-label licensing; no numeric enterprise price inferred. | `current` |
| 1078 | Open edX | Reclassified project/get-started information as product evidence rather than a pricing page. Clarified no software license fee and separated provider-specific hosting/implementation/support. | `current` |
| 1091 | Payload | Refreshed the current Cloud-page evidence date; no readable numeric current rate was captured. Preserved self-hosted, paused/new-project Cloud and enterprise distinctions; historical rates are not current offers. | `current` |

## No-change decisions

- No profile was promoted to `verified`.
- No unsubstantiated numeric price, currency, billing interval, trial or regional value was added.
- IDs 938, 951, 953, 956 and 965 remain quote/configuration-led; no public starting prices were invented.
- ID 971 remains held because the reviewed candidate capture did not substantiate a current price.
- ID 979's student/academic pricing remains eligibility-limited.
- ID 1061 remains held for GitKraken/GitLens product-scope mapping.
- Promotional offers remain separate from standard recurring prices until eligibility, renewal amount and duration are confirmed.

## Changed files

- `reports/enrichment-batches/pricing-2026-12-official-source-936-945-001.json`
- `reports/enrichment-batches/pricing-2026-12-official-source-986-995-001.json`
- `reports/enrichment-batches/pricing-2026-12-official-source-1016-1025-001.json`
- `reports/enrichment-batches/pricing-2026-12-official-source-1036-1045-001.json`
- `reports/enrichment-batches/pricing-2026-12-official-source-1076-1085-001.json`
- `reports/enrichment-batches/pricing-2026-12-official-source-1086-1095-001.json`

## Acceptance boundary

The six edits are data/evidence corrections only. They do not close the remaining independent-review queue or make D1.6 complete. Run exact-head CI and schema/structural validation before considering these edits accepted. Keep PR #208 Draft and do not merge Main or deploy Production as part of this reconciliation.
