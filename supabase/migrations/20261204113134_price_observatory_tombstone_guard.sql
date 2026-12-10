-- HISTORICAL COPY reconciled from Supabase Production migration history (2026-12-06).
-- Already applied to Production. Do not re-run.
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.preserve_price_observatory_tombstone()
returns trigger
language plpgsql
set search_path = ''
as $function$
begin
  if old.deleted_at is not null then
    new.deleted_at := old.deleted_at;
  end if;
  return new;
end;
$function$;

revoke all on function private.preserve_price_observatory_tombstone() from public, anon, authenticated;

drop trigger if exists price_observatory_preserve_deleted_tombstone
  on public.price_observatory_quotes;

create trigger price_observatory_preserve_deleted_tombstone
before update on public.price_observatory_quotes
for each row
execute function private.preserve_price_observatory_tombstone();
