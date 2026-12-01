#!/usr/bin/env bash
# Static, server-less preview (API routes, proxy and back office excluded).
#   bash scripts/build-preview.sh        → ./out (served from a domain root)
#   bash scripts/build-preview.sh flat   → ./preview-flat (relative paths, any sub-folder / artifact)
set -euo pipefail
cd "$(dirname "$0")/.."
TMP=$(mktemp -d)
restore() { mv "$TMP/api" src/app/api 2>/dev/null || true; mv "$TMP/admin" src/app/admin 2>/dev/null || true; mv "$TMP/proxy.ts" src/proxy.ts 2>/dev/null || true; }
trap restore EXIT
mv src/app/api "$TMP/api"; mv src/app/admin "$TMP/admin"; mv src/proxy.ts "$TMP/proxy.ts"
rm -rf .next out
if [ "${1:-}" = "flat" ]; then
  BATY_EXPORT=1 NEXT_PUBLIC_FLAT_PREVIEW=1 npx next build
  python3 scripts/build-artifact-preview.py
else
  BATY_EXPORT=1 npx next build
  printf '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=fr/"><title>BATY</title><a href="fr/">BATY</a>' > out/index.html
fi
