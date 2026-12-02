# AI SWE OS v2.0 — "Tony Stark" AI & Vision Systems Course Specification

> **Purpose:** Single source of truth for `opencode` workers and the orchestrator to rebuild this repository from the generic 42-week roadmap into a laser-focused, easy-to-follow **24-week AI-Native, Python-First, Agents + MCP + Computer Vision + Consulting** course with **free LinkedIn/website certificates**, **side-project freedom**, and **deep step-by-step scaffolding across all 24 modules**.

---

## 1. Learner Profile & Design Philosophy

### Target Learner
- **Role & Horizon:** Early-career AI/ML engineer (~9 months full-time) with strong hackathon/shipping instincts, aiming to become a **"Tony Stark" AI & Vision Systems Engineer** — equally dangerous solo, on a team, building personal/home/fun hardware & vision projects, or consulting for businesses on practical AI adoption.
- **Pace:** **20+ hours/week** (intensive lock-in pace), over **24 weeks (4 crisp 6-week arcs)**.
- **Core Stack:**
  - **Deep Mastery:** Python (data model, strict typing, `asyncio`, packaging/`uv`, `pytest`, profiling/debugging), Agent Harnesses & Tool Loops from scratch, MCP (Model Context Protocol), Context Engineering & Evals, Computer Vision & Edge AI (OpenCV, PyTorch, YOLO, MediaPipe, VLMs, ONNX/NCNN), Postgres & FastAPI fundamentals, Security & Observability.
  - **AI-Leveraged Mastery (Web Dev & Backend):** Do NOT grind weeks of boilerplate CRUD/CSS/TS gymnastics. Instead, master the **invariants and mental models** (HTTP, schemas, `EXPLAIN ANALYZE`, auth/sessions, React state & streaming UIs, Docker) and practice **spec-driven AI delegation** — writing contracts, schemas, and acceptance criteria first, directing AI agents to build the web/backend layer, then auditing, tracing, profiling, and securing what AI produced.

### The "Use AI Well" Operating Protocol (Anti-Vibecoding Discipline)
Never impose unrealistic "no-AI allowed" rules. Everyone uses AI. Instead, every module enforces four concrete habits that turn AI from a crutch into a force multiplier:
1. **Spec First:** Write a short contract, schema, or dataflow diagram *before* prompting an agent to write code.
2. **Trace & Explain:** Pick one critical execution path (e.g., tool call loop, frame pipeline, SQL query, WebSocket message) and trace it end-to-end in plain English.
3. **Break & Debug:** Intentionally inject one bug or edge case and diagnose it with a debugger, profiler, or logs instead of blindly reprompting.
4. **Prove It:** Passing deterministic tests, eval scores, FPS/latency benchmarks, or threat-model checks.

### Side-Project Lab (Bring-Your-Own-Build / BYOB)
The learner will actively build personal/fun/home side projects (e.g., interactive CV apps like GTA `Waink`, local home-security/hardware tools, personal agents) throughout the course.
- **Every module** includes a `sideProjectBridge` field: a 1–2 sentence suggestion on how to apply that week's exact skill to *any* active side project.
- **Every Arc's Build Week (Weeks 6, 12, 18, 22–23)** allows choosing either the **Default Starter Project** OR applying the Arc's acceptance criteria to **your own live side project**.
- **Anti-Derailment Rule:** Side projects are encouraged, provided they still satisfy the current week's technical gate (e.g., if Week 15 is Evals, your side project gets a real eval suite).

---

## 2. Free Certificates Track (Website & LinkedIn Ready)

All certificates below are **100% free** to earn and share on LinkedIn and `olisemeka.dev`. They are woven directly into the modules where the learner already builds the matching skills (zero busywork):

| ID | Certificate Name | Issuer | Official URL | Target Week | What It Proves |
| --- | --- | --- | --- | --- | --- |
| `c01` | **Claude Code 101 / Agentic Coding** | Anthropic Academy | `https://anthropic.skilljar.com/` | W01 | AI-native terminal/coding-agent workflow discipline |
| `c02` | **Building with the Claude API** | Anthropic Academy | `https://anthropic.skilljar.com/` | W04 | API fundamentals, structured outputs, tool use, agentic workflows |
| `c03` | **Introduction to Model Context Protocol (MCP)** | Anthropic Academy | `https://anthropic.skilljar.com/` | W05 | Building MCP servers & clients in Python (tools, resources, prompts) |
| `c04` | **Intro to Deep Learning & Computer Vision** | Kaggle Learn | `https://www.kaggle.com/learn/computer-vision` | W08 | Practical CNNs, transfer learning, data augmentation |
| `c05` | **Computer Vision Course** | Hugging Face | `https://huggingface.co/learn/computer-vision-course` | W10 | Modern CV: ViTs, detection, segmentation, multimodal VLMs |
| `c06` | **AI Agents Course** | Hugging Face | `https://huggingface.co/learn/agents-course` | W15 | Autonomous agent loops, tool use, evaluation & GAIA benchmark |
| `c07` | **Model Context Protocol (MCP) Course** | Hugging Face + Anthropic | `https://huggingface.co/learn/mcp-course` | W17 | Production MCP client-server architecture and real-world workflows |
| `c08` | **LLM Course** | Hugging Face | `https://huggingface.co/learn/llm-course` | W19 | Transformers, fine-tuning (SFT/LoRA), alignment, deployment |
| `c09` | **Scientific Computing with Python** *(Optional Bonus)* | freeCodeCamp | `https://www.freecodecamp.org/learn/scientific-computing-with-python/` | W06 | Verified 5-project Python engineering credential |
| `c10` | **Relational Database** *(Optional Bonus)* | freeCodeCamp | `https://www.freecodecamp.org/learn/relational-database/` | W13 | Verified PostgreSQL, Bash, and Git hands-on credential |

---

## 3. Complete 24-Week Curriculum Map (4 Arcs × 6 Weeks)

**Time Budget Integrity:** Each module targets **18–22 hours total** (5–6 tasks totaling ~1,080–1,320 minutes), *including* build time, reading, and certificate assessments. Project hardening lives inside Weeks 6, 12, 18, and 22–23 — no hidden unpaid weekend workload.

### Arc 01 (`p0`): Command — Weeks 1–6
- **Tagline:** *Own Python, build your own agent loop, wire MCP.*
- **Color:** `#7DD3FC`
- **Promise:** Start shipping raw LLM tool loops in Week 1 while mastering Python internals, async, debugging, custom agent harnesses, and MCP from the wire up.

| Week | ID | Title | Focus | Cert Milestone |
| --- | --- | --- | --- | --- |
| 01 | `m01` | **AI-Native Workbench & First Raw Agent Loop** | Modern Python tooling (`uv`, `ruff`, `pytest`, debugger), AI-native workflow (Spec → Trace → Verify), and your first raw LLM tool-calling loop with zero frameworks. | `c01` (Anthropic Claude Code 101) |
| 02 | `m02` | **Python Deep Dive I: Data Model, Types & Contracts** | Objects, protocols, iterators, context managers, strict typing (`mypy`/`pyright`), Pydantic v2 runtime boundaries, clean package architecture. | — |
| 03 | `m03` | **Python Deep Dive II: Async, Concurrency & Debugging** | `asyncio` event loops, tasks, cancellation, timeouts, semaphores, CPU vs I/O bound, real breakpoint debugging, profiling (`cProfile`/`py-spy`), structured JSON logs. | — |
| 04 | `m04` | **Build Your Own Agent Harness & Tool Engine** | Tool registry & JSON-schema generation, multi-step ReAct/tool loop, retries/backoff, token & step budgets, context compaction, and trajectory logging. | `c02` (Anthropic Building with Claude API) |
| 05 | `m05` | **Model Context Protocol (MCP) From the Wire Up** | JSON-RPC 2.0, `stdio` & Streamable HTTP transports, tools/resources/prompts, building both an MCP server and client in Python and plugging them into your W04 harness. | `c03` (Anthropic Intro to MCP) |
| 06 | `m06` | **Arc 1 Build Week: Ship Your Agent Harness** | Harden your custom Python agent harness + MCP toolkit (tests, CI, `uv tool install`, failure drills, 1-page architecture doc) OR wire it into your own side project. | `c09` (Optional: fCC Python) |

### Arc 02 (`p1`): Vision & Edge — Weeks 7–12
- **Tagline:** *Teach machines to see — locally, fast, and in real time.*
- **Color:** `#5EEAD4`
- **Promise:** Turn pixels and camera streams into real-time interactive vision apps (`Waink`-style gesture/face, home/edge monitors, VLM cascades) running smoothly on local hardware.

| Week | ID | Title | Focus | Cert Milestone |
| --- | --- | --- | --- | --- |
| 07 | `m07` | **Pixels, Video Streams & Classical CV (OpenCV)** | Color spaces, filtering, contours, geometry, real-time camera/video loops, frame-dropping/threading, and measuring real FPS & latency. | — |
| 08 | `m08` | **PyTorch & Deep Vision Mechanics** | Tensors, autograd, Datasets/DataLoaders, training & validation loops, transfer learning, debugging loss curves, and memory profiling. | `c04` (Kaggle Deep Learning + CV) |
| 09 | `m09` | **Real-Time Detection, Tracking & Face/Gesture Pipelines** | YOLO detection, MediaPipe landmarks/pose/gestures (ideal for `Waink`-style interactive apps), object tracking, mAP/IoU evaluation, and low-latency event triggers. | — |
| 10 | `m10` | **Vision-Language Models (VLMs) & Multimodal Cascades** | CLIP/SigLIP2 visual search, VLM structured JSON extraction, and hybrid cascades (fast local detector triggers VLM only when needed to slash cost & latency). | `c05` (HF Computer Vision) |
| 11 | `m11` | **Edge Optimization, ONNX/NCNN & Local Hardware AI** | PyTorch → ONNX/NCNN export, FP16/INT8 quantization, benchmarking p50/p95 FPS on CPU/old PC/Pi/Jetson, and local inference servers for home & fun projects. | — |
| 12 | `m12` | **Arc 2 Build Week: Ship Your Live Vision App** | Ship and benchmark your real-time local vision app (`Waink`, `SmartPotato` v2, or custom vision side project) with measured FPS, latency budget, and a failure gallery. | — |

### Arc 03 (`p2`): Production & AI-Leveraged Full-Stack — Weeks 13–18
- **Tagline:** *Use AI to own web & backend, and make AI systems reliable.*
- **Color:** `#B7A6FF`
- **Promise:** Use AI deliberately to ship strong FastAPI + Postgres + React/TS apps while mastering evals, retrieval, security/sandboxing, and production observability.

| Week | ID | Title | Focus | Cert Milestone |
| --- | --- | --- | --- | --- |
| 13 | `m13` | **AI-Leveraged Backend: FastAPI, Postgres & Query Plans** | HTTP lifecycle, auth/sessions, Postgres schema design, migrations, indexes & `EXPLAIN ANALYZE` — spec-first AI scaffolding where *you* own contracts, data integrity, and query performance. | `c10` (Optional: fCC Relational DB) |
| 14 | `m14` | **AI-Leveraged Web Dev: React, TypeScript & Streaming UIs** | React state & data-fetching mental models, practical TypeScript at API boundaries, SSE/WebSocket streaming for agent/vision apps — directing AI to build clean UIs while you audit state, network, and UX bugs. | — |
| 15 | `m15` | **Eval-Driven AI Engineering** | Golden datasets, deterministic checks, calibrated LLM-as-judge, multi-step agent trajectory evals, failure taxonomies, and CI regression gates. | `c06` (HF AI Agents Course) |
| 16 | `m16` | **Retrieval, Hybrid Search & Agent Memory** | Chunking, BM25 + dense vector hybrid search, `pgvector` (HNSW vs IVF tradeoffs), reranking, grounded citations, and short-term vs long-term agent memory. | — |
| 17 | `m17` | **Agent Security, Sandboxing & Production Ops** | Prompt/indirect injection defense, least-privilege tool permissions, container sandboxing for code/browser/computer-use agents, OpenTelemetry for LLM calls, cost/latency budgets, Docker Compose deploy. | `c07` (HF MCP Course) |
| 18 | `m18` | **Arc 3 Build Week: Ship a Production AI Web App** | Ship a live multi-user full-stack AI app (your side project or starter spec) with FastAPI + Postgres + React/TS UI, automated eval suite, threat model, and observability. | — |

### Arc 04 (`p3`): Tony Stark & AI Consulting — Weeks 19–24
- **Tagline:** *Build flagship systems and advise businesses with authority.*
- **Color:** `#F5B36B`
- **Promise:** Master multi-agent economics, ship a cross-domain flagship system, learn how to scope & sell practical AI consulting, and launch your upgraded portfolio + credentials.

| Week | ID | Title | Focus | Cert Milestone |
| --- | --- | --- | --- | --- |
| 19 | `m19` | **Multi-Agent Orchestration, Fine-Tuning & Model Economics** | Single agent vs subagents vs deterministic workflows, cheap-vs-frontier model routing, local vs API unit economics, and when fine-tuning (LoRA/SFT) actually beats prompting/RAG. | `c08` (HF LLM Course) |
| 20 | `m20` | **AI Consulting I: Workflow Discovery, ROI & Architecture Memos** | Auditing a business workflow, knowing when *not* to use AI, estimating token/infra cost vs business ROI, build-vs-buy matrices, and writing a crisp 2-page Client Architecture Memo. | — |
| 21 | `m21` | **AI Consulting II: Scoping, Rapid Prototypes & Client Delivery** | Time-boxed discovery prototypes, data privacy & governance basics, reliability SLAs, engagement scoping/pricing, and pitching technical solutions to non-technical decision-makers. | — |
| 22 | `m22` | **Flagship Capstone I: Spec, Architecture & Core Engine** | Write a 1-page RFC + threat model + eval plan and build the working vertical slice of your flagship system (combining ≥2 pillars: e.g., Agents + Vision/Home Hardware, or Full-Stack AI + MCP + Evals). | — |
| 23 | `m23` | **Flagship Capstone II: Evals, Hardening & Public Launch** | Run full evals & latency benchmarks, fix top failure modes, deploy cleanly, record a 3-minute walkthrough demo, and publish a deep technical breakdown. | — |
| 24 | `m24` | **Portfolio, Certificates & Consulting Launchpad** | Upgrade `olisemeka.dev` and LinkedIn: unify positioning, publish all earned free certificates, add 2 real business AI consulting case studies, and lock in your ongoing Tony Stark lab cadence. | All core certs verified |

---

## 4. Projects Specification (5 Signature Builds — All BYOB-Compatible)

Every project supports **Default Spec** OR **Bring-Your-Own-Side-Project** as long as the acceptance criteria are met:

1. `pr1` — **Jarvis Core** (`after: "m06"`, `Python · Agent Loop · MCP`): From-scratch Python agent harness + custom MCP server/client, installable via `uv tool install`, with structured logs, retries, budgets, and tests.
2. `pr2` — **Sightline / Waink Lab** (`after: "m12"`, `CV · PyTorch · ONNX · Local`): Real-time local computer vision app (e.g., `Waink` gesture/face app or local home-AI monitor) with measured FPS, latency budget, VLM cascade or ONNX export, and failure gallery.
3. `pr3` — **Production AI App** (`after: "m18"`, `FastAPI · Postgres · React/TS · Evals`): Live multi-user AI web app scaffolded with AI-leveraged full-stack discipline, backed by Postgres (`EXPLAIN`-verified), an automated eval suite, STRIDE/prompt-injection threat model, and OpenTelemetry logs.
4. `pr4` — **Tony Stark Flagship** (`after: "m23"`, `Agents · Vision/Hardware · Full-Stack`): One cross-domain flagship system combining at least two pillars (e.g., Vision + Agent Harness + Local Hardware or Full-Stack Product), deployed with benchmarks, evals, and a 3-minute demo.
5. `pr5` — **Consulting Kit & Portfolio Upgrade** (`after: "m24"`, `Consulting · Strategy · Credentials`): Two real-world Business AI Consulting Blueprints (workflow audit, architecture memo, ROI model, prototype) + upgraded `olisemeka.dev` and LinkedIn showcasing all earned free certificates.

---

## 5. Exact Repository File & Data Schema Contract

### Files to Modify / Create
1. **`data/meta.js`** — `window.CURRICULUM`:
   - `meta`: `{ title: "AI SWE OS", subtitle: "A 24-week Python-first path to AI-native engineering, agent harnesses, MCP, computer vision, and AI consulting.", version: "2.0.0", weeks: 24, hoursPerWeek: 20 }`
   - `phases`: 4 objects (`p0`..`p3`) matching Section 3.
   - `skills`: 6 objects (`python`, `agents`, `vision`, `fullstack`, `production`, `consulting`) each with `id, name, target, blurb, levels[5]`.
   - `habits`: 5 daily habits (keep existing concise format, tailored to "Use AI Well": Deep work, Spec before prompt, Ship a commit, Verify/trace one thing, 3-line log).
   - `projects`: 5 objects (`pr1`..`pr5`) matching Section 4, each with `id, name, tag, after, summary, why, proof, byobNote, criteria[]`.
   - `certificates`: **NEW** array of 10 objects (`c01`..`c10`) matching Section 2: `{ id, name, issuer, url, week, module, required, note }`.
   - `ongoing`: 6 post-course habits.
   - `resources`: Curated, high-signal free-first resources (~45–60 total, zero bloat) including all certificate URLs with `cert: true` flag where applicable.

2. **`data/modules-1.js` .. `data/modules-4.js`** (6 modules per file = 24 modules total):
   - `modules-1.js`: `m01`–`m06` (Arc 01)
   - `modules-2.js`: `m07`–`m12` (Arc 02)
   - `modules-3.js`: `m13`–`m18` (Arc 03)
   - `modules-4.js`: `m19`–`m24` (Arc 04)
   - Remove `data/modules-5.js` (or leave unused and remove from `index.html` and `build-curriculum.cjs`).
   - **Module object schema:**
     ```js
     {
       id: "m01", week: 1, phase: "p0",
       title: "...",
       focus: "...",
       why: "...",
       outcomes: ["...", "...", "...", "..."],
       skills: ["python", "agents"],
       cert: "c01", // optional cert id from CURRICULUM.certificates
       sideProjectBridge: "How to apply this week's skill directly to your own active side project.",
       tasks: [
         { id: "t1", type: "setup|study|drill|build|ship|write|cert", title: "...", est: 180, detail: "..." }
       ],
       deliverable: "...",
       gate: "...",
       resources: [{ t: "...", u: "https://..." }]
     }
     ```
   - Every module has **5–6 tasks** totaling **1,080–1,320 minutes (18–22 hours)**.

3. **`data/steps-1.js` .. `data/steps-4.js`** AND **`data/briefs-1.js` .. `data/briefs-4.js`**:
   - **CRITICAL FIX:** Every single task across ALL 24 modules (`m01.t1` through `m24.t6`) MUST have a **rich deep brief** in `data/briefs-1.js`..`data/briefs-4.js`!
   - `steps-1..4.js` can hold the concise step list + `evidence`, and `briefs-1..4.js` layers on full per-step `{ do, detail, check, read, min }`, plus `evidence`, `aiTip` (how to use AI well on this task without vibecoding), `pitfalls[]`, and `terms[]`.
   - Keep `do` text identical between `steps-*.js` and `briefs-*.js` (or load all rich briefs directly into `window.TASK_STEPS` via `briefs-1..4.js` after `steps-1..4.js` — exact same mechanism `app.js` already uses!).

4. **Tracker App Upgrades (`index.html`, `assets/store.js`, `assets/app.js`, `assets/styles.css`)**:
   - Update `index.html`:
     - Title/meta/brand subtitle → `24-week plan` / `AI SWE OS · v2.0.0`.
     - Script tags: load `meta.js`, `modules-1..4.js`, `steps-1..4.js`, `briefs-1..4.js`, `store.js`, `app.js`.
     - Update `#navProjectCount` default to `0/5`.
     - Update `#paletteHint` to `24 weeks indexed`.
   - Upgrade `assets/store.js`:
     - Add `evidence: {}` (map of `"m01.t1" -> string` for user's proof link or note).
     - Add `gates: {}` (map of `"m01" -> { passed: bool, note: string, at: iso }`).
     - Add `certs: {}` (map of `"c01" -> { earned: bool, url: string, at: iso }`).
     - Ensure safe migration for existing SQLite / localStorage state (default missing keys to `{}`).
   - Upgrade `assets/app.js` & `assets/styles.css`:
     - In the **Task Guide Sheet modal**: render `aiTip` ("Use AI well") callout if present, AND add a clean **Proof / Evidence input** (`store.state.evidence[key]`) so ticking a task can record a real repo/commit/demo link or note.
     - In the **Roadmap module card**: display `sideProjectBridge` badge/note, certificate badge if `m.cert` is set, and a **Module Gate Sign-Off** checkbox + short note persisted in `store.state.gates[m.id]`.
     - In **Projects** (or a clean **Certificates** section at the top/bottom of `Skills` or `Projects`): render the **Free Certificates Checklist** (`CURRICULUM.certificates`) with clickable course links, earned checkbox, and credential URL input (so Olisemeka can copy them straight to LinkedIn & `olisemeka.dev`).
     - Zero external dependencies; must work cleanly via both `./app.py` (SQLite) and direct `file://` / `python3 -m http.server`.

5. **Build Script & Docs**:
   - Update `tools/build-curriculum.cjs` to load `modules-1..4.js`, include the Free Certificates table and Side-Project Bridge notes in `CURRICULUM.md`, and run `node tools/build-curriculum.cjs` to regenerate `CURRICULUM.md`.
   - Rewrite `COURSE.md`, `PLAN.md`, `README.md`, and `llms.txt` to match v2.0 (24 weeks, 4 arcs, Python-first, Use AI Well protocol, Side-Project Lab, Free Certificates track).

---

## 6. Verification Checklist (Orchestrator Final Audit)

Before marking the rebuild done, verify all of the following:
1. `node tools/build-curriculum.cjs` exits 0 and prints `24 modules` with ~460–520 total task-hours.
2. A Node validation script loads `meta.js`, `modules-1..4.js`, `steps-1..4.js`, and `briefs-1..4.js` and asserts:
   - 0 syntax errors.
   - Exactly 24 modules (`m01`–`m24`), weeks 1–24 contiguous.
   - Every task key (`mXX.tY`) exists in `window.TASK_STEPS` with rich step objects (`do`, `detail`, `check`, `min`), `evidence`, `aiTip`, `pitfalls`, and `terms`.
   - All `project.after`, `module.phase`, `module.skills`, and `module.cert` IDs resolve cleanly in `meta.js`.
3. `python3 -m py_compile app.py server.py` passes and `./app.py status` / local HTTP fetch of `index.html` + all JS assets returns 200 with zero JS console errors.
4. `git status` and `git diff --stat` are clean and intentional.
