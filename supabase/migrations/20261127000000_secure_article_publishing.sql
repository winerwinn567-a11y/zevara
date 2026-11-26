-- Restrict public article access to published reads only.
-- The Vercel article publisher writes with SUPABASE_SERVICE_ROLE_KEY on the server.
drop policy if exists "allow_anon_insert" on public.articles;

revoke all privileges on table public.articles from anon, authenticated;
grant select on table public.articles to anon, authenticated;
