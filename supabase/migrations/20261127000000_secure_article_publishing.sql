-- Restrict public article access to published reads only.
-- The Vercel article publisher writes with SUPABASE_SERVICE_ROLE_KEY on the server.
drop policy if exists "allow_anon_insert" on public.articles;

-- service_role bypasses RLS by design; this redundant public policy causes
-- duplicate permissive-policy evaluation for public read roles.
drop policy if exists "Service role full access" on public.articles;

revoke all privileges on table public.articles from anon, authenticated;
grant select on table public.articles to anon, authenticated;

-- This duplicate category index is byte-for-byte equivalent to idx_articles_category
-- and is currently unused according to the Supabase performance advisor.
drop index if exists public.articles_category_idx;
