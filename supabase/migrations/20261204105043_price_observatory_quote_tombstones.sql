-- HISTORICAL COPY reconciled from Supabase Production migration history (2026-12-06).
-- Already applied to Production. Do not re-run.
alter table public.price_observatory_quotes add column if not exists deleted_at timestamptz;
