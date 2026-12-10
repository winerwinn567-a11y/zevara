# D1.1 — Repository Inventory & Baseline
Date: 2026-12-10
Scope: inventory only; no production data or runtime changes.

## 1. Main catalog snapshot
Source: `features/catalog.json` on `main`
GitHub blob SHA: `22482a50ac59551fc3d1d15f6f5d01090f0af39a`
The blob SHA above is Git's object identifier, not a recomputed raw-file SHA-256.

| Check | Result |
|---|---:|
| Catalog records | 1,250 |
| ID range | 1–1,250 |
| Missing IDs | 0 |
| Duplicate IDs | 0 |
| Duplicate slugs | 0 |
| Distinct source category labels | 1,095 |
| Overall verification status | 1,250 `needs_review`; 0 verified |
| Price verification status | 1,250 `unverified` |
| Records with a price value | 51 |
| Records with an official website URL | 1,250 |
| Records missing pricing URL | 1,204 |
| Records with empty pros | 1,199 |
| Records with empty cons | 1,199 |
| Records with empty alternatives | 1,199 |
| Records with affiliate=true | 2 |

Interpretation: the catalog is structurally populated and IDs/slugs are unique, but it is not a verified product directory. Price values and descriptive fields must not be presented as independently verified.

## 2. Existing draft PR inventory

| PR | Scope / existing artifact | D1.1 disposition |
|---|---|---|
| #157 | Normalized product-name duplicate detector; shared official domains are review signals only; focused tests | Keep as separate identity-audit candidate. 0 normalized duplicate-name groups; 29 shared-domain clusters / 94 records in PR baseline. |
| #158 | Official-source research snapshots for catalog records 1–25 | Keep as a separate first research batch; all 25 remain `needs_review`. |
| #159 | Field-coverage baseline, profile schema, 59 product-specific enrichment profiles, schema contract tests | Canonical home for the 59 profile artifacts and shared schema, subject to review. |
| #160 | Gate for official dated pricing evidence | Keep as separate price-integrity candidate; does not verify existing catalog prices by itself. |
| #161 | Catalog foundation report generator, taxonomy proposal, duplicate candidates, draft SQL/schema/tests | Mixed-scope draft. Keep SQL unapplied; separate existing migrations and unrelated disclosure/test changes from the catalog-foundation scope before any later review. |
| #162 | Profile validator and tests plus copied profile batches/schema | Do not merge as a second copy of the same data. Port/reconcile validator and tests against #159's canonical profile artifacts after review. |

### Confirmed overlap
PR #159 and PR #162 share exactly these 10 paths:
- 9 files under `reports/enrichment-batches/`
- `schemas/catalog-profile.schema.json`

PR #159 also contains the baseline reports and schema contract tests. PR #162 adds `scripts/validate-catalog-profiles.js` and `tests/catalog-profile-validator.test.js`. Recommended reconciliation: retain the shared profiles/schema once under #159; review and port the validator/tests as a distinct change. Do not merge both PRs independently.

### PR #161 scope warning
Its changed-file inventory contains 20 files, including the catalog draft SQL, audit/report scripts and CSVs, but also disclosure and Supabase migration/test paths. These must be classified and separated before a later implementation/merge decision. The SQL draft is not authorized for Supabase Production.

## 3. Validation evidence
For PR heads #157–#162, the latest fetched GitHub Actions runs all concluded `startup_failure` before jobs ran. This is not a passing test result. No CI pass is claimed.
All six PRs are currently open, unmerged, and draft. Their recorded base SHA is `c9f3363476ef4e6759dfd6a18808c28d734f3cf3`.
The repository default branch is `main`; GitHub connector confirms repository read/write access.

## 4. External / unavailable work
Claude previously reported a 44-file local candidate set, but those files are not present in the repository or accessible in this GitHub inventory. They are not counted as integrated work. Request/export them only when needed for a specific gap; do not redo the audits they claim to cover.
Google Drive is unavailable/locked and is not a dependency for this repository inventory. The existing Excel workbook covers D1.1–D1.10; it is not the full 100-task sheet. Notion remains the task/status source of truth.

## 5. Canonical work map and gates
- Main `features/catalog.json`: current public/runtime source of truth; unchanged.
- PR #157: identity audit candidate.
- PR #158: first 25 sourced research snapshots.
- PR #159: canonical 59-profile + schema artifact candidate.
- PR #160: pricing evidence gate candidate.
- PR #161: draft database foundation and taxonomy proposal; mixed-scope review required.
- PR #162: validator candidate; reconcile with #159, do not duplicate its profile files.
- No merge, Production deployment, catalog rewrite, Supabase migration, row import, category approval, or duplicate merge is authorized by this inventory.

## 6. D1.1 exit criteria
- [x] Main catalog snapshot and structural counts captured.
- [x] Existing PRs #157–#162 inventoried.
- [x] Duplicate PR artifact overlap identified and canonical ownership proposed.
- [x] CI status distinguished from actual test execution.
- [x] Unavailable Claude local artifacts explicitly recorded as unavailable.
- [ ] Confirm no additional relevant open PRs/branches or untracked Claude exports remain.
- [ ] Attach/record the final canonical artifact map and baseline in Notion, then mark D1.1 QA passed only after the remaining inventory check is closed.

This report is an evidence inventory, not a claim that the catalog is verified or that Stage 1 is complete.
