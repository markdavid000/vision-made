#!/usr/bin/env bash
set -euo pipefail

MODE="${1:-full}"
BLUE='\033[0;34m'
GREEN='\033[0;32m'
NC='\033[0m'

step() {
  echo -e "\n${BLUE}[$1] $2${NC}"
}

WANTED_NODE="$(tr -d 'v[:space:]' < .nvmrc)"
RUNNING_NODE="$(node -p 'process.versions.node.split(".")[0]')"
if [ "$RUNNING_NODE" != "$WANTED_NODE" ]; then
  echo "This project runs on Node $WANTED_NODE (see .nvmrc), but this is Node $RUNNING_NODE." >&2
  echo "Run it through pnpm, which uses the Node set in package.json, or switch to Node $WANTED_NODE." >&2
  exit 1
fi

step "1/11" "Format"
pnpm format:check

step "2/11" "Comments"
pnpm comments:check

step "3/11" "Plain-language copy"
pnpm copy:check

step "4/11" "Lint"
pnpm lint

step "5/11" "Typecheck"
pnpm typecheck

step "6/11" "Tests"
pnpm test

step "7/11" "Unused files, exports and dependencies"
pnpm knip

if [ "$MODE" = "--fast" ]; then
  echo -e "\n${GREEN}Fast preflight passed. The production build, smoke tests and Cloudflare build run in CI and in a full preflight.${NC}"
  exit 0
fi

step "8/11" "Production build (clean)"
rm -rf apps/web/.next
pnpm build

step "9/11" "Smoke test (production server)"
pnpm --filter @vision-made/web smoke

step "10/11" "Cloudflare build"
rm -rf apps/web/.open-next
pnpm --filter @vision-made/web build:cloudflare

step "11/11" "Worker smoke test (Workers runtime)"
WRANGLER_SEND_METRICS=false pnpm --filter @vision-made/web smoke:worker

echo -e "\n${GREEN}All preflight gates passed.${NC}"
