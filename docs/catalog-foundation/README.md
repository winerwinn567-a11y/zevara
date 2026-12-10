# Catalog Foundation — Audit, Mapping, and Migration Plan

Status: DRAFT for human review. Nothing here has been applied to Supabase Production,
and `features/catalog.json` has not been modified.

## Files

| File | Purpose |
|---|---|
| `summary.json` | Machine-generated counts; source SHA-256 `4d5b7253…83b3777a7ec` |
| `category-mapping.csv` | 1,095 source labels → proposed taxonomy, with keyword, confidence, review flag |
| `duplicate-candidates.csv` | 29 official domains with more than one record (94 records) |
| `../../supabase/drafts/20261206_catalog_foundation_DRAFT.sql` | Draft schema (18 `catalog_*` tables) |
| `../../supabase/drafts/20261206_catalog_foundation_DRAFT_tests.sql` | Constraint, trigger and RLS tests |
| `../../scripts/catalog-foundation/build_reports.py` | Regenerates the three reports above (stdlib, read-only) |

## Current state (evidence)

- 1,250 records, 1,095 distinct category labels, 989 of them used once.
- Verification: 0 of 1,250 `verified`; all `needs_review`; all `priceVerificationStatus` `unverified`.
- Category mapping (keyword rules, first match wins, deterministic):
  - 24 proposed level-1 categories (including "Needs Review").
  - Confidence: 378 high, 624 medium, 93 low.
  - 784 tools carry a review flag. These are not final; they are the list to check by hand.
- Duplicates: 29 domains share several records. Several are separate products of one vendor
  suite (e.g. zoho.com: 25 records; manageengine.com: 9). Others need a rebrand or variant check
  (e.g. kit.com: ConvertKit / Kit / Kit Commerce). The script only flags them; it does not merge.

## Rules that were followed

- No tool is deleted, merged or renamed. Different names are not treated as duplicates.
- No data is invented. Empty fields stay empty.
- Source data is kept: `legacy_catalog_id` and `legacy_slug` columns preserve the link to
  `catalog.json`.
- The human makes the final call on categories and duplicates. The mapping here is a proposal.

## Migration plan for the 1,250 tools (not yet executed)

1. **Backup.** Copy `features/catalog.json` to a dated archive, and record its SHA-256
   (must equal `4d5b7253…83b3777a7ec` before any import).
2. **Apply schema to a branch first.** Use a Supabase preview branch, not Production.
   Run the test file against it. Confirm the RLS test for `anon` shows only active tools.
3. **Stage.** Insert one `catalog_import_batches` row, then load records into staging
   with `legacy_catalog_id` as the idempotency key (upsert on that key).
4. **Map categories** only after the human approves `category-mapping.csv`
   (edits go into a reviewed CSV, not the script).
5. **Review duplicates** using `duplicate-candidates.csv`. Mark each as keep / merge / variant.
   Merge only with explicit approval, and never delete the source row.
6. **Verify.** Row count = 1,250; every `legacy_catalog_id` unique; spot-check 30 records
   against their official URLs (manual).
7. **Cut over** only after the public pages (homepage, chatbot, articles, legal pages) are
   confirmed unaffected on a Vercel preview. Keep `catalog.json` in place until then.

## Rollback

- Before cut-over: drop the `catalog_*` tables created by the draft (no public page reads them).
- After cut-over: set `status = 'archived'` on the imported batch's rows, or re-point
  the site to `features/catalog.json` (unchanged). No row is hard-deleted.
- Restore check: SHA-256 of `features/catalog.json` still equals the value above.

## Open items that need a decision

1. Approve or edit the 24 proposed categories and the keyword mapping.
2. Decide duplicate handling for the 29 flagged domains.
3. Decide whether the 9 Production migrations missing from the repo should be exported
   to `supabase/migrations/` (drift, see audit).
4. Approve the fix to `tests/price-observatory.test.js:124` (test expectation is wrong; the
   escaping code is correct for input ending in `)`).
