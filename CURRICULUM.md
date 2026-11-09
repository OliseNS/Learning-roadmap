# Curriculum Index

> Generated from the tracker data. This is the map; `PLAN.md` is the reasoning and the website is the instrument.

**42 weeks · 42 modules · 251 tasks · ~563 task-hours · 9 projects · 7 phases**

| Phase | Weeks | Theme | Modules |
| --- | --- | --- | --- |
| **01 Operator** | 1–3 | Earn your tools. | M01–M03 |
| **02 Fluency** | 4–10 | Make the languages disappear. | M04–M10 |
| **03 Builder** | 11–17 | Ship software people can use. | M11–M17 |
| **04 AI Engineer** | 18–28 | Rebuild CS146S as a build-first lab. | M18–M28 |
| **05 Production** | 29–33 | Make AI systems boring. | M29–M33 |
| **06 Mastery** | 34–36 | Prove it, then position it. | M34–M36 |
| **07 Vision** | 37–42 | Teach machines to see. | M37–M42 |

Each module lists its focus, deliverable, task count and estimated task hours. The website adds tasks, gates, readings and notes.

## 01 · Operator — Weeks 1–3

A fast inner loop, a terminal you can script, git you can trust, and the habit of reading real codebases.

| Week | Module | Focus | Deliverable | Tasks | Est. |
| --- | --- | --- | --- | --- | --- |
| 01 | [The Workbench](#m01) | Turn your machine into an instrument: terminal, git, editor, debugger. | A dotfiles repo with a tested bootstrap script and a tools.md manifest. | 6 | 13h |
| 02 | [The Inner Loop](#m02) | Tests, debuggers, logs, and the discipline of a ten-minute feedback loop. | Two kata repos with CI, plus a written inner-loop baseline. | 6 | 11h |
| 03 | [Reading Code & First PR](#m03) | Learn to read systems, then make a small real contribution. | A public PR (merged or reviewed) plus a codebase map. | 6 | 13h |

## 02 · Fluency — Weeks 4–10

Python and TypeScript deep enough that syntax stops costing you attention — types, async, packaging, runtime boundaries.

| Week | Module | Focus | Deliverable | Tasks | Est. |
| --- | --- | --- | --- | --- | --- |
| 04 | [Python: The Data Model](#m04) | Objects, protocols, iteration and context managers — the parts that make code feel native. | A py-kata repo with 20 exercises and one refactored package. | 6 | 11h |
| 05 | [Python: Types That Pay Rent](#m05) | Static typing that catches real bugs without turning code into ceremony. | A strictly typed package with zero mypy errors and a published decision guide. | 6 | 10h |
| 06 | [Python: Async, Performance & Packaging](#m06) | Concurrency you can reason about, performance you can measure, packages others can install. | A published package with benchmarks and a README a stranger can follow. | 6 | 11h |
| 07 | [TypeScript: The Type System I](#m07) | Structural typing, narrowing, generics, and the discipline of unknown. | A ts-kata repo with a state machine and a typed client. | 6 | 10h |
| 08 | [TypeScript: The Type System II](#m08) | Conditional, mapped and template-literal types — and when not to use them. | A typed library plus a published explainer. | 6 | 12h |
| 09 | [Runtime Boundaries](#m09) | Types end at the network. Validate everything that crosses. | A monorepo with contract, server, client and CI. | 6 | 11h |
| 10 | [Polyglot Judgment](#m10) | Build the same service twice and let the differences teach you. | A polyglot repo plus a comparison essay. | 5 | 12h |

## 03 · Builder — Weeks 11–17

APIs, Postgres, React, auth, tests, CI, deploy and operate — two real applications, production-shaped.

| Week | Module | Focus | Deliverable | Tasks | Est. |
| --- | --- | --- | --- | --- | --- |
| 11 | [HTTP & API Design](#m11) | Design APIs people can use without reading your source. | A documented FastAPI service with OpenAPI and contract tests. | 6 | 11h |
| 12 | [Postgres & Data Modeling](#m12) | Model data so the database enforces your invariants. | A schema, a migration suite and a query-performance notebook. | 6 | 13h |
| 13 | [Frontend Foundations](#m13) | React, state, forms and accessibility — the parts users actually feel. | An accessible React frontend integrated with a real API. | 6 | 13h |
| 14 | [Full-stack TypeScript](#m14) | One language, two runtimes: server rendering, server actions and typed boundaries. | A full-stack TypeScript slice deployed to a preview URL. | 6 | 13h |
| 15 | [Testing & CI/CD](#m15) | A test suite is a product feature: fast, trustworthy and hard to ignore. | A CI pipeline with required checks and a documented test strategy. | 6 | 12h |
| 16 | [Secure Defaults](#m16) | Threat model first, then write code that fails safely. | A threat model, fixed vulnerabilities and scanning in CI. | 6 | 13h |
| 17 | [Deploy & Operate](#m17) | Ship it, watch it, roll it back. | A live URL, a dashboard, a runbook and a completed rollback drill. | 6 | 14h |

## 04 · AI Engineer — Weeks 18–28

LLMs, prompting as experiment, agents, MCP, context engineering, agent management, security, review, app generation, ops.

| Week | Module | Focus | Deliverable | Tasks | Est. |
| --- | --- | --- | --- | --- | --- |
| 18 | [How LLMs Actually Work](#m18) | Mental models that predict failures before you run the prompt. | LLM field notes plus a cost/latency router with a recommendation. | 6 | 12h |
| 19 | [Prompting as Experiment](#m19) | From prompt vibes to measured prompt engineering. | A playground, a golden set and prompt CI. | 6 | 15h |
| 20 | [Anatomy of an Agent](#m20) | Build the loop yourself before you let a framework hide it. | An agent-zero repo with traces and an eval suite. | 6 | 14h |
| 21 | [MCP: The Tool Port](#m21) | Connect agents to your systems through one protocol with a real security model. | A published MCP server, a client demo and a threat model. | 6 | 14h |
| 22 | [Context Engineering](#m22) | Control what the model knows. It is the highest-leverage skill in the course. | Context Forge v0 plus a spec-to-feature case study. | 6 | 14h |
| 23 | [The Agent Manager](#m23) | Direct agents like a tech lead, not a typist. | An agent playbook and a measurement report. | 6 | 14h |
| 24 | [The Modern Terminal](#m24) | Automate the shell and build CLIs agents can actually drive. | A CLI, a hook suite and a sandbox recipe. | 6 | 12h |
| 25 | [Security of AI-Generated Code](#m25) | AI writes confidently; attackers exploit confidently. | An agent threat model, a hardened pipeline and an audit report. | 6 | 16h |
| 26 | [Code Review & Software Support](#m26) | Reviewing AI code is a different sport. | A review rubric, a defect taxonomy and a docs kit. | 6 | 13h |
| 27 | [Automated App Building](#m27) | Generate fast, then earn the right to ship. | A generated app shipped to production with a hardening log. | 6 | 15h |
| 28 | [Ops for AI Systems](#m28) | Watch quality, not just uptime. | An instrumented AI service, a dashboard, a runbook and a postmortem. | 6 | 15h |

## 05 · Production — Weeks 29–33

Evals, retrieval, reliability, performance and platform leverage. The difference between a demo and a product.

| Week | Module | Focus | Deliverable | Tasks | Est. |
| --- | --- | --- | --- | --- | --- |
| 29 | [Evals That Change Decisions](#m29) | Evals are tests for non-deterministic systems. | An eval suite, a calibration report and a CI gate. | 6 | 14h |
| 30 | [RAG & Retrieval](#m30) | Retrieval quality is the ceiling on answer quality. | A retrieval service with an evaluation dashboard. | 6 | 14h |
| 31 | [Agent Reliability](#m31) | Make agents boring: bounded, observable, recoverable. | A reliable agent harness plus a chaos report. | 6 | 14h |
| 32 | [Scale & Performance](#m32) | Latency, throughput and cost are product features. | A load-test report, a tuned system and a capacity model. | 6 | 14h |
| 33 | [Platform & Team Leverage](#m33) | Multiply other engineers, not just your own output. | Tooling, standards and an impact memo. | 6 | 15h |

## 06 · Mastery — Weeks 34–36

A flagship capstone, a public body of work, and the interview loop to convert craft into opportunity.

| Week | Module | Focus | Deliverable | Tasks | Est. |
| --- | --- | --- | --- | --- | --- |
| 34 | [Capstone: Spec & Build](#m34) | One ambitious AI-native product, spec-first and eval-first. | A deployed vertical slice, a spec and a working eval harness. | 6 | 17h |
| 35 | [Capstone: Harden & Launch](#m35) | Harden, measure, launch and tell the story. | A live product, a case study and a demo video. | 6 | 15h |
| 36 | [Career & The Frontier](#m36) | Turn the program into the next role, then specialize. | Portfolio, resume, interview log and thesis essay. | 6 | 17h |

## 07 · Vision — Weeks 37–42

A computer vision specialization: classical pipelines, deep models, detection, VLMs and production vision — with a shipped capstone.

| Week | Module | Focus | Deliverable | Tasks | Est. |
| --- | --- | --- | --- | --- | --- |
| 37 | [Vision Foundations](#m37) | Pixels are data. Learn the classical pipeline before a network hides it. | A vision-kata repo and a classical pipeline with a demo. | 6 | 14h |
| 38 | [Deep Learning for Vision](#m38) | Train, fine-tune and evaluate an image model you can defend. | A reproducible training repo with config, metrics and error analysis. | 6 | 16h |
| 39 | [Detection, Segmentation & Tracking](#m39) | Find things, outline them, and follow them through time. | A detection service, an eval report and a failure gallery. | 6 | 17h |
| 40 | [Multimodal & VLMs](#m40) | Images plus language, with evaluation that catches confident nonsense. | A multimodal app with an eval suite and a documented cost model. | 6 | 17h |
| 41 | [Vision in Production](#m41) | Data flywheels, latency, drift and the cost of a prediction. | A deployed vision service with monitoring and model cards. | 6 | 14h |
| 42 | [Vision Capstone & Frontier](#m42) | One vision product, one honest evaluation, one point of view. | Sightline: a deployed vision product with a dataset card, eval report and case study. | 6 | 18h |

## Projects

| # | Project | After | Stack | Proof |
| --- | --- | --- | --- | --- |
| 1 | Ledger | W06 | Python · CLI · SQLite | Installable with one command. README with architecture, examples and a demo GIF. |
| 2 | Polyglot | W10 | Python + TypeScript · API | A comparison essay with load-test numbers and a repo where both servers pass the same suite. |
| 3 | Atlas | W17 | FastAPI · Postgres · React | A live URL, a public repo, an architecture diagram, a threat model and a short demo. |
| 4 | Playground | W19 | Python · Evals | Side-by-side scoreboard, reproducible runs, and a write-up of what actually moved quality. |
| 5 | Agent Zero | W21 | Python · Agents · MCP | Trace viewer, ten-task eval suite and a demo of the agent doing real repository work. |
| 6 | Context Forge | W23 | Specs · Retrieval | Baseline vs context-pack experiment on ten tasks, with success rate and token cost. |
| 7 | Sentinel | W26 | Security · Review | Runs on your repos, posts inline findings, and reports precision on a seeded bug set. |
| 8 | Flagship | W35 | Capstone · AI-native | Live product, case study, demo video, architecture doc and public launch post. |
| 9 | Sightline | W42 | Computer vision · PyTorch · Deployment | Dataset card, reproducible training, eval report with a failure gallery, live demo and model card. |

## Module detail

<a id="m01"></a>
### W01 · The Workbench

**Focus:** Turn your machine into an instrument: terminal, git, editor, debugger.

**Why:** Every hour lost to friction is charged against the whole plan. This week removes the reasons not to start.

**Tasks** (~13h)

- [ ] **Install and pin the toolchain** — setup, 90m. uv, Node via fnm or bun, git, docker, ripgrep, fd, jq, a modern terminal. Record exact versions in tools.md.
- [ ] **Missing Semester: shell, scripting, editors, data wrangling** — study, 150m. Do the exercises. Typing the commands is the point.
- [ ] **Terminal fluency drills** — drill, 90m. Pipes, find/xargs, signals, job control, ssh keys. Write a cheat sheet of 20 commands you know cold.
- [ ] **Git as a time machine** — study, 120m. Branch, rebase, reflog, bisect, worktrees, conflict resolution. Break a repo and recover it.
- [ ] **Reproducible bootstrap** — build, 180m. Dotfiles repo plus one install script. Test it in a fresh container, not on your current machine.
- [ ] **Editor and debuggers configured** — build, 120m. Format on save, lint, test runner, breakpoints in Python and TypeScript. Screenshot both debuggers.

**Deliverable:** A dotfiles repo with a tested bootstrap script and a tools.md manifest.

**Gate:** A fresh container reaches a working environment with one command, and you resolve a merge conflict without a search engine.

**Reading:** [MIT Missing Semester](https://missing.csail.mit.edu/) · [Pro Git](https://git-scm.com/book/en/v2) · [Learn Git Branching](https://learngitbranching.js.org/?locale=en_US)

---

<a id="m02"></a>
### W02 · The Inner Loop

**Focus:** Tests, debuggers, logs, and the discipline of a ten-minute feedback loop.

**Why:** Strong engineers are not faster typists. They find out they are wrong sooner.

**Tasks** (~11h)

- [ ] **Testing foundations** — study, 90m. Arrange-act-assert, fixtures, fakes versus mocks, the test pyramid, test smells.
- [ ] **Test-first kata in Python and TypeScript** — drill, 150m. String calculator, then Roman numerals. Commit after every red-green-refactor cycle.
- [ ] **A debugging protocol** — study, 90m. Reproduce, isolate, hypothesize, instrument, verify, then write a regression test.
- [ ] **Break-and-fix drills** — drill, 150m. Seed ten bugs in a small repo. Fix them with a debugger only, no print statements.
- [ ] **Structured logging and an error taxonomy** — build, 120m. JSON logs, request IDs, levels, and a written distinction between user, system and programmer errors.
- [ ] **Measure your loop** — write, 60m. Time change-to-verified-fix on three tasks. Write the baseline you will beat.

**Deliverable:** Two kata repos with CI, plus a written inner-loop baseline.

**Gate:** You can name the cause of a failing test before editing code, and the suite runs in under a minute.

**Reading:** [pytest](https://docs.pytest.org/en/stable/) · [Vitest](https://vitest.dev/guide/) · [Chrome DevTools](https://developer.chrome.com/docs/devtools/)

---

<a id="m03"></a>
### W03 · Reading Code & First PR

**Focus:** Learn to read systems, then make a small real contribution.

**Why:** You will read far more code than you write. Entering someone else's codebase is the fastest way to grow.

**Tasks** (~13h)

- [ ] **How to read a codebase** — study, 90m. Entry points, seams, data flow, tests as documentation, conventions before cleverness.
- [ ] **Map an open-source repo** — build, 180m. Pick something you actually use. Write a one-page map with a diagram and the five files that matter.
- [ ] **Read the contribution guide and ten recent PRs** — read, 60m. Note review norms, commit style, CI expectations and what gets rejected.
- [ ] **Run the suite and fix one gap** — build, 180m. Reproduce the environment, run the tests, fix a flaky test or add a missing case.
- [ ] **Open a real pull request** — ship, 240m. Docs fix, bug fix or test coverage. Small, focused, tested. Respond to review.
- [ ] **What this codebase taught me** — write, 45m

**Deliverable:** A public PR (merged or reviewed) plus a codebase map.

**Gate:** A maintainer understands your PR without asking a clarifying question.

**Reading:** [Google Engineering Practices](https://google.github.io/eng-practices/) · [How to Review Code Effectively](https://github.blog/developer-skills/github/how-to-review-code-effectively-a-github-staff-engineers-philosophy/)

---

<a id="m04"></a>
### W04 · Python: The Data Model

**Focus:** Objects, protocols, iteration and context managers — the parts that make code feel native.

**Why:** Python fluency is not syntax. It is knowing which protocol the runtime is about to call, and designing with it.

**Tasks** (~11h)

- [ ] **Fluent Python: data model, sequences, dicts and sets** — study, 150m. Chapters 1–3 properly, with the exercises.
- [ ] **Implement a custom collection** — drill, 90m. __len__, __getitem__, __iter__, __eq__, __repr__, __contains__. Make it behave like a built-in.
- [ ] **Generators and itertools** — drill, 90m. Build a streaming log pipeline that never loads the file into memory.
- [ ] **Context managers** — drill, 75m. File, database and transaction guards, both class-based and contextlib-based.
- [ ] **Refactor a 300-line script into a package** — build, 180m. Dataclasses, explicit boundaries, tests. No behavior change.
- [ ] **Cheat sheet: which protocol for which behavior** — write, 45m

**Deliverable:** A py-kata repo with 20 exercises and one refactored package.

**Gate:** You can explain __iter__ versus __next__ and when a generator beats a list, without notes.

**Reading:** [Fluent Python](https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/) · [Python Data Model](https://docs.python.org/3/reference/datamodel.html)

---

<a id="m05"></a>
### W05 · Python: Types That Pay Rent

**Focus:** Static typing that catches real bugs without turning code into ceremony.

**Why:** Types are executable documentation and a refactoring engine. They pay for themselves the first time you rename a field.

**Tasks** (~10h)

- [ ] **Typing spec and mypy docs** — study, 120m. Annotations, narrowing, protocols, generics, TypedDict, Literal, overloads.
- [ ] **Take the kata repo to strict mode** — drill, 120m. No Any. No type: ignore unless it carries a comment naming the invariant it protects.
- [ ] **Protocols and generics** — drill, 90m. Type a repository abstraction and a Result type that composes.
- [ ] **Model an external API with pydantic v2** — build, 120m. Parse, don't validate. Separate wire models from domain models.
- [ ] **Property-based tests with Hypothesis** — drill, 90m. Money and dates: round-trips, ordering, invariants. Find a bug you did not plant.
- [ ] **Typing decision guide** — write, 60m. Protocol versus ABC versus union. When to reach for each, with examples.

**Deliverable:** A strictly typed package with zero mypy errors and a published decision guide.

**Gate:** mypy --strict passes and a deliberate type error breaks CI.

**Reading:** [Python typing spec](https://typing.readthedocs.io/en/latest/) · [mypy](https://mypy.readthedocs.io/en/stable/) · [Pydantic](https://docs.pydantic.dev/latest/)

---

<a id="m06"></a>
### W06 · Python: Async, Performance & Packaging

**Focus:** Concurrency you can reason about, performance you can measure, packages others can install.

**Why:** The jump from scripts to services is async plumbing, profiling discipline and distribution.

**Tasks** (~11h)

- [ ] **asyncio in depth** — study, 120m. Event loop, tasks, gather, timeouts, cancellation, semaphores, structured concurrency.
- [ ] **Async fetcher with real constraints** — build, 150m. 100 URLs, bounded concurrency, retries, timeouts, graceful shutdown, partial failure reporting.
- [ ] **IO-bound versus CPU-bound benchmarks** — drill, 90m. Implement the same job with async, threads and processes. Measure, then explain.
- [ ] **Profile and fix a hot path** — drill, 90m. cProfile first, py-spy for a live process. Record before/after.
- [ ] **Package it properly** — build, 150m. pyproject, ruff, mypy, pytest, docs, uv build. No setup.py archaeology.
- [ ] **Publish v0.1 and install it clean** — ship, 60m. TestPyPI is fine. Prove it installs in a fresh venv on another directory.

**Deliverable:** A published package with benchmarks and a README a stranger can follow.

**Gate:** You can explain when asyncio makes a workload slower, and a stranger can install your package.

**Reading:** [asyncio](https://docs.python.org/3/library/asyncio.html) · [uv](https://docs.astral.sh/uv/) · [Ruff](https://docs.astral.sh/ruff/)

---

<a id="m07"></a>
### W07 · TypeScript: The Type System I

**Focus:** Structural typing, narrowing, generics, and the discipline of unknown.

**Why:** TypeScript's power is modeling states so invalid ones cannot compile.

**Tasks** (~10h)

- [ ] **TS Handbook: everyday types through generics** — study, 120m
- [ ] **Fifteen easy type-challenges** — drill, 120m. No solutions until you have struggled for ten minutes per challenge.
- [ ] **Model a UI state machine** — build, 90m. Discriminated union with exhaustive checks. Impossible states must not compile.
- [ ] **Generic typed API client** — build, 120m. Paths, params, responses and typed errors. No any in the public surface.
- [ ] **Refactor a JS module to strict TS** — drill, 90m. No any, no ts-ignore, no non-null assertions without a comment.
- [ ] **Notes: structural versus nominal, unknown versus any, satisfies versus as** — write, 45m

**Deliverable:** A ts-kata repo with a state machine and a typed client.

**Gate:** strict with noUncheckedIndexedAccess passes, and you can explain why a type is not a runtime check.

**Reading:** [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) · [type-challenges](https://github.com/type-challenges/type-challenges) · [Total TypeScript](https://www.totaltypescript.com/books/total-typescript-essentials)

---

<a id="m08"></a>
### W08 · TypeScript: The Type System II

**Focus:** Conditional, mapped and template-literal types — and when not to use them.

**Why:** Advanced types are leverage in libraries and liability in application code. Learn where the line is.

**Tasks** (~12h)

- [ ] **Type-Level TypeScript** — study, 120m. Conditional types, infer, mapped types, template literals, distribution.
- [ ] **Ten medium type-challenges** — drill, 150m
- [ ] **Infer request and response types from a schema** — build, 120m. One source of truth for runtime validation and compile-time types.
- [ ] **Write a .d.ts for an untyped package** — build, 90m. Fork a small JS library, type it, and use it from a strict project.
- [ ] **Set up a small monorepo** — drill, 120m. Project references or workspaces. Fast incremental builds, one shared config.
- [ ] **Three type-level tricks worth the complexity — and three that are not** — write, 90m

**Deliverable:** A typed library plus a published explainer.

**Gate:** You debug a type error by reading the inferred type, not by guessing at annotations.

**Reading:** [Type-Level TypeScript](https://type-level-typescript.com/) · [TS Playground](https://www.typescriptlang.org/play)

---

<a id="m09"></a>
### W09 · Runtime Boundaries

**Focus:** Types end at the network. Validate everything that crosses.

**Why:** Most production bugs live where typed code meets untyped reality: JSON, env vars, user input, third-party APIs.

**Tasks** (~11h)

- [ ] **Zod in depth** — study, 90m. Schemas, transforms, refinements, error formatting, composing objects.
- [ ] **A shared contract package** — build, 150m. Zod schemas plus inferred types used by both client and server. Change once, break loudly.
- [ ] **Failure handling: Result, timeouts, retries, AbortController** — drill, 120m
- [ ] **Config validation at boot** — build, 75m. Fail fast with a message that names the missing variable and the fix.
- [ ] **Ship a worker or serverless endpoint** — build, 120m. Real HTTP, real cold start, real logs.
- [ ] **CI: bundle, typecheck, test** — drill, 90m. tsup or vite plus vitest. Catch the boundary bugs before deploy.

**Deliverable:** A monorepo with contract, server, client and CI.

**Gate:** A malformed payload produces a typed, logged, user-safe error — never an unhandled 500.

**Reading:** [Zod](https://zod.dev/) · [Vite](https://vite.dev/guide/) · [Bun](https://bun.sh/docs)

---

<a id="m10"></a>
### W10 · Polyglot Judgment

**Focus:** Build the same service twice and let the differences teach you.

**Why:** Judgment comes from contrast. You will feel where each language's types and ecosystem help, and where they lie.

**Tasks** (~12h)

- [ ] **Implement the same URL shortener twice** — build, 240m. FastAPI and Hono or Express. Same endpoints, same error model.
- [ ] **One contract, one black-box suite** — build, 150m. OpenAPI diff in CI and the same tests running against both servers.
- [ ] **Load test both** — drill, 120m. p50, p95, RPS, memory. Write the methodology, not just the chart.
- [ ] **Containerize both** — build, 90m. docker compose, identical health checks, non-root users, small images.
- [ ] **A 1,000-word comparison** — write, 120m. Types, ergonomics, async, tooling, hiring. Where would you pick each, and why.

**Deliverable:** A polyglot repo plus a comparison essay.

**Gate:** You can defend a language choice for a real project with evidence, not vibes.

**Reading:** [FastAPI](https://fastapi.tiangolo.com/tutorial/) · [Hono](https://hono.dev/docs/) · [Docker](https://docs.docker.com/get-started/)

---

<a id="m11"></a>
### W11 · HTTP & API Design

**Focus:** Design APIs people can use without reading your source.

**Why:** The API is the product. Most backend bugs are contract bugs wearing a costume.

**Tasks** (~11h)

- [ ] **HTTP semantics and resource modeling** — study, 90m. Methods, status codes, caching headers, conditional requests, REST tradeoffs.
- [ ] **A FastAPI service with a real error model** — build, 180m. CRUD, validation, consistent error envelope, pagination, filtering, sorting.
- [ ] **OpenAPI as the contract** — build, 120m. Generate a client, write contract tests, decide a versioning strategy.
- [ ] **Idempotency, retries and rate limits** — drill, 120m. Idempotency keys on writes, budgeted retries, a rate limiter that fails politely.
- [ ] **Review three public API docs** — review, 60m. Find five things that would confuse a competent client developer.
- [ ] **Your API design checklist** — write, 60m. Ten questions to answer before the first handler is written.

**Deliverable:** A documented FastAPI service with OpenAPI and contract tests.

**Gate:** A client developer integrates from the docs alone in under thirty minutes.

**Reading:** [FastAPI](https://fastapi.tiangolo.com/tutorial/) · [MDN — HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) · [OpenAPI](https://spec.openapis.org/oas/latest.html)

---

<a id="m12"></a>
### W12 · Postgres & Data Modeling

**Focus:** Model data so the database enforces your invariants.

**Why:** Application code drifts; constraints do not. Most performance disasters are schema decisions made casually.

**Tasks** (~13h)

- [ ] **Postgres tutorial and index fundamentals** — study, 150m. Joins, indexes, EXPLAIN, MVCC. Use The Index, Luke for the second half.
- [ ] **Schema for Atlas** — build, 150m. Entities, constraints, foreign keys, soft deletes, audit columns, tenancy boundary.
- [ ] **Five queries: explain, index, measure** — drill, 120m. EXPLAIN ANALYZE before and after. A chart without a plan is a guess.
- [ ] **Transactions and isolation** — drill, 120m. Lost updates, SELECT FOR UPDATE, serialization failures, deadlocks. Cause each on purpose.
- [ ] **Migrations with Alembic** — build, 120m. Forward, rollback, seed, and one zero-downtime migration pattern.
- [ ] **Find and fix an N+1** — drill, 90m. Detect it in logs, eager load, verify the query count.

**Deliverable:** A schema, a migration suite and a query-performance notebook.

**Gate:** You can read an EXPLAIN plan and say why it is slow, in plain language.

**Reading:** [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html) · [Use The Index, Luke](https://use-the-index-luke.com/) · [Alembic](https://alembic.sqlalchemy.org/en/latest/)

---

<a id="m13"></a>
### W13 · Frontend Foundations

**Focus:** React, state, forms and accessibility — the parts users actually feel.

**Why:** AI can generate a UI quickly. Taste, accessibility and failure states are what make it good.

**Tasks** (~13h)

- [ ] **react.dev/learn** — study, 150m. Thinking in React, state structure, effects, escape hatches.
- [ ] **Atlas UI: routes, data fetching, optimistic updates** — build, 240m
- [ ] **Forms that respect the user** — build, 120m. Inline validation, helpful errors, disabled and pending states, keyboard-only flow.
- [ ] **Accessibility pass** — drill, 90m. Labels, focus order, contrast, landmarks, a screen-reader smoke test.
- [ ] **Design tokens and all the states** — build, 120m. Tokens, dark mode, empty, loading, error and partial states. No spinner purgatory.
- [ ] **Review the UI against ten heuristics** — review, 60m. Fix the worst three. Write down what you missed the first time.

**Deliverable:** An accessible React frontend integrated with a real API.

**Gate:** Keyboard-only and screen-reader smoke tests pass, and nothing shifts on load.

**Reading:** [React — Learn](https://react.dev/learn) · [web.dev — Learn](https://web.dev/learn) · [Testing Library](https://testing-library.com/docs/)

---

<a id="m14"></a>
### W14 · Full-stack TypeScript

**Focus:** One language, two runtimes: server rendering, server actions and typed boundaries.

**Why:** Full-stack TS is the default stack for AI products. You need to know exactly where the type safety ends.

**Tasks** (~13h)

- [ ] **Next.js App Router** — study, 150m. Rendering models, caching, server actions, streaming. Do the official course.
- [ ] **Port one Atlas flow to Next.js** — build, 240m. Server components, actions, validation, error boundaries.
- [ ] **Auth: sessions, middleware, CSRF** — build, 150m. httpOnly cookies, rotation, protected routes, safe redirects.
- [ ] **Streaming, Suspense and error boundaries** — drill, 90m. Make slow data feel fast. Measure perceived latency.
- [ ] **Debug hydration and caching** — drill, 90m. Cause three classic bugs, fix them, write the checklist.
- [ ] **When to choose Next.js versus FastAPI plus React** — write, 60m

**Deliverable:** A full-stack TypeScript slice deployed to a preview URL.

**Gate:** You can explain what runs on the server, what ships to the browser, and why.

**Reading:** [Next.js Learn](https://nextjs.org/learn) · [Next.js Docs](https://nextjs.org/docs)

---

<a id="m15"></a>
### W15 · Testing & CI/CD

**Focus:** A test suite is a product feature: fast, trustworthy and hard to ignore.

**Why:** AI makes code cheap. Verification is the bottleneck, so your safety net is the differentiator.

**Tasks** (~12h)

- [ ] **Test strategy: pyramid, trophy, contract tests** — study, 90m. What to test at each layer, and what not to test at all.
- [ ] **Atlas test strategy document** — write, 90m. For each layer: purpose, speed budget, data strategy, examples.
- [ ] **Factories, fixtures and a clean test database** — build, 150m. Migrations applied per run. No shared mutable state, no order dependence.
- [ ] **Five Playwright journeys** — build, 150m. Critical paths only. Trace on failure, deterministic waits, no sleeps.
- [ ] **GitHub Actions pipeline** — build, 150m. Lint, typecheck, unit, e2e, build, preview deploy. Required checks on main.
- [ ] **Kill a flaky test** — drill, 90m. Quarantine policy, retry rules, root cause. Rewrite it so it cannot flake.

**Deliverable:** A CI pipeline with required checks and a documented test strategy.

**Gate:** A red pipeline blocks merge, and a broken test is fixed rather than skipped.

**Reading:** [Playwright](https://playwright.dev/docs/intro) · [GitHub Actions](https://docs.github.com/en/actions) · [Vitest](https://vitest.dev/guide/)

---

<a id="m16"></a>
### W16 · Secure Defaults

**Focus:** Threat model first, then write code that fails safely.

**Why:** The cheapest security win is designed in. AI-generated code is confidently insecure.

**Tasks** (~13h)

- [ ] **OWASP Top 10, ASVS level 2, STRIDE** — study, 120m
- [ ] **Threat model Atlas** — build, 120m. Assets, trust boundaries, ten threats, mitigations, residual risk.
- [ ] **Break your own app** — drill, 180m. IDOR, XSS, CSRF, injection, open redirect, mass assignment. Fix each with a test.
- [ ] **Auth hardening** — build, 150m. Password hashing, session rotation, rate limits, lockout, MFA-ready design.
- [ ] **Secrets and supply chain** — build, 120m. gitleaks, dependency audit, semgrep in CI. Rotate a leaked key for practice.
- [ ] **Security checklist and incident note template** — write, 60m

**Deliverable:** A threat model, fixed vulnerabilities and scanning in CI.

**Gate:** You can name the trust boundary for every input and the control that protects it.

**Reading:** [OWASP Top 10](https://owasp.org/www-project-top-ten/) · [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/) · [Semgrep](https://semgrep.dev/docs/)

---

<a id="m17"></a>
### W17 · Deploy & Operate

**Focus:** Ship it, watch it, roll it back.

**Why:** The gap between a demo and a product is operations. This is where most self-taught developers stop.

**Tasks** (~14h)

- [ ] **12-Factor, SRE introduction, Docker fundamentals** — study, 120m
- [ ] **Production Dockerfile** — build, 120m. Multi-stage, non-root, pinned, healthcheck, small. Scan it for vulnerabilities.
- [ ] **Deploy Atlas for real** — build, 180m. Managed Postgres, env config, TLS, custom domain, backups, a staging environment.
- [ ] **Observability** — build, 180m. Structured logs, request IDs, RED metrics, OpenTelemetry traces, error tracking.
- [ ] **Dashboards and alerts that wake nobody unnecessarily** — build, 120m. Error rate, p95 latency, saturation, queue depth. Every alert has an action.
- [ ] **Rollback and restore drill** — drill, 120m. Bad deploy, bad migration, database restore. Time the whole thing.

**Deliverable:** A live URL, a dashboard, a runbook and a completed rollback drill.

**Gate:** You can deploy, detect and roll back a bad change in under fifteen minutes.

**Reading:** [12-Factor App](https://12factor.net/) · [Google SRE Book](https://sre.google/sre-book/introduction/) · [OpenTelemetry](https://opentelemetry.io/docs/)

---

<a id="m18"></a>
### W18 · How LLMs Actually Work

**Focus:** Mental models that predict failures before you run the prompt.

**Why:** You cannot debug what you believe is magic. CS146S week 1 starts here for a reason.

**Tasks** (~12h)

- [ ] **Karpathy: Deep Dive into LLMs** — study, 240m. Take notes. Pause and explain each section out loud before continuing.
- [ ] **Tokenization lab** — drill, 60m. Tokenize code, docs and prompts. Find where token counts surprise you.
- [ ] **Sampling lab** — drill, 90m. Temperature and top-p effects on determinism, quality and cost. Use a real task, not trivia.
- [ ] **Model router** — build, 120m. Twenty tasks across three models. Record quality, latency, tokens, cost. Pick defaults with evidence.
- [ ] **Induce and diagnose five failure modes** — drill, 120m. Hallucinated API, ignored instruction, broken JSON, context overflow, stale knowledge.
- [ ] **A one-page LLM mental model for engineers** — write, 60m

**Deliverable:** LLM field notes plus a cost/latency router with a recommendation.

**Gate:** You can predict when a prompt will fail before running it.

**Reading:** [Karpathy — Deep Dive into LLMs](https://www.youtube.com/watch?v=7xTGNNLPyMI) · [CS146S](https://themodernsoftware.dev) · [tiktoken](https://github.com/openai/tiktoken)

---

<a id="m19"></a>
### W19 · Prompting as Experiment

**Focus:** From prompt vibes to measured prompt engineering.

**Why:** CS146S week 1 treats prompts as experiments with hypotheses, baselines and metrics. So should you.

**Tasks** (~15h)

- [ ] **Prompting guides and CS146S week 1** — study, 120m. Google, OpenAI and the course slides. Note techniques you have never deliberately used.
- [ ] **Prompt Playground** — build, 240m. Variants, model parameters, side-by-side outputs, scoring. The CS146S week 1 assignment, extended.
- [ ] **Golden set with rubrics** — build, 180m. Thirty cases including edge cases. Score exact-match where possible, rubric or judge where not.
- [ ] **Structured output reliability** — drill, 120m. JSON schema, validation, repair loop, retry budget. Measure the failure rate.
- [ ] **Prompt CI** — build, 120m. Run the golden set on every prompt change. Fail the build on regression.
- [ ] **Findings: three changes that mattered, three that were noise** — write, 90m

**Deliverable:** A playground, a golden set and prompt CI.

**Gate:** You can prove a prompt change is better, with numbers and a reproducible run.

**Reading:** [Google — Prompt engineering](https://cloud.google.com/discover/what-is-prompt-engineering) · [Prompting Guide](https://www.promptingguide.ai/) · [CS146S assignments](https://github.com/mihail911/modern-software-dev-assignments)

---

<a id="m20"></a>
### W20 · Anatomy of an Agent

**Focus:** Build the loop yourself before you let a framework hide it.

**Why:** Agents are loops, tools, state and error handling. CS146S week 2 makes you write one for a reason.

**Tasks** (~14h)

- [ ] **Building Effective Agents and CS146S week 2** — study, 120m. Workflows versus agents. Write down when each is the wrong tool.
- [ ] **Agent from scratch** — build, 240m. Messages, tool registry, call loop, max steps, trace log. No framework.
- [ ] **Three real tools** — build, 150m. Filesystem search, HTTP fetch, one domain tool. Strict schemas, clear errors.
- [ ] **Failure modes and guards** — drill, 120m. Bad arguments, tool exceptions, loops, context overflow. Add recovery for each.
- [ ] **Evaluate ten tasks** — build, 120m. Success rate, steps, tokens, cost. Keep the traces.
- [ ] **Design note: agent versus workflow** — write, 60m

**Deliverable:** An agent-zero repo with traces and an eval suite.

**Gate:** Your agent fails gracefully, and you can explain every step it took.

**Reading:** [Anthropic — Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents) · [Anthropic — Writing Tools for Agents](https://www.anthropic.com/engineering/writing-tools-for-agents)

---

<a id="m21"></a>
### W21 · MCP: The Tool Port

**Focus:** Connect agents to your systems through one protocol with a real security model.

**Why:** MCP is becoming the standard interface for agent tools. CS146S week 2 asks you to build one from scratch.

**Tasks** (~14h)

- [ ] **MCP introduction, SDK and reference servers** — study, 150m. Read the protocol and the code. Notice what makes a tool easy for a model.
- [ ] **MCP server for your own repo** — build, 240m. Repository search, issue lookup, one write action with confirmation.
- [ ] **Client integration** — build, 120m. Use it from a real agent client to complete a real task without copy-paste.
- [ ] **Tool design review** — drill, 120m. Descriptions, schemas, errors, token efficiency, namespacing. Rewrite one tool three ways.
- [ ] **Auth and permissions** — build, 150m. Scoped tokens, audit log, destructive-action approval, path restrictions.
- [ ] **Threat model for a remote MCP server** — write, 60m

**Deliverable:** A published MCP server, a client demo and a threat model.

**Gate:** An agent completes a real task through your server without a human translating.

**Reading:** [MCP — Introduction](https://modelcontextprotocol.io/introduction) · [MCP — TypeScript SDK](https://github.com/modelcontextprotocol/typescript-sdk) · [MCP — Servers](https://github.com/modelcontextprotocol/servers)

---

<a id="m22"></a>
### W22 · Context Engineering

**Focus:** Control what the model knows. It is the highest-leverage skill in the course.

**Why:** CS146S week 3: code is a lossy projection of the spec. Context quality sets the ceiling on AI output.

**Tasks** (~14h)

- [ ] **Specs, context failure and tool design** — study, 150m. Read Specs Are the New Source Code, How Contexts Fail and Anthropic's context engineering guide.
- [ ] **Spec template plus two real specs** — build, 120m. Problem, users, acceptance criteria, non-goals, risks. No implementation detail.
- [ ] **AGENTS.md and a repo map generator** — build, 150m. Structure, commands, conventions, gotchas. Keep it under two pages and current.
- [ ] **Context pack builder** — build, 180m. Relevant files, symbols, docs and tests, ranked, cited and capped at a token budget.
- [ ] **Poison and conflict drills** — drill, 120m. Inject wrong context and contradictory docs. Measure degradation, then fix the pipeline.
- [ ] **Case study: spec-first versus vibe-first** — write, 120m. Same feature, two approaches. Compare attempts, defects, tokens and time.

**Deliverable:** Context Forge v0 plus a spec-to-feature case study.

**Gate:** Given a task, you assemble a context pack under budget that a model succeeds with.

**Reading:** [Specs Are the New Source Code](https://blog.ravi-mehta.com/p/specs-are-the-new-source-code) · [How Long Contexts Fail](https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html) · [Anthropic — Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

---

<a id="m23"></a>
### W23 · The Agent Manager

**Focus:** Direct agents like a tech lead, not a typist.

**Why:** CS146S week 4: autonomy is a dial. The skill is matching the dial to the risk and verifying the result.

**Tasks** (~14h)

- [ ] **How Anthropic uses Claude Code and the course week 4** — study, 120m. Best practices, checkpoints and the failure modes of unsupervised agents.
- [ ] **Run a real feature with checkpoints** — build, 240m. Plan, approve, implement in slices, review each slice. No YOLO mode.
- [ ] **Parallel work with worktrees** — drill, 150m. Two agents, two branches, one merge. Resolve the conflicts deliberately.
- [ ] **Your agent workflow document** — write, 90m. Prompts, checklists, stop conditions, escalation rules, what never to delegate.
- [ ] **Measure baseline versus agent-assisted** — drill, 120m. Three comparable tasks. Time, defects, review effort. Be honest about the overhead.
- [ ] **Review five agent PRs with a rubric** — review, 120m. Log recurring failure patterns. Turn the top three into checklist items.

**Deliverable:** An agent playbook and a measurement report.

**Gate:** You trust agent output because you verified it, not because it looked convincing.

**Reading:** [Claude Code Best Practices](https://www.anthropic.com/engineering/claude-code-best-practices) · [How Anthropic Uses Claude Code](https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf)

---

<a id="m24"></a>
### W24 · The Modern Terminal

**Focus:** Automate the shell and build CLIs agents can actually drive.

**Why:** CS146S week 5: builds, deploys and agents all run in the terminal. Output design is an interface.

**Tasks** (~12h)

- [ ] **Agentic terminals and CLI UX** — study, 90m. Warp University, hook patterns, and what makes command output parseable.
- [ ] **A CLI for your project** — build, 180m. Subcommands, --json, meaningful exit codes, dry-run, help text.
- [ ] **Hooks that enforce quality** — build, 120m. Format, lint and test on save or commit. Block dangerous commands.
- [ ] **Sandbox an agent** — drill, 150m. Container, read-only paths, network allowlist, isolated secrets. Try to escape it.
- [ ] **Parallel shell automation** — build, 120m. Jobs, logs, cleanup on failure, idempotent reruns.
- [ ] **Agent-friendly CLI checklist** — write, 60m

**Deliverable:** A CLI, a hook suite and a sandbox recipe.

**Gate:** An agent runs your tooling safely and parses its output without regex guessing.

**Reading:** [Warp University](https://www.warp.dev/university) · [Node — CLI best practices](https://github.com/lirantal/nodejs-cli-apps-best-practices)

---

<a id="m25"></a>
### W25 · Security of AI-Generated Code

**Focus:** AI writes confidently; attackers exploit confidently.

**Why:** CS146S week 6 is the hardcore week: prompt injection, insecure defaults and 86% false positives. You are the reviewer.

**Tasks** (~16h)

- [ ] **CS146S week 6 readings** — study, 150m. Copilot RCE, the Semgrep vulnerability study, OWASP and context rot.
- [ ] **Agent threat model** — build, 120m. Data, tools, permissions, exfiltration paths, trust boundaries, residual risk.
- [ ] **Prompt injection lab** — drill, 180m. Hide instructions in a README, issue, comment and dependency. Test your agent, then defend.
- [ ] **Guardrails that do not ruin the product** — build, 180m. Allowlists, approval gates, output sanitization, sandboxing. Document the tradeoffs.
- [ ] **Security pipeline** — build, 120m. semgrep, gitleaks, dependency audit, secret scanning. Fail the build on high severity.
- [ ] **Audit your own app with AI plus manual review** — review, 180m. Fix five real issues. Record the false positives too.

**Deliverable:** An agent threat model, a hardened pipeline and an audit report.

**Gate:** You can demonstrate an attack on your own system and the control that stops it.

**Reading:** [Copilot prompt-injection RCE](https://embracethered.com/blog/posts/2025/github-copilot-remote-code-execution-via-prompt-injection/) · [Semgrep — AI finds vulnerabilities](https://semgrep.dev/blog/2025/finding-vulnerabilities-in-modern-web-apps-using-claude-code-and-openai-codex/) · [OWASP Top 10](https://owasp.org/www-project-top-ten/)

---

<a id="m26"></a>
### W26 · Code Review & Software Support

**Focus:** Reviewing AI code is a different sport.

**Why:** CS146S week 7: AI code looks right. Your job is finding where it is systematically wrong.

**Tasks** (~13h)

- [ ] **Code review classics and AI review research** — study, 120m
- [ ] **A review rubric** — build, 90m. Correctness, edge cases, security, performance, tests, readability. Scored, not vibes.
- [ ] **Review ten AI-generated PRs** — drill, 180m. Yours or open source. Log every defect by category and severity.
- [ ] **Docs that cannot rot** — build, 120m. Runnable examples, generated API docs, ADRs from real diffs.
- [ ] **Bug hunt with bisect and agents** — build, 150m. Reproduce, bisect, agent-assisted diagnosis, regression test.
- [ ] **Top ten AI code smells and how to catch them** — write, 90m

**Deliverable:** A review rubric, a defect taxonomy and a docs kit.

**Gate:** Your review finds an issue the author, human or AI, missed — with evidence.

**Reading:** [Code Reviews: Just Do It](https://blog.codinghorror.com/code-reviews-just-do-it/) · [How to Review Code Effectively](https://github.blog/developer-skills/github/how-to-review-code-effectively-a-github-staff-engineers-philosophy/)

---

<a id="m27"></a>
### W27 · Automated App Building

**Focus:** Generate fast, then earn the right to ship.

**Why:** CS146S week 8: a prototype is twenty percent of the product. The remaining eighty percent is engineering.

**Tasks** (~15h)

- [ ] **AI app generation and design systems** — study, 90m. v0 approach, component systems, and why generated UI drifts without tokens.
- [ ] **Generate three variants from one spec** — build, 180m. Compare structure, accessibility, state handling and testability.
- [ ] **A design system with rules** — build, 150m. Tokens, components, states, responsive rules, usage notes.
- [ ] **Harden the best variant** — build, 240m. Tests, auth, validation, accessibility, error states, analytics.
- [ ] **Deploy to production** — ship, 120m. Real users, error tracking, analytics, a feedback path.
- [ ] **The prototype-to-production checklist** — write, 90m

**Deliverable:** A generated app shipped to production with a hardening log.

**Gate:** A stranger can use the app without explanation, and it survives hostile input.

**Reading:** [v0](https://v0.dev/) · [Next.js Learn](https://nextjs.org/learn)

---

<a id="m28"></a>
### W28 · Ops for AI Systems

**Focus:** Watch quality, not just uptime.

**Why:** CS146S week 9: AI systems fail softly. Metrics look green while answers get worse.

**Tasks** (~15h)

- [ ] **SRE, OpenTelemetry and AI operations** — study, 150m. Traces, spans, SLIs, and how LLM systems break differently.
- [ ] **Instrument an LLM app** — build, 180m. Spans for prompts, tools, tokens, cost and latency. Correlate with request IDs.
- [ ] **Online evals on sampled traffic** — build, 180m. Sample, judge, store, alert. Include a human review queue for disagreements.
- [ ] **Dashboards for quality and money** — build, 120m. p95 latency, cost per request, error rate, eval score, token usage.
- [ ] **Game day** — drill, 150m. Simulate model outage, rate limit, bad prompt deploy. Follow the runbook, time the recovery.
- [ ] **Runbook and postmortem template** — write, 90m

**Deliverable:** An instrumented AI service, a dashboard, a runbook and a postmortem.

**Gate:** You detect a silent quality regression within twenty-four hours.

**Reading:** [Google SRE Book](https://sre.google/sre-book/introduction/) · [OpenTelemetry](https://opentelemetry.io/docs/) · [Resolve AI](https://resolve.ai/)

---

<a id="m29"></a>
### W29 · Evals That Change Decisions

**Focus:** Evals are tests for non-deterministic systems.

**Why:** Without evals you are guessing whether the last change helped. With bad evals you are guessing confidently.

**Tasks** (~14h)

- [ ] **Hamel on evals and LLM-as-judge** — study, 150m. Read both essays. Note where a judge is the wrong tool.
- [ ] **A dataset from real logs** — build, 180m. One hundred cases, stratified by difficulty and failure mode. Include the ugly ones.
- [ ] **A judge you can defend** — build, 150m. Rubric, pairwise comparison, human calibration on thirty cases, agreement rate.
- [ ] **Error analysis** — drill, 120m. Cluster failures, quantify each cluster, pick the top three fixes.
- [ ] **Eval CI** — build, 150m. Regression thresholds, flake handling, cost budget, a dashboard humans read.
- [ ] **Eval strategy: what you measure and what you deliberately do not** — write, 90m

**Deliverable:** An eval suite, a calibration report and a CI gate.

**Gate:** An eval catches a real regression before a user does.

**Reading:** [Hamel — Evals](https://hamel.dev/blog/posts/evals/) · [Hamel — LLM-as-judge](https://hamel.dev/blog/posts/llm-judge/) · [OpenAI Evals](https://github.com/openai/evals)

---

<a id="m30"></a>
### W30 · RAG & Retrieval

**Focus:** Retrieval quality is the ceiling on answer quality.

**Why:** Most RAG failures are retrieval failures. The model gets blamed for a search problem.

**Tasks** (~14h)

- [ ] **RAG patterns and pgvector** — study, 120m. Chunking, embeddings, hybrid search, reranking, context rot.
- [ ] **Ingestion pipeline** — build, 180m. Parse, chunk three ways, metadata, incremental updates, deletion.
- [ ] **Hybrid retrieval** — build, 180m. BM25 plus vectors plus filters, then rerank. Compare variants.
- [ ] **Answers with citations and refusals** — build, 150m. Every claim traceable. Say I do not know when evidence is weak.
- [ ] **Retrieval evaluation** — drill, 150m. Recall at k, MRR, faithfulness. Iterate on one variable at a time.
- [ ] **When not to use RAG** — write, 60m

**Deliverable:** A retrieval service with an evaluation dashboard.

**Gate:** You can show which retrieval change improved answers, and by how much.

**Reading:** [pgvector](https://github.com/pgvector/pgvector) · [Context Rot](https://research.trychroma.com/context-rot)

---

<a id="m31"></a>
### W31 · Agent Reliability

**Focus:** Make agents boring: bounded, observable, recoverable.

**Why:** Reliability is the difference between a demo and a product people trust with real work.

**Tasks** (~14h)

- [ ] **Reliability patterns and the OWASP LLM Top 10** — study, 120m
- [ ] **Budgets and graceful stops** — build, 120m. Max steps, tokens, wall clock, cost. Stop with partial results and a useful reason.
- [ ] **Human-in-the-loop gates** — build, 150m. Approve, edit-then-apply, audit trail. Measure how often humans override.
- [ ] **Idempotency and compensation** — build, 150m. Retries without duplicate side effects. Undo for partial failures.
- [ ] **Chaos testing** — drill, 150m. Tool timeouts, rate limits, malformed output, context overflow. Measure recovery time.
- [ ] **Trace replay** — build, 120m. Reproduce a failed run from logs, fix the root cause, keep the fixture.

**Deliverable:** A reliable agent harness plus a chaos report.

**Gate:** A failed run is explainable and replayable from its trace.

**Reading:** [OWASP LLM Top 10](https://genai.owasp.org/llm-top-10/) · [Anthropic — Building Effective Agents](https://www.anthropic.com/engineering/building-effective-agents)

---

<a id="m32"></a>
### W32 · Scale & Performance

**Focus:** Latency, throughput and cost are product features.

**Why:** AI apps get expensive and slow precisely when they start being useful.

**Tasks** (~14h)

- [ ] **Caching, queueing and performance engineering** — study, 120m
- [ ] **Cache layers** — build, 150m. Prompt cache, semantic cache, HTTP cache. Explicit invalidation and staleness rules.
- [ ] **Background jobs** — build, 180m. Queue, workers, progress, idempotency, dead letter, retries.
- [ ] **Load test to failure** — drill, 180m. Ramp until it breaks, identify the bottleneck, fix it, run again.
- [ ] **Database and connection tuning** — drill, 120m. Slow query log, indexes, pooling, N+1 under load.
- [ ] **Capacity and cost model** — write, 90m. 1k, 10k and 100k users. The line where the architecture must change.

**Deliverable:** A load-test report, a tuned system and a capacity model.

**Gate:** You can state your p95, cost per request and next bottleneck without checking a dashboard.

**Reading:** [System Design Primer](https://github.com/donnemartin/system-design-primer) · [Prometheus](https://prometheus.io/docs/introduction/overview/)

---

<a id="m33"></a>
### W33 · Platform & Team Leverage

**Focus:** Multiply other engineers, not just your own output.

**Why:** Senior impact is measured in team throughput and system quality, not lines written.

**Tasks** (~15h)

- [ ] **Platform engineering, DORA and AI review at scale** — study, 120m
- [ ] **Repository automation** — build, 180m. Templates, required checks, auto-labeling, preview environments, release notes.
- [ ] **Standards that fit on a page** — build, 120m. ADR template, style guide, definition of done, security checklist.
- [ ] **An internal tool with a user** — build, 240m. A library, CLI or dashboard used by at least one other person for real work.
- [ ] **Measure before and after** — drill, 120m. Lead time, deploy frequency, review turnaround. Attribute carefully.
- [ ] **Tech lead memo: three bets for next quarter** — write, 90m

**Deliverable:** Tooling, standards and an impact memo.

**Gate:** Someone else ships faster because of something you built.

**Reading:** [Google Engineering Practices](https://google.github.io/eng-practices/) · [DORA](https://dora.dev/)

---

<a id="m34"></a>
### W34 · Capstone: Spec & Build

**Focus:** One ambitious AI-native product, spec-first and eval-first.

**Why:** The capstone is the proof. It should be the best thing you have built.

**Tasks** (~17h)

- [ ] **Capstone spec** — write, 150m. Problem, users, non-goals, success metrics, risks, the job to be done.
- [ ] **Architecture, threat model and eval plan** — build, 120m. Before code. Diagrams, boundaries, failure modes, what good looks like.
- [ ] **Vertical slice end to end** — build, 240m. One user journey, production shape: auth, data, UI, logs, deploy.
- [ ] **Eval harness before more features** — build, 180m. Golden set, judge, CI gate. Then expand scope.
- [ ] **Ship weekly to real users** — ship, 240m. Feedback, traces, support. Iterate on evidence.
- [ ] **Build log: decisions, tradeoffs, surprises** — write, 90m

**Deliverable:** A deployed vertical slice, a spec and a working eval harness.

**Gate:** A real user completes the core job without your help.

**Reading:** [The Modern Software Developer](https://themodernsoftware.dev)

---

<a id="m35"></a>
### W35 · Capstone: Harden & Launch

**Focus:** Harden, measure, launch and tell the story.

**Why:** Shipping is a skill. So is explaining what you shipped and what you learned.

**Tasks** (~15h)

- [ ] **Harden the system** — build, 180m. Errors, rate limits, backups, rollback, load test. Fail gracefully everywhere.
- [ ] **Security review and dependency audit** — build, 150m. Threat model, secrets, authz, injection, supply chain. Fix the top findings.
- [ ] **Dashboards, alerts and a runbook** — build, 120m. Quality, cost, latency, errors. Every alert has an owner and an action.
- [ ] **Polish for strangers** — build, 150m. Onboarding, empty states, docs, demo data, a 3-minute path to value.
- [ ] **Launch publicly** — ship, 120m. Public URL, announcement, feedback channel. Watch the first 48 hours.
- [ ] **Case study** — write, 180m. Problem, architecture, evals, results, incidents, what you would do differently.

**Deliverable:** A live product, a case study and a demo video.

**Gate:** You would put this in front of a hiring manager without caveats.

**Reading:** [Anthropic — Context Engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents)

---

<a id="m36"></a>
### W36 · Career & The Frontier

**Focus:** Turn the program into the next role, then specialize.

**Why:** CS146S week 10: human value moves up the stack. Position yourself there deliberately.

**Tasks** (~17h)

- [ ] **Portfolio with three deep projects** — build, 180m. README, demo, tests, architecture, writeup. No tutorial clones.
- [ ] **Resume and narrative** — write, 120m. Five stories with metrics. AI leverage, judgment, shipped outcomes.
- [ ] **Interview loop preparation** — drill, 240m. Thirty DS&A, ten system design, ten AI engineering scenarios. Timed and recorded.
- [ ] **Public body of work** — build, 180m. Three meaningful open-source contributions or one maintained project.
- [ ] **Thesis: where software engineering goes next** — write, 150m. And where you intend to sit in that picture.
- [ ] **Mock interviews and gap repair** — review, 120m. Get feedback from someone who hires. Fix the top three gaps.

**Deliverable:** Portfolio, resume, interview log and thesis essay.

**Gate:** You can defend every line on your resume and every tradeoff in your projects.

**Reading:** [The Pragmatic Engineer](https://blog.pragmaticengineer.com/) · [Teach Yourself CS](https://teachyourselfcs.com/) · [CS146S](https://themodernsoftware.dev)

---

<a id="m37"></a>
### W37 · Vision Foundations

**Focus:** Pixels are data. Learn the classical pipeline before a network hides it.

**Why:** Every vision bug is eventually a data-layout, color-space or coordinate bug. The fundamentals save weeks of confusion later.

**Tasks** (~14h)

- [ ] **CS231n: the image classification pipeline** — study, 150m. Images as tensors, linear filters, the data-driven approach. Do the notes, not just the videos.
- [ ] **OpenCV and PIL fundamentals** — drill, 120m. BGR versus RGB, HWC versus CHW, uint8 versus float, interpolation, EXIF rotation. Make each bug on purpose.
- [ ] **Convolution from scratch in NumPy** — build, 180m. Gaussian blur, Sobel edges, thresholding, morphology. Compare against OpenCV and explain the differences.
- [ ] **A classical pipeline** — build, 180m. Document scanner with perspective transform, or a lane/edge detector. Handle real, ugly photos.
- [ ] **Geometry drills** — drill, 120m. Bounding boxes, IoU, NMS, letterboxing, augmentation transforms. Verify a box maps back to the original image.
- [ ] **The image data pitfalls checklist** — write, 60m. Channels, ranges, color order, orientation, resizing. The list you will use before every dataset.

**Deliverable:** A vision-kata repo and a classical pipeline with a demo.

**Gate:** You can trace a pixel from disk to model input and back to a box on the original image.

**Reading:** [CS231n](https://cs231n.github.io/) · [OpenCV Python tutorials](https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html)

---

<a id="m38"></a>
### W38 · Deep Learning for Vision

**Focus:** Train, fine-tune and evaluate an image model you can defend.

**Why:** Most CV work is not inventing architectures. It is data quality, training discipline and honest evaluation.

**Tasks** (~16h)

- [ ] **CS231n CNNs plus the PyTorch blitz** — study, 150m. Convolution arithmetic, receptive fields, batch norm, augmentation, overfitting.
- [ ] **Train a CNN from scratch** — build, 240m. A small, real dataset. Log curves, learning rate, augmentations. Run at least three experiments.
- [ ] **Transfer learning, frozen versus fine-tuned** — build, 180m. Compare accuracy, time and overfitting. Pick a default for small datasets.
- [ ] **A data pipeline that cannot leak** — drill, 150m. Dataset/DataLoader, class imbalance, duplicate detection, split hygiene, augmentation only on train.
- [ ] **Evaluation beyond accuracy** — build, 150m. Confusion matrix, per-class F1, calibration, an error gallery sorted by confidence.
- [ ] **Training run report** — write, 90m. What worked, what overfit, what you would change with another GPU-hour.

**Deliverable:** A reproducible training repo with config, metrics and error analysis.

**Gate:** You can explain a training curve and prove your validation split has no leakage.

**Reading:** [PyTorch tutorials](https://pytorch.org/tutorials/) · [Karpathy — Recipe for training NNs](http://karpathy.github.io/2019/04/25/recipe/) · [timm](https://huggingface.co/docs/timm/index)

---

<a id="m39"></a>
### W39 · Detection, Segmentation & Tracking

**Focus:** Find things, outline them, and follow them through time.

**Why:** Detection and segmentation are the workhorse tasks of industrial CV. Metrics and failure analysis are the job.

**Tasks** (~17h)

- [ ] **mAP, IoU and the COCO evaluation protocol** — study, 150m. Thresholds, size buckets, per-class metrics. Read the official eval page before training.
- [ ] **Annotate 200 images with a real label guide** — build, 180m. Version the dataset, document ambiguous cases, measure inter-annotator disagreement on 20.
- [ ] **Fine-tune a detector** — build, 240m. Evaluate per class, per object size and at multiple confidence thresholds. Tune one variable at a time.
- [ ] **Segmentation with SAM or a small U-Net** — build, 180m. Promptable or trained. Measure mask IoU and inspect boundary failures.
- [ ] **Tracking on video** — drill, 150m. ByteTrack or SORT. Measure ID switches, fragmentation and MOTA on a short clip.
- [ ] **Failure taxonomy** — write, 90m. Small objects, occlusion, domain shift, label noise, class confusion. Quantify each category.

**Deliverable:** A detection service, an eval report and a failure gallery.

**Gate:** You can predict where your detector fails and show the evidence.

**Reading:** [Ultralytics YOLO](https://docs.ultralytics.com/) · [COCO detection eval](https://cocodataset.org/#detection-eval) · [Segment Anything](https://github.com/facebookresearch/segment-anything)

---

<a id="m40"></a>
### W40 · Multimodal & VLMs

**Focus:** Images plus language, with evaluation that catches confident nonsense.

**Why:** Vision-language models collapse the distance between pixels and products: search, extraction, accessibility and agents that can see.

**Tasks** (~17h)

- [ ] **CLIP and the vision-language landscape** — study, 150m. Contrastive embeddings, ViT, captioning, VQA, document models. Know what each is good at.
- [ ] **Visual search over 1,000 images** — build, 180m. CLIP embeddings, a vector index, filters, and a query interface with latency measured.
- [ ] **Image question answering with schemas** — build, 180m. Constrain output, cite the region, refuse when the image does not contain the answer.
- [ ] **Document intelligence** — build, 240m. Extract fields from scans with bounding-box citations. Handle rotation, blur and multi-page.
- [ ] **Multimodal evaluation** — drill, 150m. Field accuracy, grounded claims, hallucination rate, cost per image. Build a 50-case golden set.
- [ ] **Context design for images** — build, 120m. Resolution, cropping, multiple images, token cost. Measure quality against cost.

**Deliverable:** A multimodal app with an eval suite and a documented cost model.

**Gate:** You can prove an image claim with a region citation, or the system refuses.

**Reading:** [CLIP](https://github.com/openai/CLIP) · [Hugging Face Vision course](https://huggingface.co/learn/computer-vision-course) · [Hamel — Evals](https://hamel.dev/blog/posts/evals/)

---

<a id="m41"></a>
### W41 · Vision in Production

**Focus:** Data flywheels, latency, drift and the cost of a prediction.

**Why:** A model in a notebook is a demo. A vision product needs versioned data, monitored inputs and a budget per image.

**Tasks** (~14h)

- [ ] **ML systems: data flywheel, drift, serving, privacy** — study, 120m
- [ ] **Inference service** — build, 180m. Batching, warm start, CPU or GPU, ONNX export. State p95 latency and cost per image.
- [ ] **Monitoring for pixels** — build, 150m. Input drift, confidence distribution, error rate, throughput. Alert on the signal that matters.
- [ ] **Quantize and benchmark** — drill, 150m. FP32 to INT8 or ONNX. Plot accuracy versus latency. Decide what the product can tolerate.
- [ ] **Dataset versioning and eval in CI** — build, 120m. Immutable dataset versions, reproducible eval, a regression gate on the metric you care about.
- [ ] **Model card and production-readiness review** — write, 90m. Intended use, limitations, privacy, consent, failure modes, monitoring, rollback.

**Deliverable:** A deployed vision service with monitoring and model cards.

**Gate:** You can state p95 latency, cost per image, and the drift signal that would wake you.

**Reading:** [Made With ML](https://madewithml.com/) · [ONNX Runtime](https://onnxruntime.ai/docs/) · [OpenTelemetry](https://opentelemetry.io/docs/)

---

<a id="m42"></a>
### W42 · Vision Capstone & Frontier

**Focus:** One vision product, one honest evaluation, one point of view.

**Why:** The specialization only counts if it ships. Pick a domain, build the smallest real thing, and measure it.

**Tasks** (~18h)

- [ ] **Capstone spec** — write, 120m. Users, job, success metric, failure cost, non-goals. Choose a domain: documents, retail, health, robotics, accessibility.
- [ ] **Dataset and dataset card** — build, 240m. Collection, labeling guide, splits, license, known gaps and biases.
- [ ] **Baseline, then one variable at a time** — build, 240m. Classical or pretrained baseline first. Improve data, augmentation or architecture — never all at once.
- [ ] **Eval, failure analysis and human review** — build, 180m. Slice metrics, failure gallery, a review queue, and a decision about what is safe to ship.
- [ ] **Deploy and observe real usage** — ship, 150m. Public demo, latency and cost tracked, feedback loop with real users.
- [ ] **Paper club plus portfolio update** — write, 150m. Three recent papers and a thesis. Add Sightline to your portfolio and interview stories.

**Deliverable:** Sightline: a deployed vision product with a dataset card, eval report and case study.

**Gate:** A domain expert can use the demo, and the evaluation supports the claim you make about it.

**Reading:** [CS231n](https://cs231n.github.io/) · [Hugging Face Papers — Vision](https://huggingface.co/papers) · [Hugging Face Vision course](https://huggingface.co/learn/computer-vision-course)

---


Generated from `data/*.js`. If you edit the curriculum, regenerate or treat this file as a snapshot.
