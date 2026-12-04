# Price Observatory: migration 20261205120000 runbook

Status: NOT APPLIED. Do not run without explicit owner approval.

Project: `noqdqoqbxakwvymwtbfv` (zevara). This is the only Supabase project, and the browser client uses it. There is no staging project.

## 1. Before applying

1. Backup. Confirm in the Supabase dashboard: Database → Backups. Record the most recent backup time. If no backup is visible, stop and decide with the owner. The table currently has 0 rows (checked read-only on 2026-12-05).
2. Re-run the read-only checks and confirm they still match the snapshot:
   - `select count(*) from public.price_observatory_quotes;` expect 0
   - `select max(amount) from public.price_observatory_quotes;` expect null
   - advisors: `get_advisors` type security, expect no lints
3. Keep `price-observatory-rollback.sql` (kept outside the repo, scratchpad) available.

## 2. Apply

Apply only the single file `supabase/migrations/20261205120000_price_observatory_cloud_decisions.sql`. It is idempotent, so a second run is safe. It refuses to run if any row exceeds 9000000000 or has more than six decimals.

## 3. Verify after applying (read-only)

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

Run `price-observatory-rollback.sql` only with owner approval. It restores the policy, grant, constraint, and trigger body, and drops the restore function.

## Results

- (none yet)
