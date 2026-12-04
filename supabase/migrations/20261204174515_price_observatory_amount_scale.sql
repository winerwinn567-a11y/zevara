-- The original table used numeric(14,2), which rounds incoming values
-- before CHECK constraints can inspect them. Change the actual column scale
-- so the six-decimal precision accepted by the application is preserved.
-- Existing rows from the earlier two-decimal schema convert without loss.
alter table public.price_observatory_quotes
  alter column amount type numeric(16,6)
  using amount::numeric(16,6);

comment on column public.price_observatory_quotes.amount is
  'User-recorded amount stored with six fractional decimal places; constrained to the application safe range.';
