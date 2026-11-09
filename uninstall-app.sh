#!/usr/bin/env bash
set -euo pipefail

source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/tools/desktop-entry.sh"

removed=0
for path in "$ENTRY" "$DESKTOP_ENTRY"; do
  if [ -f "$path" ]; then
    rm -f "$path"
    echo "Removed $path"
    removed=1
  fi
done
if [ "$removed" -eq 0 ]; then
  echo "No AI SWE OS desktop entries found."
fi

refresh_desktop_database

echo "Your data is untouched: $ROOT/.data/ai-swe-os.db"
echo "Stop any running server with: $ROOT/app.py stop"
