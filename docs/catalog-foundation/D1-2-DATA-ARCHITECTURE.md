# D1.2 — Data Architecture & Database Contract
Date: 2026-12-10
Status: Architecture proposal; no database migration executed.
Base: Main after D1.1 merge `5ecd2e62ceb4ccd623141ee3ba995a132da0833d`.

## 1. Objective and non-negotiable constraints

Create a durable data model for the BENITEZH software catalog and future decision/marketplace capabilities without breaking the current live application.

- `features/catalog.json` remains the runtime source of truth until a later, separately approved cutover.
- Preserve legacy IDs and slugs; never silently rename, merge, or delete tools.
- Evidence is field-specific and dated. A verified tool profile does not automatically verify its price, feature, security claim, affiliate status, or integration.
- Public data must be explicitly publishable and must not expose drafts, private operations, unreviewed prices, or internal affiliate records.
- All imports are idempotent, batch-tracked, reversible, and preview-tested.
- No Supabase Production migration, row import, table change, or cutover is authorized by this architecture document.

## 2. Existing state and source-of-truth map

| Layer | Current source | D1.2 treatment |
|---|---|---|
| Public catalog | `features/catalog.json` on Main (1,250 records) | Preserve unchanged; legacy source until a future cutover |
| Tool enrichment | PR #159, 59 profile records in `in_progress` | Candidate enrichment artifact; not production truth |
| Profile validation | PR #162 validator/tests | Review and reconcile with #159; do not duplicate shared files |
| Catalog schema draft | PR #161, `supabase/drafts/20261206_catalog_foundation_DRAFT.sql` | Design input only; not an approved migration |
| Catalog audit | PR #161 reports/scripts | Snapshot is stale: its source SHA is `4d5b7253…`; regenerate from current Main before import planning |
| Existing Supabase | `articles`, Price Observatory tables, existing migrations | Preserve; catalog schema must not alter these unrelated objects |
| Workflow status | Notion Execution Tracker | Record each stage and evidence there |

PR #161 is mixed-scope and includes historical copies of already-applied migrations. Do not merge it wholesale or copy those historical migrations into a new migration run.

## 3. Recommended logical model

The existing draft's 18-table direction is a useful starting point. Keep the following logical domains, but implement only after schema review and preview tests:

### A. Identity and taxonomy
- `catalog_vendors`: legal/display name, canonical website, country, lifecycle.
- `catalog_tools`: stable tool identity, slug, vendor, official URL, concise profile, lifecycle, verification state, legacy ID/slug, import batch.
- `catalog_categories`: hierarchical taxonomy with controlled parent/level rules.
- `catalog_tool_categories`: many-to-many category assignment, at most one primary category.
- `catalog_tool_aliases`: former names, rebrands, variants, search aliases. Aliases must not automatically merge identities.

### B. Evidence and verification
- `catalog_sources`: canonical URL, source type, officialness, checked date, response/content fingerprint.
- `catalog_verification_events`: append-only field-level verification history, previous/new values, outcome, source, reviewer, timestamp.
- Every factual field shown as verified must resolve to an eligible evidence record. Tool-level verification must not be used as a blanket proxy for all fields.

### C. Product intelligence
- `catalog_pricing_plans`: plan, currency, billing basis, observed date, source, independent verification status.
- `catalog_features` and `catalog_tool_features`: controlled feature vocabulary and per-tool availability with evidence.
- `catalog_tool_relations`: alternatives/competitors/complements with evidence; no self-links.
- `catalog_integrations` and `catalog_api_info`: integration and API facts with evidence.
- `catalog_security_facts`: official-source-backed security/privacy claims only.

### D. Commercial operations
- `catalog_affiliate_programs` and `catalog_tool_affiliate_links`: vendor program status, approval date, terms, disclosure requirement, tracking links.
- `catalog_marketplace_profiles`: consent and listing readiness only. No checkout/transaction processing in this stage.
- `catalog_import_batches`: source fingerprint, expected row count, lifecycle, applied/rollback timestamps.

## 4. Required status semantics

Keep distinct fields for publication and factual verification.

- Tool lifecycle: `draft`, `needs_review`, `active`, `archived`.
- Tool verification: `unverified`, `needs_review`, `verified`, `disputed`, `stale`.
- Price verification uses its own status and cannot inherit tool verification.
- Affiliate lifecycle: `none`, `applied`, `pending`, `approved`, `rejected`, `not_eligible`, `ended`.
- Marketplace lifecycle: `not_listed`, `pending_vendor`, `listed`, `suspended`.

A row may be publicly visible only when its publication status is active and the necessary field-level publication gates are satisfied. A record being active must never by itself imply that its price, feature list, security facts, or affiliate link is verified.

## 5. Security and data-access contract

1. Enable RLS on every catalog table.
2. Public roles receive read-only access to a deliberately limited set of published fields/rows.
3. Internal tables (verification events, import batches, affiliate program administration, private operational notes) have no anon/authenticated read policy.
4. All writes go through trusted server-side operations with explicit authorization; never grant public insert/update/delete.
5. Pricing public-read policy must require a verified, current observation and an eligible public source, not merely `price_is_public=true`.
6. Tool and relation policies must not reveal unpublished related tools.
7. Do not expose internal source records or vendor/affiliate details through an unrestricted public sources table; expose a sanitized public evidence view if needed.
8. Marketplace checkout must remain disabled until vendor consent, legal terms, payment architecture, and a separate risk review are approved.

## 6. Review findings against PR #161 draft

The SQL draft contains 18 catalog tables and useful constraints/RLS foundations. It is not ready to apply. Fix and test these issues first:

- **Publication vs verification gap:** the current tool public-read policy allows any `status='active'` row even if `verification_status` is `unverified` or `disputed`. Define and enforce the exact public gate.
- **Unverified pricing exposure:** the current pricing policy checks `price_is_public` and active tool only; it does not require `verification_status='verified'`, an observation date, or an eligible evidence source.
- **Missing verified-price contract:** add a constraint or trigger so a verified price requires source, observation date, and evidence eligibility; never infer a price from a plan label.
- **Category hierarchy integrity:** level-2 categories require a parent, but the draft does not ensure that the parent is level 1. Add a safe constraint/trigger or a normalized hierarchy design and test it.
- **Affiliate revocation:** the current trigger prevents activating a link unless the program is approved, but does not deactivate or block existing links if approval is revoked. Define revocation behavior.
- **Evidence exposure:** unrestricted public read on `catalog_sources` may expose internal evidence URLs/metadata. Split internal evidence from a sanitized public evidence projection.
- **Schema consistency:** tool verification and price verification vocabularies differ from the current catalog JSON naming; define explicit import/export mapping instead of relying on implicit field-name equivalence.
- **Stale source fingerprint:** PR #161 summary uses a source SHA from an older catalog snapshot. Regenerate report and summary from current Main before any import is prepared.
- **Test harness:** PR #161's SQL test file has not been run against an isolated Postgres/Supabase preview. Static reading is not a passing database test.
- **Migration hygiene:** PR #161 includes historical migration files and unrelated Price Observatory test changes. Keep those out of the catalog schema migration.
- **Extension setup:** the live project lists `pg_trgm` as available but not installed. D1.2 v2 removes that optional dependency; full-text search remains through built-in `tsvector`. Revisit trigram only in D1.8 if measured fuzzy-search requirements justify it.

## 7. Migration and rollback sequence (future stage; not authorized now)

1. Re-snapshot current Main catalog and compute a fresh raw SHA-256.
2. Export and reconcile the current Supabase migration history before preparing a new migration; never re-run historical migrations.
3. Create a Supabase preview/throwaway database and apply only the reviewed catalog schema there.
4. Run positive, negative, RLS, and idempotency tests; capture actual output.
5. Import into staging using `legacy_catalog_id` as a stable idempotency key; assert 1,250 unique source records and zero dropped rows.
6. Keep all imported tools unpublished until each record and its public fields pass the applicable evidence gates.
7. Test current homepage, browse/search, chatbot, articles, legal pages, and mobile/desktop behavior against a preview.
8. Cut over only with explicit approval, a rollback plan, and a verified backup.
9. Roll back by switching the application back to `features/catalog.json` and retaining the import batch for audit; no hard deletes.

## 8. D1.2 acceptance checklist

- [x] Current source-of-truth and existing draft ownership documented.
- [x] Logical entities and boundaries defined.
- [x] Publication, verification, pricing, affiliate, and marketplace states separated.
- [x] Initial RLS/security contract defined.
- [x] Critical defects in PR #161 draft identified.
- [x] Migration/rollback path specified without touching Production.
- [x] Draft SQL hardening patch and self-contained behavioral test file created on isolated branch: `supabase/drafts/20261210_catalog_foundation_hardening_DRAFT.sql` and `_tests.sql`.
- [x] Tests run successfully on a disposable PostgreSQL 17.12 database through GitHub Actions run [48630337856](https://github.com/winerwinn567-a11y/zevara/actions/runs/48630337856), commit `9cbe1136ac900659815afed960a2055cfc6e33bb`. The database guard and SQL quoting self-tests passed; the 18-table base schema, hardening patch, negative constraint assertions, and RLS checks completed with exit code 0. Exact log evidence: `server_version=17.12`, three `PASS rejected as expected` notices (23514, 23514, P0001), `PASS: anon cannot read internal aliases`, `D1.2 HARDENING TESTS COMPLETE`, and `D1.2 tests finished with exit 0`. Earlier `startup_failure` runs remain historical infrastructure failures and do not invalidate this successful run.
- [x] Read-only Supabase production inventory captured: project active/healthy on Postgres 17.11; 2 public tables; 10 recorded migrations; 379 article rows; 0 price quote rows; no catalog tables present. No write operation performed.
- [x] Existing public RLS policies inspected; current article table has two permissive SELECT policies for anon/authenticated and a legacy service-role policy that triggers performance linter warnings. Existing quote policies are owner-scoped using (select auth.uid()).
- [x] Live migration history reconciled against repository SQL: all 10 versions/names in `supabase_migrations.schema_migrations` were enumerated, and each stored SQL statement matched its corresponding file in PR #161's branch or Main after normalizing comments/whitespace/semicolons. Main contains 1 of 10 files; PR #161's branch contains the other 9. This is content-level evidence, not a byte-for-byte comparison.
- [ ] Architecture accepted and D1.2 QA passed before D1.3 begins.

## 9. Live Supabase inventory (read-only, 2026-12-10)

Project `zevara` (`noqdqoqbxakwvymwtbfv`) is `ACTIVE_HEALTHY`, Postgres 17.11.0.018.

| Public table | Rows | RLS | D1.2 implication |
|---|---:|---|---|
| `articles` | 379 | enabled | Preserve unchanged; current schema includes image-rights and affiliate disclosure fields |
| `price_observatory_quotes` | 0 | enabled | Preserve unchanged; user-owned quote records are private and explicitly unverified |

There are no catalog tables in the current public schema. Supabase reports 10 applied migrations:
- 20261108003713 create_articles_table
- 20261117021632 add_article_affiliate_disclosure_flag
- 20261127194124 restrict_public_article_writes
- 20261129145942 add_article_image_rights_metadata
- 20261204104102 price_observatory_cloud_quotes
- 20261204104605 price_observatory_quote_keys
- 20261204105043 price_observatory_quote_tombstones
- 20261204112756 price_observatory_amount_precision
- 20261204113134 price_observatory_tombstone_guard
- 20261204174515 price_observatory_amount_scale

PR #161's changed-file list contains only 9 historical migration copies and omits `20261127194124_restrict_public_article_writes`. This confirms that PR #161 is not a complete migration-history mirror and must not be used as a blanket migration reconciliation.

Read-only inspection of `pg_policies` found:
- `articles`: published-content SELECT policy plus a legacy service-role ALL policy; the linter flags duplicate permissive SELECT paths and an init-plan performance issue.
- `price_observatory_quotes`: SELECT/INSERT/UPDATE/DELETE are owner-scoped using `(select auth.uid()) = user_id`.
- No catalog policy or table exists in Production.
- `pg_trgm` is available in the project extension catalog but is not currently installed. D1.2 v2 deliberately defers trigram indexes; the built-in `tsvector` search index is sufficient for the foundation. If fuzzy search later needs trigram support, install the extension explicitly as part of D1.8 and test its schema/search_path there.

The Supabase linter also reports a duplicate category index on `articles`. These are existing observations, not D1.2 fixes; article rows and policies were not changed.

## 10. Migration-history reconciliation

The live `supabase_migrations.schema_migrations` table contains 10 applied versions. A read-only query retrieved each version, name, and stored SQL statement array. The corresponding SQL file was fetched from the PR #161 branch or Main, and every stored statement matched the file after normalizing comments, whitespace, and semicolons (10/10).

- Main already contains `20261127194124_restrict_public_article_writes.sql`.
- The PR #161 branch contains the other 9 historical migration files.
- The SQL content is already applied in Production. These files are historical records only and must never be re-applied.
- PR #161 remains mixed-scope. The 9 missing historical files were copied in isolated PR #165 and merged to Main as repository-only history synchronization (commit `b7076b06dcd1e01d700a184621263f66f35f1ec4`); PR #161 itself remains unmerged.

## 11. D1.2 implementation artifacts

The following draft-only artifacts now exist on `work/d1-2-data-architecture-20261210`:
- `supabase/drafts/20261210_catalog_foundation_v2_DRAFT.sql`: isolated copy of the 18-table base schema. Optional `pg_trgm` indexes are deferred; the schema retains built-in `tsvector` search indexing to avoid an unnecessary extension dependency in the foundation.
- `supabase/drafts/20261210_catalog_foundation_hardening_DRAFT.sql`: hardens active-tool publication, verified-price evidence/public visibility, field-level evidence gates for features/relations/integrations/API/security claims, source exposure, category parent integrity, affiliate revocation, alias visibility, and relation visibility.
- `supabase/drafts/20261210_catalog_foundation_hardening_DRAFT_tests.sql`: self-contained behavioral checks for those gates, including fixture rows, active/unverified rejection, verified-price evidence, category-parent integrity, affiliate revocation, private-source/alias isolation, and feature/relation publication transitions.
- `.github/workflows/d1-2-catalog-schema-tests.yml`: isolated PostgreSQL 17 CI workflow, now merged to Main via PR #166 (commit `d6d2b6ee7c84ea9c521ba38bb3a7412b62b25fe6`). The D1.2 PR has been updated after that merge so GitHub can run the workflow from the base branch.
- These SQL files remain in `supabase/drafts/` (not `supabase/migrations/`). They were executed only against the disposable PostgreSQL 17.12 CI service; Supabase Production was not modified.

Static review and execution evidence: the test runner applies the PR #161 base catalog schema first, then the D1.2 hardening patch, then the behavioral test file. This exact sequence passed on disposable PostgreSQL 17.12 in GitHub Actions run [48630337856](https://github.com/winerwinn567-a11y/zevara/actions/runs/48630337856). The run is not a Production migration and does not authorize applying these drafts to Supabase.

## 12. Current result

The architecture, live database inventory, revised base schema draft, hardening patch, behavioral test script, and CI workflow have been prepared. Static checks confirm 18 base tables, required policy/hardening clauses, and test scenarios. All 10 live migration versions and stored SQL statements have been reconciled to repository files; the 9 missing historical files are restored to Main in PR #165. The disposable PostgreSQL 17.12 CI run [48630337856](https://github.com/winerwinn567-a11y/zevara/actions/runs/48630337856) passed on commit `9cbe1136ac900659815afed960a2055cfc6e33bb`. The database guard and SQL quoting regression checks passed, followed by the complete base-schema, hardening, negative-constraint, and RLS suite. The run ended with `D1.2 HARDENING TESTS COMPLETE` and exit code 0. Earlier `startup_failure` runs are retained as historical records; the D1.2-specific workflow subsequently ran successfully. SQL remains draft-only and has not been applied to Supabase Production. The architecture and QA evidence are ready for owner review; this does not authorize Production migration, catalog import, cutover, or deployment.
