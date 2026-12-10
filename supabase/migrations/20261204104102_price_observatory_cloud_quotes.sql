-- HISTORICAL COPY reconciled from Supabase Production migration history (2026-12-06).
-- Already applied to Production. Do not re-run.
-- Price Observatory cloud persistence.
-- Personal quote records are private to their authenticated owner.
create table if not exists public.price_observatory_quotes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  vendor text not null check (length(btrim(vendor)) between 1 and 160),
  product text not null check (length(btrim(product)) between 1 and 160),
  plan text not null check (length(btrim(plan)) between 1 and 160),
  comparison_group text not null check (length(btrim(comparison_group)) between 1 and 120),
  country text not null check (country ~ '^[A-Z]{2}$'),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  amount numeric(14,2) not null check (amount >= 0),
  billing_period text not null check (billing_period in ('monthly', 'yearly')),
  seats integer not null check (seats > 0 and seats <= 100000),
  pricing_basis text not null check (pricing_basis in ('per-seat', 'account-total')),
  observed_at date not null,
  source_url text not null check (source_url ~* '^https://'),
  official_host text not null default '',
  evidence_status text not null default 'user-recorded-unverified'
    check (evidence_status = 'user-recorded-unverified'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists price_observatory_quotes_user_history_idx
  on public.price_observatory_quotes (user_id, vendor, product, plan, observed_at desc);
alter table public.price_observatory_quotes enable row level security;
revoke all on table public.price_observatory_quotes from anon;
grant select, insert, update, delete on table public.price_observatory_quotes to authenticated;
drop policy if exists "Users can read their own price quotes" on public.price_observatory_quotes;
create policy "Users can read their own price quotes"
  on public.price_observatory_quotes for select to authenticated
  using ((select auth.uid()) = user_id);
drop policy if exists "Users can insert their own price quotes" on public.price_observatory_quotes;
create policy "Users can insert their own price quotes"
  on public.price_observatory_quotes for insert to authenticated
  with check ((select auth.uid()) = user_id);
drop policy if exists "Users can update their own price quotes" on public.price_observatory_quotes;
create policy "Users can update their own price quotes"
  on public.price_observatory_quotes for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
drop policy if exists "Users can delete their own price quotes" on public.price_observatory_quotes;
create policy "Users can delete their own price quotes"
  on public.price_observatory_quotes for delete to authenticated
  using ((select auth.uid()) = user_id);
comment on table public.price_observatory_quotes is
  'Private user-entered software price observations. All evidence remains explicitly unverified until independently checked.';
