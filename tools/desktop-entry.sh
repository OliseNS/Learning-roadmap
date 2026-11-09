# Shared paths and helpers for install-app.sh and uninstall-app.sh.
# shellcheck shell=bash

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APPS="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
ENTRY="$APPS/ai-swe-os.desktop"
DESKTOP_DIR="$(xdg-user-dir DESKTOP 2>/dev/null || true)"
DESKTOP_DIR="${DESKTOP_DIR:-$HOME/Desktop}"
DESKTOP_ENTRY="$DESKTOP_DIR/AI SWE OS.desktop"
TEMPLATE="$ROOT/tools/ai-swe-os.desktop.in"
PYTHON="${PYTHON:-$(command -v python3 || true)}"

sed_escape() {
  printf '%s' "$1" | sed 's/[&|]/\\&/g'
}

render_desktop_entry() {
  sed \
    -e "s|@PYTHON@|$(sed_escape "$PYTHON")|g" \
    -e "s|@ROOT@|$(sed_escape "$ROOT")|g" \
    "$TEMPLATE"
}

refresh_desktop_database() {
  if command -v update-desktop-database >/dev/null 2>&1; then
    update-desktop-database "$APPS" >/dev/null 2>&1 || true
  fi
}
