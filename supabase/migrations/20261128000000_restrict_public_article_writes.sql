-- Public visitors may read published articles only.
-- Article writes are reserved for the server-side publisher using SUPABASE_SERVICE_ROLE_KEY.
drop policy if exists "allow_anon_insert" on public.articles;

revoke all privileges on table public.articles from anon, authenticated;
grant select on table public.articles to anon, authenticated;
