-- HISTORICAL COPY reconciled from Supabase Production migration history (2026-12-06).
-- Already applied to Production. Do not re-run.
alter table public.price_observatory_quotes
  add column if not exists quote_key text;
update public.price_observatory_quotes
set quote_key = id::text
where quote_key is null;
alter table public.price_observatory_quotes
  alter column quote_key set not null;
alter table public.price_observatory_quotes
  drop constraint if exists price_observatory_quotes_quote_key_length_check;
alter table public.price_observatory_quotes
  add constraint price_observatory_quotes_quote_key_length_check
  check (length(quote_key) between 1 and 1200);
create unique index if not exists price_observatory_quotes_user_quote_key_uidx
  on public.price_observatory_quotes (user_id, quote_key);
