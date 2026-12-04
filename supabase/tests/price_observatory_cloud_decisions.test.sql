-- Behaviour tests for migration 20261205120000 (run against a THROWAWAY database only).
-- Usage: psql -v ON_ERROR_STOP=1 -d <throwaway_db> -f supabase/tests/price_observatory_cloud_decisions.test.sql
-- Each assertion raises an exception on failure; a clean run prints the final OK notice.
\set ON_ERROR_STOP on

create or replace function pg_temp.assert_true(ok boolean, label text) returns void language plpgsql as $$
begin
  if not coalesce(ok, false) then raise exception 'ASSERTION FAILED: %', label; end if;
  raise notice 'ok - %', label;
end $$;

create or replace function pg_temp.expect_error(sql text, label text) returns void language plpgsql as $$
begin
  execute sql;
  raise exception 'ASSERTION FAILED (expected error): %', label;
exception when others then
  if sqlstate = 'P0001' and sqlerrm like 'ASSERTION FAILED%' then raise; end if;
  raise notice 'ok - % (%)', label, sqlstate;
end $$;

-- Fixtures as the owner (bypasses RLS, like the service role / dashboard)
insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'),
  ('00000000-0000-0000-0000-00000000000b')
on conflict do nothing;

insert into public.price_observatory_quotes
  (user_id, vendor, product, plan, comparison_group, country, currency, amount, billing_period, seats,
   pricing_basis, observed_at, source_url, quote_key)
values
  ('00000000-0000-0000-0000-00000000000a', 'V', 'P', 'L', 'G', 'US', 'USD', 10, 'monthly', 1,
   'per-seat', '2026-12-01', 'https://example.com/a', 'key-a'),
  ('00000000-0000-0000-0000-00000000000b', 'V', 'P', 'L', 'G', 'US', 'USD', 20, 'monthly', 1,
   'per-seat', '2026-12-01', 'https://example.com/b', 'key-b');

-- RLS: each user sees only their own rows.
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
select pg_temp.assert_true((select count(*) from public.price_observatory_quotes) = 1, 'A sees only own row');
select pg_temp.assert_true((select count(*) from public.price_observatory_quotes where quote_key = 'key-b') = 0, 'A cannot see B row');

-- Decision 2: no client hard delete (grant and policy both removed).
select pg_temp.expect_error($x$delete from public.price_observatory_quotes where quote_key = 'key-a'$x$,
  'authenticated DELETE is refused');

-- Tombstone by update works for own row.
update public.price_observatory_quotes set deleted_at = now() where quote_key = 'key-a';
select pg_temp.assert_true((select deleted_at is not null from public.price_observatory_quotes where quote_key = 'key-a'), 'own tombstone set by update');

-- Trigger guard: a direct client update cannot clear the tombstone.
update public.price_observatory_quotes set deleted_at = null where quote_key = 'key-a';
select pg_temp.assert_true((select deleted_at is not null from public.price_observatory_quotes where quote_key = 'key-a'), 'direct client undelete is blocked by trigger');

-- Decision 1: explicit restore for own key clears the tombstone.
select public.restore_price_observatory_quote('key-a');
select pg_temp.assert_true((select deleted_at is null from public.price_observatory_quotes where quote_key = 'key-a'), 'restore clears own tombstone');
select pg_temp.assert_true(current_setting('benitezh.price_observatory_undelete', true) in ('', null), 'restore resets the transaction key');

-- Restore cannot touch another user's row even with that user's key.
update public.price_observatory_quotes set deleted_at = now() where quote_key = 'key-a';
reset role;
-- B's row tombstoned by owner for the test
update public.price_observatory_quotes set deleted_at = now() where quote_key = 'key-b';
set role authenticated;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-00000000000a', false);
select public.restore_price_observatory_quote('key-b');
reset role;
select pg_temp.assert_true((select deleted_at is not null from public.price_observatory_quotes where quote_key = 'key-b'), 'A cannot restore B row');

-- Restore requires a signed-in user.
set role authenticated;
select set_config('request.jwt.claim.sub', '', false);
select pg_temp.expect_error($x$select public.restore_price_observatory_quote('key-a')$x$, 'restore refused without sign-in');
reset role;

-- Grants: anon has nothing; PUBLIC cannot execute restore.
set role anon;
select pg_temp.expect_error($x$select count(*) from public.price_observatory_quotes$x$, 'anon cannot read the table');
select pg_temp.expect_error($x$select public.restore_price_observatory_quote('key-a')$x$, 'anon cannot execute restore');
reset role;

-- Decision 4: amount ceiling 9000000000 enforced by the database.
select pg_temp.expect_error($x$insert into public.price_observatory_quotes
  (user_id, vendor, product, plan, comparison_group, country, currency, amount, billing_period, seats, pricing_basis, observed_at, source_url, quote_key)
  values ('00000000-0000-0000-0000-00000000000a','V','P','L','G','US','USD',9000000001,'monthly',1,'per-seat','2026-12-01','https://example.com/c','key-c')$x$,
  'amount above 9000000000 is refused');
insert into public.price_observatory_quotes
  (user_id, vendor, product, plan, comparison_group, country, currency, amount, billing_period, seats, pricing_basis, observed_at, source_url, quote_key)
  values ('00000000-0000-0000-0000-00000000000a','V','P','L','G','US','USD',9000000000,'monthly',1,'per-seat','2026-12-01','https://example.com/d','key-d');
select pg_temp.assert_true(true, 'amount exactly 9000000000 is accepted');

-- Service role keeps hard delete for administrative cleanup.
set role service_role;
delete from public.price_observatory_quotes where quote_key = 'key-d';
reset role;
select pg_temp.assert_true((select count(*) from public.price_observatory_quotes where quote_key = 'key-d') = 0, 'service role can still hard delete');

do $$ begin raise notice 'ALL PRICE OBSERVATORY DECISION TESTS PASSED'; end $$;
