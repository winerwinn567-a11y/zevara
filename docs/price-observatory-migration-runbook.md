# Price Observatory: migration 20261205120000 runbook

Status: NOT APPLIED. Do not run without explicit owner approval.

Project: `noqdqoqbxakwvymwtbfv` (zevara). This is the only Supabase project, and the browser client uses it. There is no staging project.

## 1. Before applying

1. Backup. Confirm in the Supabase dashboard: Database → Backups. Record the most recent backup time. If no backup is visible, stop and decide with the owner. The table currently has 0 rows (checked read-only on 2026-12-05).
2. Re-run the read-only checks and confirm they still match the snapshot:
   - `select count(*) from public.price_observatory_quotes;` expect 0
   - `select max(amount) from public.price_observatory_quotes;` expect null
   - advisors: `get_advisors` type security, expect no lints
3. Keep `docs/price-observatory-rollback.sql` available. It is in the repo.

## 2. Apply

Apply only the single file `supabase/migrations/20261205120000_price_observatory_cloud_decisions.sql`. It is idempotent, so a second run is safe. It refuses to run if any row exceeds 9000000000 or has more than six decimals.

## 3. Local rehearsal (no production)

Run `PG_TEST_URL="host=localhost port=5432 user=postgres password=..." scripts/db-test-price-observatory.sh` against a throwaway Postgres 16. The script refuses Supabase hosts, non-local hosts, and any server that already has an `auth` schema or Price Observatory tables. It exits nonzero on any failure.

## 3b. Verify after applying (read-only)

- Constraint: `pg_get_constraintdef` for `price_observatory_quotes_amount_precision_check` shows `amount <= 9000000000`.
- Policy: no policy named "Users can delete their own price quotes" exists.
- Grants: `authenticated` has no DELETE on `public.price_observatory_quotes`; `anon` has no grants.
- Function: `public.restore_price_observatory_quote(text)` exists, is SECURITY DEFINER, `search_path = ''`, and EXECUTE is granted to `authenticated` only. `anon` and `PUBLIC` have no EXECUTE.
- Trigger `price_observatory_preserve_deleted_tombstone` still exists and points at `private.preserve_price_observatory_tombstone()`.
- Advisors: `get_advisors` security. A new lint about the SECURITY DEFINER function is expected; record it and decide whether to accept it. Do not ignore other new lints.

## 4. Functional checks with a dedicated test user

Use a dedicated Supabase Auth test user, created only after owner approval (creating a user changes auth data). Never use a real user's account.

1. Sign in with the test user through the magic link on a Vercel preview URL that is in the Supabase redirect allowlist.
2. Save a quote, enable sync, and confirm one row for the test user.
3. Delete it: the row must stay with `deleted_at` set (tombstone), not disappear.
4. Re-add it: `deleted_at` must return to null.
5. Sign in from a second browser as the same test user and confirm the state matches.
6. Sign in as a second test user and confirm they see none of the first user's rows.
7. Clean up the test rows and users after the run, and record that in this runbook's results section.

## 5. Rollback

Run `docs/price-observatory-rollback.sql` only with owner approval. It restores the policy, grant, constraint, and trigger body, and drops the restore function.

## Results

Local evidence (2026-12-05), on a throwaway local Postgres 16 cluster and a local browser run. No production change.

- `scripts/db-test-price-observatory.sh` (throwaway Postgres only; refuses Supabase hosts): migration applies over all prior migrations; second apply is a no-op; 14 behaviour checks pass (RLS per user, DELETE refused for `authenticated`, tombstone guard, owner-only restore, anon denied, amount ceiling, service role hard delete); precheck refuses out-of-range rows and leaves the DELETE policy untouched; rollback restores the DELETE policy and drops the restore function.
- `tests/browser/qa.js` against the page with a fake Supabase client: 25/25 checks on desktop and phone viewports. This does not exercise real Supabase, magic links or JWT-based RLS.
- Unit tests (latest local report, commit `517e5fd`): 83 pass, 0 fail (72 Price Observatory + 7 `price-tracker` + 4 CI-coverage guard tests). This is local evidence, not a GitHub Actions result.
- GitHub Actions: push-triggered run `47420986986` for code commit `517e5fd` concluded `startup_failure`. A PR-triggered run for PR head `0c6f45c` (at the time of that run) produced Price Observatory run `47421329072` (run #98), also `startup_failure`; all four PR workflows had the same startup failure. The Price Observatory run returned no jobs, so no test steps or test result were produced. The later documentation-only head `38d9982` has no recorded PR run in the current lookup. The cause remains unverified from the available run metadata; do not label CI green or infer a code-test failure.
- Vercel Preview: READY for branch `feature/price-observatory-cloud-sync`, exact commit `1ef15e51ee9a076919fc0252cea81b11698e46a8`. HTTP smoke checks returned 200 for `/price-tracker/`, `price-tracker.js`, `price-observatory.js`, `price-observatory-cloud.js`, and the Truth Observatory monitor JSON. This confirms delivery of the page/assets only; no interactive browser, magic-link, JWT/RLS, or two-device test was performed.
- Production deployment remains READY on Main SHA `1cb61a743535a01ce097a82b453c5832ae067253`; no production deployment or alias change was made.
- Not run: migration on the live project; magic link; two real devices; interactive browser QA against real services.
