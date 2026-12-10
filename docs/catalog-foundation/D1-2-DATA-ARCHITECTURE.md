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
- [ ] Revised SQL schema and executable tests created on an isolated branch.
- [ ] Tests run successfully on a disposable/preview Postgres database.
- [ ] Supabase migration history and schema drift reconciled against the live project.
- [ ] Architecture accepted and D1.2 QA passed before D1.3 begins.

## 9. Current result

This document completes the architecture/design portion of D1.2. D1.2 is still in progress because revised SQL and real database tests are required. No claim of schema implementation, database migration, or Production readiness is made.
