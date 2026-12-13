#!/bin/sh

set -eu

cd /workspace

lock_hash="$(sha256sum package-lock.json | cut -d ' ' -f 1)"
lock_marker="node_modules/.package-lock.sha256"

if [ ! -f "$lock_marker" ] || [ "$(cat "$lock_marker")" != "$lock_hash" ]; then
  echo "package-lock.json changed; installing workspace dependencies..."
  npm ci
  printf '%s\n' "$lock_hash" > "$lock_marker"
else
  echo "Workspace dependencies are up to date."
fi

exec "$@"
