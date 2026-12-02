# How to take AI SWE OS v2.0

A 24-week, Python-first path to becoming an **AI & Vision Systems Engineer** — the kind of engineer who can build an agent harness from scratch, wire MCP, ship a real-time vision app, put a production AI system in front of strangers, and explain the business case to a client.

This file is the handrail. Read it before `PLAN.md`. It tells you what to do today, how the four arcs work, and how to tell whether you are actually learning.

`PLAN.md` is the deep plan. `CURRICULUM.md` is the generated map. The tracker in `index.html` is the instrument.

---

## The short version

1. **Open the app** and start the first incomplete task.
2. **Read the guide sheet** and do the steps in order.
3. **Read the `Use AI Well` callout.** It tells you how to use AI on this task without turning your brain off.
4. **Paste the proof.** A commit, PR, demo URL, eval score, FPS number or short note goes in **Proof / evidence**.
5. **Tick the task only when the evidence exists.**
6. **Sign the module gate** only when you can pass it without notes.
7. **Write three lines** in Today's log: what you built, what broke, what is next.
8. **Come back tomorrow.** Do the next incomplete task.

If you do only that today, the course has started. Do not spend the first week reorganizing the plan.

---

## Who this is for

This is for an early-career AI/ML engineer who can already write small programs, use a terminal, and ship a hackathon project — and who wants depth instead of another tutorial pile.

You do **not** need prior agent, MCP or computer-vision experience. You do need:

- a machine you can install software on (a GPU is useful for the vision arc, but not required to start),
- **20+ hours a week** for the standard 24-week pace,
- a small budget for an LLM API (cheap models are enough for most drills),
- the willingness to publish imperfect work and measure it honestly.

If you are starting from zero, use the foundation resources in the Library first — [CS50x](https://cs50.harvard.edu/x/), [The Odin Project](https://www.theodinproject.com/), and [MIT Missing Semester](https://missing.csail.mit.edu/) — then start at Module 01.

---

## Start the app

```bash
./app.py
```

`./app.py` starts the local SQLite server if needed and opens a dedicated Chrome app window. No `pip install`, no `npm install`, no build step.

```bash
./app.py status   # URL, database path, PID, last save
./app.py stop     # stop the background server
```

Add it to your applications menu and desktop:

```bash
./install-app.sh
./uninstall-app.sh   # removes the launchers; your data stays
```

**Platform note.** Browser mode works on any operating system: double-click `index.html` or run `python3 -m http.server 8000`. The desktop launcher and menu installer are Linux-first. On macOS or Windows, use browser mode, or run `python3 server.py` and open <http://127.0.0.1:8765>.

Full app details: [APP.md](APP.md).

---

## Your first 30 minutes

1. **Open the app.** The footer should say `SQLite` or `Browser storage`. Both work.
2. **Open the first task.** From Overview or Today, click the task title to open its guide sheet.
3. **Read the sheet.** It has an ordered `Do this` list, a `Use AI Well` callout, a `Check` (how you know it worked), and `Done means` (the evidence).
4. **Do the first step only.** Stop when the time box ends. You are allowed to finish tomorrow.
5. **Record the proof.** Paste the link or note into **Proof / evidence**. It saves as you type.
6. **Tick the task when the evidence exists.** Then write three lines in Today's log.
7. **Stop planning.** Close the app. Come back tomorrow.

Week 1 is deliberately about the workbench and the first raw agent loop — not about choosing a specialization or perfecting your setup.

---

## How the course is organized

Four six-week arcs. Each module targets **18–22 hours** of work, including builds, reading and certificate assessments. The build weeks are inside the calendar, not hidden weekend homework.

| Arc | Weeks | Theme | What you practice |
| --- | --- | --- | --- |
| **01 Command** | 1–6 | Own Python, build your own agent loop, wire MCP | `uv`/`ruff`/`pytest`, Python data model, typing, `asyncio`, debugging, profiling, a from-scratch tool loop, a custom agent harness, MCP over JSON-RPC. |
| **02 Vision & Edge** | 7–12 | Teach machines to see — locally, fast, in real time | OpenCV streams, PyTorch, transfer learning, YOLO, MediaPipe, VLMs, ONNX/NCNN, quantisation, FPS and latency budgets. |
| **03 Production & AI-Leveraged Full-Stack** | 13–18 | Use AI to own web and backend, and make AI systems reliable | FastAPI, Postgres, `EXPLAIN ANALYZE`, React/TS streaming UIs, evals, retrieval, agent memory, security, sandboxing, observability. |
| **04 Tony Stark & AI Consulting** | 19–24 | Build flagship systems and advise businesses | Multi-agent economics, fine-tuning decisions, workflow audits, ROI memos, scoping, client delivery, flagship capstone, portfolio launch. |

Every arc ends with a **build week** where you can ship the default starter project **or** apply the same acceptance criteria to your own live side project.

The full module-by-module map is [CURRICULUM.md](CURRICULUM.md). The reasoning behind the arcs is [PLAN.md](PLAN.md).

---

## Use AI Well — the operating protocol

AI is allowed in every module. The point is to use it like an engineer, not like a slot machine. Four habits are built into the task sheets:

1. **Spec First.** Write a short contract, schema, interface or dataflow diagram before you prompt an agent to write code. If you cannot describe done, you are not ready to generate.
2. **Trace & Explain.** Pick one critical path — a tool call, a frame pipeline, a SQL query, a WebSocket message — and trace it end-to-end in plain English. If you cannot explain it, you do not own it.
3. **Break & Debug.** Intentionally inject one bug or edge case. Diagnose it with a debugger, profiler, log or test instead of blindly reprompting.
4. **Prove It.** Close the loop with a deterministic test, eval score, FPS/latency benchmark, threat-model check or a real demo URL.

The tracker shows a `Use AI Well` callout inside task sheets where there is task-specific guidance. The `Use AI Well` habit is also part of every module gate.

**Anti-vibecoding rule:** AI output is a draft until you have read it, traced it and proved it. "It looks right" is not verification.

---

## Side-Project Lab (Bring Your Own Build)

You are encouraged to keep building personal, fun and home projects — an interactive CV app such as `Waink`, a local home-security monitor, a personal agent, a hardware toy. The course should feed that work, not compete with it.

- **Every module** has a `Side-Project Bridge` note: a concrete way to apply this week's skill to whatever you are already building.
- **Every build week** (Weeks 6, 12, 18, 22–23) lets you choose the **Default Starter Project** or **Bring Your Own Build** using the same acceptance criteria.
- **Anti-derailment rule:** the side project must still satisfy the current week's technical gate. If Week 15 is evals, your side project gets a real eval suite. If Week 11 is edge optimisation, it gets a measured ONNX/NCNN benchmark.

Build weeks are not a break from the curriculum. They are where the curriculum becomes your work.

---

## Free Certificates Track

Ten free credentials are woven into the weeks where you already build the matching skill. No busywork, no paid certificate upsells. Earn them, then copy the credential URL into **Skills → Free Certificates** so it is ready for LinkedIn and `olisemeka.dev`.

| ID | Certificate | Issuer | Target week |
| --- | --- | --- | --- |
| `c01` | Claude Code 101 / Agentic Coding | Anthropic Academy | W01 |
| `c02` | Building with the Claude API | Anthropic Academy | W04 |
| `c03` | Introduction to Model Context Protocol (MCP) | Anthropic Academy | W05 |
| `c04` | Intro to Deep Learning & Computer Vision | Kaggle Learn | W08 |
| `c05` | Computer Vision Course | Hugging Face | W10 |
| `c06` | AI Agents Course | Hugging Face | W15 |
| `c07` | Model Context Protocol (MCP) Course | Hugging Face + Anthropic | W17 |
| `c08` | LLM Course | Hugging Face | W19 |
| `c09` | Scientific Computing with Python *(optional bonus)* | freeCodeCamp | W06 |
| `c10` | Relational Database *(optional bonus)* | freeCodeCamp | W13 |

Course availability and assessment rules belong to the issuers; verify the current syllabus before you start. The certificate track is proof of initiative, not a substitute for the build.

---

## How to use the app

| View | Use it for |
| --- | --- |
| **Overview** | Completion, current module, streak, heatmap, next five tasks and arc progress. |
| **Today** | The one thing: next task, habits, timer and a three-line log. |
| **Focus** | One task, a 25/50-minute timer, an intention and a distraction park. `Space` starts or pauses, `F` is fullscreen, `Esc` leaves. |
| **Roadmap** | Read the module, side-project bridge, certificate, outcomes, tasks, deliverable and gate. Record proof, sign the module gate and keep field notes. Filter by arc, status or text. |
| **Projects** | Track the five signature builds, acceptance criteria, BYOB notes and repo/demo links. |
| **Skills** | See progress computed from tagged modules, run an optional confidence check, and manage the **Free Certificates** checklist. |
| **Notes** | Keep the learning log, weekly reviews, debug logs and decision records. |
| **Library** | Find the free sources for the current topic. Use the **Free only** filter. |
| **⌘K / Ctrl+K** | Jump to any view, week, project, certificate or resource. |
| **Settings** | Set dates and hours, export JSON, download the `.db`, or reset progress. |

**Proof over vibes.** The percentage is computed from checked tasks. Evidence and gate sign-offs are stored separately so you can be honest without gaming the number. Confidence dots never count as progress.

---

## The weekly rhythm

This is the minimum that works at the 20+ hour pace. `PLAN.md` has the full operating system.

| When | What |
| --- | --- |
| **Monday** | Pick the module and the artifact you will ship. Write the spec and book the deep-work blocks. |
| **Tuesday–Thursday** | Build one task at a time. Trace one critical path. No new tabs. |
| **Friday** | Break it on purpose, debug it, test it, evaluate it. Write down what changed. |
| **Saturday** | Project block. Integrate the week into a real repo — default or BYOB. |
| **Sunday** | Rest, then one hour of reading or a paper. No guilt. |

**The minimum viable day:** 25 minutes on the current task, one commit, three lines in the log. Never zero.

**Build weeks:** no new material. Harden, benchmark, document, demo and ship. The build week is the consolidation; do not add a second course on top of it.

---

## How to know you are done

A task is done when you can point at the evidence and explain it without notes:

- a link to the commit, PR, deployed URL, eval report or demo,
- a passing test, eval score, FPS/latency benchmark or threat-model check,
- a written explanation of the tradeoff you made.

The **module gate** is the real test. If you cannot pass the gate, you are not done, even if every checkbox is green. The **module sign-off** in the tracker is your explicit claim that the gate is true; the note field is where you leave the proof.

**Confidence is not progress.** Only checked tasks move the percentage. The percentage is a mirror, not a score. Certificates are public proof, not a completion shortcut.

---

## Pace and falling behind

The 24 weeks assume about **460–520 hours of task work** plus reading, debugging and portfolio polish. The calendar is a sequence marker, not a deadline.

| Budget | Hours / week | Realistic calendar |
| --- | --- | --- |
| Minimum | 10–12 | ~40–44 weeks |
| Standard | 20–24 | 24 weeks |
| Intense | 28–32 | ~18–20 weeks |

If you fall two weeks behind: drop the lowest-value tasks, keep the deliverable and the gate, and extend the arc by one week. Do not compress sleep, skip verification or fake a sign-off.

If you miss a day, do not reset anything. Open Today and pick the next incomplete task.

---

## When you get stuck

1. Re-read the task sheet and write the outcome in one sentence.
2. Timebox the problem to 25 minutes.
3. Read the docs linked in the sheet before searching for a blog post.
4. Ask an LLM for an explanation, a critique or a hint — not the finished answer. Verify what it gives you.
5. Park the distraction in Focus mode and return to the task.
6. If you are still blocked after 45 minutes, write the blocker in the log and ask a human.

Struggling is part of the course. Skipping the evidence is not.

---

## First week checklist

- [ ] The app opens and the footer shows your storage mode.
- [ ] Module 01, Task 1 is ticked, with proof.
- [ ] The Week 1 `Use AI Well` callout has been read and applied once.
- [ ] Three lines are written in Today's log.
- [ ] At least one 25-minute Focus block is logged.
- [ ] The `c01` certificate course is opened and added to your calendar.
- [ ] `PLAN.md` has been skimmed once — especially the operating system and focus protocol.
- [ ] A JSON backup has been downloaded from Settings.

## Monthly checklist

- [ ] Re-read the last month of logs and extract three lessons.
- [ ] Update Skills only where the evidence changed.
- [ ] Tick any newly earned certificates and paste the credential URLs.
- [ ] Export a JSON backup.
- [ ] Archive or delete one thing that is not working.

---

## FAQ

**Do I need to know AI already?**
No. Arc 01 starts with the raw tool loop and builds the AI engineering material from first principles.

**Do I need paid tools?**
No paid courses. The Library is free-first and the certificate track is free. You will need access to an LLM API for the agent work; a small budget and cheap models are enough for most tasks.

**Do I have to use Python?**
Python is the primary language for the course. Arc 03 uses AI-leveraged TypeScript/React at the API boundary, but you are not grinding weeks of front-end boilerplate. The goal is to own the invariants and audit what AI builds.

**Can I work on my own side project?**
Yes — that is the Side-Project Lab. Use the module's `Side-Project Bridge`, and in build weeks apply the same acceptance criteria to your own project. Do not let the side project bypass the technical gate.

**Can I skip modules?**
Use the gates. If you can pass the gate and show the evidence, move on. Do not skip the evidence.

**What if I only have 10 hours a week?**
Use the minimum pace: about 40–44 weeks. Protect consistency over intensity. Weekends can carry the builds.

**What if I fall behind?**
Do the next incomplete task. Drop low-value tasks, keep the deliverable and gate, and extend the arc. Do not restart.

**Can I use macOS or Windows?**
Yes, in browser mode. The desktop launcher and menu installer are Linux-first; on other systems, use `index.html` or run `python3 server.py` and open the local URL.

**Do I have to read `PLAN.md` first?**
Read this page first. Skim `PLAN.md` in your first week and return to it at arc gates.

**How do I know I am actually learning?**
You can build the artifact, pass the gate, explain the tradeoffs without notes, and show a measured result. If you cannot, the module is not finished.

---

## After the course

Keep the portfolio, write case studies for the three strongest projects, publish the free certificates you earned, contribute to open source, and teach one concept to someone else. Teaching is how you find the gaps that remain.

Then keep the Tony Stark lab cadence: one small experiment, one benchmark, one public note every week. The course ends; the operating system does not.
