-- Price Observatory cloud decisions (review of PR #154, 2026-12-05).
-- 1. Undelete is explicit: only public.restore_price_observatory_quote can clear a tombstone.
-- 2. Deletion is a tombstone only: clients lose the DELETE grant and policy, so hard delete is
--    left to the service role or the dashboard.
-- 3. One amount ceiling for app and database: 9000000000 with at most six decimal places.

do $$
begin
  if exists (
    select 1
    from public.price_observatory_quotes
    where amount > 9000000000
       or amount <> round(amount, 6)
  ) then
    raise exception 'Existing Price Observatory amounts exceed 9000000000 or have more than six decimals; reconcile them before applying this migration.';
  end if;
end
$$;

alter table public.price_observatory_quotes
  drop constraint if exists price_observatory_quotes_amount_precision_check;

alter table public.price_observatory_quotes
  add constraint price_observatory_quotes_amount_precision_check
  check (amount = round(amount, 6) and amount <= 9000000000);

comment on column public.price_observatory_quotes.amount is
  'User-recorded amount with at most six decimal places and a ceiling of 9000000000.';

-- Decision 2: no client hard delete.
drop policy if exists "Users can delete their own price quotes" on public.price_observatory_quotes;
revoke delete on table public.price_observatory_quotes from authenticated;

-- Decision 1: the tombstone guard lets an update clear deleted_at only when the
-- restore function has set the transaction-local key for that exact quote.
create or replace function private.preserve_price_observatory_tombstone()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if old.deleted_at is not null
     and coalesce(current_setting('benitezh.price_observatory_undelete', true), '') is distinct from new.quote_key then
    new.deleted_at := old.deleted_at;
  end if;
  return new;
end;
$function$;

create or replace function public.restore_price_observatory_quote(p_quote_key text)
returns void
language plpgsql
security definer
set search_path = ''
as $function$
declare
  v_user uuid := (select auth.uid());
begin
  if v_user is null then
    raise exception 'Sign in is required to restore a quote.' using errcode = '42501';
  end if;
  if p_quote_key is null or length(p_quote_key) not between 1 and 1200 then
    raise exception 'A valid quote key is required.';
  end if;

  perform set_config('benitezh.price_observatory_undelete', p_quote_key, true);
  update public.price_observatory_quotes
  set deleted_at = null,
      updated_at = now()
  where user_id = v_user
    and quote_key = p_quote_key
    and deleted_at is not null;
  perform set_config('benitezh.price_observatory_undelete', '', true);
end
$function$;

revoke all on function public.restore_price_observatory_quote(text) from public, anon;
grant execute on function public.restore_price_observatory_quote(text) to authenticated;
