# Curriculum Index

> Generated from the tracker data. New here? Read [COURSE.md](COURSE.md) first. This is the map; `PLAN.md` is the reasoning and the website is the instrument.

**24 weeks · 24 modules · 132 tasks · ~461 task-hours · 5 projects · 4 arcs · 10 free certificates**

| Arc | Weeks | Theme | Modules |
| --- | --- | --- | --- |
| **01 Command** | 1–6 | Own Python, build your own agent loop, wire MCP. | M01–M06 |
| **02 Vision & Edge** | 7–12 | Teach machines to see — locally, fast, and in real time. | M07–M12 |
| **03 Production & AI-Leveraged Full-Stack** | 13–18 | Use AI to own web & backend, and make AI systems reliable. | M13–M18 |
| **04 Tony Stark & AI Consulting** | 19–24 | Build flagship systems and advise businesses with authority. | M19–M24 |

Each module lists its focus, side-project bridge, certificate, deliverable, task count and estimated task hours. The website adds tasks, gates, proof links, sign-offs and notes.

## 01 · Command — Weeks 1–6

Start shipping raw LLM tool loops in Week 1 while mastering Python internals, async, debugging, custom agent harnesses, and MCP from the wire up.

| Week | Module | Focus | Deliverable | Cert | Tasks | Est. |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | [AI-Native Workbench & First Raw Agent Loop](#m01) | Modern Python tooling (uv, ruff, pytest, debugger), the Spec → Trace → Verify workflow, and a raw LLM tool-calling loop with zero frameworks. | agent-lab/ repo: pinned toolchain, one-page spec, raw tool-calling loop, trace log and a reproducible README demo. | c01 | 5 | 19h |
| 02 | [Python Deep Dive I: Data Model, Types & Contracts](#m02) | Objects, protocols, iterators, context managers, strict typing (mypy/pyright), Pydantic v2 runtime boundaries and clean package architecture. | A typed package with strict mypy, protocol-based seams, Pydantic boundaries, tests and a one-page contract review. | — | 5 | 20h |
| 03 | [Python Deep Dive II: Async, Concurrency & Debugging](#m03) | asyncio event loops, tasks, cancellation, timeouts, semaphores, CPU versus I/O bound work, real breakpoint debugging, profiling and structured JSON logs. | An async fan-out service with bounded concurrency plus a profiler-backed incident write-up. | — | 5 | 20h |
| 04 | [Build Your Own Agent Harness & Tool Engine](#m04) | Tool registry and JSON-schema generation, multi-step ReAct/tool loop, retries/backoff, token and step budgets, context compaction and trajectory logging. | A reusable Python harness with a typed tool registry, bounded loop, compaction, JSONL traces and a ten-task eval. | c02 | 5 | 20h |
| 05 | [Model Context Protocol (MCP) From the Wire Up](#m05) | JSON-RPC 2.0, stdio and Streamable HTTP transports, tools/resources/prompts, and building both an MCP server and client in Python. | A Python MCP server and client (stdio plus Streamable HTTP) wired into the harness, with an annotated JSON-RPC trace. | c03 | 5 | 20h |
| 06 | [Arc 1 Build Week: Ship Your Agent Harness](#m06) | Harden your custom Python agent harness and MCP toolkit with tests, CI, uv tool install, failure drills, a one-page architecture doc and a real side-project use. | Jarvis Core v1: an installable harness plus MCP toolkit, CI, failure drills, architecture doc, demo and one real use. | c09 | 5 | 21h |

## 02 · Vision & Edge — Weeks 7–12

Turn pixels and camera streams into real-time interactive vision apps (Waink-style gesture/face, home/edge monitors, VLM cascades) running smoothly on local hardware.

| Week | Module | Focus | Deliverable | Cert | Tasks | Est. |
| --- | --- | --- | --- | --- | --- | --- |
| 07 | [Pixels, Video Streams & Classical CV (OpenCV)](#m07) | Color spaces, filtering, contours, geometry, real-time camera/video loops, frame dropping and threading, plus measuring real FPS and latency. | A real-time OpenCV app with an instrumented pipeline, threaded capture and a measured benchmark report. | — | 5 | 20h |
| 08 | [PyTorch & Deep Vision Mechanics](#m08) | Tensors, autograd, Datasets/DataLoaders, training and validation loops, transfer learning, debugging loss curves and memory profiling. | A reproducible transfer-learning project with an honest split, debugging notebook and model card. | c04 | 5 | 20h |
| 09 | [Real-Time Detection, Tracking & Face/Gesture Pipelines](#m09) | YOLO detection, MediaPipe landmarks/pose/gestures, object tracking, mAP/IoU evaluation and low-latency event triggers for interactive apps. | A real-time detection/landmark app with tracking, a debounced trigger, a latency budget and an evaluation report. | — | 5 | 20h |
| 10 | [Vision-Language Models (VLMs) & Multimodal Cascades](#m10) | CLIP/SigLIP2 visual search, VLM structured JSON extraction, and hybrid cascades where a fast local detector triggers the VLM only when needed. | A visual search or cascade demo with schema-valid VLM output, a trigger policy and an A/B cost/latency table. | c05 | 5 | 20h |
| 11 | [Edge Optimization, ONNX/NCNN & Local Hardware AI](#m11) | PyTorch to ONNX/NCNN export, FP16/INT8 quantization, benchmarking p50/p95 FPS on CPU/old PC/Pi/Jetson and local inference servers. | An ONNX/quantized local inference service plus a two-device benchmark table and hardware memo. | — | 5 | 20h |
| 12 | [Arc 2 Build Week: Ship Your Live Vision App](#m12) | Ship and benchmark a real-time local vision app (Waink, SmartPotato v2 or any vision side project) with a measured FPS/latency budget and a failure gallery. | Sightline/Waink Lab: a polished local vision app, benchmark table, failure gallery, demo video and runnable README. | — | 5 | 21h |

## 03 · Production & AI-Leveraged Full-Stack — Weeks 13–18

Use AI deliberately to ship strong FastAPI + Postgres + React/TS apps while mastering evals, retrieval, security/sandboxing, and production observability.

| Week | Module | Focus | Deliverable | Cert | Tasks | Est. |
| --- | --- | --- | --- | --- | --- | --- |
| 13 | [AI-Leveraged Backend: FastAPI, Postgres & Query Plans](#m13) | Own the contract, the data model and the query plan — then let AI scaffold the CRUD. | A containerised FastAPI + Postgres service that passes its contract tests, with migration history, benchmarked query plans and an audit report. | c10 | 6 | 18h |
| 14 | [AI-Leveraged Web Dev: React, TypeScript & Streaming UIs](#m14) | Model UI state and API contracts precisely, then direct AI to build the screens — and audit what it ships. | A React/TS streaming UI backed by FastAPI SSE, with a typed event contract, state tests and a performance/accessibility audit. | — | 6 | 18h |
| 15 | [Eval-Driven AI Engineering](#m15) | Turn quality into a number you can regression-test in CI. | A versioned golden set, deterministic checks, a calibrated judge, trajectory evals and a CI regression gate. | c06 | 6 | 19h |
| 16 | [Retrieval, Hybrid Search & Agent Memory](#m16) | Retrieval quality is the ceiling on answer quality; measure it before blaming the model. | A Postgres + pgvector retrieval service with hybrid search, a retrieval eval, grounded citations and inspectable agent memory. | — | 6 | 18h |
| 17 | [Agent Security, Sandboxing & Production Ops](#m17) | Assume the model will be fooled; design so that being fooled is survivable. | A hardened agent deployment with a threat model, red-team report, sandboxed tools, OTel traces and a Docker Compose runbook. | c07 | 6 | 18h |
| 18 | [Arc 3 Build Week: Ship a Production AI Web App](#m18) | One real user, one AI flow, one deploy — with evals, security and observability attached. | A live multi-user AI web app with FastAPI, Postgres, React/TS, an eval suite, a threat model, OTel traces and a 3-minute demo. | — | 6 | 19h |

## 04 · Tony Stark & AI Consulting — Weeks 19–24

Master multi-agent economics, ship a cross-domain flagship system, learn how to scope & sell practical AI consulting, and launch your upgraded portfolio + credentials.

| Week | Module | Focus | Deliverable | Cert | Tasks | Est. |
| --- | --- | --- | --- | --- | --- | --- |
| 19 | [Multi-Agent Orchestration, Fine-Tuning & Model Economics](#m19) | Choose the simplest architecture that passes the eval, then make it cheap enough to run. | An orchestrated multi-agent system, a model-routing matrix and a fine-tuning decision memo, all compared to a single-agent baseline. | c08 | 6 | 19h |
| 20 | [AI Consulting I: Workflow Discovery, ROI & Architecture Memos](#m20) | Find the real bottleneck, quantify it honestly, and write the memo a decision-maker will actually read. | A current-state map, a three-scenario ROI model and a two-page client architecture memo for a real workflow. | — | 6 | 19h |
| 21 | [AI Consulting II: Scoping, Rapid Prototypes & Client Delivery](#m21) | Turn a promising conversation into a bounded, priced, privacy-safe engagement that ships. | A complete client pack: SOW, discovery prototype, privacy assessment, SLA, pitch deck and handover runbook. | — | 6 | 18h |
| 22 | [Flagship Capstone I: Spec, Architecture & Core Engine](#m22) | Combine two pillars into one system whose hardest path works end to end. | A flagship repo with an RFC, architecture skeleton, working core slice, eval harness and measured latency/cost baseline. | — | 6 | 19h |
| 23 | [Flagship Capstone II: Evals, Hardening & Public Launch](#m23) | Turn a working system into a defensible one, then show it to the world. | A deployed flagship with a benchmark report, hardened security posture, rollback evidence, demo video and published technical breakdown. | — | 6 | 19h |
| 24 | [Portfolio, Certificates & Consulting Launchpad](#m24) | Make the proof legible: one positioning, three case studies, all credentials, one offer. | An upgraded olisemeka.dev, a verified certificate wall, two published consulting case studies, a productised offer and a 90-day operating cadence. | — | 6 | 19h |

## Projects

| # | Project | After | Stack | Proof |
| --- | --- | --- | --- | --- |
| 1 | Jarvis Core | W06 | Python · Agent Loop · MCP | A clean-machine install, a trace viewer, failure drills in CI, and a 3-minute demo of a real multi-step task. |
| 2 | Sightline / Waink Lab | W12 | CV · PyTorch · ONNX · Local | A live demo, p50/p95 FPS and latency table, a failure gallery, and a model/runtime card. |
| 3 | Production AI App | W18 | FastAPI · Postgres · React/TS · Evals | A live URL, a public repo, EXPLAIN-verified queries, an eval dashboard, a threat model and OpenTelemetry traces. |
| 4 | Tony Stark Flagship | W23 | Agents · Vision/Hardware · Full-Stack | A live system or reproducible local build, architecture RFC, eval and latency report, and a 3-minute walkthrough. |
| 5 | Consulting Kit & Portfolio Upgrade | W24 | Consulting · Strategy · Credentials | Two client-ready blueprints, a portfolio with case studies, and published certificate credential URLs. |

Every project is **Default Spec OR Bring-Your-Own-Build**: apply the same acceptance criteria to your own live side project.

- **Jarvis Core BYOB:** Point the harness at your own side project: expose one of its real actions as a typed tool or MCP server, and use that as the demo workload.
- **Sightline / Waink Lab BYOB:** Use your own live vision side project if it has a camera loop: the gate is the same measured latency budget, failure gallery and one polished interaction.
- **Production AI App BYOB:** Ship your own side-project web app if it has real users or a real workflow: apply the same schema, eval, threat-model and observability gates.
- **Tony Stark Flagship BYOB:** Your side project can become the flagship if it combines two pillars and meets the RFC, eval, benchmark, security and demo gates.
- **Consulting Kit & Portfolio Upgrade BYOB:** Use a real business you can access — a family business, employer, church, clinic or local shop — instead of a hypothetical client.

## Free Certificates

All certificates are free to earn and share on LinkedIn and `olisemeka.dev`. They are woven into the week where the matching skill is built.

| ID | Certificate | Issuer | Target | What it proves | Link |
| --- | --- | --- | --- | --- | --- |
| `c01` | **Claude Code 101 / Agentic Coding** | Anthropic Academy | W01 | Finish the course inside Week 1 and paste the credential URL into the tracker; it proves terminal-agent workflow discipline. | [Course](https://anthropic.skilljar.com/) |
| `c02` | **Building with the Claude API** | Anthropic Academy | W04 | Pair the course with your own harness: structured outputs, tool use and one eval you actually run. | [Course](https://anthropic.skilljar.com/) |
| `c03` | **Introduction to Model Context Protocol (MCP)** | Anthropic Academy | W05 | Complete it after you have a working stdio server and client, so every lesson maps to code you wrote. | [Course](https://anthropic.skilljar.com/) |
| `c04` | **Intro to Deep Learning & Computer Vision** | Kaggle Learn | W08 | Free Kaggle micro-course; finish the notebooks and connect one result to your transfer-learning run. | [Course](https://www.kaggle.com/learn/computer-vision) |
| `c05` | **Computer Vision Course** | Hugging Face | W10 | Modern CV: ViTs, detection, segmentation and multimodal VLMs. Complete the units that match your cascade. | [Course](https://huggingface.co/learn/computer-vision-course) |
| `c06` | **AI Agents Course** | Hugging Face | W15 | Agents, tools and evaluation. Finish the final unit and record your eval score as proof. | [Course](https://huggingface.co/learn/agents-course) |
| `c07` | **Model Context Protocol (MCP) Course** | Hugging Face + Anthropic | W17 | Production MCP architecture; pair it with the server you hardened in Arc 1 and the permissions work in Week 17. | [Course](https://huggingface.co/learn/mcp-course) |
| `c08` | **LLM Course** | Hugging Face | W19 | Transformers, fine-tuning and deployment. Complete the chapters that inform your model-routing decision. | [Course](https://huggingface.co/learn/llm-course) |
| `c09` | **Scientific Computing with Python** | freeCodeCamp | W06 (optional) | Optional bonus credential: five verified Python projects. Skip it if the Week 6 build already proves the skill. | [Course](https://www.freecodecamp.org/learn/scientific-computing-with-python/) |
| `c10` | **Relational Database** | freeCodeCamp | W13 (optional) | Optional bonus credential: verified PostgreSQL, Bash and Git. Useful if you want a formal database badge. | [Course](https://www.freecodecamp.org/learn/relational-database/) |

## Module detail

<a id="m01"></a>
### W01 · AI-Native Workbench & First Raw Agent Loop

**Focus:** Modern Python tooling (uv, ruff, pytest, debugger), the Spec → Trace → Verify workflow, and a raw LLM tool-calling loop with zero frameworks.

**Why:** The fastest way to stop fearing agents is to build the smallest one yourself. This week sets the toolchain and the discipline the next 23 weeks depend on.

**Side-project bridge:** Give your active side project one read-only action (search notes, list files, fetch a status) and expose it as the first tool your raw loop can call.

**Certificate:** [Claude Code 101 / Agentic Coding](https://anthropic.skilljar.com/)

**Mental model**

An LLM is a stateless next-token predictor. It does not remember your last call and it cannot run code; it receives a list of messages and returns the next message. Tool use is a text protocol on top of that: you send a schema describing functions, the model may reply with a structured tool call naming a function and JSON arguments, your code executes it, appends the result as a tool message, and calls the model again. The loop ends when the model returns a normal final message or a stop reason other than tool use.

The transcript is the program state. Roles and order matter: system instructions, user request, assistant tool-call message, tool result, then the next assistant turn. If you omit the assistant tool-call message or mislabel the result, the next request is malformed. The tool schema is also a prompt: names, descriptions, required fields and enums shape what the model thinks it may do. A huge tool result can crowd out the original task, which is why traces and compaction matter later.

The Spec → Trace → Verify habit makes this debuggable. Write the acceptance checks before you prompt, record every request and response with timing, and verify with a deterministic test rather than whether the final answer sounded good. AI can write the code, but you must be able to replay the message flow and explain why each call happened.

**Study path**

1. [Claude Code 101 — Anthropic Academy](https://anthropic.skilljar.com/claude-code-101) — Shows the disciplined terminal-agent loop: plan, edit, run, inspect and review.
2. [Tool use with Claude — Claude Platform Docs](https://docs.anthropic.com/en/docs/build-with-claude/tool-use) — Gives the exact request shape for tools, tool_choice, tool_use blocks and stop_reason.
3. [Working on projects — uv docs](https://docs.astral.sh/uv/guides/projects/) — Sets up the pinned Python project that every drill and build this week uses.

**Solo Python rep:** Set a 25-minute timer and, with no AI autocomplete, write `loop_demo.py`: a fake `model(messages)` that returns either a tool call for `get_time` or a final answer, a `run()` loop capped at 4 steps, and a JSONL trace. Run it on a prompt that needs two tool calls, then delete the assistant tool-call message and observe the failure. Restore it and explain the difference in three lines.

**Tasks** (~19h)

- [ ] **Install and pin the AI-native toolchain** — setup, 150m. uv, Python 3.12, ruff, pytest, git, jq, an LLM API key and a tools.md manifest with exact versions.
- [ ] **Claude Code 101 and the Spec → Trace → Verify protocol** — cert, 180m. Complete c01, then write a one-page spec for a tiny tool-using CLI before prompting any code.
- [ ] **Call an LLM and execute one tool from raw JSON** — build, 300m. No framework: one HTTP request with a tool schema, parse tool_calls, run a local function, send the result back, print the final answer.
- [ ] **Break the loop on purpose and trace it** — drill, 240m. Inject a malformed tool argument, a timeout and a wrong tool name. Add a readable trace of every message and fix each failure.
- [ ] **Bootstrap the workbench and record the demo** — build, 240m. A fresh-shell script that checks tools, runs tests and reproduces the loop; README plus a 60-second terminal recording.

**Deliverable:** agent-lab/ repo: pinned toolchain, one-page spec, raw tool-calling loop, trace log and a reproducible README demo.

**Gate:** From a fresh terminal, one command runs the agent loop and its tests; you can explain each request/response and name two failure modes you handled.

**Reading:** [Anthropic Academy — Claude Code 101](https://anthropic.skilljar.com/) · [uv documentation](https://docs.astral.sh/uv/) · [Python Tutorial](https://docs.python.org/3/tutorial/) · [Anthropic — Tool use](https://docs.anthropic.com/en/docs/build-with-claude/tool-use) · [MIT Missing Semester](https://missing.csail.mit.edu/)

---

<a id="m02"></a>
### W02 · Python Deep Dive I: Data Model, Types & Contracts

**Focus:** Objects, protocols, iterators, context managers, strict typing (mypy/pyright), Pydantic v2 runtime boundaries and clean package architecture.

**Why:** Frameworks hide Python. When an agent misbehaves, the bug is often a plain object contract: a mutable default, a silent coercion or a half-typed boundary.

**Side-project bridge:** Type your side project's core domain object and add one Pydantic boundary where JSON, files or HTTP enter the system.

**Mental model**

Python syntax is mostly a thin layer over protocol methods. `len(x)` calls `type(x).__len__`, a `for` loop calls `iter()` and then `next()` until `StopIteration`, `with` calls `__enter__` and `__exit__`, and `x == y` calls `type(x).__eq__`. The runtime looks these special methods up on the class, not the instance, which is why assigning `obj.__len__` after creation does not change `len(obj)`. The data model is the contract the interpreter uses, so implementing it deliberately makes your objects feel native.

Static types are checked before the program runs and are erased at runtime. mypy and pyright reason about annotations, overloads and protocols, but they cannot know whether the JSON on the wire has the right shape. Pydantic sits at the boundary: it parses untrusted input, applies constraints and returns a typed model. The useful architecture is parse once at the edge, then pass domain objects inward; validating in every layer is both slow and confusing.

Context managers make cleanup deterministic by running `__exit__` on success and failure. A dataclass is a data container; a Pydantic model is a validator. Tests are the other half of the contract: they pin behavior the type checker cannot express.

**Study path**

1. [The Python Data Model — Python 3 Reference](https://docs.python.org/3/reference/datamodel.html) — The source of truth for dunders, iteration, context managers and attribute lookup.
2. [The mypy command line — mypy docs](https://mypy.readthedocs.io/en/stable/command_line.html) — Explains strict mode and the flags that turn type checking into a real gate.
3. [Validators — Pydantic v2 docs](https://docs.pydantic.dev/latest/concepts/validators/) — Shows how to validate and coerce external data once, at the boundary.

**Solo Python rep:** 25 minutes, no AI: implement `Playlist` with `__len__`, `__getitem__` (slices and negative indexes), `__iter__`, `__contains__`, `__eq__` and `__repr__`. Write four asserts covering `list(pl)`, `pl[1:]`, `3 in pl` and equality. Then write a `transaction` context manager around a dict that restores the old value when the body raises. Use only the standard library.

**Tasks** (~20h)

- [ ] **Data model, protocols and iteration** — study, 240m. Fluent Python chapters 1–3 plus a custom collection implementing len, getitem, iter, eq, repr and contains.
- [ ] **Context managers and resource safety** — drill, 240m. Class-based and contextlib guards for files, database transactions and temporary model/config state; test the failure path.
- [ ] **Strict typing and runtime contracts** — study, 240m. mypy and pyright strict, generics, Protocols, TypedDict versus dataclass, and Pydantic v2 parse-don't-validate boundaries.
- [ ] **Refactor a 400-line script into a typed package** — build, 300m. No behavior change: package layout, domain dataclasses, adapters, tests and strict typing.
- [ ] **Contract review and failure memo** — write, 180m. Review the package for mutable defaults, coercion holes and primitive obsession; write a one-page memo with fixes.

**Deliverable:** A typed package with strict mypy, protocol-based seams, Pydantic boundaries, tests and a one-page contract review.

**Gate:** mypy --strict and pytest pass from a clean environment, and you can point to one bug the type checker or Pydantic caught before runtime.

**Reading:** [Python Data Model](https://docs.python.org/3/reference/datamodel.html) · [mypy documentation](https://mypy.readthedocs.io/en/stable/) · [Pydantic v2](https://docs.pydantic.dev/latest/) · [Python typing specification](https://typing.readthedocs.io/en/latest/)

---

<a id="m03"></a>
### W03 · Python Deep Dive II: Async, Concurrency & Debugging

**Focus:** asyncio event loops, tasks, cancellation, timeouts, semaphores, CPU versus I/O bound work, real breakpoint debugging, profiling and structured JSON logs.

**Why:** Agents fan out network calls and vision loops must never block. This week makes concurrency predictable and debugging evidence-based.

**Side-project bridge:** Find the slowest network or file operation in your side project, make it async and measure p50/p95 before and after.

**Mental model**

asyncio is a single-threaded scheduler. Coroutines are functions that can pause at `await`; the event loop runs whichever task is ready, then resumes a task when its I/O completes. There is no preemption. If one task calls `time.sleep`, a blocking database driver or a CPU-heavy loop, every other task waits. `create_task` schedules work, `gather` waits for several tasks, and cancellation is a `CancelledError` delivered at the next await point, which is why cleanup belongs in `finally`.

The GIL means threads do not give you parallel Python CPU work, but they can overlap I/O because a waiting thread releases the GIL. Process pools bypass the GIL at the cost of serialization. Concurrency is a budget, not a free speedup: a semaphore caps in-flight work, a per-call timeout protects one dependency, and a global deadline protects the user. Unbounded `gather` is how you accidentally load-test someone else's API.

Debugging follows evidence. `faulthandler` dumps every stack when a process hangs, `py-spy` samples a running process without changing it, and `cProfile` separates cumulative time from self time. Structured logs with a request id let you reconstruct how concurrent tasks interleaved.

**Study path**

1. [Coroutines and Tasks — Python asyncio docs](https://docs.python.org/3/library/asyncio-task.html) — Defines tasks, gather, timeouts and cancellation with the exact semantics you will use.
2. [Developing with asyncio — Python docs](https://docs.python.org/3/library/asyncio-dev.html) — Covers debug mode, blocking calls and the mistakes that freeze an event loop.
3. [py-spy — Sampling profiler for Python programs](https://github.com/benfred/py-spy) — Lets you inspect a running or hung process without adding print statements.

**Solo Python rep:** 25 minutes, no AI: write `fanout.py` with `asyncio.Semaphore(3)`, ten fake calls that sleep 0.1–0.4 seconds, one call that raises, a per-call `asyncio.timeout(0.2)` and a global `asyncio.timeout(1.0)`. Print start and end timestamps per call and assert the maximum in-flight count never exceeds three. Then cancel on the first failure and prove the cleanup ran.

**Tasks** (~20h)

- [ ] **Event loop, tasks, cancellation and timeouts** — study, 240m. Read the asyncio docs; write experiments that show blocking calls, task groups, timeouts and clean shutdown.
- [ ] **Concurrency lab: I/O versus CPU bound** — drill, 240m. Benchmark sequential versus gather versus process pool; cap with semaphores; measure p50/p95.
- [ ] **Debug and profile a stuck pipeline** — drill, 240m. Use breakpoints, faulthandler, cProfile and py-spy on a seeded deadlock and a hot loop.
- [ ] **Async tool fan-out with budgets** — build, 300m. Run 20 fake tool calls with per-call timeout, global deadline, retries, cancellation and JSON logs.
- [ ] **Concurrency incident write-up** — write, 180m. One page: symptom, evidence, root cause, fix, regression test and the rule you will keep.

**Deliverable:** An async fan-out service with bounded concurrency plus a profiler-backed incident write-up.

**Gate:** You can reproduce the seeded hang, name the root cause from evidence, and show the regression test that now protects it.

**Reading:** [asyncio documentation](https://docs.python.org/3/library/asyncio.html) · [pytest-asyncio](https://pytest-asyncio.readthedocs.io/) · [py-spy](https://github.com/benfred/py-spy) · [Python logging cookbook](https://docs.python.org/3/howto/logging-cookbook.html)

---

<a id="m04"></a>
### W04 · Build Your Own Agent Harness & Tool Engine

**Focus:** Tool registry and JSON-schema generation, multi-step ReAct/tool loop, retries/backoff, token and step budgets, context compaction and trajectory logging.

**Why:** Off-the-shelf agents are opaque. A harness you built gives you traces, budgets and failure modes you can defend in an interview or a client review.

**Side-project bridge:** Wrap one real side-project action (search, fetch, render, summarize) as a typed tool in the harness and use it in the weekly demo.

**Certificate:** [Building with the Claude API](https://anthropic.skilljar.com/)

**Mental model**

A harness is a state machine wrapped around a stateless model. It owns the transcript, the tool registry, the budgets and the stop rule. Each turn sends messages plus tool schemas; if the response contains tool calls, the harness validates the arguments, executes the handlers, appends structured results and calls the model again. The model proposes; your code decides what actually runs. That separation is the safety boundary and the debugging boundary.

Schema generation is a compile step: a Python signature or Pydantic model becomes JSON Schema, the schema becomes part of the prompt, and raw model arguments become validated Python values. Validation must happen before the handler, once, at the registry boundary. Tool errors should be structured and readable by the model, because a traceback teaches it nothing and leaks internals.

Context is finite, so every tool result competes with the task. Compaction replaces old results with a short summary and a pointer to the full trace, while a small state object keeps the goal, findings and next action. Budgets are enforced in code: max steps, token or cost ceiling, per-call timeout and a global deadline. The trajectory log is the only reliable way to debug a non-deterministic run.

**Study path**

1. [Writing effective tools for AI agents — Anthropic Engineering](https://www.anthropic.com/engineering/writing-tools-for-agents) — Tool names, descriptions and schemas are context design; this is the practical guide.
2. [Building effective AI agents — Anthropic Engineering](https://www.anthropic.com/engineering/building-effective-agents) — Separates workflows from agents so you do not add a loop where a pipeline would do.
3. [Building with the Claude API — Anthropic Academy](https://anthropic.skilljar.com/claude-with-the-anthropic-api) — The c02 course covers API calls, structured outputs, tool use and agentic patterns.

**Solo Python rep:** 30 minutes, no AI: build `registry.py` with a `@tool` decorator, a `ToolResult` dataclass and a `run()` loop over a scripted fake model. Include unknown-tool and invalid-args paths, `max_steps=3` and a JSONL trace. Use `inspect.signature` to validate required keyword arguments instead of Pydantic, so you feel what schema generation has to do.

**Tasks** (~20h)

- [ ] **Tool design and schema contracts** — study, 180m. Read the Anthropic tool-use docs; design three tools with narrow inputs, good errors and read/write separation.
- [ ] **Build the registry and schema generator** — build, 240m. Python functions plus docstrings plus Pydantic args become JSON schema; validate arguments before execution.
- [ ] **Implement the bounded tool loop** — build, 300m. ReAct-style messages, max steps, token budget, retry with jitter, tool error isolation and a final answer.
- [ ] **Add context compaction and trajectory logging** — build, 240m. Summarize old tool results, keep task state, write JSONL traces with step, tokens, latency and outcome.
- [ ] **Claude API patterns, evals and a harness demo** — cert, 240m. Complete c02; add ten golden tasks and score pass rate, steps and cost.

**Deliverable:** A reusable Python harness with a typed tool registry, bounded loop, compaction, JSONL traces and a ten-task eval.

**Gate:** The harness completes a five-step task without exceeding its step or token budget, and the trace explains every model and tool decision.

**Reading:** [Anthropic Academy — Building with the Claude API](https://anthropic.skilljar.com/) · [Anthropic — Writing Tools for Agents](https://www.anthropic.com/engineering/writing-tools-for-agents) · [Anthropic — Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) · [Pydantic v2](https://docs.pydantic.dev/latest/)

---

<a id="m05"></a>
### W05 · Model Context Protocol (MCP) From the Wire Up

**Focus:** JSON-RPC 2.0, stdio and Streamable HTTP transports, tools/resources/prompts, and building both an MCP server and client in Python.

**Why:** MCP is how agents reach real systems. Building both ends makes you immune to SDK magic and able to debug integrations at the frame level.

**Side-project bridge:** Expose one side-project read-only resource as an MCP resource and one safe action as a tool, then call both from the harness.

**Certificate:** [Introduction to Model Context Protocol (MCP)](https://anthropic.skilljar.com/)

**Mental model**

MCP is JSON-RPC 2.0 plus a lifecycle. A request has `jsonrpc`, `id`, `method` and `params`; a response echoes the same id with either `result` or `error`; a notification has no id and must not receive a response. Over stdio, each message is newline-delimited JSON on stdin and stdout, so one stray `print` corrupts the transport. Streamable HTTP adds sessions, streaming responses and reconnect behavior on top of the same message shapes.

The lifecycle is `initialize`, server returns protocol version, capabilities and server info, client sends an `initialized` notification, then normal operations. Tools are model-callable actions, resources are read-only context addressed by URI, and prompts are reusable instruction templates. Capabilities are negotiated; a client should not assume a server supports a feature just because a newer spec has it.

The SDK is convenience, but the wire is the truth. Log frames in both directions, preserve ids, handle error codes, timeouts and reconnects, and test the server with a raw client. If you can hand-edit a frame and predict the response, you can debug any integration.

**Study path**

1. [Introduction to Model Context Protocol — Anthropic Academy](https://anthropic.skilljar.com/introduction-to-model-context-protocol) — The c03 course builds MCP servers and clients in Python with tools, resources and prompts.
2. [What is the Model Context Protocol (MCP)? — MCP docs](https://modelcontextprotocol.io/introduction) — Gives the architecture, primitives and transport map before you read SDK code.
3. [JSON-RPC 2.0 Specification](https://www.jsonrpc.org/specification) — The base protocol: requests, responses, notifications, ids and error objects.

**Solo Python rep:** 25 minutes, no AI: write `rpc_stdio.py` that reads newline-delimited JSON from stdin, handles `initialize`, `tools/list` and `tools/call` for one `add(a, b)` tool, returns JSON-RPC errors for unknown methods and bad params, and sends no response for a notification. Test it with a shell pipe of three frames. No SDK.

**Tasks** (~20h)

- [ ] **JSON-RPC 2.0 and MCP architecture** — study, 180m. Requests, responses, notifications, ids, error codes, capabilities, lifecycle and transport differences.
- [ ] **Build a stdio MCP server** — build, 300m. Python server exposing three tools, one resource template and one prompt; test it with a raw JSON-RPC script.
- [ ] **Build the client and add Streamable HTTP** — build, 300m. Client handshake, list/call tools, read resources, handle notifications, reconnect and timeouts.
- [ ] **Plug MCP into the Week 4 harness** — build, 240m. Map MCP tools into the registry, add allowlists, timeouts and trace spans; demo a real multi-server run.
- [ ] **MCP course and wire-level write-up** — cert, 180m. Complete c03; capture one full JSON-RPC exchange and annotate each frame.

**Deliverable:** A Python MCP server and client (stdio plus Streamable HTTP) wired into the harness, with an annotated JSON-RPC trace.

**Gate:** You can hand-edit a JSON-RPC frame, predict the server response and explain every field; the harness calls the MCP tool with an enforced allowlist.

**Reading:** [Anthropic Academy — Introduction to MCP](https://anthropic.skilljar.com/) · [MCP — Introduction](https://modelcontextprotocol.io/introduction) · [MCP — Python SDK](https://github.com/modelcontextprotocol/python-sdk) · [JSON-RPC 2.0 specification](https://www.jsonrpc.org/specification)

---

<a id="m06"></a>
### W06 · Arc 1 Build Week: Ship Your Agent Harness

**Focus:** Harden your custom Python agent harness and MCP toolkit with tests, CI, uv tool install, failure drills, a one-page architecture doc and a real side-project use.

**Why:** A demo that runs on your laptop is not a harness. Shipping forces the seams, errors and docs that make it usable by someone else.

**Side-project bridge:** Make your side project the first real consumer of the installed harness and record the before/after time, steps and failures.

**Certificate:** [Scientific Computing with Python](https://www.freecodecamp.org/learn/scientific-computing-with-python/) (optional)

**Mental model**

Packaging is a contract. `pyproject.toml` declares the project metadata, dependencies, build backend and entry points; the build backend produces a wheel; an installer unpacks it into site-packages and creates a console script in a bin directory. `uv tool install` gives the tool its own isolated environment, so a working laptop with a dozen global packages is not evidence that the tool installs.

Tests are executable specification. Unit tests cover schema generation and pure loop logic, integration tests run the loop against a fake model, and failure drills cover timeout, invalid arguments, tool crash and budget exhaustion. CI is a clean-room reproduction on a fresh machine; it should build the wheel, install it and run the CLI, not just run pytest in the checkout.

Shipping also means permissions and evidence. Tool permissions belong in code, not in a system prompt; secrets get redacted before logs; every run carries a request id, latency and cost. A demo is proof only when a stranger can install the artifact and reproduce the trace.

**Study path**

1. [Writing your pyproject.toml — Python Packaging User Guide](https://packaging.python.org/en/latest/guides/writing-pyproject-toml/) — The exact metadata, dependency and entry-point fields needed for a real install.
2. [Using tools — uv docs](https://docs.astral.sh/uv/guides/tools/) — Shows how `uv tool install` creates the isolated environment your gate depends on.
3. [Building and testing Python — GitHub Actions docs](https://docs.github.com/en/actions/automating-builds-and-tests/building-and-testing-python) — A clean CI recipe for lint, tests, build and smoke install on a fresh runner.

**Solo Python rep:** 25 minutes, no AI: turn a 30-line script into a package with `src/tinycli/__init__.py`, `__main__.py` and a `pyproject.toml` that declares `[project.scripts] tinycli = "tinycli.__main__:main"`. Build a wheel, install it into a fresh virtual environment and run `tinycli --help`. Add one test that fails if the entry point returns a non-zero exit code.

**Tasks** (~21h)

- [ ] **Harden tests and run failure drills** — build, 300m. Unit tests for registry and loop, integration tests with a fake LLM, and drills for timeout, bad args, tool crash and budget exhaustion.
- [ ] **CI, packaging and uv tool install** — build, 240m. pyproject.toml, entry point, lockfile, GitHub Actions matrix, build and install from a clean container.
- [ ] **Permissions, secrets and structured logs** — build, 240m. Allowlist tools, redact secrets, add request ids, cost and latency fields; document the threat model.
- [ ] **Ship one real side-project feature** — build, 240m. Use the installed harness for a real task; record baseline versus harness time, steps and failures.
- [ ] **Architecture doc, demo and optional c09** — write, 240m. One-page architecture with dataflow, tradeoff and failure modes; a 3-minute demo; optionally complete c09.

**Deliverable:** Jarvis Core v1: an installable harness plus MCP toolkit, CI, failure drills, architecture doc, demo and one real use.

**Gate:** A clean container installs the tool, runs the eval suite and completes a five-step task; traces prove budgets, permissions and errors are handled.

**Reading:** [freeCodeCamp — Scientific Computing with Python](https://www.freecodecamp.org/learn/scientific-computing-with-python/) · [Python Packaging User Guide](https://packaging.python.org/en/latest/) · [GitHub Actions documentation](https://docs.github.com/en/actions) · [uv — Tools](https://docs.astral.sh/uv/guides/tools/)

---

<a id="m07"></a>
### W07 · Pixels, Video Streams & Classical CV (OpenCV)

**Focus:** Color spaces, filtering, contours, geometry, real-time camera/video loops, frame dropping and threading, plus measuring real FPS and latency.

**Why:** Before deep learning, you need to see the frame. Most slow vision apps fail on capture, buffering and measurement, not model accuracy.

**Side-project bridge:** Add an instrumented camera overlay to your side project that shows FPS and per-stage latency while you interact with it.

**Mental model**

An image is a three-dimensional array of numbers: height, width and channels. Grayscale is a 2D array; color is usually BGR in OpenCV and RGB in most other libraries, which is a classic source of wrong-looking masks. HSV separates hue from brightness, so a color threshold can survive a lamp change that would break a BGR threshold. Filtering is convolution: a small kernel slides over the image, multiplies neighboring pixels by weights and sums them. Blur averages, Sobel measures gradients, Canny thresholds and thins edges.

A camera is a producer with a buffer. `read()` returns the next queued frame, and if your processing loop is slower than capture, the queue fills with stale frames and the app drifts behind reality. A producer thread plus a one-slot latest-frame queue fixes this: the consumer always processes the newest frame and stale frames are dropped. FPS is throughput; latency is the time from capture timestamp to visible result. A good average with a terrible p95 still feels broken.

Contours turn a binary mask into geometry: bounding boxes, centroids, areas. Background subtraction compares each pixel to a learned model of the static scene, which is cheap and effective until lighting changes or the camera moves. Every threshold is an assumption about the world; the failure gallery is where you write those assumptions down.

**Study path**

1. [Getting Started with Videos — OpenCV Python Tutorials](https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html) — The capture, read, display and release loop every real-time app starts from.
2. [Changing Colorspaces — OpenCV Python Tutorials](https://docs.opencv.org/4.x/df/d9d/tutorial_py_colorspaces.html) — Explains BGR, HSV and object tracking by color without guessing thresholds.
3. [Image Thresholding — OpenCV Python Tutorials](https://docs.opencv.org/4.x/d7/d4d/tutorial_py_thresholding.html) — Shows global, adaptive and Otsu thresholds and when each one fails.

**Solo Python rep:** 20 minutes, no AI: with NumPy only, implement grayscale with `0.299R + 0.587G + 0.114B`, a 3x3 box blur with explicit loops, and a binary threshold. Compare your output with `cv2.cvtColor` and `cv2.blur` on one image and report the maximum pixel difference. Then vectorize the blur and confirm the result matches your loop version.

**Tasks** (~20h)

- [ ] **Pixels, color spaces and filtering** — study, 240m. Read/write frames, BGR versus RGB versus HSV, blur, threshold, morphology and edges; explain one kernel.
- [ ] **Instrumented camera loop** — build, 300m. OpenCV capture plus FPS meter plus per-stage latency; run five minutes without unbounded memory.
- [ ] **Contours, geometry and motion** — drill, 240m. Find contours, filter by area, compute bounding boxes and centroids, and build a simple motion trigger.
- [ ] **Threaded capture with frame dropping** — build, 240m. A producer thread keeps the latest frame; the main loop processes the newest; queue size one; measure dropped frames.
- [ ] **Benchmark report and failure gallery** — write, 180m. p50/p95 FPS, a latency table, lighting and motion failures, and one fix per failure.

**Deliverable:** A real-time OpenCV app with an instrumented pipeline, threaded capture and a measured benchmark report.

**Gate:** The app runs for five minutes without memory growth, reports p50/p95 FPS, and you can explain where every millisecond goes.

**Reading:** [OpenCV Python tutorials](https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html) · [OpenCV — VideoCapture](https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html) · [PyImageSearch — FPS](https://pyimagesearch.com/2015/12/28/increasing-raspberry-pi-fps-with-python-and-opencv/) · [NumPy quickstart](https://numpy.org/doc/stable/user/quickstart.html)

---

<a id="m08"></a>
### W08 · PyTorch & Deep Vision Mechanics

**Focus:** Tensors, autograd, Datasets/DataLoaders, training and validation loops, transfer learning, debugging loss curves and memory profiling.

**Why:** You cannot trust a vision model you cannot train, evaluate or debug. This week makes the mechanics visible instead of notebook magic.

**Side-project bridge:** Replace a hand-written heuristic in your side project with a small fine-tuned classifier and compare accuracy and latency.

**Certificate:** [Intro to Deep Learning & Computer Vision](https://www.kaggle.com/learn/computer-vision)

**Mental model**

A tensor is an n-dimensional array with autograd metadata. The forward pass builds a graph of operations from inputs to a scalar loss. `backward()` walks that graph in reverse, applying the chain rule and accumulating gradients on the leaf parameters. `optimizer.step()` updates those parameters using the gradients; `zero_grad()` clears them because PyTorch accumulates by default. If you forget to zero, the second step uses the sum of two batches' gradients.

Training is an optimization loop on a sampled estimate of the loss. Batch size, learning rate, augmentation and split quality control the signal the model sees. Overfitting shows training loss falling while validation loss rises; underfitting shows both high; leakage shows validation suspiciously better than reality. `model.train()` and `model.eval()` change dropout and batch-norm behavior, so evaluating in train mode gives meaningless numbers.

Transfer learning reuses features learned on a large dataset: freeze the backbone, train a new head, then unfreeze the last block with a lower learning rate. Checkpoint by validation metric, not by the last epoch. Memory problems are usually activations or batch size, not the model file; a profiler tells you which.

**Study path**

1. [Computer Vision — Kaggle Learn](https://www.kaggle.com/learn/computer-vision) — The c04 course: CNNs, transfer learning and augmentation with runnable notebooks.
2. [Learn the Basics — PyTorch Tutorials](https://pytorch.org/tutorials/beginner/basics/intro.html) — Tensors, autograd, datasets, optimizers and the training loop from the source.
3. [Transfer Learning for Computer Vision Tutorial — PyTorch](https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) — The exact freeze, replace-head and fine-tune pattern used in this module.

**Solo Python rep:** 25 minutes, no AI: implement a two-layer MLP forward and backward pass for one sample in pure NumPy, using sigmoid activations and mean squared error. Then finite-difference check every gradient and print the maximum relative error; it should be below 1e-6. Do not import PyTorch.

**Tasks** (~20h)

- [ ] **Tensors, autograd and the training loop** — study, 240m. Build a tiny classifier from scratch; log loss and accuracy; explain backward and the optimizer step.
- [ ] **Dataset, transforms and honest splits** — build, 240m. Custom Dataset/DataLoader, augmentation, train/val/test split, no leakage and a class-balance audit.
- [ ] **Transfer learning on a real dataset** — build, 300m. Pretrained backbone, freeze/unfreeze, LR schedule, early stopping, checkpointing and a reproducible seed.
- [ ] **Debug curves and profile memory** — drill, 240m. Seed three failure modes (LR too high, label bug, leakage), find them from curves, and profile peak memory.
- [ ] **Kaggle CV course and model card** — cert, 180m. Complete c04; write a model card with data, metrics, slices, limits and intended use.

**Deliverable:** A reproducible transfer-learning project with an honest split, debugging notebook and model card.

**Gate:** You can read a loss-curve pair and name the likely cause before touching hyperparameters; the model card states where the model fails.

**Reading:** [Kaggle — Intro to Deep Learning & Computer Vision](https://www.kaggle.com/learn/computer-vision) · [PyTorch tutorials](https://pytorch.org/tutorials/) · [PyTorch — Transfer learning](https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html) · [Karpathy — Training recipe](http://karpathy.github.io/2019/04/25/recipe/)

---

<a id="m09"></a>
### W09 · Real-Time Detection, Tracking & Face/Gesture Pipelines

**Focus:** YOLO detection, MediaPipe landmarks/pose/gestures, object tracking, mAP/IoU evaluation and low-latency event triggers for interactive apps.

**Why:** Interactive vision apps live or die on the event loop: detect, track, debounce and trigger without blocking the next frame.

**Side-project bridge:** Turn one gesture or tracked object into a real control in your side project (next slide, toggle, sound, overlay) with a cooldown.

**Mental model**

A detector produces many candidate boxes, each with a class score. Non-maximum suppression sorts by score, keeps the best box and removes overlapping boxes whose IoU exceeds a threshold, then repeats. IoU is intersection area divided by union area. Confidence is a ranking score, not a calibrated probability. mAP summarizes precision and recall across confidence thresholds and IoU criteria, which is why one accuracy number cannot describe a detector.

Tracking is data association across frames: predict where each existing track should be, match new detections by IoU or appearance, and keep an id. Occlusion, similar objects and camera motion cause id switches. A tracker that is recreated every frame is just detection with extra steps. Stable ids are what make an interaction feel continuous.

Landmarks are regression outputs: normalized x, y, z and visibility for named points on a hand or face. A gesture rule should use ratios or distances normalized by hand size, not raw pixels, and should require several consistent frames before firing. Debounce, hysteresis and a cooldown convert a noisy per-frame signal into an event. The latency budget is the sum of capture, inference, tracking, drawing and display.

**Study path**

1. [YOLO Multi-Object Tracking in Video — Ultralytics Docs](https://docs.ultralytics.com/modes/track/) — Shows detection plus ByteTrack/BoT-SORT and the persistence settings that create stable ids.
2. [Hand Landmarker — MediaPipe Solutions](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker) — The exact hand landmark model, output coordinates and live-stream configuration.
3. [COCO Detection Evaluation — COCO](https://cocodataset.org/#detection-eval) — Defines IoU, precision/recall and mAP so your numbers mean the same thing as everyone else's.

**Solo Python rep:** 25 minutes, no AI: implement `iou(a, b)` and `nms(boxes, scores, iou_thr=0.5)` from scratch on eight synthetic boxes; print the kept indices. Then add a three-frame hysteresis function that fires only after the same class appears three times in a row. Test it with a sequence that contains one false positive.

**Tasks** (~20h)

- [ ] **Detection metrics and YOLO inference** — study, 240m. Run pretrained YOLO, inspect boxes and confidences, compute IoU by hand, and read the mAP definition.
- [ ] **Detection plus tracking pipeline** — build, 300m. YOLO plus a tracker, id stability, class filtering, annotated output and FPS measurement.
- [ ] **MediaPipe face/hand landmarks and gestures** — build, 300m. Landmarks, normalization, a gesture rule with debounce, and a visual debug overlay.
- [ ] **Latency budget and event debouncing** — drill, 180m. Profile pipeline stages, set a budget, add hysteresis and cooldown; measure false triggers per minute.
- [ ] **Evaluation report and demo clip** — write, 180m. Precision/recall on 50 labeled frames or clips, failure modes and a 60-second demo.

**Deliverable:** A real-time detection/landmark app with tracking, a debounced trigger, a latency budget and an evaluation report.

**Gate:** The trigger fires reliably at the stated cooldown, the p95 frame time stays inside budget, and the evaluation reports false positives honestly.

**Reading:** [Ultralytics YOLO docs](https://docs.ultralytics.com/) · [MediaPipe solutions guide](https://ai.google.dev/edge/mediapipe/solutions/guide) · [COCO detection evaluation](https://cocodataset.org/#detection-eval) · [OpenCV — Object tracking](https://docs.opencv.org/4.x/d9/d0e/tutorial_introduction_to_tracker.html)

---

<a id="m10"></a>
### W10 · Vision-Language Models (VLMs) & Multimodal Cascades

**Focus:** CLIP/SigLIP2 visual search, VLM structured JSON extraction, and hybrid cascades where a fast local detector triggers the VLM only when needed.

**Why:** VLMs are powerful and expensive. The engineering win is knowing when not to call one and how to make its output machine-checkable.

**Side-project bridge:** Add a natural-language search box or a VLM explanation layer to your vision side project, but only trigger it when the cheap detector is unsure.

**Certificate:** [Computer Vision Course](https://huggingface.co/learn/computer-vision-course)

**Mental model**

CLIP trains two encoders, one for images and one for text, contrastively. Matching image-text pairs are pulled together in a shared vector space and non-matching pairs are pushed apart. At query time you embed an image and a text prompt, normalize both vectors, and rank by cosine similarity. The model captures semantics, not exact pixels: it is good at 'a dog on a beach' and bad at counting seven identical objects or reading small text.

A VLM turns an image into visual tokens or patches and generates text conditioned on them. Structured JSON is still generated text, so a schema is a request, not a guarantee. You need to parse, validate with Pydantic, and repair once with the validation error if the output is close but malformed. Image resolution and output length both drive cost.

A cascade is an economic policy, not a model. A cheap detector handles the easy majority; escalate to the VLM only when confidence is low, the object is novel or the user explicitly asks. Cache identical frames and enforce a per-minute budget. The only honest comparison is the same labeled cases run through always-VLM and the cascade, measuring accuracy, latency and cost.

**Study path**

1. [Computer Vision Course — Hugging Face](https://huggingface.co/learn/computer-vision-course) — The c05 course: ViTs, detection, segmentation and multimodal vision models.
2. [CLIP — Hugging Face Transformers Docs](https://huggingface.co/docs/transformers/model_doc/clip) — The model interface, preprocessing and logits you need for visual search.
3. [Vision — Claude Platform Docs](https://docs.anthropic.com/en/docs/build-with-claude/vision) — How images are sent, tokenized and bounded, plus the limits a cascade must respect.

**Solo Python rep:** 20 minutes, no AI: generate 20 random 8-dimensional image vectors and 5 text vectors, implement L2 normalization and cosine top-3, then deliberately skip normalization and show how the ranking changes. Add a `should_escalate(confidence, threshold)` policy and test three cases, including a low-confidence unknown object.

**Tasks** (~20h)

- [ ] **CLIP/SigLIP2 embeddings and visual search** — study, 240m. Embed 100 images and 20 text queries, rank by cosine similarity, and inspect the failure cases.
- [ ] **VLM JSON extraction with schema validation** — build, 300m. Prompt, JSON schema, parse and repair loop, reject invalid output, and log token cost.
- [ ] **Fast detector to VLM cascade** — build, 240m. Call the VLM only when detector confidence is low or the object is novel; cache results and enforce a per-minute budget.
- [ ] **A/B always-VLM versus cascade** — drill, 240m. Run the same 30 cases, compare accuracy, latency and cost, and write the decision rule.
- [ ] **Hugging Face CV course and cascade write-up** — cert, 180m. Complete c05; publish a one-page architecture and results table.

**Deliverable:** A visual search or cascade demo with schema-valid VLM output, a trigger policy and an A/B cost/latency table.

**Gate:** The cascade matches or beats always-VLM accuracy on 30 cases while cutting cost or p95 latency, and every VLM output is schema-valid.

**Reading:** [Hugging Face — Computer Vision Course](https://huggingface.co/learn/computer-vision-course) · [OpenCLIP](https://github.com/mlfoundations/open_clip) · [Hugging Face — SigLIP2](https://huggingface.co/docs/transformers/model_doc/siglip2) · [Pydantic v2](https://docs.pydantic.dev/latest/)

---

<a id="m11"></a>
### W11 · Edge Optimization, ONNX/NCNN & Local Hardware AI

**Focus:** PyTorch to ONNX/NCNN export, FP16/INT8 quantization, benchmarking p50/p95 FPS on CPU/old PC/Pi/Jetson and local inference servers.

**Why:** A model that only runs in a notebook is not a product. Edge constraints teach you which accuracy and latency tradeoffs actually matter.

**Side-project bridge:** Export your side project's model to ONNX, serve it locally and replace the PyTorch call path; record the latency and memory delta.

**Mental model**

ONNX is a graph intermediate representation: nodes are operators, edges are tensors, and the model records shapes, dtypes and operator versions. Export traces PyTorch operations into that graph; ONNX Runtime then executes it with its own kernels. A successful export only means the graph loaded. Parity means the same preprocessing and numerically close outputs on the same inputs, so you compare tensors, not screenshots.

Quantization maps floating-point values to lower-precision integers using a scale and a zero-point. Static quantization calibrates activation ranges on representative data and bakes them in; dynamic quantization computes ranges at runtime. Fewer bits reduce memory bandwidth and can speed up integer math, but outliers get clipped and accuracy loss is often concentrated in a few layers or classes. Calibrate on a validation set, never the test set.

Edge benchmarking is a controlled experiment: warm up, fix batch size and thread count, measure p50/p95/p99, watch memory and thermal throttling. The deployment decision is a product of accuracy, latency, memory, power and total cost. A model that is 20% faster but loses the one class you care about is not faster in any useful sense.

**Study path**

1. [Export a PyTorch model to ONNX — PyTorch Tutorials](https://pytorch.org/tutorials/beginner/onnx/export_simple_model_to_onnx_tutorial.html) — A complete export, input-shape and runtime-check walkthrough for a real model.
2. [Quantize ONNX models — ONNX Runtime Docs](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html) — Static and dynamic quantization, calibration and the accuracy tradeoff in detail.
3. [Get started with ONNX Runtime in Python — ONNX Runtime Docs](https://onnxruntime.ai/docs/get-started/with-python.html) — The session API and input/output binding used by your local inference service.

**Solo Python rep:** 20 minutes, no AI: implement symmetric INT8 quantization, `q = clip(round(x / scale), -127, 127)`, and dequantization for a 100-value NumPy array. Compute max and mean error for `scale = max(abs(x)) / 127` versus a 99th-percentile scale. Then write a benchmark loop that discards five warmup runs and reports p50/p95 for fifty runs.

**Tasks** (~20h)

- [ ] **ONNX export and runtime basics** — study, 240m. torch.onnx.export, dynamic axes, onnxruntime session and a parity check within tolerance.
- [ ] **FP16/INT8 quantization and accuracy delta** — build, 300m. Quantize static or dynamic, compare mAP or accuracy, and document what broke.
- [ ] **Benchmark p50/p95 on two devices** — build, 240m. Warmup, 100+ runs, batch one, CPU threads and memory; a table per device and model variant.
- [ ] **Local inference service** — build, 240m. FastAPI or minimal HTTP server, /healthz, /predict, metrics, timeout and graceful shutdown.
- [ ] **Hardware decision memo** — write, 180m. One page: device, model, latency, cost, privacy, recommendation and what would change it.

**Deliverable:** An ONNX/quantized local inference service plus a two-device benchmark table and hardware memo.

**Gate:** The exported model passes a parity check, the service reports p95 latency on named hardware, and the memo defends one device choice with numbers.

**Reading:** [ONNX Runtime docs](https://onnxruntime.ai/docs/) · [PyTorch — ONNX export](https://pytorch.org/docs/stable/onnx.html) · [ONNX Runtime — Quantization](https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html) · [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/)

---

<a id="m12"></a>
### W12 · Arc 2 Build Week: Ship Your Live Vision App

**Focus:** Ship and benchmark a real-time local vision app (Waink, SmartPotato v2 or any vision side project) with a measured FPS/latency budget and a failure gallery.

**Why:** This is the proof that the vision arc produced a product, not a pile of notebooks. Constraints make the design real.

**Side-project bridge:** Use your own live vision side project if it has a camera loop; the gate is the same latency budget, failure gallery and one polished interaction.

**Mental model**

A real-time vision app is a pipeline with a deadline: capture, preprocess, infer, decide, draw, display. Each stage has a time budget, and the sum must fit inside the frame interval or latency grows and frames drop. Capture runs on its own cadence, so a one-slot latest-frame queue keeps the consumer on the newest frame instead of replaying a backlog. Timestamps at each boundary turn 'it feels slow' into a table.

The interaction is a state machine: idle, candidate, active, cooldown, error. A gesture or detection becomes an event only after several consistent frames; hysteresis prevents flicker and a cooldown prevents one gesture from firing ten times. The failure policy is part of the product: what happens when the camera is missing, the model fails or the FPS collapses? A visible state beats a frozen window.

The failure gallery is engineering evidence. Lighting, occlusion, background clutter, similar objects and camera shake are the real test set. Benchmark idle, active and debug-overlay modes separately, because the overlay costs frames. One polished interaction with measured limits is worth more than five demos that only work on your desk.

**Study path**

1. [Getting Started with Videos — OpenCV Python Tutorials](https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html) — The capture loop and release behavior your app must get exactly right.
2. [YOLO Multi-Object Tracking in Video — Ultralytics Docs](https://docs.ultralytics.com/modes/track/) — A working detector-plus-tracker baseline for the interactive pipeline.
3. [Get started with ONNX Runtime in Python — ONNX Runtime Docs](https://onnxruntime.ai/docs/get-started/with-python.html) — The runtime path for the exported model if you ship an optimized build.

**Solo Python rep:** 20 minutes, no AI: write `budget.py` that takes stage times from a list of frames, computes p50/p95 totals, identifies the over-budget stage and simulates a one-slot latest-frame queue. Use a producer at 30 FPS and a consumer at 12 FPS; print processed versus dropped frames. Standard library only.

**Tasks** (~21h)

- [ ] **Lock the interaction spec and latency budget** — build, 180m. One user story, one trigger, one success metric, a frame-budget table and a failure policy.
- [ ] **Build the interactive feature end to end** — build, 360m. Capture to detect/landmark to decision to visible feedback; config file; no blocking calls.
- [ ] **Benchmark and build the failure gallery** — build, 300m. p50/p95 FPS and latency, ten failure clips, root cause and a fix or accepted limit.
- [ ] **Record the demo and write the README** — write, 180m. A 3-minute demo, setup in five commands, an architecture diagram and limitations.
- [ ] **Package and run the local service** — ship, 240m. One-command launch, health check, logs, model/runtime versions and a fresh-machine test.

**Deliverable:** Sightline/Waink Lab: a polished local vision app, benchmark table, failure gallery, demo video and runnable README.

**Gate:** A stranger can run the app from the README, the p95 frame time meets the stated budget, and ten failure cases are documented with evidence.

**Reading:** [OpenCV Python tutorials](https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html) · [Ultralytics YOLO docs](https://docs.ultralytics.com/) · [MediaPipe solutions guide](https://ai.google.dev/edge/mediapipe/solutions/guide) · [ONNX Runtime docs](https://onnxruntime.ai/docs/)

---

<a id="m13"></a>
### W13 · AI-Leveraged Backend: FastAPI, Postgres & Query Plans

**Focus:** Own the contract, the data model and the query plan — then let AI scaffold the CRUD.

**Why:** AI can produce a CRUD backend in an afternoon; it cannot decide what must be true of your data, who may read it, or whether a query survives 100k rows. This week you write those truths down first and make the generated code obey them.

**Side-project bridge:** Apply the same loop to your side project: write its OpenAPI contract, ERD and five acceptance tests before asking AI for any backend code, then make the AI pass the tests.

**Certificate:** [Relational Database](https://www.freecodecamp.org/learn/relational-database/) (optional)

**Mental model**

An HTTP request moves through a stack: TLS and a proxy, an ASGI server, middleware, routing, dependency injection and authentication, the handler, the service layer, then SQL and back. Status codes are part of the contract: 401 means unauthenticated, 403 means authenticated but forbidden, 409 conflicts, 422 validation. Sessions are server-side state referenced by a cookie; tokens are signed claims the client carries. Both need rotation, revocation and an expiry story.

Postgres stores rows in pages and uses B-tree indexes to map keys to tuple locations. The planner estimates cost from statistics and chooses a sequential scan, index scan, bitmap scan or join strategy. `EXPLAIN ANALYZE` shows estimated versus actual rows and time, which is where the truth is. An index speeds reads but costs writes and storage; composite index order matters, and a partial index can serve one hot filter cheaply.

Constraints are the last line of data integrity. Primary keys, foreign keys, unique, check and not-null constraints enforce truth even when application code is wrong. MVCC gives readers a snapshot without blocking writers, and transactions decide what is atomic. Migrations must be reversible or backward-compatible, because a deploy is not a single instant.

**Study path**

1. [Security — FastAPI Tutorial](https://fastapi.tiangolo.com/tutorial/security/) — The auth, password hashing, token and dependency patterns the backend must enforce.
2. [Using EXPLAIN — PostgreSQL Documentation](https://www.postgresql.org/docs/current/using-explain.html) — How to read plans, estimated versus actual rows, and why a query is slow.
3. [Anatomy of an SQL Index — Use The Index, Luke](https://use-the-index-luke.com/sql/anatomy) — B-tree structure and index order explained without database folklore.

**Solo Python rep:** 25 minutes, no AI: with Python's stdlib `sqlite3`, create `users(id, email UNIQUE, tenant_id)` and `notes(id, user_id FK, tenant_id, body)`, insert 1,000 rows, and run a tenant-filtered query with and without an index. Print `EXPLAIN QUERY PLAN` plus timings. Add a CHECK constraint and prove a bad insert fails.

**Tasks** (~18h)

- [ ] **HTTP lifecycle, sessions and authz invariants** — study, 120m. Request path, status-code semantics, cookie vs token sessions, rotation and revocation, roles, tenant isolation and idempotency.
- [ ] **Write the contract before the code** — write, 150m. OpenAPI 3.1 for three endpoints, an ERD with real constraints, an error envelope and failing acceptance tests.
- [ ] **Scaffold FastAPI + Postgres from the contract** — build, 240m. Direct AI file by file against the spec; review every endpoint, add auth and tenant filters, seed data and make the contract tests pass.
- [ ] **Migrations, indexes and EXPLAIN ANALYZE** — drill, 180m. Seed 100k rows, capture plans, add composite and partial indexes, kill an N+1 and record before/after numbers.
- [ ] **Audit the AI-generated backend** — drill, 210m. Trace one request, then inject authz, injection, hashing and unbounded-query bugs; write a failing test before each fix.
- [ ] **Optional c10 and the backend ADR** — cert, 180m. Make progress on the freeCodeCamp Relational Database credential or attach it if already earned, then write ADR-001 and verify the one-command boot.

**Deliverable:** A containerised FastAPI + Postgres service that passes its contract tests, with migration history, benchmarked query plans and an audit report.

**Gate:** A fresh clone starts with one command, cross-tenant access returns 403, and every added index has a before/after EXPLAIN ANALYZE in the repo.

**Reading:** [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/) · [PostgreSQL — Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) · [Use The Index, Luke](https://use-the-index-luke.com/) · [freeCodeCamp Relational Database](https://www.freecodecamp.org/learn/relational-database/)

---

<a id="m14"></a>
### W14 · AI-Leveraged Web Dev: React, TypeScript & Streaming UIs

**Focus:** Model UI state and API contracts precisely, then direct AI to build the screens — and audit what it ships.

**Why:** Most AI-generated frontends look right and fail under real state: races, stale closures, swallowed errors and streams that never close. You will own the state machine and the types, so the UI has nowhere to hide.

**Side-project bridge:** Give your side project a typed UI contract and a streaming endpoint; even a local vision demo feels finished when state, errors and latency are visible.

**Mental model**

React renders UI as a function of state. When state changes, React re-renders components and reconciles a virtual tree into DOM updates. Each render captures a snapshot of props and state, so an async callback created in one render reads that old snapshot. Derived values should be computed during render, not stored and synchronized. Effects are for synchronizing with external systems, not for chaining state updates.

Server state is a cache with its own lifecycle: loading, error, empty, stale, refreshing and streaming. OpenAPI types are erased at runtime, so validate network data with Zod at the boundary. SSE is one long-lived HTTP response carrying `event:` and `data:` lines. A fetch reader receives arbitrary byte chunks, so you must buffer until an event separator, parse multi-line data, and handle reconnect with `Last-Event-ID` without duplicating messages.

The UI is a state machine: idle, connecting, streaming, done, error, cancelled. Every state needs a visible treatment and a test. Race conditions usually come from an older request resolving after a newer one; cancellation and request ids are the fix.

**Study path**

1. [Thinking in React — React Docs](https://react.dev/learn/thinking-in-react) — The component, state-ownership and data-flow mental model that prevents messy UIs.
2. [Synchronizing with Effects — React Docs](https://react.dev/learn/synchronizing-with-effects) — When an effect is appropriate, how cleanup works and how stale closures happen.
3. [Using server-sent events — MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) — The exact wire format, reconnection behavior and event fields for the streaming UI.

**Solo Python rep:** 25 minutes, no AI: write a pure-Python SSE parser `feed(chunk) -> list[events]` that buffers partial lines, handles `event:`, multi-line `data:`, comments and `\n\n` boundaries. Test it with chunks split mid-line and mid-event, plus a reconnect that must not duplicate the last event id. No libraries.

**Tasks** (~18h)

- [ ] **React state and data-fetching mental models** — study, 150m. State colocation, derived state, effect escape hatches, server state, races and the six UI states every screen needs.
- [ ] **Type the API boundary and the UI states** — write, 150m. Generate types from OpenAPI, add Zod runtime parsing, define the SSE event union and a component contract with accessibility notes.
- [ ] **Scaffold the streaming UI with AI** — build, 240m. Direct AI one component at a time against the spec: message list, composer, citations, status and error boundary.
- [ ] **Stream tokens end to end over SSE** — build, 180m. FastAPI async generator, fetch reader that handles partial chunks, reconnect with Last-Event-ID, first-token and total latency.
- [ ] **Audit state, network and UX bugs** — drill, 180m. Reproduce six seeded bugs, find the root cause in DevTools and the Profiler, fix them and add regression tests.
- [ ] **Performance and accessibility pass** — ship, 180m. Profile a 500-message stream, memoize or virtualize with measurements, then fix Lighthouse and axe findings.

**Deliverable:** A React/TS streaming UI backed by FastAPI SSE, with a typed event contract, state tests and a performance/accessibility audit.

**Gate:** A dropped connection recovers without duplicate messages, every UI state is reachable in a test, and the profiler shows no unnecessary re-render of the full message list.

**Reading:** [React — Learn](https://react.dev/learn) · [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview) · [MDN — Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) · [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

---

<a id="m15"></a>
### W15 · Eval-Driven AI Engineering

**Focus:** Turn quality into a number you can regression-test in CI.

**Why:** Without evals, every prompt change is a coin flip and every demo is a lucky sample. This week you build the measurement layer that makes the rest of the course safe to iterate on.

**Side-project bridge:** Give your side project a ten-case golden set and one CI check; a small honest eval beats a big demo.

**Certificate:** [AI Agents Course](https://huggingface.co/learn/agents-course)

**Mental model**

An eval is a test suite for a non-deterministic system. You fix inputs, define expected properties and a scoring function, then run the system many times. Deterministic checks such as schema validity, required fields, citation resolution and exact tool calls are cheap and reliable. Open-ended quality needs a judge, but a judge is a model with its own errors: calibrate it against human labels, anchor the rubric with examples, and report agreement, not just a score.

A golden set must be stratified, versioned and frozen. It should include real failures, adversarial inputs and a holdout you do not tune on. Trajectory evals check whether the agent used the right tools in a valid order and recovered from errors, not only whether the final text looked good. Quality, cost and latency belong in the same report because production chooses among them.

The CI gate is what turns evals into engineering: store a baseline, set thresholds, run on every prompt or model change, and prove that a deliberate regression makes the build red. An eval that only runs on your laptop is a demo.

**Study path**

1. [AI Agents Course — Hugging Face](https://huggingface.co/learn/agents-course) — The c06 course covers agent loops, tools, evaluation and a final project.
2. [Your AI Product Needs Evals — Hamel Husain](https://hamel.dev/blog/posts/evals/) — The practical path from vibes to a golden set, assertions and a regression loop.
3. [Using LLM-as-a-Judge For Evaluation: A Complete Guide — Hamel Husain](https://hamel.dev/blog/posts/llm-judge/) — How to build a judge, calibrate it against humans and report its error rate.

**Solo Python rep:** 25 minutes, no AI: build `score.py` with ten toy cases. Implement exact-match, field-level accuracy and a 1–5 rubric, then compute agreement between your hand labels and a fake judge. Calculate Cohen's kappa in plain Python, find one case where the judge is wrong, and tighten the rubric so the failure is visible.

**Tasks** (~19h)

- [ ] **Evals as tests for non-deterministic systems** — study, 120m. Deterministic checks vs human review vs LLM judge, and the metrics that actually map to user value.
- [ ] **Build a golden set from real failures** — build, 210m. Forty labelled cases, ten adversarial, provenance and privacy recorded, a frozen holdout split.
- [ ] **Deterministic checks and a calibrated judge** — build, 240m. Schema and citation checks, an anchored rubric, thirty human labels, agreement and kappa, cost captured per case.
- [ ] **Trajectory evals for a multi-step agent** — drill, 180m. Record traces, assert required tools and order, allow alternative valid paths, test recovery and early stop.
- [ ] **Eval CI with cost and latency budgets** — build, 180m. Thresholds against a stored baseline, a GitHub Action, a report artifact and a deliberate red build.
- [ ] **c06 and the failure taxonomy report** — cert, 180m. Finish the Hugging Face Agents course assessment, then cluster twenty real failures into fixable categories.

**Deliverable:** A versioned golden set, deterministic checks, a calibrated judge, trajectory evals and a CI regression gate.

**Gate:** A deliberate prompt regression turns CI red, and the judge's agreement with your labels is reported with a confidence interval.

**Reading:** [Hamel — Your AI product needs evals](https://hamel.dev/blog/posts/evals/) · [Hamel — LLM-as-judge](https://hamel.dev/blog/posts/llm-judge/) · [Hugging Face Agents Course](https://huggingface.co/learn/agents-course) · [OpenAI Evals](https://github.com/openai/evals)

---

<a id="m16"></a>
### W16 · Retrieval, Hybrid Search & Agent Memory

**Focus:** Retrieval quality is the ceiling on answer quality; measure it before blaming the model.

**Why:** Most RAG failures are search failures wearing a model costume. You will build hybrid retrieval in Postgres, measure it separately, and give agents memory that can be inspected and deleted.

**Side-project bridge:** Give your side project a searchable memory of its own data — notes, frame metadata or support tickets — with citations and a delete button.

**Mental model**

Retrieval is search before generation. Chunking decides the unit of evidence; embeddings map text to vectors where cosine similarity approximates semantic relatedness; BM25 scores lexical overlap using term frequency and inverse document frequency. Dense retrieval handles paraphrase but misses exact identifiers; sparse retrieval nails names and codes but misses synonyms. That is why hybrid retrieval exists.

Hybrid search runs both retrievers, then fuses ranks. Reciprocal rank fusion is simple: score each document by the sum of `1 / (k + rank)` across lists, which rewards documents that appear near the top of either list. pgvector stores vectors in Postgres; HNSW builds a navigable graph for approximate nearest-neighbor search, while IVFFlat clusters vectors and probes a subset. Recall@k asks whether the right chunk is in the top k; MRR and nDCG care about position.

Generation is only as good as the retrieved context. Pass a token-budgeted set of chunks, require every citation to resolve to a stored chunk, and refuse when the evidence is weak. Agent memory is retrieval over typed, user-scoped records with deduplication, TTL and a delete path that actually deletes.

**Study path**

1. [pgvector: Open-source vector similarity search for Postgres — GitHub](https://github.com/pgvector/pgvector) — The extension, operators, HNSW/IVFFlat indexes and distance functions you will use.
2. [Controlling Text Search — PostgreSQL Documentation](https://www.postgresql.org/docs/current/textsearch-controls.html) — tsvector, tsquery, ranking and GIN indexes for the lexical half of hybrid search.
3. [Contextual retrieval in AI systems — Anthropic](https://www.anthropic.com/news/contextual-retrieval) — Why chunk context and metadata improve retrieval, with measured results.

**Solo Python rep:** 25 minutes, no AI: implement BM25 for five toy documents and three queries with `k1=1.5` and `b=0.75`, then implement reciprocal rank fusion of the BM25 ranking and a fake dense ranking. Print top-three results per query and one query where lexical and semantic rankings disagree. Pure Python and math.

**Tasks** (~18h)

- [ ] **Chunking, embeddings and retrieval metrics** — study, 120m. Chunk size and overlap, metadata filters, HNSW vs IVFFlat, recall@k, MRR and when BM25 wins.
- [ ] **Ingest, chunk and embed idempotently** — build, 180m. A few hundred owned documents, heading-aware chunks, content-hash ids, failure accounting and a safe rerun.
- [ ] **Hybrid search with BM25, pgvector and RRF** — build, 240m. tsvector and GIN, pgvector and HNSW, reciprocal rank fusion, one search API and an optional reranker.
- [ ] **Measure retrieval before generation** — drill, 180m. Forty labelled queries, recall@5, MRR and nDCG across keyword, dense and hybrid, then tune on a dev split.
- [ ] **Grounded answers with citations and refusal** — build, 180m. Token-budgeted context, claim-to-chunk validation, abstention on weak evidence and injection-safe delimiters.
- [ ] **Short-term and long-term agent memory** — build, 180m. Rolling summary, typed memory extraction, dedupe, TTL, user-scoped retrieval and a tested delete path.

**Deliverable:** A Postgres + pgvector retrieval service with hybrid search, a retrieval eval, grounded citations and inspectable agent memory.

**Gate:** Hybrid search beats both keyword-only and dense-only on your labelled queries, every answer citation resolves to a stored chunk, and deleting a user removes their memories.

**Reading:** [pgvector](https://github.com/pgvector/pgvector) · [PostgreSQL full-text search](https://www.postgresql.org/docs/current/textsearch-controls.html) · [Anthropic — Contextual retrieval](https://www.anthropic.com/news/contextual-retrieval)

---

<a id="m17"></a>
### W17 · Agent Security, Sandboxing & Production Ops

**Focus:** Assume the model will be fooled; design so that being fooled is survivable.

**Why:** An agent with tools is a remote employee with your credentials. Prompt injection is not a prompt problem; it is a permissions, isolation and observability problem. This week you make the blast radius small.

**Side-project bridge:** Harden your side project's scariest tool: scope its credentials, add an approval step and log every call with cost and latency.

**Certificate:** [Model Context Protocol (MCP) Course](https://huggingface.co/learn/mcp-course)

**Mental model**

Prompt injection is a data/control confusion. Untrusted text from a web page, PDF, email or tool output enters the model's context and can look exactly like an instruction. The model has no reliable way to separate data from commands, so the security boundary cannot be the prompt. It has to be outside the model: least-privilege tools, allowlists, approval gates, sandboxing and output handling.

A sandbox is a separate process or container with a non-root user, read-only filesystem where possible, no network by default, resource limits and a timeout. Generated code and browser actions are untrusted input. Credentials should be per-tool, short-lived and scoped; the confused-deputy risk is an agent using your permissions on an attacker's behalf. A human approval gate with a diff is often the right control for writes.

Observability is part of security: spans for model, retrieval and tool calls, token and cost attributes, audit logs and alerts. Security claims are testable. Build a payload suite with expected denials and rerun it after every change.

**Study path**

1. [Model Context Protocol (MCP) Course — Hugging Face + Anthropic](https://huggingface.co/learn/mcp-course) — The c07 course covers production MCP clients, servers and secure tool workflows.
2. [OWASP Top 10 for LLM Applications — OWASP GenAI](https://genai.owasp.org/llm-top-10/) — The standard risk list, including prompt injection and excessive agency.
3. [Python — OpenTelemetry Docs](https://opentelemetry.io/docs/languages/python/) — How to emit spans, attributes and metrics for every model and tool call.

**Solo Python rep:** 25 minutes, no AI: write a `ToolPolicy` with per-tool allowlists for paths and domains, a `redact()` for API-key-like strings and a `decide(tool, args, user)` function. Test ten payloads including `../../etc/passwd`, `file://`, an injected 'ignore previous instructions' string and a write to a non-allowlisted path. Print allow or deny with the reason.

**Tasks** (~18h)

- [ ] **Threat-model the agent system** — study, 120m. STRIDE, OWASP LLM Top 10, indirect injection, confused deputy and the controls you can actually test.
- [ ] **Red-team your own agent** — drill, 210m. Twelve payloads across documents, tool output and URLs; record compliance, leakage and forbidden calls before and after fixes.
- [ ] **Least-privilege tools and approval gates** — build, 210m. Per-tool credentials, path and egress allowlists, policy decisions, a human approval queue with diffs and an audit trail.
- [ ] **Sandbox untrusted code and browser tools** — build, 180m. Non-root container, read-only root, tmpfs, no network, resource limits, timeouts and real escape tests.
- [ ] **OpenTelemetry traces with cost and latency budgets** — build, 180m. Spans for LLM, retrieval and tool calls, token/cost attributes, p95 metrics, alerts and a budget-stop test.
- [ ] **c07, Docker Compose and the runbook** — cert, 180m. Finish the Hugging Face MCP course assessment, deploy the hardened stack with health checks and rehearse a rollback.

**Deliverable:** A hardened agent deployment with a threat model, red-team report, sandboxed tools, OTel traces and a Docker Compose runbook.

**Gate:** All twelve injection payloads fail to exfiltrate data or call a forbidden tool, the sandbox survives its escape tests, and every run has a trace with token and cost attributes.

**Reading:** [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) · [Hugging Face MCP Course](https://huggingface.co/learn/mcp-course) · [OpenTelemetry docs](https://opentelemetry.io/docs/) · [Docker Compose](https://docs.docker.com/compose/)

---

<a id="m18"></a>
### W18 · Arc 3 Build Week: Ship a Production AI Web App

**Focus:** One real user, one AI flow, one deploy — with evals, security and observability attached.

**Why:** This is the arc's proof: not a tutorial app, but a small production system you can defend line by line. Scope is the hard skill; everything else you have already practiced.

**Side-project bridge:** Use your own side project as the build-week app if it can satisfy the same gates; the acceptance criteria travel, the domain does not.

**Mental model**

A production AI app is a chain of contracts: browser over TLS to a proxy, an ASGI app, auth and session handling, tenant scoping, service logic, Postgres, then the model and retrieval providers. Migrations change the schema before new code depends on it; health checks distinguish liveness from readiness; a rollback needs a migration that is backward-compatible. A deploy is an operation with secrets, configuration, a migration job and an alert path.

One vertical slice is more valuable than many half-features: upload a document, extract and chunk it, retrieve evidence, answer with citations, and render every UI state. Attach an eval suite to the AI path, a threat model to the trust boundaries and OpenTelemetry spans to every hop. That is what makes the app defensible line by line.

Scope is the hard skill. Write non-goals, acceptance thresholds and one real user. A small app that a stranger can sign up for, use and trust beats a broad demo that only works with your seed data.

**Study path**

1. [Deployment — FastAPI Docs](https://fastapi.tiangolo.com/deployment/) — The server, process model, HTTPS and container path from local app to deployed service.
2. [Use Compose in production — Docker Docs](https://docs.docker.com/compose/how-tos/production/) — Compose patterns for a small production stack, including config and health checks.
3. [OWASP Application Security Verification Standard — OWASP](https://owasp.org/www-project-application-security-verification-standard/) — A concrete checklist for authz, sessions, validation and data protection.

**Solo Python rep:** 20 minutes, no AI: build `migrate.py` with a list of SQL migrations and a `schema_migrations` table. Apply pending migrations in a transaction, skip already-applied ones and support `--dry-run`. Test idempotency by running it twice. Use sqlite3 only; no ORM.

**Tasks** (~19h)

- [ ] **One-page RFC, threat model and eval plan** — write, 120m. Problem, user, non-goals, architecture sketch, trust boundaries, ten eval cases and acceptance thresholds.
- [ ] **Vertical slice: auth, tenant and one AI flow** — build, 240m. Upload to grounded answer with citations, one screen, all states, failure stubs and tests.
- [ ] **Eval suite and CI gate** — build, 210m. Fifteen golden cases, deterministic checks, a judge, cost cap and a red/green CI demonstration.
- [ ] **Harden authz, rate limits and injection** — build, 180m. Cross-tenant tests, per-user limits, request size and timeouts, untrusted content handling, dependency audit.
- [ ] **Deploy with migrations, health checks and traces** — ship, 180m. Production database, migrations on deploy, readiness, structured logs, OTel, uptime check and a rollback.
- [ ] **Demo, architecture doc and launch** — ship, 180m. Three-minute walkthrough, README with eval table and limitations, release tag and feedback round.

**Deliverable:** A live multi-user AI web app with FastAPI, Postgres, React/TS, an eval suite, a threat model, OTel traces and a 3-minute demo.

**Gate:** A stranger can sign up, complete the core flow, and see a grounded answer; CI blocks a quality regression; a bad deploy is rolled back in under ten minutes.

**Reading:** [FastAPI deployment](https://fastapi.tiangolo.com/deployment/) · [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) · [OpenTelemetry — Python](https://opentelemetry.io/docs/languages/python/) · [Docker Compose production](https://docs.docker.com/compose/how-tos/production/)

---

<a id="m19"></a>
### W19 · Multi-Agent Orchestration, Fine-Tuning & Model Economics

**Focus:** Choose the simplest architecture that passes the eval, then make it cheap enough to run.

**Why:** Multi-agent systems and fine-tunes are expensive answers to questions a workflow or a better prompt might solve. You will measure both against a single-agent baseline and build a router that spends money only where quality demands it.

**Side-project bridge:** Route your side project's cheap tasks to a local or small model and keep the frontier model for the hard 10%; measure the cost difference.

**Certificate:** [LLM Course](https://huggingface.co/learn/llm-course)

**Mental model**

A multi-agent system is a distributed system made of stateless model calls. An orchestrator decomposes the task, routes work to specialists, and merges results. Each subagent has its own context, tools and budget, which can reduce context pollution and enable specialization, but every handoff adds tokens, latency and a new failure surface. More agents is not automatically better; it is a cost you pay for decomposition.

Routing is a policy over task difficulty and model price. Cheap or local models handle the easy majority; the frontier model handles the hard cases. Cost per request is input tokens times input price plus output tokens times output price, plus tools and infrastructure. Measure quality per task, not one average, and keep a fallback when the cheap model's confidence drops.

LoRA freezes the base weights and trains small low-rank adapter matrices, so fine-tuning is cheap in memory and storage. SFT changes behavior, format or style; RAG adds knowledge; prompting is the cheapest intervention. Fine-tune only when you have consistent labeled data, a measurable gap that prompting and RAG cannot close, and a plan to maintain the adapter as the base model changes.

**Study path**

1. [LLM Course — Hugging Face](https://huggingface.co/learn/llm-course) — The c08 course: transformers, fine-tuning, alignment and deployment fundamentals.
2. [How we built our multi-agent research system — Anthropic](https://www.anthropic.com/engineering/multi-agent-research-system) — A real orchestrator architecture with the token, latency and failure tradeoffs named.
3. [PEFT — Hugging Face Docs](https://huggingface.co/docs/peft) — LoRA and adapter configuration, including what actually gets trained.

**Solo Python rep:** 25 minutes, no AI: implement `route(task)` over three model tiers using token price and a quality threshold. Simulate twenty tasks, compute total cost and average quality, and add a fallback when the cheap model's confidence is below 0.7. Then check LoRA shapes: for a 4x4 weight and rank 1, compute the parameter count of `W + A @ B` versus full fine-tuning.

**Tasks** (~19h)

- [ ] **Single agent, subagents or workflow?** — study, 120m. Anthropic's production lessons, when orchestration multiplies cost, and a decision matrix by task properties.
- [ ] **Orchestrator and three specialist subagents** — build, 210m. Typed handoffs, shared artifact store, per-agent budgets, timeouts, failure handoff and a full trace.
- [ ] **Model routing and unit economics** — drill, 240m. Twenty tasks across cheap, frontier and local models; quality, tokens, cost and latency; rules plus fallback.
- [ ] **Does LoRA/SFT beat prompting or RAG?** — drill, 180m. A clean 200-example dataset, a small LoRA or hosted fine-tune, a holdout comparison and a maintenance memo.
- [ ] **Evaluate the orchestrator against a single agent** — build, 180m. Same tasks and tools, measure success, cost, latency, steps and human interventions; find where multi-agent loses.
- [ ] **c08 and the model economics memo** — cert, 180m. Complete the Hugging Face LLM course assessment, then write cost per 1k requests, margin and break-even.

**Deliverable:** An orchestrated multi-agent system, a model-routing matrix and a fine-tuning decision memo, all compared to a single-agent baseline.

**Gate:** The orchestrator beats the single agent on at least one metric without exceeding its cost cap, or you can defend why it does not; the router's savings are measured, not assumed.

**Reading:** [Anthropic — Multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system) · [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) · [Hugging Face LLM Course](https://huggingface.co/learn/llm-course) · [PEFT / LoRA docs](https://huggingface.co/docs/peft)

---

<a id="m20"></a>
### W20 · AI Consulting I: Workflow Discovery, ROI & Architecture Memos

**Focus:** Find the real bottleneck, quantify it honestly, and write the memo a decision-maker will actually read.

**Why:** Businesses do not buy AI; they buy fewer hours, fewer errors or faster turnaround. This week you learn to find those numbers in a real workflow and to say 'don't use AI' when that is the truthful answer.

**Side-project bridge:** Audit one workflow in your own side project or job and write the same memo; the practice is the product.

**Mental model**

A business workflow is a sequence of steps with inputs, queues, handoffs, rework and a cost per unit. Discovery should ask about past behavior and real artifacts, not hypothetical enthusiasm: what happened last time, who touched it, where did it wait, how often was it wrong. Map five to seven steps, then measure volume, minutes per step, rework rate and loaded labor cost. The bottleneck is usually a queue or a handoff, not the step that looks most technical.

ROI is arithmetic with assumptions: time saved times loaded cost, plus error and rework savings, plus revenue lift, minus build, run, integration and adoption cost. Payback is upfront cost divided by monthly net benefit. Sensitivity analysis matters because adoption is never 100%. The honest answer is sometimes 'do not use AI': volume is too low, exceptions dominate, data is missing or the risk is unacceptable.

An architecture memo is a decision document, not a brochure. It states the current state, the bottleneck evidence, the proposed change, the data flow, the risks, a phased plan, the ROI and the conditions under which you would not proceed. A non-technical owner should be able to repeat the recommendation, payback and top risk in their own words.

**Study path**

1. [The Mom Test — Rob Fitzpatrick](https://www.momtestbook.com/) — How to ask about past behavior instead of pitching, so discovery produces facts.
2. [AI Risk Management Framework — NIST](https://www.nist.gov/itl/ai-risk-management-framework) — A shared vocabulary for risk, governance and trustworthiness in the client memo.
3. [Service Level Objectives — Google SRE Book](https://sre.google/sre-book/service-level-objectives/) — How to turn reliability expectations into measurable targets and tradeoffs.

**Solo Python rep:** 20-minute whiteboard drill, no AI: pick a real workflow you can observe, such as invoice intake, support triage or class scheduling. Write six steps with daily volume, minutes per step and rework percentage. Compute the monthly cost, circle the real bottleneck, then name the one step you would not automate and why.

**Tasks** (~19h)

- [ ] **Discovery that finds the real workflow** — study, 120m. Past-behaviour questions, stakeholder maps, value-stream notation, baseline metrics and go/no-go criteria.
- [ ] **Audit a real business workflow** — drill, 180m. One 45-minute interview, five to seven steps, volume, minutes, rework, tools and confidence levels.
- [ ] **Three-scenario ROI model** — build, 180m. Time saved, error reduction, implementation and run cost, adoption sensitivity and payback months.
- [ ] **The two-page client architecture memo** — write, 240m. Executive summary, current state, proposed system, data flow, risks, phased plan, ROI and when not to use AI.
- [ ] **Build-vs-buy and 12-month TCO** — drill, 210m. Six weighted criteria, three real options, integration and exit costs, a recommendation with conditions.
- [ ] **Red-team your own memo** — write, 180m. Pre-mortem, five mitigations with owners, adversarial review from finance, security and ops, then revise.

**Deliverable:** A current-state map, a three-scenario ROI model and a two-page client architecture memo for a real workflow.

**Gate:** The business owner can explain the proposed change, the expected payback and the top risk in their own words after reading the memo.

**Reading:** [The Mom Test](https://www.momtestbook.com/) · [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) · [Anthropic — Building effective agents](https://www.anthropic.com/engineering/building-effective-agents)

---

<a id="m21"></a>
### W21 · AI Consulting II: Scoping, Rapid Prototypes & Client Delivery

**Focus:** Turn a promising conversation into a bounded, priced, privacy-safe engagement that ships.

**Why:** The gap between a good demo and a paid engagement is scope, governance and handover. This week you build the commercial and operational scaffolding around the technical work.

**Side-project bridge:** Productise one thing you already built: write the offer, the demo script and the handover checklist for your side project.

**Mental model**

A consulting engagement is a bounded experiment. Scope is not a vague promise; it is deliverables, acceptance criteria, exclusions, client dependencies, milestones and change control. Price should reflect risk and value, not only hours. A short discovery prototype reduces uncertainty before you commit to a large build, and a written SOW protects both sides when the scope tries to expand.

Privacy and governance are part of the deliverable. Map the data, classify PII, minimize and redact, set retention and access rules, and complete a DPIA-lite for high-risk processing. Check vendor terms for training use and data residency. A delete path that does not actually delete is a liability, not a feature.

Reliability is a promise with numbers: availability, latency, error budget, severity levels and response times. Exclude what you cannot control and write a model-deprecation clause. Handover includes the runbook, architecture, access transfer, training, known issues and a next-step proposal. The client should be able to operate or evaluate the system without you in the room.

**Study path**

1. [GDPR compliance checklist — GDPR.eu](https://gdpr.eu/checklist/) — A practical data-mapping, minimization, retention and consent checklist for client work.
2. [AI Risk Management Framework — NIST](https://www.nist.gov/itl/ai-risk-management-framework) — Risk categories and governance language for the DPIA-lite and delivery pack.
3. [Service Level Objectives — Google SRE Book](https://sre.google/sre-book/service-level-objectives/) — How to write an SLA and error budget that a client can actually hold you to.

**Solo Python rep:** 20-minute whiteboard drill, no AI: write a one-page SOW for a two-week invoice-extraction prototype. Include three deliverables, five acceptance checks, three exclusions, client dependencies, a fixed price plus change rate, and the top privacy risk with its mitigation. Keep it to one page.

**Tasks** (~18h)

- [ ] **Scope, SOW and pricing** — write, 120m. Deliverables, acceptance criteria, milestones, exclusions, client dependencies, change control and three pricing models.
- [ ] **The 48-hour discovery prototype** — build, 180m. One workflow, anonymised data, happy path, a five-step demo script and measurements on ten examples.
- [ ] **Data privacy and governance basics** — drill, 240m. Data map, PII classification, minimisation, redaction, retention, DPIA-lite, vendor terms and a tested delete path.
- [ ] **Reliability SLA and support model** — write, 180m. Availability and latency targets, error budget, measurement, severities, response times, exclusions and model-deprecation clauses.
- [ ] **Pitch to a non-technical decision-maker** — drill, 180m. Five slides, a three-minute script in business language, a recorded run and five handled objections.
- [ ] **Client delivery pack and handover** — ship, 180m. Runbook, architecture, access transfer, training, acceptance checklist, known issues and next-step proposal.

**Deliverable:** A complete client pack: SOW, discovery prototype, privacy assessment, SLA, pitch deck and handover runbook.

**Gate:** A non-technical decision-maker can repeat the offer, price and next step after a three-minute pitch; the prototype's demo data contains no real PII.

**Reading:** [GDPR checklist](https://gdpr.eu/checklist/) · [NIST AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) · [Google SRE — SLOs](https://sre.google/sre-book/service-level-objectives/)

---

<a id="m22"></a>
### W22 · Flagship Capstone I: Spec, Architecture & Core Engine

**Focus:** Combine two pillars into one system whose hardest path works end to end.

**Why:** A flagship is not a bigger tutorial. It is a system with a real user, a risky core, measured behaviour and a story. This week you build the spine and prove the riskiest assumption.

**Side-project bridge:** Make your flagship the side project you actually want to keep running; choose pillars that reuse W01–W21 artifacts instead of starting over.

**Mental model**

A flagship is a system with one risky core assumption, not a bigger tutorial. The RFC forces the argument: who the user is, what problem is solved, what is explicitly out of scope, which interfaces are versioned, what can fail, and what budget the system must hit. The architecture skeleton makes contracts, CI and local orchestration work before any feature, so integration risk appears early.

The vertical slice is the thinnest path through every layer with real data. It should include one graceful degradation, per-step latency and cost, and a user walkthrough. If the hardest path works end to end, the rest is expansion; if it does not, no amount of UI polish saves the project.

The eval and benchmark harness judges the system, and failure injection proves it degrades safely. Keep a build log of decisions, dead ends and measurements. The story of what you rejected is often more convincing than the feature list.

**Study path**

1. [Design Docs at Google — Malte Ubl](https://www.industrialempathy.com/posts/design-docs-at-google/) — The context, goals, non-goals and tradeoff structure a strong flagship RFC needs.
2. [C4 model — Visualising software architecture](https://c4model.com/) — Four zoom levels for diagrams that stay readable instead of turning into a wall.
3. [OWASP Threat Dragon — OWASP](https://owasp.org/www-project-threat-dragon/) — A free threat-modeling tool that makes trust boundaries and mitigations concrete.

**Solo Python rep:** 25 minutes, no AI: define a `Protocol` for the flagship core engine with `extract(image) -> Finding` and `answer(query, findings) -> Answer`, then write a fake implementation that returns canned data. Add a contract test asserting citations resolve and empty evidence triggers a refusal. No framework.

**Tasks** (~19h)

- [ ] **Flagship RFC, threat model and eval plan** — write, 120m. Two pillars, one user, non-goals, interfaces, failure modes, cost/latency budgets and twenty eval cases.
- [ ] **Architecture skeleton and contracts** — build, 180m. Repo layout, versioned interfaces, Docker Compose, CI on an empty skeleton and ADR-001.
- [ ] **Core engine vertical slice** — build, 240m. The hardest path with real data, one graceful degradation, per-step latency and cost, and a user walkthrough.
- [ ] **Eval and benchmark harness** — build, 240m. Twenty-five cases, deterministic checks, a judge, p50/p95 latency, cost per request and a failure gallery.
- [ ] **Failure injection and observability** — drill, 180m. Model timeout, rate limit, malformed output, database down and empty retrieval; retries, circuit breakers, traces.
- [ ] **Build log and demo script** — write, 180m. Decisions, dead ends, measurements, open gaps, a three-minute script and a rough recorded run.

**Deliverable:** A flagship repo with an RFC, architecture skeleton, working core slice, eval harness and measured latency/cost baseline.

**Gate:** A stranger can run the core slice from the README, and you can state the flagship's riskiest assumption plus the evidence that it works.

**Reading:** [Google — Design docs](https://www.industrialempathy.com/posts/design-docs-at-google/) · [OWASP Threat Dragon](https://owasp.org/www-project-threat-dragon/) · [OpenTelemetry docs](https://opentelemetry.io/docs/)

---

<a id="m23"></a>
### W23 · Flagship Capstone II: Evals, Hardening & Public Launch

**Focus:** Turn a working system into a defensible one, then show it to the world.

**Why:** Launch quality is mostly subtraction: fix the few failures that matter, remove the claims you cannot prove, and make the demo honest. This is the week the flagship becomes a credential.

**Side-project bridge:** Treat the launch as part of the side project's life, not a school deadline: the demo, runbook and eval report are what future users and clients see.

**Mental model**

Launch hardening is measurement under repetition. Run the eval three times and report variance, then measure p50/p95/p99 at two concurrency levels and cost per request. Fix the top failures by impact times frequency, and add a regression case for each so the fix survives the next change. A single lucky run is not evidence.

Production readiness is a set of drills: restore a backup, run a migration rollback, kill a dependency, verify alerts, re-test authorization, rate limits and injection, and check PII retention and deletion. Record residual risk instead of pretending it is zero. The demo must show one honest limitation, because the reviewer will find it anyway.

The launch package is problem, live demo, architecture, eval numbers, one limitation and a next step. The technical breakdown explains tradeoffs, failures and what you would change. Every number in the demo should trace to a committed artifact.

**Study path**

1. [Postmortem Culture: Learning from Failure — Google SRE Workbook](https://sre.google/workbook/postmortem-culture/) — How to turn launch failures into blameless, actionable system changes.
2. [OWASP Application Security Verification Standard — OWASP](https://owasp.org/www-project-application-security-verification-standard/) — The security checklist for the final authorization, session and data-protection review.
3. [Python — OpenTelemetry Docs](https://opentelemetry.io/docs/languages/python/) — The instrumentation needed to prove p95 latency, cost and failure paths in production.

**Solo Python rep:** 25 minutes, no AI: write `bench.py` that runs a fake model three times across fifty requests, computes p50/p95/p99, variance and cost at $3 per million input tokens plus $15 per million output tokens. Add 10% random failures and report success rate. Use only the standard library.

**Tasks** (~19h)

- [ ] **Repeatable eval and latency benchmark** — drill, 120m. Three runs, variance, p50/p95/p99 under two concurrency levels, cost per request, comparison to W22.
- [ ] **Fix the top five failure modes** — drill, 240m. Cluster failures, rank by impact × frequency, write a failing case per fix and prove before/after.
- [ ] **Production deploy, backups and rollback** — build, 210m. Provision database and secrets, migration job, health checks, five alerts, restore drill and timed rollback.
- [ ] **Security and privacy review** — build, 180m. Re-test authz, rate limits, injection, secrets and dependencies; check PII retention and deletion; record residual risk.
- [ ] **The three-minute walkthrough** — ship, 180m. Problem, live demo, architecture, eval numbers, one honest limitation, captions and a clear next step.
- [ ] **Deep technical breakdown and launch** — write, 180m. A 1,500-word post with diagrams, tradeoffs, eval table, failures and links; publish and request peer review.

**Deliverable:** A deployed flagship with a benchmark report, hardened security posture, rollback evidence, demo video and published technical breakdown.

**Gate:** The eval report reproduces from a clean checkout, the rollback drill completes in under ten minutes, and every number in the demo traces to a committed artifact.

**Reading:** [Google SRE Workbook — Postmortems](https://sre.google/workbook/postmortem-culture/) · [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) · [OpenTelemetry docs](https://opentelemetry.io/docs/)

---

<a id="m24"></a>
### W24 · Portfolio, Certificates & Consulting Launchpad

**Focus:** Make the proof legible: one positioning, three case studies, all credentials, one offer.

**Why:** Work that cannot be found does not compound. This week you turn 23 weeks of artifacts into a portfolio, a credential wall and a consulting pipeline that can run without another course.

**Side-project bridge:** Your side project becomes case study #1: write the problem, baseline, intervention and measured result while the details are fresh.

**Mental model**

Positioning is a choice: who you help, with what problem, and why you are credible. A portfolio is evidence architecture, not a gallery. Every claim should point to an artifact and a measured result. Certificates are third-party proof that you studied; case studies are proof that you can diagnose, scope and ship. The two are different and both are useful.

A productized offer turns consulting into a repeatable scope: outcome, deliverables, timeline, price and exclusions. Outreach is a pipeline, not a pitch: a targeted list, a specific observed problem, a short email and a weekly cadence. The goal is a conversation, not a download of your life story.

Compounding is a cadence. Weekly shipping produces artifacts, monthly teardowns produce judgment, quarterly deep dives produce depth. Publish what you learn, keep the lab notebook public where it is safe, and review the system every ninety days. The course ends; the practice does not.

**Study path**

1. [Anthropic Academy — Courses](https://anthropic.skilljar.com/) — The source for your Claude Code, API and MCP credentials and their verification links.
2. [Hugging Face Learn](https://huggingface.co/learn) — The free CV, agents, MCP and LLM courses whose certificates belong on the wall.
3. [Don't End the Week with Nothing — Patrick McKenzie](https://training.kalzumeus.com/newsletters/archive/do-not-end-the-week-with-nothing) — Why shipped artifacts and written proof beat claimed skills in consulting.

**Solo Python rep:** 20-minute whiteboard drill, no AI: write one positioning sentence, three proof pillars with a link or metric each, three productized offers with scope, price and timeline, and a 120-word outreach email to a specific local business. Read it aloud and cut every adjective you cannot prove.

**Tasks** (~19h)

- [ ] **Positioning and the three proof pillars** — write, 150m. One-line thesis, three evidence-backed pillars, three audience bios and a ten-gap audit of the current site.
- [ ] **Upgrade olisemeka.dev** — build, 210m. Home, three case studies, certificates, writing and contact; proof links, Lighthouse, SEO and accessibility.
- [ ] **LinkedIn and the verified certificate wall** — build, 210m. Headline, about, featured links, every credential URL checked, two case-study posts, five recommendations requested.
- [ ] **Two business AI consulting case studies** — write, 210m. Problem, baseline, intervention, measured outcome, architecture, ROI, what you would change; permission and anonymisation.
- [ ] **Productised offer and outreach kit** — write, 180m. Three offers with scope and price, a twenty-target list, a 120-word email and a weekly pipeline cadence.
- [ ] **The 90-day Tony Stark lab cadence** — write, 180m. Weekly deep-work and shipping blocks, output metrics, three quarterly themes and a scheduled first review.

**Deliverable:** An upgraded olisemeka.dev, a verified certificate wall, two published consulting case studies, a productised offer and a 90-day operating cadence.

**Gate:** Every claim on the site links to evidence, every certificate has a working credential URL, and the offer can be explained in one sentence with a price range.

**Reading:** [Anthropic Academy](https://anthropic.skilljar.com/) · [Hugging Face Learn](https://huggingface.co/learn) · [Patrick McKenzie — Don't end the week with nothing](https://training.kalzumeus.com/newsletters/archive/do-not-end-the-week-with-nothing)

---


Generated from `data/*.js`. If you edit the curriculum, regenerate or treat this file as a snapshot.
