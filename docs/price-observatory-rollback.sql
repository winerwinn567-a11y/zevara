-- ROLLBACK for supabase/migrations/20261205120000_price_observatory_cloud_decisions.sql
-- Restores the pre-migration state captured on 2026-12-05 (see pre-migration-snapshot.md).
-- Run only with explicit approval.
drop function if exists public.restore_price_observatory_quote(text);

create or replace function private.preserve_price_observatory_tombstone()
returns trigger language plpgsql set search_path = '' as $function$
begin
  if old.deleted_at is not null then
    new.deleted_at := old.deleted_at;
  end if;
  return new;
end;
$function$;

alter table public.price_observatory_quotes drop constraint if exists price_observatory_quotes_amount_precision_check;
alter table public.price_observatory_quotes add constraint price_observatory_quotes_amount_precision_check
  check (amount = round(amount, 6) and amount <= 9007199254.74099);

grant delete on table public.price_observatory_quotes to authenticated;
drop policy if exists "Users can delete their own price quotes" on public.price_observatory_quotes;
create policy "Users can delete their own price quotes" on public.price_observatory_quotes
  for delete to authenticated using ((select auth.uid()) = user_id);
