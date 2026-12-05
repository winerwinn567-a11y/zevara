-- HISTORICAL COPY reconciled from Supabase Production migration history (2026-12-06).
-- Already applied to Production. Do not re-run. Statements copied verbatim from schema_migrations.
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null,
  category text not null,
  image_url text,
  published_at timestamptz,
  status text not null default 'draft' check (status in ('draft', 'published')),
  seo_title text,
  seo_description text,
  seo_keywords text,
  source_url text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists articles_status_published_at_idx
  on public.articles (status, published_at desc);

create index if not exists articles_category_idx
  on public.articles (category);

alter table public.articles enable row level security;

create policy "Published articles are publicly readable"
  on public.articles
  for select
  to anon, authenticated
  using (status = 'published');
