#!/usr/bin/env bash
set -euo pipefail

PORT="${SMOKE_PORT:-3099}"
BASE="http://localhost:$PORT"
OPEN_ROUTES=("/" "/robots.txt" "/sitemap.xml" "/manifest.webmanifest" "/checkout" "/shop" "/shop/tracksuits" "/shop/tracksuits/black-tracksuit-top" "/products/black-tracksuit.jpg")
MISSING_ROUTES=("/shop/shoes" "/shop/tracksuits/no-such-piece" "/shop/caps/black-tracksuit-top")
LOG="$(mktemp)"

pnpm exec next start --port "$PORT" >"$LOG" 2>&1 &
PID=$!
trap 'kill "$PID" 2>/dev/null || true; rm -f "$LOG"' EXIT

for _ in $(seq 1 60); do
  if curl -s -o /dev/null "$BASE/robots.txt"; then break; fi
  sleep 1
done

FAILED=0
HEADERS="$(curl -s -D - -o /dev/null --max-time 30 "$BASE/" | tr -d '\r')"
for header in "strict-transport-security: max-age=63072000; includeSubDomains" "x-content-type-options: nosniff" "referrer-policy: strict-origin-when-cross-origin" "permissions-policy: camera=(), microphone=(), geolocation=(), browsing-topics=()" "x-frame-options: DENY" "content-security-policy: frame-ancestors 'none'"; do
  if echo "$HEADERS" | grep -qiF "$header"; then echo "header ok: $header"; else echo "header missing: $header"; FAILED=1; fi
done
for route in "${OPEN_ROUTES[@]}"; do
  status="$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$BASE$route")"
  echo "$status $route"
  [ "$status" = "200" ] || FAILED=1
done
for route in "${MISSING_ROUTES[@]}"; do
  status="$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 "$BASE$route")"
  echo "$status $route (expected 404)"
  [ "$status" = "404" ] || FAILED=1
done

LANDING_LIMIT_KB=400
LANDING_KB=0
for script in $(curl -s --max-time 30 "$BASE/" | grep -o 'src="/_next/static/[^"]*\.js"' | sed 's/src="//;s/"$//' | sort -u); do
  LANDING_KB=$((LANDING_KB + $(curl -s --max-time 30 "$BASE$script" | gzip -9 | wc -c) / 1024))
done
echo "landing first-load JavaScript: ${LANDING_KB} KB gzipped (limit ${LANDING_LIMIT_KB} KB)"
[ "$LANDING_KB" -le "$LANDING_LIMIT_KB" ] || FAILED=1

if [ "$FAILED" -ne 0 ]; then
  echo "Smoke test failed. Server log:"
  cat "$LOG"
  exit 1
fi
echo "Smoke test passed."
