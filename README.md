# AI SWE OS

A 42-week, build-first curriculum for becoming a high-quality software engineer in the AI era: deep Python and TypeScript, real shipped applications, agents and evals, and a computer vision specialization.

It ships as a **local desktop app with SQLite persistence** and a **focus mode** that gets the browser out of the way. No account, no cloud, no build step.

![The AI SWE OS overview](assets/preview.png)

## Quick start

Requires Python 3.10+ and Chrome/Chromium/Brave. No `pip install`, no `npm install`, no build step.

```bash
git clone <this-repo-url> ai-swe-roadmap
cd ai-swe-roadmap
./app.py
```

`./app.py` starts the local SQLite server if needed and opens a dedicated Chrome app window. The launcher exits; the server stays alive.

```bash
./app.py status   # URL, database path, PID, last save
./app.py stop     # stop the background server
```

Add **AI SWE OS** to your applications menu and desktop:

```bash
./install-app.sh
./uninstall-app.sh   # removes the launchers; your data stays
```

The launchers are rendered from `tools/ai-swe-os.desktop.in`, so there are no paths baked into the repository. If the desktop asks once, choose **Allow Launching**.

### Plain browser

Double-click `index.html` (works from `file://`) or serve the folder:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. This mode uses browser storage instead of SQLite; export JSON backups.

Full desktop details, data paths, environment variables and troubleshooting: **[APP.md](APP.md)**.

## What is in the app

**42 modules, 251 tasks, 9 projects, 102 resources (100 free), 7 phases, ~563 task-hours.**

- **Overview** — completion, current focus, streak, heatmap, next five tasks, phase and skill progress.
- **Today** — next tasks, current module, habits, a timer, a three-line log and a link into Focus mode.
- **Focus** — one task, a 25/50-minute wall-clock timer, a “done looks like…” intention, a distraction park and a 100-minute daily target. `Space` starts or pauses, `F` toggles fullscreen, `Esc` leaves.
- **Roadmap** — all 42 modules grouped by phase, with focus, outcomes, tasks, deliverable, gate, readings and field notes. Filter by phase, status or text.
- **Projects** — nine portfolio projects with acceptance criteria, status, progress and a repo/demo field.
- **Skills** — seven skill tracks computed from tagged modules. Confidence dots are optional and never count toward completion.
- **Notes** — learning log with weekly-review, debug-log and decision-record templates, plus module field notes.
- **Library** — 102 sources grouped by category, searchable, with a **Free only** filter. Every source is free unless marked **Paid**.
- **⌘K / Ctrl+K** — jump to any view, week, project or resource.
- **Settings** — plan dates, weekly hours, focus target, storage status, JSON export/import, `.db` download and reset.

### Storage and backups

| Mode | Storage | When |
| --- | --- | --- |
| **App** | SQLite at `.data/ai-swe-os.db` | Started with `./app.py` or the desktop entry |
| **Browser** | `localStorage` | `file://`, a static server, or if the API is unreachable |

Every change is also mirrored to browser storage. If the server is offline, the pending local copy wins the next time the app starts. Back up monthly from **Settings → Download JSON** or **Download .db**. More detail in [APP.md](APP.md).

## Project layout

```text
ai-swe-roadmap/
├── index.html                 # app shell, navigation, palette, modal
├── app.py                     # launcher: server + Chrome app window
├── server.py                  # local HTTP + SQLite API
├── install-app.sh             # add the desktop menu entry and icon
├── uninstall-app.sh           # remove both launchers
├── assets/
│   ├── styles.css             # design system, dark/light, responsive, print
│   ├── store.js               # SQLite sync, browser fallback, derived metrics
│   ├── app.js                 # routing, views, focus timer, palette
│   ├── icon.svg               # app icon and favicon
│   └── preview.png            # overview screenshot
├── data/                      # curriculum as data (modules, steps, briefs)
├── tools/
│   ├── ai-swe-os.desktop.in   # desktop-entry template
│   ├── desktop-entry.sh       # shared install/uninstall paths
│   └── build-curriculum.cjs   # regenerates CURRICULUM.md
├── PLAN.md                    # the written plan
├── CURRICULUM.md              # generated module-by-module index
├── APP.md                     # desktop app, SQLite and troubleshooting
├── llms.txt                   # machine-readable summary and entry points
├── robots.txt
└── .data/                     # SQLite, logs and browser profile (gitignored)
```

The front-end scripts are **classic scripts, not ES modules**, so the app also works when opened directly from disk.

## Documentation

| File | What it covers |
| --- | --- |
| [PLAN.md](PLAN.md) | Thesis, weekly operating system, phase gates, mastery checklists, project rules and career strategy. |
| [APP.md](APP.md) | Desktop app internals, SQLite layout, backups, environment variables, security and troubleshooting. |
| [CURRICULUM.md](CURRICULUM.md) | Generated module-by-module index of the curriculum. |
| [llms.txt](llms.txt) | Machine-readable summary and entry points for LLM tools. |

## Customize the plan

The curriculum is data, not markup. Edit `data/meta.js` and `data/modules-1.js` … `data/modules-5.js`, then refresh.

```js
{
  id: "m01", week: 1, phase: "p0",
  title: "The Workbench",
  focus: "One line on the skill.",
  why: "Why this week exists.",
  outcomes: ["Observable ability", "Another one"],
  skills: ["judgment", "shipping"],
  tasks: [
    { id: "t1", type: "setup", title: "Do the concrete thing", est: 90, detail: "Definition of done." }
  ],
  deliverable: "The artifact.",
  gate: "The binary test for moving on.",
  resources: [{ t: "Title", u: "https://example.com" }]
}
```

Keep `id` values stable after you start — task completion keys are `moduleId.taskId`.

Optional guide sheets live in `data/steps-1.js` … `data/steps-4.js`; `data/briefs-1.js` layers deeper detail on the same keys. A step may be a string or an object:

```js
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {
  "m01.t1": {
    steps: [
      {
        do: "Install uv: run `curl -LsSf https://astral.sh/uv/install.sh | sh`.",
        detail: "uv is the Python package and project manager used for the rest of the plan.",
        check: "`uv --version` prints a version and `which uv` points at ~/.local/bin/uv.",
        read: [{ t: "uv install docs", u: "https://docs.astral.sh/uv/getting-started/installation/" }],
        min: 10
      }
    ],
    evidence: "tools.md lists the exact version of every installed tool."
  }
});
```

An entry can also carry `pitfalls: ["..."]` (common failures and fixes) and `terms: [{ t, d }]` (key terms). Text in backticks renders as inline code; bare `https://` URLs become links. Keep 3–5 imperative steps per task — a task with no entry falls back to its `detail` sentence.

Change the calendar in `meta.weeks` and the phase ranges. Task types and XP live in `assets/store.js` (`TASK_TYPES`). After editing curriculum data, regenerate the Markdown index:

```bash
node tools/build-curriculum.cjs
```

## Static deployment

The front end still works as a plain static site (GitHub Pages, Netlify, a USB stick). In that mode it uses browser storage, not SQLite. Relative paths mean no configuration. For SQLite persistence, run the desktop app; the database is a local file and there is no cloud sync.

## How to use it without fooling yourself

- Check a task only when the evidence exists: a link, a passing test, a deployed URL, a written report.
- **Confidence is not progress.** Only checked tasks move the percentage.
- Respect the gates. Skipping one is how people end up with nine unfinished projects.
- If you miss a week, do not reset anything. Pick the next incomplete task.
- Export monthly. Local storage and local disks both fail.
- Use Focus mode for the thing you keep avoiding. Twenty-five minutes counts.
- The streak is a nudge, not a tyrant. The minimum viable day exists for a reason.

## Credits

The structure of phase 04 follows [Stanford CS146S](https://themodernsoftware.dev) by Mihail Eric, with the public [assignment repository](https://github.com/mihail911/modern-software-dev-assignments). The initial map came from Bruce's [CS146S syllabus overview](https://www.heyuan110.com/posts/ai/2026-02-24-stanford-cs146s-overview/), which is the best short tour of the course.

The plan reinterprets the syllabus as a build-first lab and adds phases for language depth, production AI, computer vision, focus and career.

Linked articles, books, courses and documentation belong to their authors. This is a personal curriculum; use it, fork it and change it to fit your life.
