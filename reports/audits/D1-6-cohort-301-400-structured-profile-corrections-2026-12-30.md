# D1.6 cohort 301–400 — structured profile corrections and reconciliation
**Date:** 2026-12-30  
**Scope:** verify the actual profile-batch files after the source-context reviews; record only supported changes and preserve unresolved review states.

## Structured profile update completed
- File: `reports/enrichment-batches/pricing-2026-12-official-source-068.json`
- Catalog ID 388 — Langflow.
- Appended primary evidence `langflow-datastax-hosted-removal-current-2026-12-30` from the official DataStax Astra release notes.
- Updated the profile pricing notes and `checkedAt` to 2026-12-30: Langflow OSS remains open-source/self-hosted; DataStax-hosted Langflow was removed from Astra; no current standalone hosted subscription price is published.
- Retained `reviewState: in_progress`, `pricing.status: not_public`, `pricing.plans: []`, and no verified state. This is a source-status correction, not a claim that a hosted product is currently available.

## Documentation corrections
- Corrected the Krea row in the cohort 301–400 source-discovery follow-up against the current official pricing page: Pro is $42/month or $21/month annual effective ($252/year), not $35/month; Max 60K is $140/$42 annual effective; Business 80K is $200/$96 annual effective. The existing Krea profile already contained the $42/$21 pricing and selected 7-day Pro/Max promotional scope; no catalog pricing value was changed.
- Corrected the PlanetScale product-family typo in the main cohort report (Vitess/Postgres).
- SurveyMonkey ID 367 already contains Team Advantage/Team Premier rows with minimum 3 seats and annual response allowances. Structured numeric price/currency remain null because official captures conflict ($27/$30 and $50/$92 per user/month) and ISO currency/checkout region is not unambiguous. No unsupported value was inserted.
- Alchemer ID 369 already contains monthly and annual price options, regional currency values, three-user cap and 7-day trial evidence. Trial card requirement remains unknown; no duplicate data was added.
- Cohere ID 370 already contains Model Vault list rates and promotional price options. Promotional options remain `requires_confirmation` because the source gives an end date but not a full promotion duration/start date; no unsafe status promotion was made.

## Non-duplication / profile coverage
- Pricing batches 051–070 contain 91 profile records within IDs 301–400.
- The remaining 9 IDs (306, 330, 335, 340, 348, 378, 380, 383, 396) are already represented in earlier profile batches or other source files; they were not recreated or recaptured.
- Across the full cohort, all 100 catalog IDs are mapped. This follow-up reuses existing evidence and does not repeat the original source-capture batches.

## QA and status
- No catalog entry in `features/catalog.json` was changed; no public top-level price fields were populated from incomplete profile evidence.
- No profile was marked `verified`; all reviewed profiles remain `in_progress` until the independent evidence gate is met.
- The 2026-12-29 full-catalog audit queue remains the last successful persisted snapshot; it predates this Langflow evidence append and must be regenerated before using its counts as current.
- PR #208 remains Draft/open/unmerged. No Main merge or Production deployment. The next acceptance gate is exact-head CI plus a fresh full-catalog audit/queue, followed by remaining claim-level reconciliation.
