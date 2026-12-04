#!/bin/bash
# Runs the Price Observatory migration checks against a THROWAWAY Postgres server.
# Requires PG_TEST_URL as a libpq conninfo string, e.g. "host=localhost port=5432 user=postgres"
# Refuses any URL that points at a Supabase host, so it cannot touch production.
set -eu
: "${PG_TEST_URL:?Set PG_TEST_URL to a throwaway local Postgres server}"
case "$PG_TEST_URL" in
  *supabase.co*|*supabase.com*) echo "Refusing: PG_TEST_URL points at a Supabase host."; exit 2 ;;
esac
cd "$(dirname "$0")/.."
PSQL="psql -X -q -v ON_ERROR_STOP=1"
dbname() { echo "pot_$1_$$"; }
run() { $PSQL "$PG_TEST_URL dbname=$1" "${@:2}"; }
mk() { $PSQL "$PG_TEST_URL dbname=postgres" -c "drop database if exists $1" -c "create database $1" >/dev/null; }
stub() { cat <<'SQL'
do $$ begin
  if not exists (select 1 from pg_roles where rolname='anon') then create role anon nologin; end if;
  if not exists (select 1 from pg_roles where rolname='authenticated') then create role authenticated nologin; end if;
  if not exists (select 1 from pg_roles where rolname='service_role') then create role service_role nologin bypassrls; end if;
end $$;
create schema if not exists auth;
create table if not exists auth.users (id uuid primary key);
create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema public, auth to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
SQL
}
PRE=$(ls supabase/migrations/*price_observatory*.sql | sort | grep -v 20261205120000)
NEW=supabase/migrations/20261205120000_price_observatory_cloud_decisions.sql
prep() { mk "$1"; stub | run "$1"; for f in $PRE; do run "$1" -f "$f" >/dev/null 2>&1; done; }
fail=0

db=$(dbname main); prep "$db"
run "$db" -f "$NEW" >/dev/null && echo "ok - migration applies to all prior migrations"
run "$db" -f "$NEW" >/dev/null && echo "ok - migration is idempotent (second run succeeds)"
run "$db" -f supabase/tests/price_observatory_cloud_decisions.test.sql 2>&1 | grep -E "NOTICE:  ok|PASSED" | sed 's/.*NOTICE:  /  /' || fail=1

db=$(dbname precheck); prep "$db"
run "$db" -c "insert into auth.users values ('00000000-0000-0000-0000-00000000000c') on conflict do nothing" -c "insert into public.price_observatory_quotes (user_id,vendor,product,plan,comparison_group,country,currency,amount,billing_period,seats,pricing_basis,observed_at,source_url,quote_key) values ('00000000-0000-0000-0000-00000000000c','V','P','L','G','US','USD',9000000001,'monthly',1,'per-seat','2026-12-01','https://example.com/x','k')" >/dev/null
if run "$db" -f "$NEW" >/dev/null 2>&1; then echo "FAIL - applied over out-of-range rows"; fail=1; else echo "ok - precheck refuses out-of-range rows"; fi
[ "$(run "$db" -t -A -c "select count(*) from pg_policies where policyname='Users can delete their own price quotes'")" = "1" ] && echo "ok - refused run left the DELETE policy untouched" || { echo "FAIL - partial state"; fail=1; }

db=$(dbname rollback); prep "$db"; run "$db" -f "$NEW" >/dev/null
if run "$db" -f docs/price-observatory-rollback.sql >/dev/null 2>&1; then
  [ "$(run "$db" -t -A -c "select count(*) from pg_proc where proname='restore_price_observatory_quote'")" = "0" ] && echo "ok - rollback runs and drops the restore function" || { echo "FAIL - restore function left"; fail=1; }
else echo "FAIL - rollback script errored"; fail=1; fi

for d in $(run postgres -t -A -c "select datname from pg_database where datname like 'pot_%'"); do run postgres -c "drop database $d" >/dev/null; done
[ $fail -eq 0 ] && echo "DB CHECKS: ALL PASSED" || echo "DB CHECKS: FAILURES"
exit $fail
