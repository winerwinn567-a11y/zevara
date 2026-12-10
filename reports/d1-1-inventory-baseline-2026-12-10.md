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


## 7. Wider open-PR and branch sweep

A repository-wide open-PR search returned 20 open PRs. In addition to #157–#162, the relevant adjacent/legacy items are:

| PR | Scope | Relationship to D1.1 |
|---|---|---|
| #156 | Local CSV Data Studio | Adjacent data capability; not part of catalog baseline. Keep separate. |
| #154 | Price Observatory cloud storage/sync | Adjacent pricing infrastructure; not the catalog verification source. Production migration remains unapproved. |
| #153 | Stage 4 category-priority fix | Category-rule work; preserve separately and review for taxonomy overlap later. |
| #129 | Public feature-readiness/execution map | Existing documentation baseline; compare with Notion, do not recreate. |
| #85 | Feature roadmap and decision-report fixes | Later feature work; outside D1.1. |
| #81 | Marketplace foundation | Later marketplace work; outside D1.1. |
| #56 | Saved Stacks workspace | Marked superseded by merged PR #60; cleanup only. |
| #51 | Browse discovery experience | Adjacent catalog discovery UX; outside D1.1 implementation. |
| #12 | Legacy/Hybrid trust and disclosure audit | Existing trust audit; preserve for later D5 review. |
| #10 | Secure article publishing | Article pipeline; outside D1.1. |
| #8 | Internal Command Center | Later internal tooling; outside D1.1. |
| #3 | Hybrid layout preservation | UI work; outside D1.1. |
| #2 | Matcher/comparison/chat QA | Existing product QA; preserve, do not mix into catalog foundation. |

The remaining open-PR search results were #157–#162 already inventoried above. No PR was merged or modified by this sweep.

### Catalog/stage-1 branch search
The catalog-keyword branch search returned these 24 existing branches (some have no open PR and must not be treated as merged work):

- `benitezh/catalog-enrichment-batch-001-20261205`
- `benitezh/catalog-network-import`
- `benitezh/catalog-pricing-evidence-gate-v1`
- `benitezh/catalog-quality-audit`
- `benitezh/catalog-quality-audit-v2`
- `benitezh/catalog-quality-coverage`
- `benitezh-catalog-csv-safety`
- `benitezh-stage1-catalog-batch-20261202`
- `benitezh-stage1-catalog-integrity`
- `feat/catalog-foundation-schema-draft`
- `feat/catalog-verification-pilot`
- `feature/browse-catalog-mainline`
- `feature/conversational-discovery-catalog-20261202`
- `feature/homepage-browse-catalog-1250`
- `feature/semantic-search-full-catalog-20261202`
- `fix/catalog-count-score-transparency-2026-11-29`
- `fix/catalog-official-url-provenance-20261202`
- `fix/catalog-quality-date-validation-stage1`
- `fix/legacy-catalog-score-claims-2026-11-29`
- `fix/remove-unverified-catalog-ratings-scores-2026-11-29`
- `fix/tool-matcher-full-catalog`
- `publish/tool-catalog-1250-20261202`
- `stage1-catalog-quality-dashboard-20261204`
- `work/catalog-enrichment-foundation-2026-12-05`

A separate stage1-keyword search returned 8 branches, all already represented in the list above except `stage1-browse-pagination-20261204`, `stage1-foundation-quality-gates-20261204`, and `feature/category-intelligence-stage1`. These three are additional stage-1-adjacent branches to preserve and map before any cherry-pick or merge. This branch search is keyword-scoped, not a claim that every repository branch has been enumerated.

## 8. D1.1 inventory disposition after wider sweep
- All 20 open PRs returned by the repository-wide search have now been classified at a high level.
- Catalog/stage-1 keyword branches have been recorded; no branch has been merged or deleted.
- Existing implementation work is assigned to its current PR/branch rather than recreated.
- Claude's 44-file candidate remains an external, inaccessible artifact. It is explicitly an unknown/unintegrated source, not a hidden assumption.
- The new D1.1 report itself is on isolated branch `work/d1-1-inventory-baseline-20261210`, commit `59a9f95664d04e6b22ab38c4bbe9911f2df10c45`; Main and Production remain untouched.

### Remaining D1.1 closure gate
The technical inventory is now documented. Before marking D1.1 complete, the report must be reviewed against the existing Notion task record and the report branch must receive a focused validation (Markdown/link/path sanity plus confirmation that its source references resolve). The external Claude candidate cannot be verified unless it is exported or pushed; no user action is needed to continue with the repository-accessible evidence, but it must remain explicitly excluded.
