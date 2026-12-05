-- HISTORICAL COPY reconciled from Supabase Production migration history (2026-12-06).
-- Already applied to Production. Do not re-run.
-- Preserve useful fractional SaaS pricing while keeping JS and database values consistent.
-- Existing observations are checked before adding the constraint; no rounding is performed.
do $$
begin
  if exists (
    select 1
    from public.price_observatory_quotes
    where amount <> round(amount, 6)
       or amount > 9007199254.74099
  ) then
    raise exception 'Existing Price Observatory amounts exceed the supported six-decimal safe range; reconcile them before applying this migration.';
  end if;
end
$$;

alter table public.price_observatory_quotes
  add constraint price_observatory_quotes_amount_precision_check
  check (amount = round(amount, 6) and amount <= 9007199254.74099);
