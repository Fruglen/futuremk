#!/bin/sh
set -eu
out="$(mktemp -d)"
trap 'rm -rf "$out"' EXIT
node_modules/.bin/tsc lib/bookings.ts lib/site.ts --outDir "$out" --target ES2022 --module commonjs --moduleResolution node --esModuleInterop --skipLibCheck --strict
NODE_PATH="$PWD/node_modules" BOOKING_TEST_MODULE="$out/bookings.js" node --test tests/bookings.cjs

# Optional real Postgres integration: supply two isolated test endpoints.
if [ -n "${BOOKING_TEST_DATABASE_URL:-}" ]; then
  NODE_PATH="$PWD/node_modules" BOOKING_TEST_MODULE="$out/bookings.js" node --test tests/bookings-postgres.cjs
fi
