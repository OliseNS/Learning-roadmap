/* Modules 01–10 — Phase 0 (Operator) and Phase 1 (Fluency) */
window.CURRICULUM.modules.push(
  {
    id: "m01", week: 1, phase: "p0",
    title: "The Workbench",
    focus: "Turn your machine into an instrument: terminal, git, editor, debugger.",
    why: "Every hour lost to friction is charged against the whole plan. This week removes the reasons not to start.",
    outcomes: [
      "Navigate and script a Unix shell without guessing",
      "Use git as a time machine, not a save button",
      "Debug Python and TypeScript at a breakpoint",
      "Rebuild your environment from one command"
    ],
    skills: ["judgment", "shipping"],
    tasks: [
      { id: "t1", type: "setup", title: "Install and pin the toolchain", est: 90, detail: "uv, Node via fnm or bun, git, docker, ripgrep, fd, jq, a modern terminal. Record exact versions in tools.md." },
      { id: "t2", type: "study", title: "Missing Semester: shell, scripting, editors, data wrangling", est: 150, detail: "Do the exercises. Typing the commands is the point." },
      { id: "t3", type: "drill", title: "Terminal fluency drills", est: 90, detail: "Pipes, find/xargs, signals, job control, ssh keys. Write a cheat sheet of 20 commands you know cold." },
      { id: "t4", type: "study", title: "Git as a time machine", est: 120, detail: "Branch, rebase, reflog, bisect, worktrees, conflict resolution. Break a repo and recover it." },
      { id: "t5", type: "build", title: "Reproducible bootstrap", est: 180, detail: "Dotfiles repo plus one install script. Test it in a fresh container, not on your current machine." },
      { id: "t6", type: "build", title: "Editor and debuggers configured", est: 120, detail: "Format on save, lint, test runner, breakpoints in Python and TypeScript. Screenshot both debuggers." }
    ],
    deliverable: "A dotfiles repo with a tested bootstrap script and a tools.md manifest.",
    gate: "A fresh container reaches a working environment with one command, and you resolve a merge conflict without a search engine.",
    resources: [
      { t: "MIT Missing Semester", u: "https://missing.csail.mit.edu/" },
      { t: "Pro Git", u: "https://git-scm.com/book/en/v2" },
      { t: "Learn Git Branching", u: "https://learngitbranching.js.org/?locale=en_US" }
    ]
  },
  {
    id: "m02", week: 2, phase: "p0",
    title: "The Inner Loop",
    focus: "Tests, debuggers, logs, and the discipline of a ten-minute feedback loop.",
    why: "Strong engineers are not faster typists. They find out they are wrong sooner.",
    outcomes: [
      "Write tests that describe behavior, not implementation",
      "Debug by hypothesis instead of print statements",
      "Use structured logs to answer questions you did not anticipate",
      "Measure and shrink your change-to-verified-fix time"
    ],
    skills: ["python", "typescript", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "Testing foundations", est: 90, detail: "Arrange-act-assert, fixtures, fakes versus mocks, the test pyramid, test smells." },
      { id: "t2", type: "drill", title: "Test-first kata in Python and TypeScript", est: 150, detail: "String calculator, then Roman numerals. Commit after every red-green-refactor cycle." },
      { id: "t3", type: "study", title: "A debugging protocol", est: 90, detail: "Reproduce, isolate, hypothesize, instrument, verify, then write a regression test." },
      { id: "t4", type: "drill", title: "Break-and-fix drills", est: 150, detail: "Seed ten bugs in a small repo. Fix them with a debugger only, no print statements." },
      { id: "t5", type: "build", title: "Structured logging and an error taxonomy", est: 120, detail: "JSON logs, request IDs, levels, and a written distinction between user, system and programmer errors." },
      { id: "t6", type: "write", title: "Measure your loop", est: 60, detail: "Time change-to-verified-fix on three tasks. Write the baseline you will beat." }
    ],
    deliverable: "Two kata repos with CI, plus a written inner-loop baseline.",
    gate: "You can name the cause of a failing test before editing code, and the suite runs in under a minute.",
    resources: [
      { t: "pytest", u: "https://docs.pytest.org/en/stable/" },
      { t: "Vitest", u: "https://vitest.dev/guide/" },
      { t: "Chrome DevTools", u: "https://developer.chrome.com/docs/devtools/" }
    ]
  },
  {
    id: "m03", week: 3, phase: "p0",
    title: "Reading Code & First PR",
    focus: "Learn to read systems, then make a small real contribution.",
    why: "You will read far more code than you write. Entering someone else's codebase is the fastest way to grow.",
    outcomes: [
      "Map an unfamiliar repository in under two hours",
      "Trace a request from entry point to database and back",
      "Ship a small change with tests and a reviewable history",
      "Write a PR a maintainer understands without asking questions"
    ],
    skills: ["judgment", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "How to read a codebase", est: 90, detail: "Entry points, seams, data flow, tests as documentation, conventions before cleverness." },
      { id: "t2", type: "build", title: "Map an open-source repo", est: 180, detail: "Pick something you actually use. Write a one-page map with a diagram and the five files that matter." },
      { id: "t3", type: "read", title: "Read the contribution guide and ten recent PRs", est: 60, detail: "Note review norms, commit style, CI expectations and what gets rejected." },
      { id: "t4", type: "build", title: "Run the suite and fix one gap", est: 180, detail: "Reproduce the environment, run the tests, fix a flaky test or add a missing case." },
      { id: "t5", type: "ship", title: "Open a real pull request", est: 240, detail: "Docs fix, bug fix or test coverage. Small, focused, tested. Respond to review." },
      { id: "t6", type: "write", title: "What this codebase taught me", est: 45 }
    ],
    deliverable: "A public PR (merged or reviewed) plus a codebase map.",
    gate: "A maintainer understands your PR without asking a clarifying question.",
    resources: [
      { t: "Google Engineering Practices", u: "https://google.github.io/eng-practices/" },
      { t: "How to Review Code Effectively", u: "https://github.blog/developer-skills/github/how-to-review-code-effectively-a-github-staff-engineers-philosophy/" }
    ]
  },

  {
    id: "m04", week: 4, phase: "p1",
    title: "Python: The Data Model",
    focus: "Objects, protocols, iteration and context managers — the parts that make code feel native.",
    why: "Python fluency is not syntax. It is knowing which protocol the runtime is about to call, and designing with it.",
    outcomes: [
      "Implement dunder protocols deliberately",
      "Write iterators and generators that stream data",
      "Use context managers for every resource",
      "Model data with dataclasses instead of dictionaries"
    ],
    skills: ["python"],
    tasks: [
      { id: "t1", type: "study", title: "Fluent Python: data model, sequences, dicts and sets", est: 150, detail: "Chapters 1–3 properly, with the exercises." },
      { id: "t2", type: "drill", title: "Implement a custom collection", est: 90, detail: "__len__, __getitem__, __iter__, __eq__, __repr__, __contains__. Make it behave like a built-in." },
      { id: "t3", type: "drill", title: "Generators and itertools", est: 90, detail: "Build a streaming log pipeline that never loads the file into memory." },
      { id: "t4", type: "drill", title: "Context managers", est: 75, detail: "File, database and transaction guards, both class-based and contextlib-based." },
      { id: "t5", type: "build", title: "Refactor a 300-line script into a package", est: 180, detail: "Dataclasses, explicit boundaries, tests. No behavior change." },
      { id: "t6", type: "write", title: "Cheat sheet: which protocol for which behavior", est: 45 }
    ],
    deliverable: "A py-kata repo with 20 exercises and one refactored package.",
    gate: "You can explain __iter__ versus __next__ and when a generator beats a list, without notes.",
    resources: [
      { t: "Fluent Python", u: "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/" },
      { t: "Python Data Model", u: "https://docs.python.org/3/reference/datamodel.html" }
    ]
  },
  {
    id: "m05", week: 5, phase: "p1",
    title: "Python: Types That Pay Rent",
    focus: "Static typing that catches real bugs without turning code into ceremony.",
    why: "Types are executable documentation and a refactoring engine. They pay for themselves the first time you rename a field.",
    outcomes: [
      "Run strict mode with zero escapes",
      "Choose Protocol over inheritance for seams",
      "Model an external API with pydantic at the boundary",
      "Use property-based tests for invariants"
    ],
    skills: ["python", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "Typing spec and mypy docs", est: 120, detail: "Annotations, narrowing, protocols, generics, TypedDict, Literal, overloads." },
      { id: "t2", type: "drill", title: "Take the kata repo to strict mode", est: 120, detail: "No Any. No type: ignore unless it carries a comment naming the invariant it protects." },
      { id: "t3", type: "drill", title: "Protocols and generics", est: 90, detail: "Type a repository abstraction and a Result type that composes." },
      { id: "t4", type: "build", title: "Model an external API with pydantic v2", est: 120, detail: "Parse, don't validate. Separate wire models from domain models." },
      { id: "t5", type: "drill", title: "Property-based tests with Hypothesis", est: 90, detail: "Money and dates: round-trips, ordering, invariants. Find a bug you did not plant." },
      { id: "t6", type: "write", title: "Typing decision guide", est: 60, detail: "Protocol versus ABC versus union. When to reach for each, with examples." }
    ],
    deliverable: "A strictly typed package with zero mypy errors and a published decision guide.",
    gate: "mypy --strict passes and a deliberate type error breaks CI.",
    resources: [
      { t: "Python typing spec", u: "https://typing.readthedocs.io/en/latest/" },
      { t: "mypy", u: "https://mypy.readthedocs.io/en/stable/" },
      { t: "Pydantic", u: "https://docs.pydantic.dev/latest/" }
    ]
  },
  {
    id: "m06", week: 6, phase: "p1",
    title: "Python: Async, Performance & Packaging",
    focus: "Concurrency you can reason about, performance you can measure, packages others can install.",
    why: "The jump from scripts to services is async plumbing, profiling discipline and distribution.",
    outcomes: [
      "Structure asyncio with timeouts, cancellation and bounded concurrency",
      "Choose threads, processes or async with evidence",
      "Profile before optimizing",
      "Ship an installable package with reproducible builds"
    ],
    skills: ["python", "systems", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "asyncio in depth", est: 120, detail: "Event loop, tasks, gather, timeouts, cancellation, semaphores, structured concurrency." },
      { id: "t2", type: "build", title: "Async fetcher with real constraints", est: 150, detail: "100 URLs, bounded concurrency, retries, timeouts, graceful shutdown, partial failure reporting." },
      { id: "t3", type: "drill", title: "IO-bound versus CPU-bound benchmarks", est: 90, detail: "Implement the same job with async, threads and processes. Measure, then explain." },
      { id: "t4", type: "drill", title: "Profile and fix a hot path", est: 90, detail: "cProfile first, py-spy for a live process. Record before/after." },
      { id: "t5", type: "build", title: "Package it properly", est: 150, detail: "pyproject, ruff, mypy, pytest, docs, uv build. No setup.py archaeology." },
      { id: "t6", type: "ship", title: "Publish v0.1 and install it clean", est: 60, detail: "TestPyPI is fine. Prove it installs in a fresh venv on another directory." }
    ],
    deliverable: "A published package with benchmarks and a README a stranger can follow.",
    gate: "You can explain when asyncio makes a workload slower, and a stranger can install your package.",
    resources: [
      { t: "asyncio", u: "https://docs.python.org/3/library/asyncio.html" },
      { t: "uv", u: "https://docs.astral.sh/uv/" },
      { t: "Ruff", u: "https://docs.astral.sh/ruff/" }
    ]
  },

  {
    id: "m07", week: 7, phase: "p1",
    title: "TypeScript: The Type System I",
    focus: "Structural typing, narrowing, generics, and the discipline of unknown.",
    why: "TypeScript's power is modeling states so invalid ones cannot compile.",
    outcomes: [
      "Use discriminated unions for state machines",
      "Write generics with meaningful constraints",
      "Narrow unknown at boundaries instead of asserting",
      "Configure strict mode including unchecked indexed access"
    ],
    skills: ["typescript"],
    tasks: [
      { id: "t1", type: "study", title: "TS Handbook: everyday types through generics", est: 120 },
      { id: "t2", type: "drill", title: "Fifteen easy type-challenges", est: 120, detail: "No solutions until you have struggled for ten minutes per challenge." },
      { id: "t3", type: "build", title: "Model a UI state machine", est: 90, detail: "Discriminated union with exhaustive checks. Impossible states must not compile." },
      { id: "t4", type: "build", title: "Generic typed API client", est: 120, detail: "Paths, params, responses and typed errors. No any in the public surface." },
      { id: "t5", type: "drill", title: "Refactor a JS module to strict TS", est: 90, detail: "No any, no ts-ignore, no non-null assertions without a comment." },
      { id: "t6", type: "write", title: "Notes: structural versus nominal, unknown versus any, satisfies versus as", est: 45 }
    ],
    deliverable: "A ts-kata repo with a state machine and a typed client.",
    gate: "strict with noUncheckedIndexedAccess passes, and you can explain why a type is not a runtime check.",
    resources: [
      { t: "TypeScript Handbook", u: "https://www.typescriptlang.org/docs/handbook/intro.html" },
      { t: "type-challenges", u: "https://github.com/type-challenges/type-challenges" },
      { t: "Total TypeScript", u: "https://www.totaltypescript.com/books/total-typescript-essentials" }
    ]
  },
  {
    id: "m08", week: 8, phase: "p1",
    title: "TypeScript: The Type System II",
    focus: "Conditional, mapped and template-literal types — and when not to use them.",
    why: "Advanced types are leverage in libraries and liability in application code. Learn where the line is.",
    outcomes: [
      "Read and write conditional and mapped types",
      "Infer types from runtime schemas",
      "Author a declaration file for an untyped package",
      "Navigate module resolution and project references"
    ],
    skills: ["typescript"],
    tasks: [
      { id: "t1", type: "study", title: "Type-Level TypeScript", est: 120, detail: "Conditional types, infer, mapped types, template literals, distribution." },
      { id: "t2", type: "drill", title: "Ten medium type-challenges", est: 150 },
      { id: "t3", type: "build", title: "Infer request and response types from a schema", est: 120, detail: "One source of truth for runtime validation and compile-time types." },
      { id: "t4", type: "build", title: "Write a .d.ts for an untyped package", est: 90, detail: "Fork a small JS library, type it, and use it from a strict project." },
      { id: "t5", type: "drill", title: "Set up a small monorepo", est: 120, detail: "Project references or workspaces. Fast incremental builds, one shared config." },
      { id: "t6", type: "write", title: "Three type-level tricks worth the complexity — and three that are not", est: 90 }
    ],
    deliverable: "A typed library plus a published explainer.",
    gate: "You debug a type error by reading the inferred type, not by guessing at annotations.",
    resources: [
      { t: "Type-Level TypeScript", u: "https://type-level-typescript.com/" },
      { t: "TS Playground", u: "https://www.typescriptlang.org/play" }
    ]
  },
  {
    id: "m09", week: 9, phase: "p1",
    title: "Runtime Boundaries",
    focus: "Types end at the network. Validate everything that crosses.",
    why: "Most production bugs live where typed code meets untyped reality: JSON, env vars, user input, third-party APIs.",
    outcomes: [
      "Validate every external input once, at the edge",
      "Share contracts between client and server",
      "Handle failure as a typed value",
      "Catch config errors at boot, not at 3 a.m."
    ],
    skills: ["typescript", "systems", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "Zod in depth", est: 90, detail: "Schemas, transforms, refinements, error formatting, composing objects." },
      { id: "t2", type: "build", title: "A shared contract package", est: 150, detail: "Zod schemas plus inferred types used by both client and server. Change once, break loudly." },
      { id: "t3", type: "drill", title: "Failure handling: Result, timeouts, retries, AbortController", est: 120 },
      { id: "t4", type: "build", title: "Config validation at boot", est: 75, detail: "Fail fast with a message that names the missing variable and the fix." },
      { id: "t5", type: "build", title: "Ship a worker or serverless endpoint", est: 120, detail: "Real HTTP, real cold start, real logs." },
      { id: "t6", type: "drill", title: "CI: bundle, typecheck, test", est: 90, detail: "tsup or vite plus vitest. Catch the boundary bugs before deploy." }
    ],
    deliverable: "A monorepo with contract, server, client and CI.",
    gate: "A malformed payload produces a typed, logged, user-safe error — never an unhandled 500.",
    resources: [
      { t: "Zod", u: "https://zod.dev/" },
      { t: "Vite", u: "https://vite.dev/guide/" },
      { t: "Bun", u: "https://bun.sh/docs" }
    ]
  },
  {
    id: "m10", week: 10, phase: "p1",
    title: "Polyglot Judgment",
    focus: "Build the same service twice and let the differences teach you.",
    why: "Judgment comes from contrast. You will feel where each language's types and ecosystem help, and where they lie.",
    outcomes: [
      "Ship the same API in Python and TypeScript",
      "Enforce one contract with one test suite",
      "Measure performance with a defensible method",
      "Defend a language choice with evidence"
    ],
    skills: ["python", "typescript", "systems", "judgment"],
    tasks: [
      { id: "t1", type: "build", title: "Implement the same URL shortener twice", est: 240, detail: "FastAPI and Hono or Express. Same endpoints, same error model." },
      { id: "t2", type: "build", title: "One contract, one black-box suite", est: 150, detail: "OpenAPI diff in CI and the same tests running against both servers." },
      { id: "t3", type: "drill", title: "Load test both", est: 120, detail: "p50, p95, RPS, memory. Write the methodology, not just the chart." },
      { id: "t4", type: "build", title: "Containerize both", est: 90, detail: "docker compose, identical health checks, non-root users, small images." },
      { id: "t5", type: "write", title: "A 1,000-word comparison", est: 120, detail: "Types, ergonomics, async, tooling, hiring. Where would you pick each, and why." }
    ],
    deliverable: "A polyglot repo plus a comparison essay.",
    gate: "You can defend a language choice for a real project with evidence, not vibes.",
    resources: [
      { t: "FastAPI", u: "https://fastapi.tiangolo.com/tutorial/" },
      { t: "Hono", u: "https://hono.dev/docs/" },
      { t: "Docker", u: "https://docs.docker.com/get-started/" }
    ]
  }
);
