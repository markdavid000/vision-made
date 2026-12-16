#!/usr/bin/env bash
set -euo pipefail

PORT="${SMOKE_PORT:-8799}"
ROUTES=("/" "/robots.txt" "/sitemap.xml" "/manifest.webmanifest" "/checkout" "/shop" "/shop/tracksuits" "/shop/tracksuits/black-tracksuit-top" "/products/black-tracksuit.jpg")
MISSING_ROUTES=("/shop/shoes" "/shop/tracksuits/no-such-piece" "/shop/caps/black-tracksuit-top")
HEADERS=(
  "strict-transport-security"
  "x-content-type-options"
  "referrer-policy"
  "permissions-policy"
  "x-frame-options"
  "content-security-policy"
)
LOG="$(mktemp)"
LIMIT_KIB=3072

DRY_RUN="$(pnpm exec wrangler deploy --dry-run --env staging 2>&1)"
GZIP_KIB="$(sed -n 's/.*gzip: \([0-9.]*\) KiB.*/\1/p' <<<"$DRY_RUN" | head -1)"
if [ -z "$GZIP_KIB" ]; then
  echo "Could not read the Worker size from wrangler:"
  echo "$DRY_RUN"
  exit 1
fi
echo "Worker size: ${GZIP_KIB} KiB gzipped (limit ${LIMIT_KIB} KiB)"
if awk -v size="$GZIP_KIB" -v limit="$LIMIT_KIB" 'BEGIN { exit !(size > limit) }'; then
  echo "The Worker is over the free plan limit."
  exit 1
fi

pnpm exec wrangler dev --port "$PORT" --env staging >"$LOG" 2>&1 &
PID=$!
trap 'kill "$PID" 2>/dev/null || true; rm -f "$LOG"' EXIT

for _ in $(seq 1 60); do
  if curl -s -o /dev/null "http://localhost:$PORT/robots.txt"; then break; fi
  sleep 1
done

FAILED=0
for route in "${ROUTES[@]}"; do
  status="$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "http://localhost:$PORT$route")"
  echo "$status $route"
  [ "$status" = "200" ] || FAILED=1
done
for route in "${MISSING_ROUTES[@]}"; do
  status="$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "http://localhost:$PORT$route")"
  echo "$status $route (expected 404)"
  [ "$status" = "404" ] || FAILED=1
done

RESPONSE_HEADERS="$(curl -s -D - -o /dev/null --max-time 30 "http://localhost:$PORT/" | tr '[:upper:]' '[:lower:]')"
for header in "${HEADERS[@]}"; do
  if grep -q "^$header:" <<<"$RESPONSE_HEADERS"; then
    echo "header ok: $header"
  else
    echo "header missing: $header"
    FAILED=1
  fi
done

if [ "$FAILED" -ne 0 ]; then
  echo "Worker smoke test failed. Worker log:"
  cat "$LOG"
  exit 1
fi
echo "Worker serves every route with the security headers."
