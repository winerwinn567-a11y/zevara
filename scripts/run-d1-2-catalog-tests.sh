#!/usr/bin/env bash
# Runs the D1.2 catalog schema and RLS tests in the same order as
# .github/workflows/d1-2-catalog-schema-tests.yml, against any PostgreSQL server.
#
# Free PostgreSQL 17 path (any machine with Docker):
#   docker run -d --name d12-pg17 -p 5432:5432 -e POSTGRES_PASSWORD=postgres postgres:17
#   scripts/run-d1-2-catalog-tests.sh --docker-ready   # waits for pg_isready, then runs
#
# Environment (defaults match the workflow): PGHOST=localhost PGPORT=5432 PGUSER=postgres
# PGPASSWORD=postgres PGDATABASE=benitezh_catalog_test. Requires psql (postgresql-client).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DRAFTS="$ROOT/supabase/drafts"
export PGHOST="${PGHOST:-localhost}" PGPORT="${PGPORT:-5432}" PGUSER="${PGUSER:-postgres}" PGPASSWORD="${PGPASSWORD:-postgres}"

# This runner is allowed to destroy only the disposable CI database named here.
# Do not derive the allowlist from PGDATABASE: that would make the guard
# self-authorizing and could destroy a production or shared database.
readonly D1_2_ALLOWED_TEST_DATABASE="benitezh_catalog_test"

require_allowed_test_database() {
  local candidate="${1:-}"
  if [[ "$candidate" != "$D1_2_ALLOWED_TEST_DATABASE" ]]; then
    echo "refusing destructive test setup: database '$candidate' is not the explicit D1.2 test database '$D1_2_ALLOWED_TEST_DATABASE'" >&2
    return 1
  fi
}

# Internal, connection-free entry point used by the self-test to exercise the
# exact PGDATABASE -> DB validation path before any psql command can run.
if [[ "${1:-}" == "--guard-check" ]]; then
  DB="${PGDATABASE:-$D1_2_ALLOWED_TEST_DATABASE}"
  require_allowed_test_database "$DB"
  exit 0
fi

run_self_test() {
  # The allowed default and explicit allowed value must pass the same entry point
  # used by normal execution.
  env -u PGDATABASE bash "$0" --guard-check
  PGDATABASE="$D1_2_ALLOWED_TEST_DATABASE" bash "$0" --guard-check

  # Dangerous database names and SQL-injection-shaped values must fail before
  # the script can reach psql or any destructive command.
  for forbidden in postgres template1 benitezh_catalog_prod 'benitezh_catalog_test; DROP DATABASE postgres; --'; do
    if PGDATABASE="$forbidden" bash "$0" --guard-check >/dev/null 2>&1; then
      echo "self-test failed: accepted forbidden database '$forbidden'" >&2
      return 1
    fi
  done
  # Regression guard: inspect only the role-bootstrap block, not this test itself.
  local role_bootstrap_sql
  role_bootstrap_sql="$(sed -n '/^# Supabase role stubs/,/^for f/p' "$0")"
  if grep -Fq 'DO \\$\\$' <<<"$role_bootstrap_sql"; then
    echo "self-test failed: role bootstrap SQL contains escaped dollar quotes" >&2
    return 1
  fi
  if ! grep -Fq "DO \$\$ BEGIN CREATE ROLE anon NOLOGIN" <<<"$role_bootstrap_sql" ||
     ! grep -Fq "DO \$\$ BEGIN CREATE ROLE authenticated NOLOGIN" <<<"$role_bootstrap_sql"; then
    echo "self-test failed: role bootstrap SQL is missing literal PostgreSQL dollar quotes" >&2
    return 1
  fi
  echo "D1.2 database guard self-test passed: PGDATABASE accepts only '$D1_2_ALLOWED_TEST_DATABASE'"
}

if [[ "${1:-}" == "--self-test" ]]; then
  run_self_test
  exit 0
fi

DB="${PGDATABASE:-$D1_2_ALLOWED_TEST_DATABASE}"
require_allowed_test_database "$DB"

if [[ "${1:-}" == "--docker-ready" ]]; then
  for _ in $(seq 1 60); do
    pg_isready -h "$PGHOST" -p "$PGPORT" -U "$PGUSER" >/dev/null 2>&1 && break
    sleep 2
  done
fi

server_version="$(psql -X -At -d postgres -c 'show server_version')"
echo "server_version=$server_version (D1.2 target: 17)"

# Disposable database, recreated every run.
# Quote the identifier in SQL in addition to the allowlist. The allowlist is
# the security boundary; doubling any embedded quotes keeps this safe if the
# allowlist is expanded in the future.
quoted_db_ident="\"${DB//\"/\"\"}\""
psql -X -v ON_ERROR_STOP=1 -q -d postgres \
  -c "DROP DATABASE IF EXISTS $quoted_db_ident;" \
  -c "CREATE DATABASE $quoted_db_ident;"
export PGDATABASE="$DB"

# Supabase role stubs (roles are cluster-wide, so tolerate reruns on a shared server).
psql -X -v ON_ERROR_STOP=1 -q -c 'DO $$ BEGIN CREATE ROLE anon NOLOGIN; EXCEPTION WHEN duplicate_object THEN NULL; END $$;' \
     -c 'DO $$ BEGIN CREATE ROLE authenticated NOLOGIN; EXCEPTION WHEN duplicate_object THEN NULL; END $$;'

for f in 20261210_catalog_foundation_v2_DRAFT.sql \
         20261210_catalog_foundation_hardening_DRAFT.sql \
         20261210_catalog_foundation_hardening_DRAFT_tests.sql; do
  echo "== $f"
  psql -X -v ON_ERROR_STOP=1 -f "$DRAFTS/$f"
done
echo "D1.2 tests finished with exit 0 on PostgreSQL $server_version"
