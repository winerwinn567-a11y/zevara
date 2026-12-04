-- Preserve deletion intent so stale devices do not resurrect removed quotes.
alter table public.price_observatory_quotes
  add column if not exists deleted_at timestamptz;
