#!/usr/bin/env bash
set -euo pipefail

BASE="/Users/cavila/Documents/antigravity"
PORTAL_APPS="$BASE/aerostudio-portal/public/apps"

rm -rf "$PORTAL_APPS"
mkdir -p "$PORTAL_APPS"

build_and_copy() {
  local src_dir="$1"
  local target_name="$2"
  echo "=== Building $src_dir ==="
  (cd "$BASE/$src_dir" && npm run build)
  mkdir -p "$PORTAL_APPS/$target_name"
  cp -R "$BASE/$src_dir/dist/"* "$PORTAL_APPS/$target_name/"
}

build_and_copy "aerotheremin-ar" "theremin"
build_and_copy "airdrum-ar" "airdrum"
build_and_copy "aerostrings-ar" "aerostrings"
build_and_copy "handvoice-aac" "handvoice"

echo "All 4 apps built and synced into aerostudio-portal/public/apps/"
