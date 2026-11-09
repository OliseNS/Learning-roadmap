#!/usr/bin/env bash
set -euo pipefail

source "$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/tools/desktop-entry.sh"

if [ -z "$PYTHON" ]; then
  echo "python3 was not found on PATH." >&2
  exit 1
fi
if [ ! -f "$TEMPLATE" ]; then
  echo "Missing desktop-entry template: $TEMPLATE" >&2
  exit 1
fi

if [ ! -x "$ROOT/app.py" ]; then
  chmod +x "$ROOT/app.py"
fi

mkdir -p "$APPS"
render_desktop_entry > "$ENTRY"
chmod +x "$ENTRY"

# Desktop icon, if the desktop directory exists (or can be created).
mkdir -p "$DESKTOP_DIR"
cp "$ENTRY" "$DESKTOP_ENTRY"
chmod +x "$DESKTOP_ENTRY"
if command -v gio >/dev/null 2>&1; then
  gio set "$DESKTOP_ENTRY" metadata::trusted true >/dev/null 2>&1 || true
fi

if command -v desktop-file-validate >/dev/null 2>&1; then
  desktop-file-validate "$ENTRY" || true
fi
refresh_desktop_database

echo "Installed menu item:    $ENTRY"
echo "Installed desktop icon: $DESKTOP_ENTRY"
echo "Open 'AI SWE OS' from your applications menu, or double-click the desktop icon."
echo "To pin it: right-click the menu entry and choose Add to panel / Pin to panel."
echo "If the desktop icon asks, choose 'Allow Launching' once."
echo
echo "Start from a terminal:  $ROOT/app.py"
echo "Stop the server:        $ROOT/app.py stop"
