# D1.6 full-catalog source audit trigger — 2026-12-30
**Purpose:** run the repository's full D1.6 live official-source audit and persist a refreshed evidence review queue after the latest profile/evidence corrections.

## Pre-audit checks
- Exact-head Catalog foundation tests on commit `7fc4c62beccefff5a0491c0b181e3a4ac8dbd8c5` completed successfully (run 52635700801). The job ran catalog/engine tests successfully.
- BENITEZH regression tests on the same head completed successfully (run 52635715015).
- The Catalog foundation workflow's live audit, review-queue build and report persistence steps were skipped because the push commit message did not contain the required phrase `source audit`.
- The previous full-catalog audit run exposed evidence-reference errors for AgencyAnalytics (ID 514) and Funnel (ID 521), and a profile evidence sourceType enum error for Planview (ID 526). The latest branch now links the current evidence IDs to the relevant pricing plans; Planview's marketplace source type has been normalized to the allowed `other` enum.
- The earlier full-catalog audit baseline is stale (2026-12-29) and must not be used as the current count after these changes.

## Requested run
This commit intentionally includes the workflow's required phrase `source audit` so the push event will execute:
1. Catalog and engine tests.
2. D1.6 live official-source audit.
3. Per-tool pricing evidence review queue build.
4. Persistence of both audit artifacts to `d1-6-audit-reports`.

## Acceptance
- The live audit must finish without schema or evidence-reference errors.
- The refreshed queue must be fetched from `d1-6-audit-reports` and its timestamp/counts recorded in Notion.
- A passing structural test alone is not a successful D1.6 source audit.
- No profile is marked Verified by this run; matched evidence remains subject to independent human review.
- PR #208 remains Draft. No merge to Main or Production deployment is authorized by this trigger.
