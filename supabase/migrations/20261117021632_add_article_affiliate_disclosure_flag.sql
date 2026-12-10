-- HISTORICAL COPY reconciled from Supabase Production migration history (2026-12-06).
-- Already applied to Production. Do not re-run.
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS affiliate_disclosure boolean NOT NULL DEFAULT false;
