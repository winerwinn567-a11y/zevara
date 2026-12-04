#!/bin/bash
# Runs the Price Observatory migration and RLS checks against a THROWAWAY local Postgres.
#
# Input: PG_TEST_URL as a libpq conninfo string that names a local host explicitly, e.g.
#   PG_TEST_URL="host=localhost port=5432 user=postgres password=postgres"
#   PG_TEST_URL="host=/var/run/postgresql port=5432 user=postgres"   (unix socket)
#
# Safety: refuses any Supabase host and any host that is not localhost, 127.0.0.1 or a unix socket.
# Exit: 0 only when every check passes; any failure, or a missing host, exits nonzero.
set -u

: "${PG_TEST_URL:?Set PG_TEST_URL to a throwaway local Postgres server (see script header)}"

case "$PG_TEST_URL" in
  *supabase.co*|*supabase.com*) echo "Refusing: PG_TEST_URL points at a Supabase host."; exit 2 ;;
esac
host=$(printf '%s' "$PG_TEST_URL" | sed -n 's/.*\bhost=\([^ ]*\).*/\1/p')
if [ -z "$host" ]; then echo "Refusing: PG_TEST_URL must name host= explicitly."; exit 2; fi
case "$host" in
  localhost|127.0.0.1|/*) ;;
  *) echo "Refusing: host '$host' is not local (allowed: localhost, 127.0.0.1, unix socket path)."; exit 2 ;;
esac

cd "$(dirname "$0")/.." || exit 2
PRE=$(ls supabase/migrations/*price_observatory*.sql | sort | grep -v 20261205120000)
NEW=supabase/migrations/20261205120000_price_observatory_cloud_decisions.sql
TESTSQL=supabase/tests/price_observatory_cloud_decisions.test.sql
ROLLBACK=docs/price-observatory-rollback.sql
fail=0
CREATED=()

run() { local db=$1; shift; psql -X -q -v ON_ERROR_STOP=1 "$PG_TEST_URL dbname=$db" "$@"; }

# Second safety net: a tunnel to production would still pass the host check. A server that
# already has an auth schema or Price Observatory tables is not a throwaway server, so refuse.
guard_out=$(run postgres -t -A -c "select (to_regnamespace('auth') is not null) or (to_regclass('public.price_observatory_quotes') is not null)" 2>&1)
guard_rc=$?
if [ $guard_rc -ne 0 ]; then echo "Cannot reach the test server (psql exit $guard_rc)."; exit 2; fi
if [ "$guard_out" != "f" ]; then echo "Refusing: this server already has an auth schema or Price Observatory tables. Use a throwaway server."; exit 2; fi
check() { # label command...: pass when the command exits 0
  local label=$1; shift; local out
  if out=$("$@" 2>&1); then echo "ok - $label"; else echo "FAIL - $label"; printf '%s\n' "$out" | tail -6 | sed 's/^/    /'; fail=1; fi
}
expect_fail() { # label needle command...: pass only when the command fails AND its output names the expected reason
  local label=$1 needle=$2; shift 2; local out
  out=$("$@" 2>&1); rc=$?
  if [ $rc -eq 0 ]; then echo "FAIL - $label (command unexpectedly succeeded)"; fail=1
  elif printf '%s' "$out" | grep -q -- "$needle"; then echo "ok - $label"
  else echo "FAIL - $label (failed, but not for the expected reason: $needle)"; printf '%s\n' "$out" | tail -4 | sed 's/^/    /'; fail=1; fi
}
fresh() { # db: drop, create, stub Supabase objects, apply every prior migration
  local db=$1
  run postgres -c "drop database if exists $db" >/dev/null 2>&1 || return 1
  run postgres -c "create database $db" >/dev/null || return 1
  CREATED+=("$db")
  run "$db" -f - <<'SQL' >/dev/null || return 1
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
  local f
  for f in $PRE; do run "$db" -f "$f" >/dev/null 2>&1 || { echo "setup: prior migration failed: $f"; return 1; }; done
}

echo "== Migration and RLS checks (throwaway database)"
main=pot_main_$$
if fresh "$main"; then
  check "migration applies over all prior migrations" run "$main" -f "$NEW"
  check "migration is idempotent (second apply succeeds)" run "$main" -f "$NEW"
  out=$(run "$main" -f "$TESTSQL" 2>&1); rc=$?
  if [ $rc -eq 0 ] && printf '%s' "$out" | grep -q "ALL PRICE OBSERVATORY DECISION TESTS PASSED"; then
    printf '%s\n' "$out" | grep -o 'NOTICE:  ok - .*' | sed 's/NOTICE:  ok - /ok - /'
  else
    echo "FAIL - behaviour checks (psql exit $rc)"; printf '%s\n' "$out" | grep -E "ERROR|ASSERTION" | tail -4 | sed 's/^/    /'; fail=1
  fi
else echo "FAIL - setup of main database"; fail=1; fi

echo "== Precheck refuses out-of-range existing rows"
pre=pot_precheck_$$
if fresh "$pre" && run "$pre" -f - >/dev/null 2>&1 <<'SQL'
insert into auth.users values ('00000000-0000-0000-0000-00000000000c') on conflict do nothing;
insert into public.price_observatory_quotes (user_id,vendor,product,plan,comparison_group,country,currency,amount,billing_period,seats,pricing_basis,observed_at,source_url,quote_key)
values ('00000000-0000-0000-0000-00000000000c','V','P','L','G','US','USD',9000000001,'monthly',1,'per-seat','2026-12-01','https://example.com/x','k');
SQL
then
  expect_fail "migration refuses to apply over out-of-range rows" "exceed 9000000000" run "$pre" -f "$NEW"
  policy=$(run "$pre" -t -A -c "select count(*) from pg_policies where policyname='Users can delete their own price quotes'" 2>/dev/null)
  if [ "$policy" = "1" ]; then echo "ok - refused run left the DELETE policy untouched"; else echo "FAIL - refused run changed state"; fail=1; fi
else echo "FAIL - setup of precheck database"; fail=1; fi

echo "== Rollback restores the pre-migration state"
rb=pot_rollback_$$
if fresh "$rb" && run "$rb" -f "$NEW" >/dev/null 2>&1; then
  check "rollback script runs" run "$rb" -f "$ROLLBACK"
  fn=$(run "$rb" -t -A -c "select count(*) from pg_proc where proname='restore_price_observatory_quote'" 2>/dev/null)
  if [ "$fn" = "0" ]; then echo "ok - rollback removed the restore function"; else echo "FAIL - restore function still present"; fail=1; fi
else echo "FAIL - setup of rollback database"; fail=1; fi

for d in "${CREATED[@]}"; do run postgres -c "drop database if exists $d" >/dev/null 2>&1; done
if [ $fail -eq 0 ]; then echo "DB CHECKS: ALL PASSED"; else echo "DB CHECKS: FAILURES"; fi
exit $fail
