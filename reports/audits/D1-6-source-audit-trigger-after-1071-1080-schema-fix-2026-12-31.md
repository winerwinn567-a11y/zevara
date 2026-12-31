# D1.6 exact-head source audit trigger — 2026-12-31

Rerun catalog/engine tests, the full 1,250-profile live official-source audit, evidence review queue rebuild and persistence after the 1071–1080 schema corrections.

- First run on the pre-correction head found nine data-contract errors; no source claim was promoted.
- Free-plan zero amounts without explicit ISO currency were made text-only/null-price.
- Trial-details objects now cite evidence even when the trial status is no.
- Open edX pricing rows without an official pricing page were removed; free OSS status remains supported by official product/FAQ evidence.
- Moodle self-hosted free plan is kept at product level; MoodleCloud pricing remains held for currency confirmation.
- Field-level evidence refs were added for free-plan statuses.
- Full correction details: `reports/audits/D1-6-official-source-findings-1071-1080-2026-12-31.md`.

Run full tests and source audit on this exact head. Persist audit/queue outputs to `d1-6-audit-reports`. Do not merge PR #208 or deploy to Production.
