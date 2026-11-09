/* ------------------------------------------------------------------
   The AI SWE Operating System — curriculum metadata
   Loaded as a classic script so the site also works from file://
------------------------------------------------------------------- */
window.CURRICULUM = {
  meta: {
    title: "The AI SWE Operating System",
    subtitle: "A 42-week build-first path from capable developer to AI-native software engineer, with a six-week computer vision specialization.",
    version: "1.2.0",
    weeks: 42,
    hoursPerWeek: 20
  },

  phases: [
    {
      id: "p0",
      index: "01",
      name: "Operator",
      weeks: "Weeks 1–3",
      start: 1,
      end: 3,
      color: "#7DD3FC",
      tagline: "Earn your tools.",
      promise: "A fast inner loop, a terminal you can script, git you can trust, and the habit of reading real codebases."
    },
    {
      id: "p1",
      index: "02",
      name: "Fluency",
      weeks: "Weeks 4–10",
      start: 4,
      end: 10,
      color: "#C6F460",
      tagline: "Make the languages disappear.",
      promise: "Python and TypeScript deep enough that syntax stops costing you attention — types, async, packaging, runtime boundaries."
    },
    {
      id: "p2",
      index: "03",
      name: "Builder",
      weeks: "Weeks 11–17",
      start: 11,
      end: 17,
      color: "#F5B36B",
      tagline: "Ship software people can use.",
      promise: "APIs, Postgres, React, auth, tests, CI, deploy and operate — two real applications, production-shaped."
    },
    {
      id: "p3",
      index: "04",
      name: "AI Engineer",
      weeks: "Weeks 18–28",
      start: 18,
      end: 28,
      color: "#B7A6FF",
      tagline: "Rebuild CS146S as a build-first lab.",
      promise: "LLMs, prompting as experiment, agents, MCP, context engineering, agent management, security, review, app generation, ops."
    },
    {
      id: "p4",
      index: "05",
      name: "Production",
      weeks: "Weeks 29–33",
      start: 29,
      end: 33,
      color: "#F0A6D0",
      tagline: "Make AI systems boring.",
      promise: "Evals, retrieval, reliability, performance and platform leverage. The difference between a demo and a product."
    },
    {
      id: "p5",
      index: "06",
      name: "Mastery",
      weeks: "Weeks 34–36",
      start: 34,
      end: 36,
      color: "#F28B82",
      tagline: "Prove it, then position it.",
      promise: "A flagship capstone, a public body of work, and the interview loop to convert craft into opportunity."
    },
    {
      id: "p6",
      index: "07",
      name: "Vision",
      weeks: "Weeks 37–42",
      start: 37,
      end: 42,
      color: "#5EEAD4",
      tagline: "Teach machines to see.",
      promise: "A computer vision specialization: classical pipelines, deep models, detection, VLMs and production vision — with a shipped capstone."
    }
  ],

  skills: [
    {
      id: "python",
      name: "Python",
      target: 5,
      blurb: "Idiomatic, typed, async, packaged, profiled. You can read the stdlib and know why it works.",
      levels: [
        "Writes scripts with reference tabs open.",
        "Writes functions, classes and tests that others can follow.",
        "Designs typed packages and async services with clean seams.",
        "Debugs internals, profiles hot paths, sets team standards.",
        "Reference-level: contributes tooling, mentors, knows the tradeoffs cold."
      ]
    },
    {
      id: "typescript",
      name: "TypeScript",
      target: 5,
      blurb: "Models states so invalid ones do not compile, and validates the runtime edges types cannot reach.",
      levels: [
        "Writes JS with annotations and occasional any.",
        "Uses unions, generics and utility types confidently.",
        "Designs type-safe APIs, schemas and full-stack contracts.",
        "Debugs inferred types, ships libraries, knows when not to be clever.",
        "Reference-level: authors types others depend on, teaches the system."
      ]
    },
    {
      id: "systems",
      name: "Systems & Data",
      target: 4,
      blurb: "HTTP, Postgres, architecture, performance and operations. You reason about failure, not just features.",
      levels: [
        "Knows the request lifecycle and basic SQL.",
        "Models data, writes migrations, reads logs and stack traces.",
        "Designs schemas, indexes, transactions and service boundaries.",
        "Diagnoses production issues from traces, plans and load tests.",
        "Designs distributed systems and can defend every tradeoff."
      ]
    },
    {
      id: "ai",
      name: "AI Engineering",
      target: 5,
      blurb: "LLMs, context, agents, MCP, evals, retrieval and guardrails — built, measured and defended.",
      levels: [
        "Uses coding assistants and reads about agents.",
        "Writes prompts, calls APIs and builds small agent loops.",
        "Ships agents with tools, MCP, context packs and eval suites.",
        "Designs reliable AI systems with cost, latency and security budgets.",
        "Sets the quality bar: invents eval methods and agent architectures."
      ]
    },
    {
      id: "vision",
      name: "Computer Vision",
      target: 4,
      blurb: "Pixels to models to products: image pipelines, training, detection, VLMs, evaluation and deployment.",
      levels: [
        "Uses pretrained models and OpenCV recipes with documentation open.",
        "Trains and evaluates a classifier or detector on a clean, documented dataset.",
        "Owns the full pipeline: data, metrics, failure analysis and deployment.",
        "Designs vision systems with drift, latency, cost and privacy budgets; knows the literature.",
        "Reference-level: contributes methods, datasets or infrastructure others build on."
      ]
    },
    {
      id: "shipping",
      name: "Shipping & Quality",
      target: 4,
      blurb: "Tests, CI, security, deploys, rollbacks. You can put software in front of strangers and keep it alive.",
      levels: [
        "Commits and pushes; tests when reminded.",
        "Writes tests, uses branches and reads CI output.",
        "Owns pipelines, threat models, deploys and rollbacks.",
        "Sets review and release standards; incident commander.",
        "Builds the platform other teams ship on."
      ]
    },
    {
      id: "judgment",
      name: "Judgment & Comms",
      target: 4,
      blurb: "Specs, design docs, tradeoffs, writing, review. The multiplier on every technical skill.",
      levels: [
        "Explains code informally; docs are an afterthought.",
        "Writes clear PRs, READMEs and bug reports.",
        "Writes specs, ADRs and reviews that change decisions.",
        "Frames ambiguous problems; aligns a team on a plan.",
        "Sets technical direction; trusted voice inside and outside the company."
      ]
    }
  ],

  modules: [],

  habits: [
    { id: "deep", name: "Deep work", detail: "90 minutes, one task, no tab hoarding" },
    { id: "read", name: "Read", detail: "30 minutes of source, docs or a paper" },
    { id: "build", name: "Commit", detail: "Ship one meaningful commit to a real repo" },
    { id: "log", name: "Log", detail: "Three lines: what changed, what confused you, next" },
    { id: "review", name: "Review", detail: "Read one diff or PR with intent" }
  ],

  projects: [
    {
      id: "pr1",
      name: "Ledger",
      tag: "Python · CLI · SQLite",
      after: "m06",
      summary: "A typed, packaged command-line expense tracker with real persistence, tests and CI.",
      why: "Proves language fluency: data modeling, typing, tests, packaging, CLI ergonomics.",
      proof: "Installable with one command. README with architecture, examples and a demo GIF.",
      criteria: [
        "mypy --strict passes and ruff is clean",
        "Core logic has fast unit tests; persistence has integration tests; CI is green",
        "Installable via `uv tool install` (TestPyPI is fine) and runs on a clean machine",
        "SQLite schema with a migration path and a backup/export command",
        "Malformed input produces a helpful message and non-zero exit code, never a traceback",
        "README documents architecture, three real examples, and one tradeoff you would revisit"
      ]
    },
    {
      id: "pr2",
      name: "Polyglot",
      tag: "Python + TypeScript · API",
      after: "m10",
      summary: "The same URL-shortener API built twice — FastAPI and a TypeScript server — behind one contract.",
      why: "Forces judgment about type systems, ergonomics and ecosystems instead of tribal loyalty.",
      proof: "A comparison essay with load-test numbers and a repo where both servers pass the same suite.",
      criteria: [
        "Identical OpenAPI contract, diffed in CI",
        "One black-box test suite runs against both implementations",
        "Load test with methodology: p50, p95, RPS, memory for both",
        "docker compose brings up both stacks with identical health checks",
        "1,000-word comparison: where types helped, where they lied, what you would pick and why"
      ]
    },
    {
      id: "pr3",
      name: "Atlas",
      tag: "FastAPI · Postgres · React",
      after: "m17",
      summary: "A production-shaped multi-tenant app: auth, data isolation, accessible UI, CI/CD and observability.",
      why: "The core proof that you can build and operate a real application, not a tutorial.",
      proof: "A live URL, a public repo, an architecture diagram, a threat model and a short demo.",
      criteria: [
        "Session auth, RBAC and tenant isolation enforced in the data layer, not just the UI",
        "Postgres schema with migrations, seeds and indexes justified by EXPLAIN",
        "React/TS UI passes a keyboard-only and screen-reader smoke test",
        "Domain logic has meaningful coverage; five Playwright journeys cover the critical paths",
        "CI runs lint, typecheck, tests, build and a preview deploy on every PR",
        "Deployed with TLS, structured logs, metrics, traces, error tracking and /healthz",
        "STRIDE threat model with mitigations, and a completed rollback + restore drill"
      ]
    },
    {
      id: "pr4",
      name: "Playground",
      tag: "Python · Evals",
      after: "m19",
      summary: "A prompt laboratory: variants, golden set, automated scoring and a CI regression gate.",
      why: "Turns prompting from vibes into an experiment you can defend with numbers.",
      proof: "Side-by-side scoreboard, reproducible runs, and a write-up of what actually moved quality.",
      criteria: [
        "At least 30 golden cases with explicit expected behavior and edge cases",
        "Three or more prompt variants compared on accuracy, cost and latency",
        "Structured outputs validated and repaired; failures are visible, not swallowed",
        "Runs are seeded/cached and reproducible; a regression fails CI",
        "Write-up with three surprising findings and what you changed because of them"
      ]
    },
    {
      id: "pr5",
      name: "Agent Zero",
      tag: "Python · Agents · MCP",
      after: "m21",
      summary: "A coding agent built from scratch — tool loop, traces, permissions — plus a real MCP server.",
      why: "You cannot manage agents you do not understand. This is the understanding.",
      proof: "Trace viewer, ten-task eval suite and a demo of the agent doing real repository work.",
      criteria: [
        "Hand-rolled tool loop with strict schemas, max steps, budgets and error recovery",
        "Three tools including filesystem search and an HTTP tool, with path/permission scoping",
        "An MCP server exposing repository search plus one action, used by a real client",
        "Every run produces a trace you can replay and explain",
        "Ten-task eval suite with ≥80% pass rate and documented failure modes"
      ]
    },
    {
      id: "pr6",
      name: "Context Forge",
      tag: "Specs · Retrieval",
      after: "m23",
      summary: "A spec-first workflow and context-pack builder that measurably improves agent success.",
      why: "Context engineering is the highest-leverage skill in the course. This is the artifact that proves it.",
      proof: "Baseline vs context-pack experiment on ten tasks, with success rate and token cost.",
      criteria: [
        "Spec template with acceptance criteria and non-goals, used for at least three features",
        "AGENTS.md/CLAUDE.md plus a generated repo map that a fresh agent can navigate",
        "Context pack builder with retrieval, citations and a hard token budget",
        "Measured improvement over baseline: success rate, steps, tokens, cost",
        "A case study of one feature built spec-first versus vibe-first"
      ]
    },
    {
      id: "pr7",
      name: "Sentinel",
      tag: "Security · Review",
      after: "m26",
      summary: "A review bot that combines static analysis with LLM review and resists prompt injection.",
      why: "The scarce skill is not generating code — it is trusting it. This proves you can build the trust layer.",
      proof: "Runs on your repos, posts inline findings, and reports precision on a seeded bug set.",
      criteria: [
        "GitHub webhook/app that posts review comments with file and line references",
        "Combines semgrep/ruff/eslint with LLM review grounded in evidence",
        "Untrusted code is handled as data; injection attempts in comments and code are neutralized",
        "Precision and recall measured on 20 seeded bugs; false-positive budget documented",
        "Dashboard or summary comment with severity, rationale and suggested fix"
      ]
    },
    {
      id: "pr8",
      name: "Flagship",
      tag: "Capstone · AI-native",
      after: "m35",
      summary: "An AI-native product with real users, evals in CI, cost budgets, security review and a launch.",
      why: "One project that demonstrates the whole stack of skills at once. This is the interview.",
      proof: "Live product, case study, demo video, architecture doc and public launch post.",
      criteria: [
        "Real users (≥10) or a real dataset, solving a job they actually have",
        "Eval suite in CI; a quality regression blocks deploy",
        "Cost and latency budgets with dashboards and alerts",
        "Security review, threat model, rate limits and safe failure modes",
        "Runbook, rollback drill and at least one handled incident",
        "Launch post + 3-minute demo + architecture and tradeoff document"
      ]
    },
    {
      id: "pr9",
      name: "Sightline",
      tag: "Computer vision · PyTorch · Deployment",
      after: "m42",
      summary: "An end-to-end vision product: a documented dataset, a trained model, an eval report and a demo a domain expert can use.",
      why: "Vision is where AI software meets the physical world. It proves you can handle data, models, metrics and deployment together.",
      proof: "Dataset card, reproducible training, eval report with a failure gallery, live demo and model card.",
      criteria: [
        "Dataset card: source, license, labeling guide, splits, known gaps and biases",
        "Reproducible training: config, seeds, environment and a one-command run",
        "Evaluation beyond accuracy: per-class, per-slice, calibration and a failure gallery",
        "Inference service with a stated p95 latency and cost-per-image budget; ONNX or quantization where it matters",
        "Deployed demo plus a three-minute walkthrough a domain expert can follow",
        "Privacy and ethics note: consent, PII in images, misuse and limitations"
      ]
    }
  ],

  ongoing: [
    { title: "Weekly open source hour", detail: "One PR, issue triage or review in a project you do not own. Keeps you fluent in codebases you did not write." },
    { title: "Monthly essay", detail: "1,000 words on something you built, measured or broke. Writing is how you find out what you actually think." },
    { title: "Quarterly deep dive", detail: "One week on a single hard topic: databases, compilers, distributed systems, inference. Go one layer down." },
    { title: "Keep a lab repo", detail: "Small experiments never die in chat. Every spike gets a folder, a README and a result." },
    { title: "Teach one thing", detail: "Explain a concept to a peer, write a tutorial, or mentor someone. Teaching exposes the gaps." },
    { title: "Read one paper a week", detail: "Skim abstract, method, results. Keep a two-line note. Over a year that is fifty papers." }
  ],

  resources: [
    { title: "CS146S — The Modern Software Developer", url: "https://themodernsoftware.dev", cat: "Start here", note: "The course this plan is built around. Free syllabus and slides." },
    { title: "CS146S assignments", url: "https://github.com/mihail911/modern-software-dev-assignments", cat: "Start here", note: "Weekly assignment code. Use it as a lab, not a checklist." },
    { title: "MIT Missing Semester", url: "https://missing.csail.mit.edu/", cat: "Start here", note: "Shell, git, editors, debugging. Watch weeks 1–4 early." },
    { title: "roadmap.sh — Python", url: "https://roadmap.sh/python", cat: "Start here", note: "A map of topics, not a curriculum. Use it to find gaps." },
    { title: "roadmap.sh — TypeScript", url: "https://roadmap.sh/typescript", cat: "Start here", note: "Same caveat: map, not plan." },
    { title: "CS50x — Harvard", url: "https://cs50.harvard.edu/x/", cat: "Start here", note: "Free, rigorous CS foundations if your basics have gaps." },
    { title: "The Odin Project", url: "https://www.theodinproject.com/", cat: "Start here", note: "Free full-stack curriculum. Use it only where you lack foundations." },

    { title: "The Python Tutorial", url: "https://docs.python.org/3/tutorial/", cat: "Python", note: "Read it once properly. It is better than most books." },
    { title: "Fluent Python (2nd ed.)", url: "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/", cat: "Python", note: "The data model chapters are the core of Python fluency.", free: false },
    { title: "Python typing spec", url: "https://typing.readthedocs.io/en/latest/", cat: "Python", note: "When a type error confuses you, the answer is here." },
    { title: "mypy docs", url: "https://mypy.readthedocs.io/en/stable/", cat: "Python", note: "Strict mode, config, and what each flag buys you." },
    { title: "Pyright", url: "https://microsoft.github.io/pyright/", cat: "Python", note: "Faster checker with sharper inference. Know both." },
    { title: "Pydantic v2", url: "https://docs.pydantic.dev/latest/", cat: "Python", note: "Parse, don't validate. The boundary layer for Python services." },
    { title: "asyncio", url: "https://docs.python.org/3/library/asyncio.html", cat: "Python", note: "Event loop, tasks, cancellation. Read the task docs twice." },
    { title: "pytest", url: "https://docs.pytest.org/en/stable/", cat: "Python", note: "Fixtures, parametrization, plugins. The default test runner." },
    { title: "Hypothesis", url: "https://hypothesis.readthedocs.io/en/latest/", cat: "Python", note: "Property-based tests find the cases you did not imagine." },
    { title: "uv", url: "https://docs.astral.sh/uv/", cat: "Python", note: "Environments, lockfiles, tools, builds. Replaces most of the toolchain." },
    { title: "Ruff", url: "https://docs.astral.sh/ruff/", cat: "Python", note: "Lint and format in one fast binary. Configure it once." },
    { title: "Python for Everybody", url: "https://www.py4e.com/", cat: "Python", note: "Free book and videos. A gentle second pass over the basics." },
    { title: "Automate the Boring Stuff", url: "https://automatetheboringstuff.com/", cat: "Python", note: "Free online. Great for scripts, files and everyday automation." },
    { title: "Think Python 2e", url: "https://greenteapress.com/wp/think-python-2e/", cat: "Python", note: "Free book with exercises that build real fluency." },
    { title: "Exercism — Python", url: "https://exercism.org/tracks/python", cat: "Python", note: "Free exercises with human feedback. Use it for reps." },

    { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html", cat: "TypeScript", note: "Read every page. It is short and it is the source." },
    { title: "TypeScript Playground", url: "https://www.typescriptlang.org/play", cat: "TypeScript", note: "Hover the inferred types. This is how you learn type debugging." },
    { title: "type-challenges", url: "https://github.com/type-challenges/type-challenges", cat: "TypeScript", note: "Do them in order. Struggle before reading solutions." },
    { title: "Total TypeScript Essentials", url: "https://www.totaltypescript.com/books/total-typescript-essentials", cat: "TypeScript", note: "Free book. The generics and inference chapters are excellent." },
    { title: "Type-Level TypeScript", url: "https://type-level-typescript.com/", cat: "TypeScript", note: "For the advanced half of the language. Know when to stop." },
    { title: "Zod", url: "https://zod.dev/", cat: "TypeScript", note: "The runtime contract your types cannot provide." },
    { title: "React — Learn", url: "https://react.dev/learn", cat: "TypeScript", note: "Read 'Thinking in React' and the escape hatches section." },
    { title: "Next.js Learn", url: "https://nextjs.org/learn", cat: "TypeScript", note: "App Router, server components, caching. Do the dashboard app." },
    { title: "MDN — JavaScript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", cat: "TypeScript", note: "The reference. Prefer it over random blog posts." },
    { title: "Full Stack Open", url: "https://fullstackopen.com/en/", cat: "TypeScript", note: "Free University of Helsinki course. React, Node, testing, GraphQL." },
    { title: "TypeScript Exercises", url: "https://typescript-exercises.github.io/", cat: "TypeScript", note: "Free, progressive exercises from annotations to generics." },

    { title: "Learn Git Branching", url: "https://learngitbranching.js.org/?locale=en_US", cat: "Git", note: "The interactive Git course. Do the main and remote chapters early." },
    { title: "Pro Git", url: "https://git-scm.com/book/en/v2", cat: "Git", note: "The free book. Chapters 2–3 and 7 are the working core." },
    { title: "Oh My Git!", url: "https://ohmygit.org/", cat: "Git", note: "A game that makes branch, merge and rebase intuition physical." },
    { title: "Git Immersion", url: "https://gitimmersion.com/", cat: "Git", note: "A guided lab through the commands you will actually type." },
    { title: "GitHub Skills", url: "https://skills.github.com/", cat: "Git", note: "Short hands-on courses for PRs, Actions and Pages." },

    { title: "PostgreSQL Tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html", cat: "Systems & data", note: "The official walkthrough. Do the exercises." },
    { title: "Use The Index, Luke", url: "https://use-the-index-luke.com/", cat: "Systems & data", note: "Indexes explained by someone who has fixed real databases." },
    { title: "FastAPI", url: "https://fastapi.tiangolo.com/tutorial/", cat: "Systems & data", note: "Typed APIs with OpenAPI for free. Read the dependency injection docs." },
    { title: "Docker — Get started", url: "https://docs.docker.com/get-started/", cat: "Systems & data", note: "Multi-stage builds and non-root containers are the goal." },
    { title: "12-Factor App", url: "https://12factor.net/", cat: "Systems & data", note: "Still the cleanest checklist for deployable services." },
    { title: "System Design Primer", url: "https://github.com/donnemartin/system-design-primer", cat: "Systems & data", note: "Vocabulary and patterns. Pair it with real load tests." },
    { title: "Designing Data-Intensive Applications", url: "https://dataintensive.net/", cat: "Systems & data", note: "The long-term book. One chapter a month is enough.", free: false },
    { title: "Teach Yourself CS", url: "https://teachyourselfcs.com/", cat: "Systems & data", note: "For the gaps a bootcamp or job left behind." },
    { title: "SQLBolt", url: "https://sqlbolt.com/", cat: "Systems & data", note: "Free interactive SQL. Finish it before your first schema." },
    { title: "PostgreSQL Exercises", url: "https://pgexercises.com/", cat: "Systems & data", note: "Free, graded SQL practice on a real Postgres database." },
    { title: "Docker Curriculum", url: "https://docker-curriculum.com/", cat: "Systems & data", note: "Free, practical Docker from first container to compose." },
    { title: "Linux Journey", url: "https://linuxjourney.com/", cat: "Systems & data", note: "Free grounding in the system under your terminal." },

    { title: "Karpathy — Deep Dive into LLMs", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI", cat: "AI engineering", note: "The mental model lecture. Watch at 1.25x, take notes." },
    { title: "Karpathy — Zero to Hero", url: "https://karpathy.ai/zero-to-hero.html", cat: "AI engineering", note: "Build backprop and a small GPT. Optional, transformative." },
    { title: "Anthropic — Building Effective Agents", url: "https://www.anthropic.com/engineering/building-effective-agents", cat: "AI engineering", note: "Workflows vs agents. The best short taxonomy." },
    { title: "Anthropic — Writing Tools for Agents", url: "https://www.anthropic.com/engineering/writing-tools-for-agents", cat: "AI engineering", note: "Tool design is context design. Five concrete principles." },
    { title: "Anthropic — Context Engineering", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents", cat: "AI engineering", note: "The discipline that replaced prompt tricks." },
    { title: "Claude Code Best Practices", url: "https://www.anthropic.com/engineering/claude-code-best-practices", cat: "AI engineering", note: "How to drive an agent through a real codebase." },
    { title: "MCP — Introduction", url: "https://modelcontextprotocol.io/introduction", cat: "AI engineering", note: "Tools, resources, prompts, transports. Start here." },
    { title: "MCP — Reference servers", url: "https://github.com/modelcontextprotocol/servers", cat: "AI engineering", note: "Read the code, not just the READMEs." },
    { title: "MCP — TypeScript SDK", url: "https://github.com/modelcontextprotocol/typescript-sdk", cat: "AI engineering", note: "Build a server in an afternoon, understand it in a week." },
    { title: "Specs Are the New Source Code", url: "https://blog.ravi-mehta.com/p/specs-are-the-new-source-code", cat: "AI engineering", note: "The argument behind spec-first development." },
    { title: "How Long Contexts Fail", url: "https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html", cat: "AI engineering", note: "Poisoning, distraction, confusion, conflict. Read twice." },
    { title: "Advanced Context Engineering", url: "https://github.com/humanlayer/advanced-context-engineering-for-coding-agents/blob/main/ace-fca.md", cat: "AI engineering", note: "Practical patterns for complex codebases." },
    { title: "Context Rot", url: "https://research.trychroma.com/context-rot", cat: "AI engineering", note: "Evidence that longer input degrades performance." },
    { title: "Hamel — Your AI Product Needs Evals", url: "https://hamel.dev/blog/posts/evals/", cat: "AI engineering", note: "The practical guide to eval-driven development." },
    { title: "Hamel — LLM-as-judge", url: "https://hamel.dev/blog/posts/llm-judge/", cat: "AI engineering", note: "How to make a judge you can trust, and when you cannot." },
    { title: "Anthropic Courses", url: "https://github.com/anthropics/courses", cat: "AI engineering", note: "Free notebooks: prompting, tool use, evals and agents." },
    { title: "OpenAI Cookbook", url: "https://cookbook.openai.com/", cat: "AI engineering", note: "Free, practical recipes. Read the evals and structured output sections." },
    { title: "Hugging Face Agents Course", url: "https://huggingface.co/learn/agents-course", cat: "AI engineering", note: "Free course on agents, tools and evaluation." },
    { title: "Full Stack Deep Learning", url: "https://fullstackdeeplearning.com/", cat: "AI engineering", note: "Free lectures on shipping ML systems, not just training them." },

    { title: "CS231n — CNNs for Visual Recognition", url: "https://cs231n.github.io/", cat: "Computer vision", note: "The canonical course notes. Read the image classification and detection modules." },
    { title: "OpenCV Python tutorials", url: "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html", cat: "Computer vision", note: "Color spaces, filtering, contours, geometry. Type every example." },
    { title: "PyTorch tutorials", url: "https://pytorch.org/tutorials/", cat: "Computer vision", note: "Start with the 60-minute blitz, then the transfer-learning tutorial." },
    { title: "fast.ai — Practical Deep Learning", url: "https://course.fast.ai/", cat: "Computer vision", note: "Top-down learning. Great for getting a real model working fast." },
    { title: "Hugging Face Vision course", url: "https://huggingface.co/learn/computer-vision-course", cat: "Computer vision", note: "Transformers for images, from ViT to multimodal models." },
    { title: "Karpathy — A Recipe for Training Neural Networks", url: "http://karpathy.github.io/2019/04/25/recipe/", cat: "Computer vision", note: "The debugging checklist that saves entire weeks." },
    { title: "Ultralytics YOLO docs", url: "https://docs.ultralytics.com/", cat: "Computer vision", note: "Detection and segmentation that works. Read the validation metrics." },
    { title: "Segment Anything", url: "https://github.com/facebookresearch/segment-anything", cat: "Computer vision", note: "Promptable segmentation. Understand the model interface, not just the demo." },
    { title: "CLIP", url: "https://github.com/openai/CLIP", cat: "Computer vision", note: "Contrastive image-text embeddings. The basis of visual search." },
    { title: "COCO detection evaluation", url: "https://cocodataset.org/#detection-eval", cat: "Computer vision", note: "mAP, IoU thresholds and why your metric is not accuracy." },
    { title: "ONNX Runtime", url: "https://onnxruntime.ai/docs/", cat: "Computer vision", note: "Export, quantize and serve a model outside the training notebook." },
    { title: "Made With ML", url: "https://madewithml.com/", cat: "Computer vision", note: "ML systems end to end: data, training, serving, monitoring." },
    { title: "Kaggle — Computer Vision", url: "https://www.kaggle.com/learn/computer-vision", cat: "Computer vision", note: "Free short course with notebooks you can run immediately." },
    { title: "Roboflow Docs", url: "https://docs.roboflow.com/", cat: "Computer vision", note: "Free tier and solid guides for datasets, labeling and YOLO." },

    { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", cat: "Security", note: "The baseline every web developer should know cold." },
    { title: "OWASP ASVS", url: "https://owasp.org/www-project-application-security-verification-standard/", cat: "Security", note: "Level 2 is a realistic bar for a serious app." },
    { title: "Copilot prompt-injection RCE", url: "https://embracethered.com/blog/posts/2025/github-copilot-remote-code-execution-via-prompt-injection/", cat: "Security", note: "A real attack chain. Understand every step." },
    { title: "Semgrep — AI finds vulnerabilities", url: "https://semgrep.dev/blog/2025/finding-vulnerabilities-in-modern-web-apps-using-claude-code-and-openai-codex/", cat: "Security", note: "46 real bugs, 86% false positives. Review is the product." },
    { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", cat: "Security", note: "Free, hands-on labs for every OWASP category." },
    { title: "OWASP Juice Shop", url: "https://owasp.org/www-project-juice-shop/", cat: "Security", note: "A deliberately insecure app. Break it, then fix it." },

    { title: "Google SRE Book", url: "https://sre.google/sre-book/introduction/", cat: "Operations", note: "Read the introduction and the postmortem chapter." },
    { title: "OpenTelemetry", url: "https://opentelemetry.io/docs/", cat: "Operations", note: "Traces, metrics, logs. Instrument the LLM calls, not just the HTTP." },
    { title: "Prometheus", url: "https://prometheus.io/docs/introduction/overview/", cat: "Operations", note: "Metrics and alerting. Counters, histograms, SLOs." },
    { title: "Grafana", url: "https://grafana.com/docs/", cat: "Operations", note: "Dashboards that answer a question, not decorate a wall." },
    { title: "Google SRE Workbook", url: "https://sre.google/workbook/table-of-contents/", cat: "Operations", note: "Free companion to the SRE book. SLOs and incident practice." },
    { title: "The Twelve-Factor App", url: "https://12factor.net/", cat: "Operations", note: "Free and short. The checklist for deployable services." },

    { title: "Code Reviews: Just Do It", url: "https://blog.codinghorror.com/code-reviews-just-do-it/", cat: "Craft & career", note: "The classic case for review." },
    { title: "How to Review Code Effectively", url: "https://github.blog/developer-skills/github/how-to-review-code-effectively-a-github-staff-engineers-philosophy/", cat: "Craft & career", note: "A staff engineer's review philosophy." },
    { title: "Google Engineering Practices", url: "https://google.github.io/eng-practices/", cat: "Craft & career", note: "Code review and small CLs. Adopt the small-PR culture." },
    { title: "The Pragmatic Engineer", url: "https://blog.pragmaticengineer.com/", cat: "Craft & career", note: "How the industry actually works, beyond the code." },
    { title: "NeetCode Roadmap", url: "https://neetcode.io/roadmap", cat: "Craft & career", note: "Free interview roadmap. Use it to structure practice, not to cram." },
    { title: "CSES Problem Set", url: "https://cses.fi/problemset/", cat: "Craft & career", note: "Free, high-quality algorithm practice with a real judge." },
    { title: "Refactoring Guru", url: "https://refactoring.guru/refactoring", cat: "Craft & career", note: "Free patterns and refactorings with clear examples." }
  ]
};
