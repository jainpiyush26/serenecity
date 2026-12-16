#!/usr/bin/env bash
# Check the vendored three.js version against npm, and optionally update it.
#
#   ./update-three.sh             show current vs latest
#   ./update-three.sh --update    update to the latest release
#   ./update-three.sh --update 0.171.0   update to a specific version
set -euo pipefail

cd "$(dirname "$0")"
DEST=vendor/three
# Files the app imports. Relative imports inside them are followed automatically.
FILES=(
  build/three.module.js
  examples/jsm/controls/OrbitControls.js
  examples/jsm/utils/BufferGeometryUtils.js
)

revision() { sed -n "s/^const REVISION = '\([0-9]*\)';.*/\1/p" "$DEST"/build/three.*.js | head -1; }

current=$(revision)
latest=$(curl -fsSL https://registry.npmjs.org/three/latest | sed -n 's/.*"version":"\([^"]*\)".*/\1/p' | head -1)
[ -n "$current" ] && [ -n "$latest" ] || { echo "Could not work out the versions." >&2; exit 1; }

echo "Vendored: r$current"
rel=${latest#0.}; echo "Latest:   r${rel%.*} ($latest)"

if [ "${1:-}" != "--update" ]; then
  [ "0.$current.0" = "$latest" ] && echo "Up to date." || echo "Run ./update-three.sh --update to upgrade."
  exit 0
fi

version=${2:-$latest}
base=https://cdn.jsdelivr.net/npm/three@$version
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT

fetch() { # path relative to the package root
  [ -f "$stage/$1" ] && return
  mkdir -p "$stage/$(dirname "$1")"
  curl -fsSL "$base/$1" -o "$stage/$1"
  # follow relative imports (e.g. ./three.core.js in newer releases)
  { grep -oE "from '\.{1,2}/[^']+'" "$stage/$1" || true; } | sed "s/from '//; s/'$//" | while read -r rel; do
    fetch "$(python3 -c 'import os,sys; print(os.path.normpath(os.path.join(sys.argv[1], sys.argv[2])))' "$(dirname "$1")" "$rel")"
  done
}

for f in "${FILES[@]}"; do fetch "$f"; done
curl -fsSL "$base/LICENSE" -o "$stage/LICENSE"

rm -rf "$DEST"
mkdir -p "$DEST"
cp -R "$stage"/. "$DEST"/

new=$(revision)
sed -i.bak "s/three\.js r[0-9]* (MIT)/three.js r$new (MIT)/; s/(currently r[0-9]*)/(currently r$new)/" README.md && rm -f README.md.bak
echo "Updated to r$new. Files:"
find "$DEST" -type f | sort
echo "Open the app in a browser to check it still works, then commit."
