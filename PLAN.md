# The AI SWE Operating System — v2.0

**A 24-week, Python-first plan for becoming a “Tony Stark” AI & Vision Systems Engineer — equally dangerous solo, on a team, building personal/home hardware and vision projects, or consulting for businesses on practical AI adoption.**

New here? Read [COURSE.md](COURSE.md) first. It is the 10-minute on-ramp: the first session, weekly rhythm, evidence rules, pacing and FAQ. This document is the deep plan.

This folder is the plan and the instrument. The plan is this document. The instrument is the website in `index.html`, which turns all 24 weeks into checkable tasks, proof links, module gates, certificates, projects and honest progress.

Read this once during your first week, then use it as a reference. The important thing is to open the site, do the first task, and stop planning.

---

## 0. The deal

You are not here to collect courses. You are here to become the person who can be handed an ambiguous problem, write a spec, build the system, prove it works, ship it, and explain the tradeoffs — with or without an AI agent in the loop.

That takes **time, reps and feedback** — in that order.

| Budget | Hours / week | Calendar | What it demands |
| --- | --- | --- | --- |
| Minimum | 10–12 | ~40–44 weeks | Consistency over intensity. Weekends carry the builds. |
| Standard | 20–24 | **24 weeks** | 3–4 h on five weekdays, 6–8 h on one weekend day. This is the plan as written. |
| Intense | 28–32 | ~18–20 weeks | Only if you can protect sleep and relationships. Burnout is a real failure mode. |

The 24 weeks assume **roughly 460–520 hours of task work** plus reading, thinking, debugging and portfolio polish. Real calendar time will be longer. That is fine. The week badges are sequence markers, not deadlines. If life knocks you off schedule, follow the **next incomplete module**, not the calendar.

**What you must bring**

- A machine you can install software on. A GPU helps for Arc 02; a CPU and a webcam are enough to start.
- Access to an LLM API. A small monthly budget is enough; use cheap models for drills and route to frontier models only when the task earns it.
- The willingness to publish imperfect work and measure it honestly.
- One non-negotiable hour a day, even on bad days.

**What you get at the end**

- Five portfolio artifacts, at least two of them genuinely impressive.
- A from-scratch Python agent harness and an MCP server/client you can explain at the wire level.
- A real-time local vision app with measured FPS, a latency budget and a failure gallery.
- A production AI web app with Postgres, an eval suite, a threat model and observability.
- A cross-domain flagship system and two real business AI consulting blueprints.
- Ten free certificates, integrated into the work you already do.
- A written body of work and a story you can defend in interviews or client calls.

**What v2.0 changes**

1. **Shorter and sharper.** Four six-week arcs replace the old 42-week spread. Every week has a visible build and a gate.
2. **Python-first.** You go deep on Python internals, async, typing, packaging, debugging and agents. Web/backend is learned through **AI-leveraged engineering**: you own specs, contracts, schemas and verification; AI helps with the boilerplate.
3. **A vision and edge spine.** Computer vision is not a bolt-on at the end. It is Arc 02, and it returns in the flagship.
4. **Proof is part of the product.** Every task has a proof field, every module has a sign-off, every certificate has a credential URL, and every build week accepts a real side project.

---

## 1. What “high quality” means here

Quality is not knowing more. It is **making fewer unforced errors** and **recovering faster** when you make them.

| Dimension | Weak | Strong | Evidence you can show |
| --- | --- | --- | --- |
| **Correctness** | Works on the happy path | Handles edges, invalid states, partial failure | Tests, error taxonomy, failure gallery |
| **Clarity** | Clever, dense, implicit | Names the domain, small surfaces, obvious seams | A stranger can extend it in an hour |
| **Verification** | “It worked when I tried” | Automated tests, evals, monitoring | CI gates, eval reports, dashboards |
| **Security** | Trusts input and tools | Threat model, least privilege, safe defaults | Threat model, audit, guardrails |
| **Operations** | Deploys and hopes | Observes, alerts, rolls back | Runbook, rollback drill, traces |
| **Judgment** | Follows the loudest tutorial | Chooses tradeoffs and can defend them | Specs, ADRs, comparison essays |
| **Leverage** | Writes every line by hand | Directs agents, verifies aggressively | Agent playbook, measured throughput |

The plan targets **level 4 of 5** on the six core skills and level 4 on computer vision. Level 5 is a career, not a curriculum.

A useful rule: **you are not done with a module until you can point at an artifact and explain it without notes.**

---

## 2. The thesis

AI changed the cost of code. It did not change the cost of being wrong.

Five consequences shape this plan:

1. **Specification and verification are now the bottleneck.** When a model can produce a plausible implementation in seconds, the scarce skills are knowing what to build, what “correct” means, and how to prove it. That is why specs, tests, evals, review and ops appear early and often.
2. **Context is a design surface.** The quality of what the model knows — files, specs, conventions, tool descriptions, examples — sets the ceiling on its output. Context engineering is treated here as a first-class engineering skill, not a prompt trick.
3. **Depth still compounds.** The engineers who thrive with agents are the ones who can read the diff, spot the missing edge case, and know why the query got slow. You cannot supervise what you do not understand. Python depth is not optional; it is the substrate.
4. **Vision is the best integration domain.** Pixels force you to deal with data quality, model metrics, latency, hardware, privacy and human trust at the same time. A real-time vision app is a compressed version of everything else.
5. **Consulting is the transfer test.** If you can scope a business workflow, estimate ROI, write a two-page architecture memo and deliver a prototype without overselling it, you are not just a good engineer. You are useful.

So the plan has two halves that must not be separated:

- **Craft** — Python, systems, data, testing, security, operations.
- **AI leverage** — agents, MCP, context, evals, retrieval, production AI.

And a third movement at the end: **vision, flagship systems and consulting**, because that is where the whole stack has to hold together in front of a real user or client.

---

## 3. The operating system

### Daily (weekdays, ~3–4 h)

| Block | Time | What happens |
| --- | --- | --- |
| Read | 25 min | Docs, source, a paper. No social feeds. |
| Deep work | 90 min | One task from the module. Phone elsewhere. |
| Build / commit | 45 min | Make it real: code, test, doc, eval, benchmark. |
| Log | 10 min | Three lines: built, broke, next. |
| Review | 10 min | Read one diff — yours or someone else's. |

If a day collapses, do the **minimum viable day**: 25 minutes on the current task, one commit, three lines in the log. Never zero.

### Weekly

| Day | Focus |
| --- | --- |
| Monday | Plan the week: pick the module, write the spec, name the artifact you will ship, book the deep-work blocks. |
| Tuesday–Thursday | Build. One module at a time. No new tabs. |
| Friday | Break it on purpose, debug it, test it, evaluate it. Turn the week's mess into something explainable. |
| Saturday | Project block (4–6 h). Integrate what you learned into a real repo — default or BYOB. |
| Sunday | Rest, then 1 h of reading or a paper. No guilt. |

### Monthly

- Re-read your log. Extract three lessons and one recurring mistake.
- Update your self-ratings on the Skills page **only if** the evidence changed.
- Tick the free certificates you actually earned and paste the credential URLs.
- Export a JSON backup.
- Delete or archive one thing that is not working.

### At every arc boundary

The build week is the consolidation. No new material, no new course. Harden, benchmark, document, demo and ship. Then run the arc gate before you move on.

### Ten rules

1. **One project at a time.** No exceptions until it ships or is explicitly killed.
2. **Spec before code.** Even a five-line spec beats a vague intention.
3. **Tests and evals are the deliverable**, not an afterthought.
4. **Small diffs.** If a PR is too big to review in 20 minutes, it is too big.
5. **Every week produces an artifact** — a commit, a URL, a report, a benchmark, an essay.
6. **No tutorial longer than two hours without building something.**
7. **Measure before optimizing.** Latency, cost, accuracy, time-to-fix.
8. **Publish by default.** README, demo, writeup. Private work does not compound.
9. **Verify AI output.** “It looks right” is not a review.
10. **Sleep is part of the system.** Tired debugging is negative productivity.

### The focus protocol

Attention is the scarce resource. The plan only works if the hours are undivided. Use the app's **Focus** page for this; the rules are the same if you use paper.

**Before the block**

- Choose **one** task. Not a module, not a project — one task with a visible finish line.
- Write the outcome in one sentence: “Done looks like…”. If you cannot, the task is too vague.
- Close every other tab and application. Put the phone in another room. Water on the desk.
- Set a 25- or 50-minute timer. The first block goes to the hardest thing.

**During the block**

- One window, one file, one outcome. No “quick checks”.
- When a distracting thought arrives, **park it** — type it into Focus mode's park field or write it on paper — and return to the task. Do not follow it.
- If you get derailed: stand up, drink water, re-read the outcome, restart the timer. Two minutes, no self-flagellation.

**After the block**

- Log three lines: what changed, what confused you, what is next.
- Stand up and look away from the screen for five minutes.
- Do not reward a block with feeds. That is how the next block dies.

**The rules**

- **25 minutes is the minimum viable block.** On a bad day, one block still counts.
- **90 minutes is the ceiling** for a single deep block. Beyond that, returns collapse.
- **Aim for 100 focused minutes a day** (the app's default target), or roughly 500 a week.
- **Protect the first two hours** of your available time. Do not spend them on email, news or “research”.
- **Track it.** The Focus page stores every completed session: minutes, task and intention. Review the week honestly.

**Weekly focus audit**

1. How many focused minutes did I actually get? Compare to the target.
2. What broke the blocks most often — other people, notifications, ambiguity, or fatigue?
3. Which task did I keep avoiding? That is usually the next block.
4. What will I remove from next week to protect two blocks?

Focus is a skill trained by reps, not a personality trait. The timer is a boundary, not a productivity hack.

### Use AI Well — the anti-vibecoding protocol

Everyone uses AI. The difference is whether AI makes you faster or replaces your judgment. Every module enforces four habits:

| Habit | What you do | What it prevents |
| --- | --- | --- |
| **Spec First** | Write a contract, schema, interface or dataflow diagram before prompting for code. | Generating a plausible blob you cannot evaluate. |
| **Trace & Explain** | Pick one critical path and trace it end-to-end in plain English. | Shipping code whose failure modes you cannot name. |
| **Break & Debug** | Inject one bug or edge case; diagnose it with a debugger, profiler, test or log. | Blind reprompting and “it works now” debugging. |
| **Prove It** | Close with a deterministic test, eval, FPS/latency benchmark or threat-model check. | Vibes masquerading as verification. |

The task sheets include a `Use AI Well` callout where there is task-specific guidance. The module gate asks you to prove all four, not just the last one.

**A good AI prompt in this course looks like:** “Here is the contract, the failing test, the relevant files and the constraint. Propose the smallest change. Explain the tradeoff. Do not edit anything until I confirm.” Then you read the diff, run the test and trace the path.

**A bad prompt looks like:** “Build me a production AI app with agents and vision.” That is not a task; it is a wish.

### The Side-Project Lab

You are encouraged to keep building personal, fun and home projects: an interactive CV app such as `Waink`, a local home-security monitor, a personal agent, a hardware toy. The course should feed that work, not compete with it.

- **Every module** has a `sideProjectBridge`: a concrete way to apply this week's skill to any active side project.
- **Every build week** (Weeks 6, 12, 18, 22–23) allows the **Default Starter Project** or **Bring Your Own Build** using the same acceptance criteria.
- **Anti-derailment rule:** the side project must still satisfy the current week's technical gate. If Week 15 is evals, your side project gets a real eval suite. If Week 11 is edge optimisation, it gets an ONNX/NCNN export and a measured benchmark.
- **One active side project at a time.** Park new ideas in Focus mode; do not fork your attention.

The Side-Project Lab is not permission to avoid the curriculum. It is how the curriculum becomes your work.

---

## 4. The 24-week map

| Arc | Weeks | Theme | Modules | The artifact that proves it |
| --- | --- | --- | --- | --- |
| **01 Command** | 1–6 | Own Python, build your own agent loop, wire MCP | M01–M06 | **Jarvis Core**: from-scratch agent harness + MCP toolkit |
| **02 Vision & Edge** | 7–12 | Teach machines to see — locally, fast, real time | M07–M12 | **Sightline / Waink Lab**: measured live vision app |
| **03 Production & AI-Leveraged Full-Stack** | 13–18 | Use AI to own web/backend, make AI reliable | M13–M18 | **Production AI App**: FastAPI + Postgres + React/TS + evals |
| **04 Tony Stark & AI Consulting** | 19–24 | Build flagship systems and advise businesses | M19–M24 | **Flagship + Consulting Kit + portfolio launch** |

**Project checkpoints**

- After M06 → **Jarvis Core** (`pr1`).
- After M12 → **Sightline / Waink Lab** (`pr2`).
- After M18 → **Production AI App** (`pr3`).
- After M23 → **Tony Stark Flagship** (`pr4`).
- After M24 → **Consulting Kit & Portfolio Upgrade** (`pr5`).

---

## 5. The four arcs

### Arc 01 — Command (weeks 1–6)

**Tagline:** *Own Python, build your own agent loop, wire MCP.*

**Promise:** Start shipping raw LLM tool loops in Week 1 while mastering Python internals, async, debugging, custom agent harnesses and MCP from the wire up.

| Week | Module | Focus |
| --- | --- | --- |
| 01 | AI-Native Workbench & First Raw Agent Loop | `uv`, `ruff`, `pytest`, debugger, Spec → Trace → Verify, first zero-framework tool loop |
| 02 | Python Deep Dive I: Data Model, Types & Contracts | Objects, protocols, iterators, context managers, `mypy`/`pyright`, Pydantic v2, package architecture |
| 03 | Python Deep Dive II: Async, Concurrency & Debugging | `asyncio`, tasks, cancellation, timeouts, semaphores, breakpoints, `cProfile`/`py-spy`, structured logs |
| 04 | Build Your Own Agent Harness & Tool Engine | Tool registry, JSON-schema generation, ReAct loop, retries, budgets, context compaction, trajectory logs |
| 05 | Model Context Protocol (MCP) From the Wire Up | JSON-RPC 2.0, `stdio` and Streamable HTTP, tools/resources/prompts, server + client in Python |
| 06 | Arc 1 Build Week: Ship Your Agent Harness | Harden the harness + MCP toolkit with tests, CI, `uv tool install`, failure drills and a 1-page architecture doc — or wire it into your side project |

**Gate:** A fresh machine can install your harness with one command. It calls tools through a documented loop with retries and budgets. Your MCP server and client pass a failure drill. A test suite and CI run on every push. You can trace one full tool call from prompt to result without notes.

**Pitfall:** spending two weeks perfecting dotfiles or choosing an agent framework. Build the raw loop first; frameworks come later, if at all.

### Arc 02 — Vision & Edge (weeks 7–12)

**Tagline:** *Teach machines to see — locally, fast, and in real time.*

**Promise:** Turn pixels and camera streams into real-time interactive vision apps — `Waink`-style gesture/face experiences, home/edge monitors, VLM cascades — running smoothly on local hardware.

| Week | Module | Focus |
| --- | --- | --- |
| 07 | Pixels, Video Streams & Classical CV (OpenCV) | Colour spaces, filtering, contours, geometry, camera loops, threading/frame dropping, real FPS and latency |
| 08 | PyTorch & Deep Vision Mechanics | Tensors, autograd, Datasets/DataLoaders, training loops, transfer learning, loss-curve debugging, memory profiling |
| 09 | Real-Time Detection, Tracking & Face/Gesture Pipelines | YOLO, MediaPipe landmarks/pose/gestures, tracking, mAP/IoU, low-latency event triggers |
| 10 | Vision-Language Models (VLMs) & Multimodal Cascades | CLIP/SigLIP2 search, structured VLM JSON, fast local detector → VLM only when needed |
| 11 | Edge Optimization, ONNX/NCNN & Local Hardware AI | PyTorch → ONNX/NCNN, FP16/INT8, p50/p95 FPS on CPU/old PC/Pi/Jetson, local inference server |
| 12 | Arc 2 Build Week: Ship Your Live Vision App | Ship and benchmark `Waink`, `SmartPotato` v2 or your own vision app with a measured FPS/latency budget and a failure gallery |

**Gate:** A live camera or video pipeline runs at a measured frame rate on named hardware. You can explain the latency budget and where frames are dropped. A detector, tracker or gesture path is evaluated with a real metric. The failure gallery shows at least five honest failure modes. The app has a README a stranger can run.

**Pitfall:** building a demo that only works on one image or in ideal lighting. The gate is a live stream with a benchmark, not a screenshot.

### Arc 03 — Production & AI-Leveraged Full-Stack (weeks 13–18)

**Tagline:** *Use AI to own web and backend, and make AI systems reliable.*

**Promise:** Use AI deliberately to ship strong FastAPI + Postgres + React/TS apps while mastering evals, retrieval, security/sandboxing and production observability.

| Week | Module | Focus |
| --- | --- | --- |
| 13 | AI-Leveraged Backend: FastAPI, Postgres & Query Plans | HTTP lifecycle, auth/sessions, schema design, migrations, indexes, `EXPLAIN ANALYZE`; you own contracts and data integrity |
| 14 | AI-Leveraged Web Dev: React, TypeScript & Streaming UIs | React state, data fetching, TS at API boundaries, SSE/WebSocket streaming for agent and vision apps |
| 15 | Eval-Driven AI Engineering | Golden datasets, deterministic checks, calibrated LLM-as-judge, trajectory evals, failure taxonomies, CI gates |
| 16 | Retrieval, Hybrid Search & Agent Memory | Chunking, BM25 + dense hybrid search, `pgvector` HNSW vs IVF, reranking, grounded citations, memory |
| 17 | Agent Security, Sandboxing & Production Ops | Prompt/indirect injection defence, least-privilege tools, container sandboxing, OpenTelemetry, budgets, Docker Compose |
| 18 | Arc 3 Build Week: Ship a Production AI Web App | Ship a live multi-user app with FastAPI + Postgres + React/TS, an automated eval suite, a threat model and observability |

**Gate:** A stranger can sign up and use the app. Auth and tenant isolation are enforced in the data layer. Postgres queries are justified with `EXPLAIN`. The eval suite runs in CI and catches a seeded regression. A STRIDE or prompt-injection threat model exists with mitigations. Logs, traces and a `/healthz` endpoint are live.

**Pitfall:** letting AI generate the whole stack and then discovering you cannot debug auth, a slow query or a streaming disconnect. You must own the invariants and audit the generated code.

### Arc 04 — Tony Stark & AI Consulting (weeks 19–24)

**Tagline:** *Build flagship systems and advise businesses with authority.*

**Promise:** Master multi-agent economics, ship a cross-domain flagship system, learn to scope and sell practical AI consulting, and launch your upgraded portfolio and credentials.

| Week | Module | Focus |
| --- | --- | --- |
| 19 | Multi-Agent Orchestration, Fine-Tuning & Model Economics | Single agent vs subagents vs deterministic workflows, model routing, local vs API unit economics, when LoRA/SFT beats prompting/RAG |
| 20 | AI Consulting I: Workflow Discovery, ROI & Architecture Memos | Audit a business workflow, know when *not* to use AI, estimate token/infra cost vs ROI, build-vs-buy, 2-page client memo |
| 21 | AI Consulting II: Scoping, Rapid Prototypes & Client Delivery | Time-boxed discovery prototypes, data privacy/governance, reliability SLAs, pricing, pitching to non-technical decision-makers |
| 22 | Flagship Capstone I: Spec, Architecture & Core Engine | 1-page RFC + threat model + eval plan; working vertical slice combining at least two pillars |
| 23 | Flagship Capstone II: Evals, Hardening & Public Launch | Full evals and latency benchmarks, fix top failures, deploy, 3-minute walkthrough, deep technical writeup |
| 24 | Portfolio, Certificates & Consulting Launchpad | Upgrade `olisemeka.dev` and LinkedIn, publish earned certificates, add two consulting case studies, lock the lab cadence |

**Gate:** The flagship combines at least two pillars and is deployed. It has an eval or benchmark report, a threat model, a failure analysis and a 3-minute demo. The consulting kit contains two real workflow audits with ROI models and architecture memos. The portfolio and LinkedIn show the work and the certificates.

**Pitfall:** collecting certificates instead of shipping, or writing consulting memos that are generic AI hype. A memo with no numbers and no workflow is not consulting.

---

## 6. Python-first mastery checklist

You are done with the Python spine when you can check these without looking anything up:

- [ ] Explain the Python data model: objects, types, identity, mutability, dunder methods and the attribute lookup path.
- [ ] Design with protocols, composition and context managers instead of inheritance sprawl.
- [ ] Write strict typed packages that pass `mypy --strict` or `pyright` with narrow, meaningful types.
- [ ] Validate at runtime boundaries with Pydantic v2 and keep validation out of the domain core.
- [ ] Use `asyncio` correctly: tasks, cancellation, timeouts, semaphores, `gather` vs `TaskGroup`, and CPU vs I/O boundaries.
- [ ] Package a CLI with `uv`, `pyproject.toml`, a `src/` layout and `uv tool install`.
- [ ] Write fast unit tests, deterministic integration tests and fixtures that do not leak state.
- [ ] Debug with a real breakpoint, not `print` archaeology; profile with `cProfile` or `py-spy`.
- [ ] Emit structured JSON logs with correlation IDs and useful context.
- [ ] Refactor a tangled script into modules with clean seams and no hidden global state.
- [ ] Read a stdlib implementation and explain why it makes the tradeoffs it does.

**Repo proof:** Jarvis Core (`pr1`) and your Week 2–3 drills.

---

## 7. Agents, MCP, context and evals checklist

- [ ] Build a raw LLM tool-calling loop with no framework and explain every message in the transcript.
- [ ] Generate JSON schemas from Python functions and validate tool arguments before execution.
- [ ] Add retries with backoff, step budgets, token budgets and a clear stop condition.
- [ ] Compact or summarise context without losing the task contract.
- [ ] Log full trajectories and replay a failed run from the log.
- [ ] Explain JSON-RPC 2.0 and implement an MCP server and client over `stdio`.
- [ ] Expose tools, resources and prompts through MCP, with permission boundaries.
- [ ] Build a golden dataset with edge cases and deterministic checks.
- [ ] Calibrate an LLM-as-judge against human labels; know when not to use one.
- [ ] Evaluate multi-step trajectories, not just final answers.
- [ ] Add an eval regression gate to CI and fail a seeded regression.
- [ ] Build hybrid retrieval (BM25 + dense), rerank results and cite sources.
- [ ] Design short-term vs long-term memory and explain what gets forgotten.
- [ ] Threat-model prompt injection, indirect injection and tool abuse; sandbox code/browser/computer-use agents.
- [ ] Instrument LLM calls with OpenTelemetry and track cost, latency and failure rate.
- [ ] Route cheap vs frontier models with a measured quality/cost tradeoff.

**Repo proof:** Jarvis Core (`pr1`), the eval suite in `pr3`, and the flagship (`pr4`).

---

## 8. Computer vision and edge checklist

- [ ] Capture and process a live camera stream without blocking the UI thread.
- [ ] Use colour spaces, filtering, contours and geometry to solve a real preprocessing problem.
- [ ] Measure FPS and p50/p95 latency, and explain where frames are dropped.
- [ ] Train or fine-tune a PyTorch vision model with a clean dataset and validation loop.
- [ ] Debug a loss curve: overfit, underfit, bad labels, bad augmentation, bad learning rate.
- [ ] Run YOLO detection and MediaPipe landmarks/pose/gestures on a live stream.
- [ ] Evaluate detection with mAP/IoU and a failure gallery, not just a demo.
- [ ] Use CLIP/SigLIP2 for visual search and a VLM for structured JSON extraction.
- [ ] Build a cascade: fast local detector first, expensive VLM only when needed.
- [ ] Export to ONNX or NCNN, quantise to FP16/INT8 and measure the accuracy/latency tradeoff.
- [ ] Benchmark on named hardware: CPU, old PC, Raspberry Pi or Jetson.
- [ ] Discuss privacy and data governance for camera data.
- [ ] Write a model card and a demo a stranger can run.

**Repo proof:** Sightline / Waink Lab (`pr2`) and the vision pillar of the flagship (`pr4`).

---

## 9. AI-leveraged full-stack and production checklist

You are not grinding weeks of CRUD and CSS. You are learning the invariants well enough to direct AI and audit the result.

- [ ] Explain the HTTP request lifecycle, cookies, sessions, CSRF and auth boundaries.
- [ ] Design a Postgres schema with constraints, foreign keys, migrations and justified indexes.
- [ ] Read `EXPLAIN ANALYZE` and fix a slow query with evidence.
- [ ] Use transactions correctly and explain isolation tradeoffs.
- [ ] Build a FastAPI service with typed request/response models and async DB access.
- [ ] Add structured errors, request IDs and health checks.
- [ ] Build a React/TS UI with clear state ownership and typed API boundaries.
- [ ] Stream tokens or frames over SSE/WebSocket and handle reconnects and partial failure.
- [ ] Write a Dockerfile and `docker compose` stack that comes up cleanly.
- [ ] Run lint, typecheck, tests, evals and build in CI.
- [ ] Deploy with TLS, logs, metrics, traces and an error tracker.
- [ ] Complete a rollback and restore drill.
- [ ] Write a STRIDE threat model and a prompt-injection threat model with mitigations.
- [ ] Sandbox untrusted tool execution and apply least privilege.
- [ ] Measure cost and latency per request and set budgets.

**Repo proof:** Production AI App (`pr3`) and the full-stack pillar of the flagship (`pr4`).

---

## 10. The five signature projects

Every project supports **Default Spec OR Bring-Your-Own-Side-Project** as long as the acceptance criteria are met.

| # | Project | After | Stack | Proof |
| --- | --- | --- | --- | --- |
| 1 | **Jarvis Core** | M06 | Python · Agent Loop · MCP | Installable harness + MCP toolkit, tests, CI, architecture doc |
| 2 | **Sightline / Waink Lab** | M12 | CV · PyTorch · ONNX · Local | Live vision app with measured FPS, latency budget, failure gallery |
| 3 | **Production AI App** | M18 | FastAPI · Postgres · React/TS · Evals | Live multi-user app, `EXPLAIN`-verified schema, eval suite, threat model, traces |
| 4 | **Tony Stark Flagship** | M23 | Agents · Vision/Hardware · Full-Stack | Cross-domain system with benchmarks, evals, demo and writeup |
| 5 | **Consulting Kit & Portfolio Upgrade** | M24 | Consulting · Strategy · Credentials | Two business AI blueprints + upgraded site/LinkedIn with certificates |

### pr1 — Jarvis Core

From-scratch Python agent harness + custom MCP server/client, installable via `uv tool install`, with structured logs, retries, budgets and tests.

**Default:** build the harness and a small MCP toolkit. **BYOB:** wire the same loop and MCP tools into your own side project, with the same tests and failure drills.

### pr2 — Sightline / Waink Lab

Real-time local computer vision app (e.g. `Waink` gesture/face app or a local home-AI monitor) with measured FPS, a latency budget, a VLM cascade or ONNX export, and a failure gallery.

**Default:** ship a gesture/face or object-monitor starter. **BYOB:** optimise and benchmark your own live vision project; the gate is the measurement, not the idea.

### pr3 — Production AI App

Live multi-user AI web app scaffolded with AI-leveraged full-stack discipline, backed by Postgres (`EXPLAIN`-verified), an automated eval suite, a STRIDE/prompt-injection threat model, and OpenTelemetry logs.

**Default:** a small agent-backed product with auth and streaming. **BYOB:** put your own AI feature behind the same production gate.

### pr4 — Tony Stark Flagship

One cross-domain flagship system combining at least two pillars (e.g. Vision + Agent Harness + Local Hardware, or Full-Stack AI + MCP + Evals), deployed with benchmarks, evals and a 3-minute demo.

**Default:** a cross-domain starter brief. **BYOB:** your most ambitious existing side project, hardened to the same evidence standard.

### pr5 — Consulting Kit & Portfolio Upgrade

Two real-world Business AI Consulting Blueprints (workflow audit, architecture memo, ROI model, prototype) + an upgraded `olisemeka.dev` and LinkedIn showcasing all earned free certificates.

**Default:** two scoped discovery engagements. **BYOB:** use a real business or community workflow you already have access to, with permission and privacy respected.

---

## 11. Free Certificates Track

All certificates are free to earn and share on LinkedIn and `olisemeka.dev`. They are woven into the week where you already build the matching skill.

| ID | Certificate | Issuer | Target | What it proves |
| --- | --- | --- | --- | --- |
| `c01` | Claude Code 101 / Agentic Coding | Anthropic Academy | W01 | AI-native terminal/coding-agent workflow discipline |
| `c02` | Building with the Claude API | Anthropic Academy | W04 | API fundamentals, structured outputs, tool use, agentic workflows |
| `c03` | Introduction to Model Context Protocol (MCP) | Anthropic Academy | W05 | Building MCP servers and clients in Python |
| `c04` | Intro to Deep Learning & Computer Vision | Kaggle Learn | W08 | Practical CNNs, transfer learning, augmentation |
| `c05` | Computer Vision Course | Hugging Face | W10 | ViTs, detection, segmentation, multimodal VLMs |
| `c06` | AI Agents Course | Hugging Face | W15 | Agent loops, tool use, evaluation, GAIA benchmark |
| `c07` | Model Context Protocol (MCP) Course | Hugging Face + Anthropic | W17 | Production MCP client-server architecture |
| `c08` | LLM Course | Hugging Face | W19 | Transformers, SFT/LoRA, alignment, deployment |
| `c09` | Scientific Computing with Python *(optional)* | freeCodeCamp | W06 | Verified 5-project Python engineering credential |
| `c10` | Relational Database *(optional)* | freeCodeCamp | W13 | Verified PostgreSQL, Bash and Git hands-on credential |

**Rules**

- The certificate is a side effect of the build, not a replacement for it.
- Tick **Earned** in the app only after the issuer confirms it.
- Paste the public credential URL into **Skills → Free Certificates** so it is ready for LinkedIn and your site.
- If a course changes its syllabus or stops issuing certificates, note it and move on. The build still counts.

---

## 12. Assessment and gates

### Weekly review (15 minutes)

1. What shipped? Link the commit, demo or report.
2. What broke, and what did you learn from debugging it?
3. Which task did you avoid, and why?
4. What is the one thing next week that would make the week a success?
5. Is there proof in the tracker, or only a checked box?

### Module gate

The module gate is the real test. Use the **Module Gate Sign-Off** in the roadmap card only when:

- every task is checked with evidence,
- the deliverable exists and is linked,
- the gate statement is true without notes,
- the `Use AI Well` habits are visible in the work (spec, trace, deliberate break, proof).

Write a short gate note with the evidence link or the remaining weakness. A signed gate with no note is a claim, not proof.

### Arc gate

At the end of each arc, the build week is the exam. The arc gate is the project's acceptance criteria plus a short written architecture/retrospective:

- What is the system, in one diagram?
- What are the three hardest tradeoffs?
- What did you measure?
- What would you do differently with another week?
- What is the next failure you expect in production?

### Capstone rubric (1–5 each)

| Dimension | 1 | 3 | 5 |
| --- | --- | --- | --- |
| Correctness | Happy path only | Handles common edges | Failure modes designed and tested |
| Clarity | Hard to follow | Readable | Obvious seams; a stranger can extend it |
| Verification | Manual demo | Some tests/evals | CI gates + measured benchmarks |
| Security | Trusts inputs/tools | Basic validation | Threat model + sandbox + least privilege |
| Operations | Local only | Deployed with logs | Traces, budgets, rollback drill |
| Judgment | Copies a tutorial | Makes defensible choices | Explains tradeoffs and business impact |
| Leverage | Hand-writes everything | Uses AI for boilerplate | Directs agents with specs and audits the result |

A 4 average is a strong portfolio project. A 5 in every row is a career milestone, not a week.

---

## 13. Portfolio, LinkedIn and job readiness

The course is designed to produce **evidence a hiring manager or client can inspect**:

- **Jarvis Core** — proof you can build the agent layer, not just call an API.
- **Sightline / Waink Lab** — proof you can ship real-time vision on real hardware.
- **Production AI App** — proof you can operate a multi-user AI system with evals and security.
- **Tony Stark Flagship** — proof you can combine pillars and finish.
- **Consulting Kit** — proof you can talk to a business, scope a workflow and estimate ROI.
- **Ten free certificates** — proof of initiative and structured learning.

For each of the top three projects, write a case study with: problem, constraints, architecture, what you measured, what failed, what you changed, and the business/user impact. Record a 3-minute demo. Put the demo and case study above the code link.

Update `olisemeka.dev` and LinkedIn at Week 24, but do not wait until then to publish. A public commit history and a short weekly note compound.

---

## 14. Failure modes and recovery

| Failure mode | Symptom | Recovery |
| --- | --- | --- |
| **Tutorial drift** | Watching more than building | Close the video; write the next task's first step and do it for 25 minutes. |
| **Side-project derailment** | The side project has no gate evidence | Apply the current module's gate to it or return to the default brief. |
| **Certificate collecting** | Many certificates, no shipped artifact | Pause new courses; finish the build week and the gate first. |
| **Eval theatre** | A judge that always passes | Calibrate against human labels; add deterministic checks and a seeded failure. |
| **Vision demo trap** | One good screenshot, no benchmark | Measure live FPS/latency on named hardware; build the failure gallery. |
| **Consulting theatre** | Generic AI hype memo | Add a real workflow, numbers, cost model and a "do not build" option. |
| **Tool churn** | Constantly switching frameworks | Freeze the stack for the arc; ship with what you have. |
| **AI dependency** | You cannot explain the diff | Close the assistant; trace the path and rewrite one critical piece by hand. |
| **Burnout** | Sleep loss, cynicism, skipped reviews | Cut to the minimum viable day for one week; protect sleep; ship something small. |
| **Restartitis** | Resetting the plan every month | Return to the next incomplete task. The plan is a sequence, not a mood. |

---

## 15. The first 7 days

| Day | Do this |
| --- | --- |
| **1** | Open the app. Install `uv`, `ruff` and `pytest`. Complete M01.T1 and record proof. |
| **2** | Write a five-line spec for the first raw tool loop. Do not prompt for code yet. |
| **3** | Build the smallest tool loop: one tool, one message, one result. Commit it. |
| **4** | Add a failing test, then make it pass. Trace the full call path in plain English. |
| **5** | Break the loop on purpose: bad JSON, missing field, timeout. Debug it with logs. |
| **6** | Open the `c01` certificate course and block time for it. Review the week's diffs. |
| **7** | Rest, then write the weekly review and one public note. Plan Week 2. |

If you finish Day 1 and stop, that is still a start. Do not spend the week designing a perfect Notion dashboard.

---

## 16. Using the tracker

The app is dependency-free, works from `file://`, and persists to SQLite when you run `./app.py` or to `localStorage` otherwise.

| View | Use it for |
| --- | --- |
| **Overview** | Completion, current focus, streak, heatmap, next five tasks, arc and skill progress. |
| **Today** | The one thing, habits, timer and a three-line log. |
| **Focus** | One task, 25/50-minute timer, intention and distraction park. |
| **Roadmap** | Modules, side-project bridge, certificate badge, tasks, proof, deliverable, gate sign-off and field notes. |
| **Projects** | Five projects, acceptance criteria, BYOB note, status and repo/demo link. |
| **Skills** | Progress from tagged modules, optional confidence dots and the Free Certificates checklist. |
| **Notes** | Learning log, weekly review, debug log and decision records. |
| **Library** | Curated free-first sources, with a **Free only** filter. |
| **Settings** | Start date, hours, focus target, storage, JSON export/import, `.db` download, reset. |

### State maps

The tracker stores three proof-related maps alongside tasks and notes:

- `evidence` — `"m01.t1" -> "https://github.com/you/repo/commit/…"` or a short note.
- `gates` — `"m01" -> { passed: true, note: "…", at: "…" }`.
- `certs` — `"c01" -> { earned: true, url: "https://…", at: "…" }`.

These are saved with the rest of your progress and survive JSON import/export. Existing saved states are migrated safely: missing maps default to `{}`.

### Curriculum data

The curriculum is data, not markup:

- `data/meta.js` — meta, four arcs, six skills, habits, five projects, ten certificates, ongoing habits, resources.
- `data/modules-1.js` … `data/modules-4.js` — 24 modules, six per arc.
- `data/steps-1.js` … `data/steps-4.js` — concise step lists and evidence.
- `data/briefs-1.js` … `data/briefs-4.js` — rich briefs with `do`, `detail`, `check`, `read`, `min`, `evidence`, `aiTip`, `pitfalls` and `terms`.

Regenerate the Markdown index after editing:

```bash
node tools/build-curriculum.cjs
```

Keep `id` values stable after you start — task completion keys are `moduleId.taskId`.

---

## The one paragraph to remember

You are building the judgment to direct AI, the depth to audit it, and the taste to know what is worth building. Python is the substrate. Agents and MCP are the leverage. Vision is the integration test. Production is where trust is earned. Consulting is where the work meets the world. Ship one honest thing every week, prove it, and let the portfolio compound.
