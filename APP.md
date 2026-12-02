# AI SWE OS — desktop app

New to the course? Start with [COURSE.md](COURSE.md). This document covers the desktop app only.

The tracker runs as a real desktop app: a **local SQLite server** plus a **dedicated Chrome app window** with no tabs, no URL bar and its own profile. No Electron, no cloud, no account, no npm install.

```
┌──────────────────────────────────────────────┐
│  Chrome/Chromium app window                  │
│  http://127.0.0.1:8765                       │
│  ├── the tracker UI (HTML/CSS/JS)            │
│  └── fetch /api/state                        │
└───────────────────┬──────────────────────────┘
                    │ loopback only
┌───────────────────▼──────────────────────────┐
│  server.py  (Python standard library)        │
│  ├── static files                            │
│  ├── GET/PUT /api/state                      │
│  └── GET /api/backup                         │
└───────────────────┬──────────────────────────┘
                    │
          .data/ai-swe-os.db (SQLite, WAL)
```

## Start it

```bash
cd ai-swe-roadmap
./app.py
```

That starts the server if it is not already running and opens the app window. It exits immediately; the server stays alive in the background.

```bash
./app.py status     # URL, database path, PID, last save
./app.py stop       # stop the background server
./app.py --help
```

### Put it in the menu and on the desktop

```bash
./install-app.sh
```

This installs two launchers from `tools/ai-swe-os.desktop.in`:

- `~/.local/share/applications/ai-swe-os.desktop` — appears in the Cinnamon/GNOME application menu. Right-click it there and choose **Add to panel** / **Pin to panel**.
- `~/Desktop/AI SWE OS.desktop` — a desktop icon, marked trusted with `gio` so it launches on double-click. If your desktop still asks once, choose **Allow Launching**.

Both use `assets/icon.svg` and run the same launcher. The template is rendered by `install-app.sh` through the shared helpers in `tools/desktop-entry.sh`, so no absolute paths live in the repository.

Remove both launchers with:

```bash
./uninstall-app.sh
```

Your data is untouched.

## Where your progress lives

**SQLite is the source of truth when the app is running.**

| What | Where |
| --- | --- |
| Database | `.data/ai-swe-os.db` |
| WAL files | `.data/ai-swe-os.db-wal`, `.data/ai-swe-os.db-shm` |
| Server log | `.data/server.log` |
| Runtime info | `.data/runtime.json` |
| Chrome profile | `.data/browser-profile/` |
| Portable export | Settings → **Download JSON** |
| Database snapshot | Settings → **Download .db** or `GET /api/backup` |

The database is normalized, not a JSON blob: `tasks`, `module_notes`, `projects`, `project_criteria`, `habits`, `logs`, `self_ratings`, `sessions`, `focus_sessions`, `parked`, `settings` and `meta`. You can inspect it with any SQLite client:

```bash
sqlite3 .data/ai-swe-os.db "select * from tasks;"
sqlite3 .data/ai-swe-os.db "select date, minutes from sessions order by date desc limit 7;"
```

### Backups

- **Settings → Download .db** creates a consistent snapshot with `VACUUM INTO` while the server is running.
- **Download JSON** is the portable format for moving between machines or browser-only mode.
- Copying `.data/ai-swe-os.db` while the server is stopped is also safe.
- Do not back up `browser-profile/`; it is only Chrome state.

### What if the server is not running?

The page keeps working. Every change is mirrored to `localStorage`, and a pending flag is set. When the server is reachable again:

1. the local copy wins if it has unsaved changes;
2. otherwise the SQLite copy wins;
3. the result is written back to both.

If you open `index.html` directly (`file://`) or serve the folder with a plain static server, you get the same app in **browser storage mode**, with no SQLite. The footer and Settings tell you which mode is active.

## Focus mode

Click **Focus** in the sidebar, or press `⌘K` and type “focus”.

- **One task at a time.** Pick the next task or choose “Free focus”.
- **Distraction-free.** The sidebar, topbar and footer disappear. The timer is the largest thing on the screen.
- **A wall-clock timer.** 25 or 50 minutes. It keeps correct time if the tab is backgrounded.
- **An intention.** “Done looks like…” is stored with the completed session.
- **A distraction park.** Type the intrusive thought, hit *Park it*, and it is saved in SQLite for later instead of living in your head.
- **A daily target.** 100 minutes by default; change it in Settings.
- **Proof.** Completed sessions appear in `focus_sessions`, add to `sessions`, feed the streak, and show in Today / Last 7 days / Recent sessions.
- **Keyboard:** `Space` start/pause, `F` fullscreen, `Esc` leave focus.

The session is logged only when the timer completes. Pausing or leaving early does not award minutes.

## Free-first library

The Library has **100+ sources** and every one is free unless explicitly marked **Paid** (currently two books: *Fluent Python* and *DDIA*). Use the **Free only** filter at the top.

New to the Git path: [Learn Git Branching](https://learngitbranching.js.org/?locale=en_US) is the first Git resource and is also linked from Week 1, Module 1 (The Workbench). The rest of the Git shelf: Pro Git, Oh My Git!, Git Immersion and GitHub Skills — all free.

## Commands and options

```bash
./app.py                      # server + app window
./app.py start --no-window    # server only, prints the URL
./app.py start --port 9000    # preferred port; falls forward if busy
./app.py start --wait         # keep the launcher attached to the window
./app.py status
./app.py stop
./app.py server               # foreground server (Ctrl+C)
```

Environment variables:

| Variable | Default | Meaning |
| --- | --- | --- |
| `AI_SWE_HOME` | `.data` | Directory for runtime files and the database |
| `AI_SWE_DB` | `.data/ai-swe-os.db` | Exact database path |
| `AI_SWE_BROWSER` | auto-detect | Chrome/Chromium/Brave binary |
| `AI_SWE_PROFILE` | `.data/browser-profile` | Chrome profile for the app window |

Example: keep the database on another disk.

```bash
AI_SWE_DB=/mnt/data/ai-swe-os.db ./app.py
```

## Why this shape

- **Not Electron.** The UI is already a web app. A local server gives real SQLite and a real API for a fraction of the memory, build complexity and upgrade risk.
- **Not a browser tab.** `--app` removes tabs and the URL bar, and a dedicated profile makes it feel like its own application.
- **Not cloud.** No account, no sync, no telemetry. The server binds `127.0.0.1` only.
- **Crash-safe.** SQLite in WAL mode, transactional full-state writes, JSON mirror on every change, consistent `.db` backups.
- **Portable.** Python 3.10+ and Chrome/Chromium are the only requirements. No `pip install`, no `npm install`.

## Security

- The server refuses non-loopback `Host` headers (DNS-rebinding defense).
- Writes require `Content-Type: application/json`; cross-origin writes are rejected by `Origin` check.
- No CORS headers, CSP locked to `'self'`, `X-Frame-Options: DENY`.
- The API has no authentication because it is loopback-only and single-user. Do not expose the port to a network.
- The app window is a normal Chrome profile at `.data/browser-profile`; it has no special privileges.

## Troubleshooting

**“No AI SWE OS server is running.”**
Start it with `./app.py`, then check `./app.py status`.

**The window opens but the footer says “Browser storage”.**
The page cannot reach `/api/health`. Confirm `./app.py status` and that you opened the `127.0.0.1` URL, not `file://`.

**Port already in use.**
`./app.py` walks forward to the next free port and prints it. Or pass `--port`.

**Chrome does not open.**
Set `AI_SWE_BROWSER=/usr/bin/google-chrome` (or Brave/Chromium) and retry. The URL is always printed.

**I need to reset everything.**
Settings → Reset progress. This clears the SQLite state, not your downloaded backups.

**I want to move machines.**
Stop the server, copy `.data/ai-swe-os.db`, or export JSON and import it on the other machine.

**The app folder is large.**
Chrome's dedicated profile lives at `.data/browser-profile` and can grow to about 150 MB. It contains no progress. Close the app window, stop the server, and delete that folder to reclaim the space; the next launch recreates it. Never delete `ai-swe-os.db` unless you mean to erase progress.

## Files added for app mode

```text
server.py                    local HTTP + SQLite API
app.py                       launcher: server + Chrome app window
install-app.sh               adds the desktop menu entry and icon
uninstall-app.sh             removes both launchers
tools/ai-swe-os.desktop.in   desktop-entry template
tools/desktop-entry.sh       shared install/uninstall paths and rendering
APP.md                       this document
assets/icon.svg              app icon and favicon
.data/                       runtime data (gitignored)
```
