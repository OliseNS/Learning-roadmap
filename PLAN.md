# The AI SWE Operating System

**A 42-week, build-first plan for becoming a genuinely good software engineer in the AI era — deep in Python and TypeScript, fluent in agents and evals, and specialized in computer vision.**

This folder is the plan and the instrument. The plan is this document. The instrument is the website in `index.html`, which turns all 42 weeks into checkable tasks, projects, notes and honest progress.

Read this once end to end. Then open the site, do the first task, and stop planning.

---

## 0. The deal

You are not here to collect courses. You are here to become the person who can be handed an ambiguous problem, write a spec, build the system, prove it works, ship it, and explain the tradeoffs.

That takes **time, reps and feedback** — in that order.

| Budget | Hours / week | Calendar | What it demands |
| --- | --- | --- | --- |
| Minimum | 10–12 | ~14 months | Consistency over intensity. Weekends carry the builds. |
| Standard | 18–22 | **42 weeks** | 3 h on five weekdays, 5–6 h on one weekend day. This is the plan as written. |
| Intense | 28–32 | ~30 weeks | Only if you can protect sleep and relationships. Burnout is a real failure mode. |

The 42 weeks assume **~560 hours of task work** plus reading, thinking and debugging. Real calendar time will be longer. That is fine. The week badges are sequence markers, not deadlines. If life knocks you off schedule, follow the **next incomplete module**, not the calendar.

**What you must bring**

- A machine you can install software on.
- Access to an LLM API (a small monthly budget is enough; use cheap models for drills).
- The willingness to publish imperfect work.
- One non-negotiable hour a day, even on bad days.

**What you get at the end**

- Nine portfolio artifacts, three of them genuinely impressive.
- The ability to build and operate a full-stack app without a tutorial.
- The ability to design, evaluate, secure and ship AI systems — not just prompt them.
- A computer vision specialization with a deployed, evaluated product.
- A written body of work and a story you can defend in interviews.

---

## 1. What "high quality" means here

Quality is not knowing more. It is **making fewer unforced errors** and **recovering faster** when you make them.

| Dimension | Weak | Strong | Evidence you can show |
| --- | --- | --- | --- |
| **Correctness** | Works on the happy path | Handles edges, invalid states, partial failure | Tests, error taxonomy, failure gallery |
| **Clarity** | Clever, dense, implicit | Names the domain, small surfaces, obvious seams | A stranger can extend it in an hour |
| **Verification** | "It worked when I tried" | Automated tests, evals, monitoring | CI gates, eval reports, dashboards |
| **Security** | Trusts input and tools | Threat model, least privilege, safe defaults | Threat model, audit, guardrails |
| **Operations** | Deploys and hopes | Observes, alerts, rolls back | Runbook, rollback drill, traces |
| **Judgment** | Follows the loudest tutorial | Chooses tradeoffs and can defend them | Specs, ADRs, comparison essays |
| **Leverage** | Writes every line by hand | Directs agents, verifies aggressively | Agent playbook, measured throughput |

The plan targets **level 4 of 5** on the six core skills, and level 4 on computer vision. Level 5 is a career, not a curriculum.

A useful rule: **you are not done with a module until you can point at an artifact and explain it without notes.**

---

## 2. The thesis

AI changed the cost of code. It did not change the cost of being wrong.

Three consequences shape this plan:

1. **Specification and verification are now the bottleneck.** When a model can produce a plausible implementation in seconds, the scarce skills are knowing what to build, what "correct" means, and how to prove it. That is why specs, tests, evals, review and ops appear early and often.
2. **Context is a design surface.** The quality of what the model knows — files, specs, conventions, tool descriptions, examples — sets the ceiling on its output. Context engineering is treated here as a first-class engineering skill, not a prompt trick.
3. **Depth still compounds.** The engineers who thrive with agents are the ones who can read the diff, spot the missing edge case, and know why the query got slow. You cannot supervise what you do not understand. Python and TypeScript depth is not optional; it is the substrate.

So the plan has two halves that must not be separated:

- **Craft** — languages, systems, data, testing, security, operations.
- **AI leverage** — LLMs, agents, MCP, context, evals, review, production AI.

And a third movement at the end: **vision**, because you asked for it and because it is the best domain in which to practice the whole stack at once — data, models, metrics, latency, deployment and human trust.

---

## 3. The operating system

### Daily (weekdays, ~3 h)

| Block | Time | What happens |
| --- | --- | --- |
| Read | 25 min | Docs, source, a paper. No social feeds. |
| Deep work | 90 min | One task from the module. Phone elsewhere. |
| Build / commit | 45 min | Make it real: code, test, doc, eval. |
| Log | 10 min | Three lines: built, broke, next. |
| Review | 10 min | Read one diff — yours or someone else's. |

If a day collapses, do the **minimum viable day**: 25 minutes on the current task, one commit, three lines in the log. Never zero.

### Weekly

| Day | Focus |
| --- | --- |
| Monday | Plan the week: pick the module, write the artifact you will ship, book the deep-work blocks. |
| Tuesday–Thursday | Build. One module at a time. No new tabs. |
| Friday | Review, test, write. Turn the week's mess into something explainable. |
| Saturday | Project block (4–6 h). Integrate what you learned into a real repo. |
| Sunday | Rest, then 1 h of reading or a paper. No guilt. |

### Monthly

- Re-read your log. Extract three lessons and one recurring mistake.
- Update your self-ratings on the Skills page **only if** the evidence changed.
- Export a JSON backup.
- Delete or archive one thing that is not working.

### Every six weeks

Take a **deload week**: 50% volume, no new material, finish loose ends. This is maintenance, not laziness.

### Ten rules

1. **One project at a time.** No exceptions until it ships or is explicitly killed.
2. **Spec before code.** Even a five-line spec beats a vague intention.
3. **Tests and evals are the deliverable**, not an afterthought.
4. **Small diffs.** If a PR is too big to review in 20 minutes, it is too big.
5. **Every week produces an artifact** — a commit, a URL, a report, an essay.
6. **No tutorial longer than two hours without building something.**
7. **Measure before optimizing.** Latency, cost, accuracy, time-to-fix.
8. **Publish by default.** README, demo, writeup. Private work does not compound.
9. **Verify AI output.** "It looks right" is not a review.
10. **Sleep is part of the system.** Tired debugging is negative productivity.

### The focus protocol

Attention is the scarce resource. The plan only works if the hours are undivided. Use the app's **Focus** page for this; the rules are the same if you use paper.

**Before the block**

- Choose **one** task. Not a module, not a project — one task with a visible finish line.
- Write the outcome in one sentence: "Done looks like…". If you cannot, the task is too vague.
- Close every other tab and application. Put the phone in another room. Water on the desk.
- Set a 25- or 50-minute timer. The first block goes to the hardest thing.

**During the block**

- One window, one file, one outcome. No "quick checks".
- When a distracting thought arrives, **park it** — type it into Focus mode's park field or write it on paper — and return to the task. Do not follow it.
- If you get derailed: stand up, drink water, re-read the outcome, restart the timer. Two minutes, no self-flagellation.

**After the block**

- Log three lines: what changed, what confused you, what is next.
- Stand up and look away from the screen for five minutes.
- Do not reward a block with feeds. That is how the next block dies.

**The rules**

- **25 minutes is the minimum viable block.** On a bad day, one block still counts.
- **90 minutes is the ceiling** for a single deep block. Beyond that, returns collapse.
- **Aim for 100 focused minutes a day** (the app's default target), or roughly 500 a week. That is a strong week on top of a job.
- **Protect the first two hours** of your available time. Do not spend them on email, news or "research".
- **Track it.** The Focus page stores every completed session in SQLite: minutes, task and intention. Review the week honestly.

**Weekly focus audit**

1. How many focused minutes did I actually get? Compare to the target.
2. What broke the blocks most often — other people, notifications, ambiguity, or fatigue?
3. Which task did I keep avoiding? That is usually the next block.
4. What will I remove from next week to protect two blocks?

Focus is a skill trained by reps, not a personality trait. The timer is a boundary, not a productivity hack.

---



## 4. The 42-week map

| Phase | Weeks | Theme | Modules | The artifact that proves it |
| --- | --- | --- | --- | --- |
| **01 Operator** | 1–3 | Tools, terminal, git, inner loop, reading code | M01–M03 | Bootstrap + dotfiles, katas in CI, first public PR |
| **02 Fluency** | 4–10 | Python and TypeScript depth | M04–M10 | Typed package, TS library, polyglot comparison |
| **03 Builder** | 11–17 | Real applications: APIs, data, UI, auth, CI, deploy | M11–M17 | **Atlas**: live full-stack app with ops |
| **04 AI Engineer** | 18–28 | CS146S rebuilt as a build-first lab | M18–M28 | Agent, MCP server, context engine, security audit, ops |
| **05 Production** | 29–33 | Evals, RAG, reliability, scale, platform | M29–M33 | Eval gate, retrieval improvement, chaos report, load test |
| **06 Mastery** | 34–36 | Capstone, launch, career | M34–M36 | **Flagship**: live AI product + case study + interview loop |
| **07 Vision** | 37–42 | Computer vision specialization | M37–M42 | **Sightline**: dataset, model, eval, deployed demo, model card |

**Project checkpoints**

- After M06 → **Ledger** (Python CLI).
- After M10 → **Polyglot** (same API twice).
- After M17 → **Atlas** (full-stack production app).
- After M19 → **Playground** (prompt/eval lab).
- After M21 → **Agent Zero** (agent + MCP).
- After M23 → **Context Forge** (spec-first, context packs).
- After M26 → **Sentinel** (AI review + security bot).
- After M35 → **Flagship** (capstone).
- After M42 → **Sightline** (vision capstone).

---

## 5. The phases

### Phase 01 — Operator (weeks 1–3)

**Goal:** remove friction and build the reflex of verifying.

You will script a shell, use git as a time machine, debug at a breakpoint, write tests first, and make a small contribution to a real open-source codebase. The point is not mastery; it is a fast, trustworthy inner loop.

**Gate**

- A fresh container reaches a working dev environment with one command.
- You resolve a merge conflict and recover a lost commit with `reflog`.
- Two kata repos have CI that runs on every push.
- A public PR exists, with tests and a review conversation.

**Pitfall:** spending three weeks perfecting dotfiles. Timebox the setup to two days.

### Phase 02 — Fluency (weeks 4–10)

**Goal:** make the languages stop costing attention.

Python: the data model, protocols, typing that pays rent, async, profiling, packaging. TypeScript: structural typing, narrowing, generics, advanced types, runtime boundaries, build tooling. Then build the same service in both and write down what each taught you.

**Gate**

- `mypy --strict` passes on a published package with zero `Any` escapes.
- A TypeScript library ships with strict mode, tests and a declaration file.
- The polyglot repo passes one black-box suite against both servers.
- A 1,000-word comparison with load-test numbers.

**Pitfall:** collecting type-challenges instead of building. Cap drills at 30% of your time.

### Phase 03 — Builder (weeks 11–17)

**Goal:** ship software that strangers can use.

API design, Postgres and data modeling, React and accessibility, full-stack TypeScript, testing and CI, security, deploy and operate. Atlas is the proof.

**Gate**

- Atlas is live with TLS, auth, tenant isolation and migrations.
- A threat model exists; the top five findings are fixed and tested.
- CI runs lint, typecheck, unit, e2e and preview deploy.
- You completed a rollback and a database restore drill in under 15 minutes.
- A keyboard-only and screen-reader smoke test passes.

**Pitfall:** building features instead of finishing operations. Reserve the last 30% of the phase for deploy, monitoring and security.

### Phase 04 — AI Engineer (weeks 18–28)

**Goal:** understand and build the AI software stack — from tokens to production ops.

This phase reconstructs Stanford CS146S as a lab. You build a prompt playground, an agent from scratch, an MCP server, a context pack builder, a security audit and an operations dashboard. Each week produces something that runs.

**The CS146S mapping**

| Course week | Topic | Our modules | Artifact |
| --- | --- | --- | --- |
| 1 | LLMs and prompting | M18, M19 | Model router, Playground, prompt CI |
| 2 | Agent anatomy, MCP | M20, M21 | Agent Zero, MCP server |
| 3 | Context engineering | M22 | Context Forge, spec-first case study |
| 4 | Agent manager patterns | M23 | Agent playbook, measured throughput |
| 5 | The modern terminal | M24 | Agent-friendly CLI, hooks, sandbox |
| 6 | Security and AI code | M25 | Threat model, injection lab, hardened CI |
| 7 | Code review and support | M26 | Review rubric, defect taxonomy, Sentinel |
| 8 | Automated app building | M27 | Generated app hardened and shipped |
| 9 | Post-deployment operations | M28 | Traces, online evals, runbook, game day |
| 10 | The future of AI SWE | M36, M42 | Thesis, portfolio narrative |

Course site: <https://themodernsoftware.dev> · Assignments: <https://github.com/mihail911/modern-software-dev-assignments>

**Gate**

- An agent you wrote completes ten tasks with ≥80% success and replayable traces.
- An MCP server you wrote is used by a real client to do real work.
- You can show a spec-first feature that beat a vibe-first attempt on defects or time.
- You demonstrated a prompt injection against your own system and the control that stops it.
- A silent quality regression is detected by your evals within 24 hours.

**Pitfall:** watching agent demos instead of building the loop. If you have not implemented tool calling and error recovery by hand, frameworks will hide the thing you need.

### Phase 05 — Production (weeks 29–33)

**Goal:** make AI systems boring.

Evals that change decisions, retrieval done properly, reliability under chaos, performance and cost, platform leverage.

**Gate**

- An eval catches a real regression before a user does.
- A retrieval change is justified with recall/faithfulness numbers.
- A failed agent run is replayable from its trace.
- You can state p95 latency, cost per request and the next bottleneck.
- Someone else ships faster because of a tool or standard you built.

**Pitfall:** measuring what is easy instead of what matters. An eval nobody trusts is worse than no eval.

### Phase 06 — Mastery (weeks 34–36)

**Goal:** one flagship product, launched and explained.

Spec, architecture, threat model and eval plan before code. A vertical slice in production shape. Weekly shipping to real users. Then harden, instrument, launch and write the case study. Finish with the portfolio and interview loop.

**Gate**

- A real user completes the core job without help.
- Quality regression blocks deploy; cost and latency are on a dashboard.
- A runbook exists and a rollback drill was completed.
- A hiring manager would understand the project from the README and demo alone.
- You can defend every line on your resume.

**Pitfall:** scope. The capstone must be one job, done well, not three half-products.

### Phase 07 — Vision (weeks 37–42)

**Goal:** a real computer vision specialization, not a Colab notebook.

Classical foundations, deep learning, detection/segmentation/tracking, vision-language models, production serving, and a capstone. The through-line is **data quality and honest evaluation**: most vision projects fail on the dataset or the metric, not the architecture.

**Gate**

- You can trace a pixel from disk to model input and back to a box on the original image.
- A training run is reproducible from config, and the split has no leakage.
- Detection and segmentation metrics are reported per class and per size slice, with a failure gallery.
- A multimodal system cites the region behind a claim or refuses.
- The deployed service states p95 latency and cost per image, and monitors input drift.
- Sightline has a dataset card, model card, eval report and a demo a domain expert can follow.

**Pitfall:** chasing state-of-the-art architecture while the labels are wrong. Spend the first week on data and metrics, every time.

**Why vision comes after the core:** a vision product is a full-stack problem — data pipelines, training, evaluation, serving, monitoring and privacy. Attempting it before you can build and operate software turns it into notebook tourism. If you want to pull it earlier, do it after phase 03, not before.

---

## 6. Python mastery checklist

You are fluent when you can do these without a search engine. Tick them in your notes, not in your head.

**Language and design**

- [ ] Explain the difference between `__iter__` and `__next__`, and when a generator beats a list.
- [ ] Implement a class with `__len__`, `__getitem__`, `__iter__`, `__eq__`, `__repr__` that behaves like a built-in.
- [ ] Use `@contextmanager` and class-based context managers for resources and transactions.
- [ ] Model data with `dataclass(frozen=True, slots=True)` and know when a `NamedTuple` is better.
- [ ] Use `Protocol` for seams instead of inheritance, and explain structural typing.
- [ ] Write generics with `TypeVar`, bounds and `ParamSpec` where appropriate.
- [ ] Use `TypedDict`, `Literal`, `overload` and `@final` deliberately.
- [ ] Explain mutability, hashability and why a list cannot be a dict key.

**Types and boundaries**

- [ ] Run `mypy --strict` (or pyright strict) with zero ignores except documented ones.
- [ ] Parse external data with pydantic v2 and keep wire models separate from domain models.
- [ ] Write property-based tests with Hypothesis for an invariant you care about.
- [ ] Explain `Any` versus `object` versus `unknown`-style narrowing in Python.

**Concurrency and performance**

- [ ] Structure `asyncio` with `TaskGroup`, timeouts, cancellation and bounded concurrency.
- [ ] Explain when asyncio makes a workload slower.
- [ ] Choose threads, processes or async with a measurement, not a hunch.
- [ ] Profile with `cProfile` and `py-spy`; fix a real hot path.
- [ ] Reason about the GIL without hand-waving.

**Shipping**

- [ ] Layout a package with `pyproject.toml`, `uv`, `ruff`, `mypy`, `pytest` and docs.
- [ ] Build, publish to TestPyPI and install in a clean environment.
- [ ] Write a CLI with subcommands, `--json`, exit codes, dry-run and help text.
- [ ] Use structured logging and a clear error taxonomy.
- [ ] Read a stack trace and a library's source to find the cause.

**Services**

- [ ] Design a FastAPI service with dependency injection, validation, pagination and error envelopes.
- [ ] Write migrations, transactions and an index justified by `EXPLAIN ANALYZE`.
- [ ] Detect and fix an N+1.
- [ ] Test a service at unit, integration and contract levels.

---

## 7. TypeScript mastery checklist

**The type system**

- [ ] Configure `strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` and explain each.
- [ ] Model state as discriminated unions with exhaustive checks.
- [ ] Write generics with constraints that carry meaning, not decoration.
- [ ] Use `satisfies` instead of `as`, and explain when `as` is a lie.
- [ ] Read conditional, mapped and template-literal types.
- [ ] Use `infer` to extract types from schemas and functions.
- [ ] Debug a type error by reading the inferred type, not by adding annotations randomly.
- [ ] Author a `.d.ts` for an untyped package.
- [ ] Explain module resolution, project references and why the monorepo build is slow.
- [ ] Know when advanced types are a liability in application code.

**Runtime boundaries**

- [ ] Validate every external input with zod (or equivalent) at the edge.
- [ ] Share one contract between client and server, with runtime validation and inferred types.
- [ ] Model failure as a value (`Result`) and handle timeouts/aborts explicitly.
- [ ] Validate environment variables at boot and fail with a useful message.
- [ ] Understand what runs on the server versus the browser in Next.js.
- [ ] Debug hydration and caching bugs.

**Frontend**

- [ ] Own state at the right level; avoid effect spaghetti.
- [ ] Build accessible forms with validation, pending states and keyboard flow.
- [ ] Pass a keyboard-only and screen-reader smoke test.
- [ ] Design loading, empty, error and partial states.
- [ ] Use design tokens and keep dark mode coherent.

**Testing and delivery**

- [ ] Unit test with Vitest and component test with Testing Library.
- [ ] Cover critical journeys with Playwright, no sleeps.
- [ ] Run lint, typecheck, test and build in CI with required checks.
- [ ] Bundle with a real toolchain and understand the output.

---

## 8. AI engineering and computer vision mastery

### The AI SWE stack

**Models and prompts**

- [ ] Explain tokens, context windows, sampling, temperature and why hallucination happens.
- [ ] Predict a failure mode before running the prompt.
- [ ] Get reliable structured output with schemas, validation and repair.
- [ ] Build a golden set and prove a prompt change is better with numbers.

**Agents and tools**

- [ ] Implement a tool-calling loop with budgets, retries and traces, no framework.
- [ ] Design tool schemas and descriptions models can actually use.
- [ ] Build and consume an MCP server; scope permissions and confirm destructive actions.
- [ ] Choose between a workflow and an agent, and defend it.
- [ ] Match autonomy level to risk; verify rather than trust.

**Context**

- [ ] Write a spec with acceptance criteria and non-goals.
- [ ] Recognize poisoning, distraction, confusion and conflict in a context window.
- [ ] Generate a repo map and maintain `AGENTS.md` / `CLAUDE.md`.
- [ ] Build a context pack with retrieval, citations and a token budget.

**Security**

- [ ] Threat model an agent system: data, tools, permissions, exfiltration.
- [ ] Demonstrate prompt injection via code, issues, docs and tool output.
- [ ] Add allowlists, approval gates, sandboxing and output handling.
- [ ] Run SAST, secret scanning and dependency audits in CI.

**Evaluation and operations**

- [ ] Build a dataset from real failures, stratified by difficulty.
- [ ] Calibrate an LLM judge against human labels; know when not to use one.
- [ ] Cluster error analysis into fixable categories.
- [ ] Gate deploys on eval regression.
- [ ] Trace prompts, tools, tokens, cost and latency with OpenTelemetry.
- [ ] Detect silent quality drift and run an AI incident with a runbook.

**Retrieval and reliability**

- [ ] Choose chunking, embeddings and hybrid search with evidence.
- [ ] Measure retrieval separately from answer quality.
- [ ] Cite evidence and refuse when it is weak.
- [ ] Enforce budgets, idempotency, compensation and human checkpoints.
- [ ] Replay a failed run from its trace.

### Computer vision

**Foundations**

- [ ] Explain BGR/RGB, HWC/CHW, uint8/float and interpolation errors.
- [ ] Implement convolution, Gaussian blur, Sobel and morphology from scratch.
- [ ] Reason about IoU, NMS, letterboxing and coordinate transforms.
- [ ] Build a classical pipeline that survives ugly real photos.

**Learning**

- [ ] Train a CNN from scratch and interpret its curves.
- [ ] Fine-tune a pretrained backbone; compare frozen versus full.
- [ ] Build a leak-free data pipeline with augmentation only on train.
- [ ] Evaluate with confusion matrix, per-class F1, calibration and an error gallery.

**Detection, segmentation, tracking**

- [ ] Explain mAP, IoU thresholds and COCO size buckets.
- [ ] Annotate a dataset with a label guide and measure disagreement.
- [ ] Fine-tune a detector and evaluate per class and size.
- [ ] Produce and evaluate masks.
- [ ] Track objects through video and measure identity switches.

**Multimodal**

- [ ] Build visual search with CLIP embeddings and a vector index.
- [ ] Constrain VLM output to a schema and cite image regions.
- [ ] Extract structured fields from documents with grounding.
- [ ] Evaluate hallucination and refusal on a multimodal golden set.

**Production**

- [ ] Serve a model with batching, ONNX export and a latency budget.
- [ ] Quantize and plot accuracy versus latency.
- [ ] Monitor input drift and confidence distributions.
- [ ] Write dataset and model cards covering consent, privacy and limitations.

---

## 9. The nine projects

| # | Project | After | Stack | The one thing it proves |
| --- | --- | --- | --- | --- |
| 1 | **Ledger** | M06 | Python, SQLite, CLI | Language fluency and packaging |
| 2 | **Polyglot** | M10 | FastAPI + TypeScript | Judgment about tools |
| 3 | **Atlas** | M17 | FastAPI, Postgres, React | You can build and operate an app |
| 4 | **Playground** | M19 | Python, evals | Prompting is an experiment |
| 5 | **Agent Zero** | M21 | Python, MCP | You understand agents |
| 6 | **Context Forge** | M23 | Specs, retrieval | Context engineering works |
| 7 | **Sentinel** | M26 | Security, review | You can build the trust layer |
| 8 | **Flagship** | M35 | AI-native product | You can ship a real AI product |
| 9 | **Sightline** | M42 | PyTorch, vision | You can take a model to production |

**Portfolio rules**

- Every project has a README with: problem, demo/GIF, architecture, how to run, tests, tradeoffs, what you would do next.
- Every project has at least one thing you would defend in an interview.
- No tutorial clones. If you followed a tutorial, change the domain, the data and the constraints.
- Publish the failures too: a short "what broke" section is more credible than a perfect demo.
- Three deep projects beat nine shallow ones. The nine here are sequenced so that each one reuses the last.

---

## 10. How to study so it sticks

**Use retrieval, not re-reading.** After every module, close the laptop and explain the three hardest ideas out loud or in writing. If you cannot, you did not learn it.

**Space and interleave.** Revisit a previous module's drills during the next phase. The plan's projects are designed to force this.

**Build to learn.** Every concept must land in code you keep. A concept without an artifact is trivia.

**Read the source.** When a library surprises you, open its source. This is the single biggest difference between intermediate and strong engineers.

**Keep a learning log.** Three lines a day, one essay a month. The log is where you notice patterns; the essay is where you find out what you think.

**Debugging protocol**

1. Reproduce reliably.
2. Reduce the surface.
3. Form one hypothesis and test it.
4. Instrument before guessing.
5. Fix the cause, then write the regression test.
6. Write down what would have caught it earlier.

**How to use AI without atrophy**

- **No-agent days:** one day a week, write the hard part yourself.
- **Explain-before-accept:** never accept a diff you cannot explain line by line.
- **Review the agent like a junior:** tests, edges, security, naming.
- **Ask for options, not answers:** "three designs with tradeoffs" beats "write it".
- **Keep a failure log:** every agent mistake becomes a checklist item or a hook.
- **Measure:** time, defects, review effort. If the agent is not helping, say so.

**Note-taking system**

- `README.md` per project: the durable artifact.
- `docs/adr/` for decisions that were expensive to reverse.
- Daily log in the tracker: raw material.
- Monthly essay: synthesis.
- One "lab" folder for spikes that never become products.

---

## 11. Assessment and gates

### Weekly review (15 minutes)

1. What did I ship? Link it.
2. What did I learn that changes how I work?
3. What did I avoid, and why?
4. What is the one task for next week?
5. Is my energy trending up or down?

### Phase gate

Do not move on because the calendar says so. Move on when the gate is true. Gates are deliberately binary; "mostly" is a no.

If a gate is false, spend one extra week. If it is still false, reduce scope — do not lower the bar.

### Capstone rubric (1–5 each)

- **Problem and spec:** is the job real, narrow and measurable?
- **Architecture:** are boundaries and failure modes deliberate?
- **Verification:** do tests and evals actually constrain the behavior?
- **Security and privacy:** are trust boundaries and abuse cases handled?
- **Operations:** can it be observed, debugged and rolled back?
- **Craft:** would a strong engineer enjoy reading this code?
- **Communication:** can a stranger understand and use it?

A 4+ average with no 2s is shippable. A 5 in one area and a 2 in verification is not.

---

## 12. Job readiness

Start positioning at **week 30**, not week 42.

**Portfolio**

- Three projects at the top: Atlas, Flagship, Sightline. Each with a one-minute demo video.
- A personal site or a clean GitHub profile README that links them.
- Writing: one technical essay you are proud of. It does not need an audience; it needs to be true.

**Resume**

- Five stories with numbers: latency, cost, users, defects caught, time saved.
- One line per project on what *you* decided, not what the stack was.
- AI leverage without hype: "built an eval suite that caught X regressions" beats "used GPT-4".

**Open source**

- Three meaningful PRs or one maintained project. Reviews and issue triage count.
- Target projects you actually use. Read their contribution guide before the code.

**Interview loop**

- **DS&A:** 30 problems across arrays, hashing, trees, graphs, DP and intervals. Pattern-first, timed, spoken aloud.
- **System design:** 10 designs with a whiteboard framework: requirements, API, data model, scale, failure, tradeoffs.
- **AI engineering:** 10 scenarios: eval design, agent reliability, context strategy, cost/latency, security, RAG failure.
- **Behavioral:** 5 STAR stories: conflict, failure, ambiguity, leadership, learning.
- **Take-homes:** timebox, spec first, tests, README, mention tradeoffs.
- **Mocks:** at least 5, with someone who hires. Record and review.

**Applications**

- Weeks 30–36: resume, portfolio, referrals, 2–3 applications a week.
- Weeks 37–42: interview loop and vision portfolio. Keep shipping; it is the best interview prep.
- Track every application and every rejection reason. Fix the pattern, not the symptom.

---

## 13. Failure modes and recovery

| Failure | What it looks like | The fix |
| --- | --- | --- |
| Tutorial hell | Watching, nodding, not building | Artifact rule: no session ends without a commit |
| Project hopping | Five repos at 40% | One project at a time; kill or finish at two weeks |
| Perfectionism | Rewriting the same module for a month | Timebox; ship ugly; iterate on feedback |
| AI dependency | Accepting diffs you cannot explain | No-agent day; review every line out loud |
| Breadth anxiety | "I should also learn Rust/K8s/..." | The roadmap is the contract; electives after week 42 |
| Burnout | Skipping sleep to catch up | Minimum viable week; deload; protect rest |
| Comparison | Doom-scrolling portfolios | Compare to your log from 90 days ago |
| Gate denial | Moving on with a false gate | One extra week, then reduce scope, never the bar |
| Invisible work | Nothing public | Publish weekly: commit, note, demo, essay |

**Catch-up protocol**

If you fall two weeks behind: drop the lowest-value tasks, keep the deliverable, and extend the phase by one week. Do not compress sleep or skip verification.

**Minimum viable week** (when life happens): one deep-work session, one commit, one log entry, one review. That is enough to keep the system alive.

---

## 14. The first 7 days

**Day 1 — Workbench.** Install and pin the toolchain. Create the dotfiles repo. Do not customize colors for three hours.

**Day 2 — Shell.** Missing Semester lecture 1–2 plus drills. Write the 20-command cheat sheet.

**Day 3 — Git.** Do the first chapters of [Learn Git Branching](https://learngitbranching.js.org/?locale=en_US), then branch, rebase, reflog and bisect. Break a repo and recover it. Resolve a conflict without Google.

**Day 4 — Tests.** pytest and Vitest installed. String calculator test-first in both languages.

**Day 5 — Debug.** Configure both debuggers. Seed five bugs and fix them without print statements.

**Day 6 — Read code.** Pick an open-source repo you use. Write a one-page map with a diagram.

**Day 7 — Ship.** Open a docs/test PR, or publish the bootstrap repo. Write your first log entry. Then rest.

That is phase 01's spine. Everything else is repetition with increasing stakes.

---

## 15. Resources and the tracker

The site's **Library** holds the curated list: CS146S, Karpathy, the Python and TypeScript references, Anthropic's agent and context essays, MCP, OWASP, SRE, evals, and the computer vision canon (CS231n, OpenCV, PyTorch, fast.ai, YOLO, SAM, CLIP, ONNX).

**Free-first.** The library has 100+ sources; all are free except two books, which are explicitly marked **Paid**. Use the **Free only** filter if money is tight. Git has its own shelf, led by the interactive [Learn Git Branching](https://learngitbranching.js.org/?locale=en_US) course — do it before your first real rebase.

Ten essentials if you only read ten things:

1. **CS146S** — <https://themodernsoftware.dev>
2. **Missing Semester** — <https://missing.csail.mit.edu/>
3. **Karpathy, Deep Dive into LLMs** — <https://www.youtube.com/watch?v=7xTGNNLPyMI>
4. **Fluent Python**, chapters 1–3
5. **TypeScript Handbook**, cover to cover
6. **Specs Are the New Source Code** — <https://blog.ravi-mehta.com/p/specs-are-the-new-source-code>
7. **How Long Contexts Fail** — <https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html>
8. **Anthropic, Building Effective Agents** — <https://www.anthropic.com/engineering/building-effective-agents>
9. **Hamel, Your AI Product Needs Evals** — <https://hamel.dev/blog/posts/evals/>
10. **CS231n** — <https://cs231n.github.io/>

### Using the tracker

Run the desktop app:

```bash
cd ai-swe-roadmap
./app.py
```

It starts a local server, opens a dedicated app window, and stores progress in SQLite at `.data/ai-swe-os.db`. Add it to your application menu with `./install-app.sh`. Full details: [`APP.md`](APP.md).

If you only want the browser version, open `index.html` or serve the folder; it falls back to browser storage with the same features.

- **Overview** — progress, streak, next five moves, phases, skills.
- **Today** — the next three tasks, habits, a timer, a three-line log and a path into Focus mode.
- **Focus** — one task, 25/50-minute timer, intention, distraction parking, daily target and recent sessions. `Space` starts/pauses, `F` is fullscreen, `Esc` leaves.
- **Roadmap** — every module, task, deliverable, gate, reading and field note.
- **Projects** — status, acceptance criteria, repo links.
- **Skills** — automatic progress plus an optional confidence check.
- **Notes** — the learning log and module notes.
- **Library** — the free-first reading list.
- **⌘K / Ctrl+K** — jump to any week, project, resource or view.

**Rules for the instrument**

- Check a task only when the evidence exists (a link, a test, a report). The percentage is a mirror, not a score.
- **Confidence is not progress.** The progress bar is computed from checked tasks; the dots on Skills are a private calibration check and never change completion.
- Write three lines in the log most days. The streak is a nudge, not a tyrant.
- Use Focus mode for the task you keep avoiding. A completed block is stored with its intention.
- Export a JSON or `.db` backup monthly. In app mode SQLite is the source of truth; the browser copy is only a mirror.
- If a week is missed, do not reset anything. Pick the next incomplete task.

---

## The one paragraph to remember

You become a strong engineer by **building things that are slightly too hard, verifying them honestly, and explaining them clearly** — repeatedly, in public, for long enough that the reps compound. AI makes the building faster. It does not make the verifying optional. The plan is 42 weeks of deliberate reps; the tracker is a mirror; the projects are the proof. Start with task one.
