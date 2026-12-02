# AI SWE OS v2.0

A 24-week, Python-first curriculum for becoming an **AI & Vision Systems Engineer**: agent harnesses from scratch, MCP, real-time computer vision, production AI, and practical consulting — with a side-project lab and a free certificate track built into the work.

It ships as a **local desktop app with SQLite persistence** and a **focus mode** that gets the browser out of the way. No account, no cloud, no build step, no dependencies.

![The AI SWE OS overview](assets/preview.png)

---

## The 24 weeks at a glance

| Arc | Weeks | Theme | Signature build |
| --- | --- | --- | --- |
| **01 Command** | 1–6 | Own Python, build your own agent loop, wire MCP | **Jarvis Core** |
| **02 Vision & Edge** | 7–12 | Teach machines to see — locally, fast, in real time | **Sightline / Waink Lab** |
| **03 Production & AI-Leveraged Full-Stack** | 13–18 | Use AI to own web/backend, make AI systems reliable | **Production AI App** |
| **04 Tony Stark & AI Consulting** | 19–24 | Build flagship systems and advise businesses | **Flagship + Consulting Kit** |

The course is designed for **20+ hours a week** and roughly **460–520 task-hours** of work. Each module targets 18–22 hours, including the build, reading and certificate assessment. The calendar is a sequence marker, not a deadline. At 10–12 hours a week, expect about 40–44 weeks.

The full map is [CURRICULUM.md](CURRICULUM.md). The on-ramp is [COURSE.md](COURSE.md). The deep reasoning is [PLAN.md](PLAN.md).

---

## Quick start

Requires Python 3.10+ and Chrome/Chromium/Brave for the desktop app. No `pip install`, no `npm install`, no build step. Browser mode works in any modern browser.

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

Browser mode works on any operating system. The desktop launcher and menu installer are Linux-first; on macOS or Windows, use browser mode or run `python3 server.py`.

Full desktop details, data paths, environment variables and troubleshooting: **[APP.md](APP.md)**.

---

## Use it as a course

New here? Read **[COURSE.md](COURSE.md)** first. It is the 10-minute on-ramp: the first session, weekly rhythm, evidence rules, pacing and what to do when you get stuck.

1. Start the app and open the first task.
2. Read its guide sheet and do the steps in order.
3. Read the **Use AI Well** callout.
4. Paste the **Proof / evidence** link or note.
5. Tick the task only when the evidence exists.
6. Sign the module gate when you can pass it without notes.
7. Write three lines in Today's log.
8. Come back tomorrow.

Built for developers who can already write small programs. Starting from zero? Use the foundation resources in the Library first — CS50x, The Odin Project and MIT Missing Semester.

---

## What is in the app

**24 modules · 4 arcs · 5 projects · 10 free certificates · a Python-first stack · a focus mode · zero dependencies.**

- **Overview** — completion, current focus, streak, heatmap, next five tasks, arc and skill progress.
- **Today** — next tasks, current module, habits, a timer, a three-line log and a link into Focus mode.
- **Focus** — one task, a 25/50-minute wall-clock timer, a “done looks like…” intention, a distraction park and a 100-minute daily target. `Space` starts or pauses, `F` toggles fullscreen, `Esc` leaves.
- **Roadmap** — all 24 modules grouped by arc, with focus, **side-project bridge**, **certificate badge**, outcomes, tasks, deliverable, gate, readings and field notes. Filter by arc, status or text. Each module has a **Module Gate Sign-Off** with a short note.
- **Task guide sheet** — ordered steps, checks, readings, key terms, common failures, a **Use AI Well** callout, and a **Proof / evidence** field that saves as you type.
- **Projects** — five portfolio projects with acceptance criteria, status, progress, **BYOB notes** and a repo/demo field.
- **Skills** — six skill tracks computed from tagged modules. Confidence dots are optional and never count toward completion. Includes the **Free Certificates** checklist with course links, an **Earned** checkbox and a **Credential URL** field.
- **Notes** — learning log with weekly-review, debug-log and decision-record templates, plus module field notes.
- **Library** — curated free-first sources grouped by category, searchable, with a **Free only** filter and certificate badges.
- **⌘K / Ctrl+K** — jump to any view, week, project, certificate or resource.
- **Settings** — plan dates, weekly hours, focus target, storage status, JSON export/import, `.db` download and reset.

### Proof, not vibes

The tracker keeps three proof maps alongside tasks and notes:

- `evidence` — `"m01.t1"` → a commit/PR/demo URL or a short note.
- `gates` — `"m01"` → `{ passed, note, at }` for the module sign-off.
- `certs` — `"c01"` → `{ earned, url, at }` for the free certificate track.

Existing saved states are migrated safely: missing maps default to `{}`. The progress percentage is still computed from checked tasks; evidence and gates are there to keep you honest, not to game the number.

### Storage and backups

| Mode | Storage | When |
| --- | --- | --- |
| **App** | SQLite at `.data/ai-swe-os.db` | Started with `./app.py` or the desktop entry |
| **Browser** | `localStorage` | `file://`, a static server, or if the API is unreachable |

Every change is also mirrored to browser storage. If the server is offline, the pending local copy wins the next time the app starts. Back up monthly from **Settings → Download JSON** or **Download .db**. More detail in [APP.md](APP.md).

---

## The Use AI Well protocol

Every module enforces four habits that turn AI from a crutch into leverage:

1. **Spec First** — write the contract, schema or dataflow before prompting for code.
2. **Trace & Explain** — trace one critical path end-to-end in plain English.
3. **Break & Debug** — inject one failure and diagnose it with a debugger, profiler, log or test.
4. **Prove It** — close with tests, evals, benchmarks or a threat-model check.

The task sheets surface task-specific `aiTip` guidance in a **Use AI Well** callout. The module gate is not passable on vibes.

---

## Side-Project Lab

Every module includes a `sideProjectBridge` note: how to apply that week's exact skill to a real side project. Every build week (Weeks 6, 12, 18, 22–23) lets you choose the default starter project or **Bring Your Own Build** using the same acceptance criteria.

The anti-derailment rule is simple: the side project must still satisfy the current week's technical gate. If the week is evals, your side project gets an eval suite. If the week is edge AI, it gets a measured ONNX/NCNN benchmark.

---

## Free Certificates track

Ten free credentials are woven into the modules where you already build the matching skill:

`c01` Claude Code 101 (W01) · `c02` Building with the Claude API (W04) · `c03` Intro to MCP (W05) · `c04` Kaggle Deep Learning + CV (W08) · `c05` HF Computer Vision (W10) · `c06` HF AI Agents (W15) · `c07` HF MCP (W17) · `c08` HF LLM (W19) · `c09` fCC Scientific Computing (W06, optional) · `c10` fCC Relational Database (W13, optional).

The **Skills → Free Certificates** section renders them with course links, an earned checkbox and a credential URL field, ready to copy to LinkedIn and `olisemeka.dev`.

Course availability and assessment rules belong to the issuers. Verify the current syllabus before starting.

---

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
│   ├── app.js                 # routing, views, focus timer, palette, proof UX
│   ├── icon.svg               # app icon and favicon
│   └── preview.png            # overview screenshot
├── data/
│   ├── meta.js                # 4 arcs, 6 skills, 5 projects, 10 certificates
│   ├── modules-1.js … modules-4.js   # 24 modules, 6 per arc
│   ├── steps-1.js … steps-4.js       # concise step lists
│   └── briefs-1.js … briefs-4.js     # rich task briefs
├── tools/
│   ├── ai-swe-os.desktop.in   # desktop-entry template
│   ├── desktop-entry.sh       # shared install/uninstall paths
│   └── build-curriculum.cjs   # regenerates CURRICULUM.md
├── COURSE.md                  # how to take the course: first session, rhythm, FAQ
├── PLAN.md                    # the written plan
├── CURRICULUM.md              # generated module-by-module index
├── APP.md                     # desktop app, SQLite and troubleshooting
├── llms.txt                   # machine-readable summary and entry points
├── robots.txt
└── .data/                     # SQLite, logs and browser profile (gitignored)
```

The front-end scripts are **classic scripts, not ES modules**, so the app also works when opened directly from disk.

---

## Documentation

| File | What it covers |
| --- | --- |
| [COURSE.md](COURSE.md) | How to take the course: first session, weekly rhythm, Use AI Well, side projects, certificates, pacing, getting unstuck and FAQ. |
| [PLAN.md](PLAN.md) | Thesis, operating system, four arcs, mastery checklists, projects, assessment, portfolio and career strategy. |
| [APP.md](APP.md) | Desktop app internals, SQLite layout, backups, environment variables, security and troubleshooting. |
| [CURRICULUM.md](CURRICULUM.md) | Generated module-by-module index, free certificate table and side-project bridges. |
| [llms.txt](llms.txt) | Machine-readable summary and entry points for LLM tools. |

---

## Customize the plan

The curriculum is data, not markup. Edit `data/meta.js` and `data/modules-1.js` … `data/modules-4.js`, then refresh.

```js
{
  id: "m01", week: 1, phase: "p0",
  title: "AI-Native Workbench & First Raw Agent Loop",
  focus: "One line on the skill.",
  why: "Why this week exists.",
  outcomes: ["Observable ability", "Another one"],
  skills: ["python", "agents"],
  cert: "c01",
  sideProjectBridge: "How to apply this week's skill to your own active side project.",
  tasks: [
    { id: "t1", type: "setup", title: "Do the concrete thing", est: 90, detail: "Definition of done." }
  ],
  deliverable: "The artifact.",
  gate: "The binary test for moving on.",
  resources: [{ t: "Title", u: "https://example.com" }]
}
```

`type` may be `setup`, `study`, `drill`, `build`, `ship`, `write` or `cert`. `cert` points at a certificate id from `meta.certificates`.

Each project can carry a `byobNote`:

```js
{
  id: "pr1",
  name: "Jarvis Core",
  tag: "Python · Agent Loop · MCP",
  after: "m06",
  summary: "…",
  why: "…",
  proof: "…",
  byobNote: "Wire the same harness and MCP tools into your own side project.",
  criteria: ["…"]
}
```

Each certificate can carry an optional note and a required flag:

```js
{
  id: "c01",
  name: "Claude Code 101 / Agentic Coding",
  issuer: "Anthropic Academy",
  url: "https://anthropic.skilljar.com/",
  week: 1,
  module: "m01",
  required: true,
  note: "AI-native terminal/coding-agent workflow discipline"
}
```

Keep `id` values stable after you start — task completion keys are `moduleId.taskId`.

Optional guide sheets live in `data/steps-1.js` … `data/steps-4.js`; `data/briefs-1.js` … `briefs-4.js` layer richer detail on the same keys. A step may be a string or an object:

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
    evidence: "tools.md lists the exact version of every installed tool.",
    aiTip: "Ask the model to critique your setup checklist, not to run commands for you.",
    pitfalls: ["Installing with pip and ending up with two Pythons."],
    terms: [{ t: "uv", d: "A fast Python package and project manager." }]
  }
});
```

An entry can also carry `aiTip` (how to use AI well on this task), `pitfalls` (common failures and fixes) and `terms` (key terms). Text in backticks renders as inline code; bare `https://` URLs become links. Keep 3–5 imperative steps per task — a task with no entry falls back to its `detail` sentence.

After editing curriculum data, regenerate the Markdown index:

```bash
node tools/build-curriculum.cjs
```

The build script loads `meta.js` and `modules-1.js` … `modules-4.js`, then writes the arc tables, project table, **Free Certificates** table, **Side-Project Bridge** notes and module detail.

---

## Static deployment

The front end still works as a plain static site (GitHub Pages, Netlify, a USB stick). In that mode it uses browser storage, not SQLite. Relative paths mean no configuration. For SQLite persistence, run the desktop app; the database is a local file and there is no cloud sync.

---

## Credits

The plan draws on public course material from [Anthropic Academy](https://anthropic.skilljar.com/), [Hugging Face](https://huggingface.co/learn), [Kaggle Learn](https://www.kaggle.com/learn), [freeCodeCamp](https://www.freecodecamp.org/learn/), [MIT Missing Semester](https://missing.csail.mit.edu/), [CS231n](https://cs231n.github.io/) and the public writing around agent engineering and evaluation. The original roadmap was inspired in part by Stanford CS146S; v2.0 refocuses it into a Python-first, 24-week AI and vision systems plan.

Linked articles, books, courses and documentation belong to their authors. This is a personal curriculum; use it, fork it and change it to fit your life.
