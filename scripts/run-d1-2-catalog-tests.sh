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
DB="${PGDATABASE:-benitezh_catalog_test}"
export PGHOST="${PGHOST:-localhost}" PGPORT="${PGPORT:-5432}" PGUSER="${PGUSER:-postgres}" PGPASSWORD="${PGPASSWORD:-postgres}"

if [[ "${1:-}" == "--docker-ready" ]]; then
  for _ in $(seq 1 60); do
    pg_isready -h "$PGHOST" -p "$PGPORT" -U "$PGUSER" >/dev/null 2>&1 && break
    sleep 2
  done
fi

server_version="$(psql -X -At -d postgres -c 'show server_version')"
echo "server_version=$server_version (D1.2 target: 17)"

# Disposable database, recreated every run.
psql -X -v ON_ERROR_STOP=1 -q -d postgres -c "DROP DATABASE IF EXISTS $DB;" -c "CREATE DATABASE $DB;"
export PGDATABASE="$DB"

# Supabase role stubs (roles are cluster-wide, so tolerate reruns on a shared server).
psql -X -v ON_ERROR_STOP=1 -q -c "DO \$\$ BEGIN CREATE ROLE anon NOLOGIN; EXCEPTION WHEN duplicate_object THEN NULL; END \$\$;" \
     -c "DO \$\$ BEGIN CREATE ROLE authenticated NOLOGIN; EXCEPTION WHEN duplicate_object THEN NULL; END \$\$;"

for f in 20261210_catalog_foundation_v2_DRAFT.sql \
         20261210_catalog_foundation_hardening_DRAFT.sql \
         20261210_catalog_foundation_hardening_DRAFT_tests.sql; do
  echo "== $f"
  psql -X -v ON_ERROR_STOP=1 -f "$DRAFTS/$f"
done
echo "D1.2 tests finished with exit 0 on PostgreSQL $server_version"
