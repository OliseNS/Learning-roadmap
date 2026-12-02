/* ------------------------------------------------------------------
   AI SWE OS v2.0 — curriculum metadata
   Loaded as a classic script so the site also works from file://
------------------------------------------------------------------- */
window.CURRICULUM = {
  meta: {
    title: "AI SWE OS",
    subtitle: "A 24-week Python-first path to AI-native engineering, agent harnesses, MCP, computer vision, and AI consulting.",
    version: "2.0.0",
    weeks: 24,
    hoursPerWeek: 20
  },

  phases: [
    {
      id: "p0",
      index: "01",
      name: "Command",
      weeks: "Weeks 1–6",
      start: 1,
      end: 6,
      color: "#7DD3FC",
      tagline: "Own Python, build your own agent loop, wire MCP.",
      promise: "Start shipping raw LLM tool loops in Week 1 while mastering Python internals, async, debugging, custom agent harnesses, and MCP from the wire up."
    },
    {
      id: "p1",
      index: "02",
      name: "Vision & Edge",
      weeks: "Weeks 7–12",
      start: 7,
      end: 12,
      color: "#5EEAD4",
      tagline: "Teach machines to see — locally, fast, and in real time.",
      promise: "Turn pixels and camera streams into real-time interactive vision apps (Waink-style gesture/face, home/edge monitors, VLM cascades) running smoothly on local hardware."
    },
    {
      id: "p2",
      index: "03",
      name: "Production & AI-Leveraged Full-Stack",
      weeks: "Weeks 13–18",
      start: 13,
      end: 18,
      color: "#E5A24A",
      tagline: "Use AI to own web & backend, and make AI systems reliable.",
      promise: "Use AI deliberately to ship strong FastAPI + Postgres + React/TS apps while mastering evals, retrieval, security/sandboxing, and production observability."
    },
    {
      id: "p3",
      index: "04",
      name: "Tony Stark & AI Consulting",
      weeks: "Weeks 19–24",
      start: 19,
      end: 24,
      color: "#F5B36B",
      tagline: "Build flagship systems and advise businesses with authority.",
      promise: "Master multi-agent economics, ship a cross-domain flagship system, learn how to scope & sell practical AI consulting, and launch your upgraded portfolio + credentials."
    }
  ],

  skills: [
    {
      id: "python",
      name: "Python",
      target: 5,
      blurb: "Data model, strict typing, asyncio, packaging, tests and profiling — Python you can debug at the seam.",
      levels: [
        "Writes scripts with documentation tabs open.",
        "Writes typed functions, classes and tests that others can follow.",
        "Designs packages and async services with clean, tested boundaries.",
        "Debugs runtime internals, profiles hot paths and sets team standards.",
        "Reference-level: ships tooling and can defend every tradeoff."
      ]
    },
    {
      id: "agents",
      name: "Agents & MCP",
      target: 5,
      blurb: "Tool schemas, bounded loops, retries, budgets, traces and MCP servers you built from the protocol up.",
      levels: [
        "Uses coding agents and has read about tool calling.",
        "Calls an LLM API and builds a small tool loop.",
        "Ships a typed tool registry, bounded harness and MCP server/client.",
        "Designs reliable multi-step agents with cost, latency and permission budgets.",
        "Sets the quality bar: invents eval methods and agent architectures."
      ]
    },
    {
      id: "vision",
      name: "Computer Vision & Edge",
      target: 5,
      blurb: "Pixels to real-time products: OpenCV, PyTorch, YOLO, MediaPipe, VLMs, ONNX and honest FPS/latency budgets.",
      levels: [
        "Runs OpenCV and pretrained-model recipes with docs open.",
        "Trains and evaluates a classifier or detector on a clean dataset.",
        "Owns a real-time pipeline: data, metrics, latency and failure analysis.",
        "Designs local vision systems with drift, privacy, power and cost budgets.",
        "Reference-level: contributes methods, datasets or edge infrastructure."
      ]
    },
    {
      id: "fullstack",
      name: "AI-Leveraged Full-Stack",
      target: 4,
      blurb: "Spec-first delegation of FastAPI, Postgres, React/TS and streaming UIs — then auditing contracts, state and queries yourself.",
      levels: [
        "Can read a React app and a FastAPI route without panic.",
        "Ships a small CRUD app with auth and a typed API boundary.",
        "Directs AI to build features from contracts, then reviews state, SQL and UX.",
        "Debugs streaming, auth and data-integrity failures in production-shaped apps.",
        "Sets the architecture and review bar for a full-stack AI product."
      ]
    },
    {
      id: "production",
      name: "Production & Reliability",
      target: 5,
      blurb: "Evals, observability, security, sandboxing, cost budgets and deploys that fail safely.",
      levels: [
        "Writes tests and reads CI output when reminded.",
        "Adds structured logs, metrics and a regression test for each bug.",
        "Ships an eval suite, threat model and observable deploy.",
        "Diagnoses incidents from traces, budgets and eval deltas.",
        "Builds the platform and standards other teams ship on."
      ]
    },
    {
      id: "consulting",
      name: "Consulting & Judgment",
      target: 4,
      blurb: "Workflow discovery, ROI math, build-vs-buy, scoping, client memos and the courage to say no to AI.",
      levels: [
        "Explains technical work informally; docs are an afterthought.",
        "Writes clear memos, estimates and scoped proposals.",
        "Audits a workflow, quantifies ROI and defends an architecture choice.",
        "Runs discovery, prices risk and aligns non-technical stakeholders.",
        "Trusted advisor: sets strategy and earns repeat business."
      ]
    }
  ],

  modules: [],

  habits: [
    { id: "deep", name: "Deep work", detail: "90 minutes, one task, one tab, phone away" },
    { id: "spec", name: "Spec before prompt", detail: "Contract, schema or acceptance checks written first" },
    { id: "ship", name: "Ship a commit", detail: "One meaningful commit to a real repo every day" },
    { id: "verify", name: "Verify/trace one thing", detail: "Follow one path end-to-end and explain it plainly" },
    { id: "log", name: "3-line log", detail: "What changed, what confused you, what is next" }
  ],

  projects: [
    {
      id: "pr1",
      name: "Jarvis Core",
      tag: "Python · Agent Loop · MCP",
      after: "m06",
      summary: "From-scratch Python agent harness plus a custom MCP server/client, installable with uv tool install.",
      why: "Proves you understand the machinery behind every agent product: schemas, loops, budgets, traces and protocol boundaries.",
      proof: "A clean-machine install, a trace viewer, failure drills in CI, and a 3-minute demo of a real multi-step task.",
      architecture: "A standalone Python package (`jarvis_core`) with four clean seams: (1) a typed Tool Registry that reflects Pydantic models into strict JSON schemas, (2) an explicit ReAct/tool loop enforcing max steps, token/cost caps, timeouts, and exponential backoff, (3) an MCP client + custom MCP server speaking JSON-RPC 2.0 over stdio and Streamable HTTP, and (4) an append-only JSONL trajectory logger + CLI replay viewer.",
      milestones: [
        "1. Spec & Core Loop (W01–W03): Raw provider API wrapper, Pydantic tool schemas, async runner with timeouts and cancellation.",
        "2. Harness & Budgets (W04): Step/token/dollar budgets, context compaction when history grows, and structured JSONL trace logging.",
        "3. MCP Wiring (W05): Build your own Python MCP server exposing 3 real tools + connect your harness as an MCP client.",
        "4. Hardening & Ship (W06): Failure-drill tests (tool crash, bad args, timeout, budget hit), CI, `uv tool install`, and 3-min demo."
      ],
      byobNote: "Point the harness at your own side project: expose one of its real actions as a typed tool or MCP server, and use that as the demo workload.",
      byobIdeas: [
        "Upgrade `huh` or build a personal home/file/git operator harness that runs real local workflows via MCP.",
        "Build a code-audit or repo-triage agent that inspects one of your own GitHub repos and files structured reports."
      ],
      stretch: [
        "Add a live replay/diff CLI command that compares two runs of the same prompt side-by-side.",
        "Support swapping models mid-loop (cheap model for routing/summarizing, frontier model for final synthesis)."
      ],
      criteria: [
        "Tool registry generates strict JSON schemas and rejects invalid arguments before execution",
        "Loop enforces max steps, token/cost budget, per-call timeout and retry with backoff",
        "Custom MCP server and client speak JSON-RPC 2.0 over stdio, with at least one Streamable HTTP path",
        "Every run writes a replayable JSONL trajectory with step, latency, tokens, tool result and outcome",
        "Unit, integration and failure-drill tests pass in CI on Linux and macOS",
        "Installs with `uv tool install` on a clean container and the README reproduces a 5-step task"
      ]
    },
    {
      id: "pr2",
      name: "Sightline / Waink Lab",
      tag: "CV · PyTorch · ONNX · Local",
      after: "m12",
      summary: "A real-time local computer vision app — a Waink-style gesture/face interaction or a home-AI monitor — with measured FPS and a latency budget.",
      why: "Proves you can turn pixels into an interaction on real hardware, not just a notebook accuracy number.",
      proof: "A live demo, p50/p95 FPS and latency table, a failure gallery, and a model/runtime card.",
      architecture: "A multi-threaded local vision pipeline with strict stage budgets: (1) non-blocking camera/video capture thread with latest-frame drop queue (zero unbounded lag), (2) fast local detector/landmark stage (YOLO or MediaPipe) exported to ONNX/NCNN, (3) deterministic state machine with debounce/hysteresis for clean triggers, and (4) optional VLM escalation only on triggered events + live HUD/telemetry overlay.",
      milestones: [
        "1. Capture & Timing Baseline (W07): Build the threaded camera loop and log per-stage p50/p95 ms (capture, preprocess, display).",
        "2. Detector / Landmark Trigger (W08–W09): Wire YOLO or MediaPipe face/gesture detection with hysteresis so triggers never flicker.",
        "3. VLM Cascade or ONNX Export (W10–W11): Export to ONNX/INT8 for speed parity OR gate VLM calls behind fast local triggers with cost logging.",
        "4. Failure Gallery & Release (W12): Collect 10 real failure frames (lighting, occlusion, motion blur), fix or document each, and ship a 5-command README."
      ],
      byobNote: "Use your own live vision side project if it has a camera loop: the gate is the same measured latency budget, failure gallery and one polished interaction.",
      byobIdeas: [
        "Your GTA-style `Waink` interactive face/gesture vision app with rock-solid landmark smoothing and sub-50ms trigger latency.",
        "`SmartPotato` v2: local home camera with fast YOLO motion/person triggers + SigLIP2/VLM natural-language event search."
      ],
      stretch: [
        "Benchmark the exact same pipeline on both your laptop CPU and a Raspberry Pi / Jetson Nano and publish the comparison table.",
        "Add an automated regression harness that replays a 60-second test video clip in CI and asserts trigger precision/recall."
      ],
      criteria: [
        "One clear user story and a frame budget table for capture, inference, decision and display",
        "Runs at a stated p95 FPS on named hardware with frame dropping instead of unbounded lag",
        "Uses a detector/landmark model plus a deterministic trigger with debounce or hysteresis",
        "Includes either a VLM cascade with cost accounting or an ONNX/quantized export with parity check",
        "Ten documented failure cases with root cause and a fix, accepted limit or mitigation",
        "A stranger can run it from the README in five commands and understand the 3-minute demo"
      ]
    },
    {
      id: "pr3",
      name: "Production AI App",
      tag: "FastAPI · Postgres · React/TS · Evals",
      after: "m18",
      summary: "A live multi-user AI web app scaffolded with AI-leveraged full-stack discipline, backed by Postgres and an automated eval suite.",
      why: "Proves you can direct AI to build a real product while owning contracts, data integrity, security and reliability yourself.",
      proof: "A live URL, a public repo, EXPLAIN-verified queries, an eval dashboard, a threat model and OpenTelemetry traces.",
      architecture: "A spec-first full-stack AI service where you direct AI to scaffold fast while owning the invariants: (1) FastAPI backend with session auth, per-tenant Postgres isolation, migrations, and `EXPLAIN ANALYZE`-verified indexes, (2) hybrid retrieval (BM25 + `pgvector` HNSW + reranking) with grounded citations, (3) clean React/TypeScript UI with SSE streaming and honest loading/error states, and (4) CI-gated eval suite + OpenTelemetry spans for every LLM/tool call.",
      milestones: [
        "1. Contract & Schema First (W13): Write OpenAPI spec + Postgres ERD + failing contract tests before generating backend code with AI.",
        "2. Streaming UI (W14): Direct AI to scaffold the React/TS frontend against your typed API, then audit state bugs, auth flows, and SSE reconnects.",
        "3. Evals & Retrieval (W15–W16): Build a 30+ case golden eval set (deterministic + calibrated LLM judge) and hybrid search with citations.",
        "4. Security & Live Ops (W17–W18): Write a STRIDE + prompt-injection threat model, add OpenTelemetry cost/latency traces, and deploy live."
      ],
      byobNote: "Ship your own side-project web app if it has real users or a real workflow: apply the same schema, eval, threat-model and observability gates.",
      byobIdeas: [
        "Harden `CoCreate` or `PragBase` with real tenant isolation, prompt-injection sandboxing, and a CI regression eval suite.",
        "Build a personal knowledge/research copilot over your own notes, papers, and repos with grounded citations and cost tracking."
      ],
      stretch: [
        "Add an admin telemetry view showing p95 latency, token cost per user, and eval pass rate over time.",
        "Run a red-team script of 20 indirect prompt-injection attacks in CI and verify 100% are blocked by tool permission boundaries."
      ],
      criteria: [
        "Spec-first feature contracts with acceptance checks, used for at least three features",
        "FastAPI + Postgres schema with migrations, constraints and indexes justified by EXPLAIN ANALYZE",
        "React/TS UI that handles loading, empty, error and streaming states without lying to the user",
        "Eval suite with a golden set and a CI gate that blocks a measured quality regression",
        "STRIDE and prompt/indirect-injection threat model with least-privilege tool permissions",
        "Deployed with structured logs, OpenTelemetry spans, cost/latency dashboards and /healthz"
      ]
    },
    {
      id: "pr4",
      name: "Tony Stark Flagship",
      tag: "Agents · Vision/Hardware · Full-Stack",
      after: "m23",
      summary: "One cross-domain flagship system combining at least two pillars, deployed with benchmarks, evals and a demo.",
      why: "The flagship is the interview: it proves you can integrate agents, vision, product and operations into one coherent system.",
      proof: "A live system or reproducible local build, architecture RFC, eval and latency report, and a 3-minute walkthrough.",
      architecture: "Your signature 'Tony Stark' system fusing at least two pillars — for example, a local/edge vision pipeline triggering a Python agent harness over MCP, OR a multi-agent full-stack product with real-time streaming, sandboxed tools, evals, and model routing. Designed from a 1-page RFC with explicit latency, accuracy, cost, and security budgets.",
      milestones: [
        "1. 1-Page RFC & Threat Model (W22a): Define the user problem, non-goals, system diagram, eval rubric, and failure budget before coding.",
        "2. Working Vertical Slice (W22b): Wire the two pillars end-to-end (e.g., camera/sensor → agent/MCP → UI/action) with real telemetry.",
        "3. Evals, Benchmarks & Hardening (W23a): Run the full eval suite, profile bottlenecks, lock down secrets/permissions, and fix top failures.",
        "4. Public Launch & Deep Write-Up (W23b): Deploy or package as a 1-command local install, record a 3-minute demo, and publish the engineering post."
      ],
      byobNote: "Your side project can become the flagship if it combines two pillars and meets the RFC, eval, benchmark, security and demo gates.",
      byobIdeas: [
        "Home Jarvis: Local vision/audio trigger (`SmartPotato` / `Waink` tech) + custom Python MCP agent harness controlling home/desktop workflows.",
        "Multimodal Ops Copilot: Real-time camera/screen inspection + agentic triage + FastAPI/React dashboard with full evals and audit logs."
      ],
      stretch: [
        "Ship it to at least 3 real external users or testers and include a 'What broke in the wild' section in your write-up.",
        "Open-source the core Python package or MCP server with a clean PyPI/GitHub release."
      ],
      criteria: [
        "A 1-page RFC with problem, users, non-goals, architecture, threat model and eval plan",
        "At least two course pillars integrated in a working vertical slice, not a slide deck",
        "Measured quality (eval score) and measured latency/cost with stated budgets",
        "Security review with least privilege, secret handling and safe failure modes",
        "Deployed or one-command local build, a 3-minute demo and a deep technical write-up",
        "Top failure modes documented with evidence and either fixed or explicitly accepted"
      ]
    },
    {
      id: "pr5",
      name: "Consulting Kit & Portfolio Upgrade",
      tag: "Consulting · Strategy · Credentials",
      after: "m24",
      summary: "Two real-world Business AI Consulting Blueprints plus an upgraded olisemeka.dev and LinkedIn showcasing all earned free certificates.",
      why: "Proves you can find a business problem, quantify it, scope a safe prototype and explain the tradeoffs to a decision-maker.",
      proof: "Two client-ready blueprints, a portfolio with case studies, and published certificate credential URLs.",
      architecture: "A repeatable consulting & personal-brand toolkit: (1) two end-to-end business workflow audits (current baseline, bottleneck math, explicit 'when NOT to use AI' filter, build-vs-buy, ROI model, and 2-page client architecture memo), (2) one time-boxed discovery prototype proving real time/cost savings, and (3) a unified `olisemeka.dev` + LinkedIn launch featuring all earned Anthropic/Hugging Face/Kaggle/freeCodeCamp certificates.",
      milestones: [
        "1. Two Real Workflow Audits (W20): Shadow or map two real business workflows (e.g., invoicing, intake, quoting, compliance) and measure baseline hours/errors.",
        "2. Client Architecture Memos & ROI (W20–W21): Write two 2-page memos with phased scope, privacy/governance risks, token/infra cost math, and fixed-fee pricing.",
        "3. Discovery Prototype (W21): Build a 4-hour working prototype for one of the two workflows and measure real before/after time saved.",
        "4. Portfolio & LinkedIn Launch (W24): Unify your positioning across `olisemeka.dev` and LinkedIn, publish both case studies, and attach all verified certificate URLs."
      ],
      byobNote: "Use a real business you can access — a family business, employer, church, clinic or local shop — instead of a hypothetical client.",
      byobIdeas: [
        "Audit a local clinic, logistics shop, or contractor's intake/quoting workflow and prototype a safe, human-in-the-loop document/triage assistant.",
        "Package a clean 'AI Workflow Audit & Prototype' service page right on `olisemeka.dev` with your two sanitized case studies."
      ],
      stretch: [
        "Pitch one of the two blueprints to the actual business owner and collect real feedback (or land your first paid pilot!).",
        "Publish one technical breakdown post on LinkedIn showing the exact before/after metrics from your discovery prototype."
      ],
      criteria: [
        "Two workflow audits with baseline time/cost, bottleneck evidence and a when-not-to-use-AI decision",
        "Two 2-page architecture memos with ROI model, build-vs-buy, data/privacy risks and a phased scope",
        "One time-boxed discovery prototype with a demo and measured result against the baseline",
        "olisemeka.dev updated with positioning, two case studies, projects and all earned certificates",
        "LinkedIn headline, About, featured projects and certificate credentials published and checked",
        "A repeatable discovery checklist and pricing/scoping template you can reuse"
      ]
    }
  ],

  certificates: [
    {
      id: "c01",
      name: "Claude Code 101 / Agentic Coding",
      issuer: "Anthropic Academy",
      url: "https://anthropic.skilljar.com/",
      week: 1,
      module: "m01",
      required: true,
      note: "Finish the course inside Week 1 and paste the credential URL into the tracker; it proves terminal-agent workflow discipline."
    },
    {
      id: "c02",
      name: "Building with the Claude API",
      issuer: "Anthropic Academy",
      url: "https://anthropic.skilljar.com/",
      week: 4,
      module: "m04",
      required: true,
      note: "Pair the course with your own harness: structured outputs, tool use and one eval you actually run."
    },
    {
      id: "c03",
      name: "Introduction to Model Context Protocol (MCP)",
      issuer: "Anthropic Academy",
      url: "https://anthropic.skilljar.com/",
      week: 5,
      module: "m05",
      required: true,
      note: "Complete it after you have a working stdio server and client, so every lesson maps to code you wrote."
    },
    {
      id: "c04",
      name: "Intro to Deep Learning & Computer Vision",
      issuer: "Kaggle Learn",
      url: "https://www.kaggle.com/learn/computer-vision",
      week: 8,
      module: "m08",
      required: true,
      note: "Free Kaggle micro-course; finish the notebooks and connect one result to your transfer-learning run."
    },
    {
      id: "c05",
      name: "Computer Vision Course",
      issuer: "Hugging Face",
      url: "https://huggingface.co/learn/computer-vision-course",
      week: 10,
      module: "m10",
      required: true,
      note: "Modern CV: ViTs, detection, segmentation and multimodal VLMs. Complete the units that match your cascade."
    },
    {
      id: "c06",
      name: "AI Agents Course",
      issuer: "Hugging Face",
      url: "https://huggingface.co/learn/agents-course",
      week: 15,
      module: "m15",
      required: true,
      note: "Agents, tools and evaluation. Finish the final unit and record your eval score as proof."
    },
    {
      id: "c07",
      name: "Model Context Protocol (MCP) Course",
      issuer: "Hugging Face + Anthropic",
      url: "https://huggingface.co/learn/mcp-course",
      week: 17,
      module: "m17",
      required: true,
      note: "Production MCP architecture; pair it with the server you hardened in Arc 1 and the permissions work in Week 17."
    },
    {
      id: "c08",
      name: "LLM Course",
      issuer: "Hugging Face",
      url: "https://huggingface.co/learn/llm-course",
      week: 19,
      module: "m19",
      required: true,
      note: "Transformers, fine-tuning and deployment. Complete the chapters that inform your model-routing decision."
    },
    {
      id: "c09",
      name: "Scientific Computing with Python",
      issuer: "freeCodeCamp",
      url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/",
      week: 6,
      module: "m06",
      required: false,
      note: "Optional bonus credential: five verified Python projects. Skip it if the Week 6 build already proves the skill."
    },
    {
      id: "c10",
      name: "Relational Database",
      issuer: "freeCodeCamp",
      url: "https://www.freecodecamp.org/learn/relational-database/",
      week: 13,
      module: "m13",
      required: false,
      note: "Optional bonus credential: verified PostgreSQL, Bash and Git. Useful if you want a formal database badge."
    }
  ],

  ongoing: [
    { title: "Weekly shipping review", detail: "Every Friday: one demo, one benchmark and one lesson from the week. No demo means the week did not ship." },
    { title: "Monthly business AI teardown", detail: "Audit one real workflow you can access. Estimate time, cost and error rates before proposing any AI." },
    { title: "Keep a lab notebook", detail: "Every spike gets a folder, a README, a result and the exact command to reproduce it." },
    { title: "One paper or course per month", detail: "Skim abstract, method and results; write two lines on what changes in your work." },
    { title: "Quarterly hardware or vision experiment", detail: "Camera, Pi, Jetson or old PC. Measure one real constraint and publish the benchmark." },
    { title: "Teach or advise in public", detail: "One tutorial, talk or consulting memo per quarter. Teaching exposes the gaps and builds the practice." }
  ],

  resources: [
    { title: "Anthropic Academy — Claude Code 101 / Agentic Coding", url: "https://anthropic.skilljar.com/", cat: "Certificates", note: "Free c01 course: terminal-agent workflow, permissions and safe iteration.", cert: true },
    { title: "Anthropic Academy — Building with the Claude API", url: "https://anthropic.skilljar.com/", cat: "Certificates", note: "Free c02 course: API fundamentals, structured outputs, tool use and agentic patterns.", cert: true },
    { title: "Anthropic Academy — Introduction to MCP", url: "https://anthropic.skilljar.com/", cat: "Certificates", note: "Free c03 course: MCP concepts and a first Python server/client.", cert: true },
    { title: "Kaggle Learn — Intro to Deep Learning & Computer Vision", url: "https://www.kaggle.com/learn/computer-vision", cat: "Certificates", note: "Free c04 micro-course with runnable notebooks.", cert: true },
    { title: "Hugging Face — Computer Vision Course", url: "https://huggingface.co/learn/computer-vision-course", cat: "Certificates", note: "Free c05 course: ViTs, detection, segmentation and multimodal models.", cert: true },
    { title: "Hugging Face — AI Agents Course", url: "https://huggingface.co/learn/agents-course", cat: "Certificates", note: "Free c06 course: agent loops, tools, evaluation and a final project.", cert: true },
    { title: "Hugging Face + Anthropic — MCP Course", url: "https://huggingface.co/learn/mcp-course", cat: "Certificates", note: "Free c07 course: production MCP client-server architecture.", cert: true },
    { title: "Hugging Face — LLM Course", url: "https://huggingface.co/learn/llm-course", cat: "Certificates", note: "Free c08 course: transformers, fine-tuning and deployment.", cert: true },
    { title: "freeCodeCamp — Scientific Computing with Python", url: "https://www.freecodecamp.org/learn/scientific-computing-with-python/", cat: "Certificates", note: "Free optional c09 credential: five verified Python projects.", cert: true },
    { title: "freeCodeCamp — Relational Database", url: "https://www.freecodecamp.org/learn/relational-database/", cat: "Certificates", note: "Free optional c10 credential: PostgreSQL, Bash and Git projects.", cert: true },

    { title: "MIT Missing Semester", url: "https://missing.csail.mit.edu/", cat: "Start here", note: "Shell, editors, debugging and data wrangling. Watch Weeks 1–4 before anything else." },
    { title: "uv documentation", url: "https://docs.astral.sh/uv/", cat: "Start here", note: "The Python project, environment and tool manager used all course long." },
    { title: "The Python Tutorial", url: "https://docs.python.org/3/tutorial/", cat: "Start here", note: "Read it once properly; the data model and typing pages are the backbone of Arc 1." },
    { title: "roadmap.sh — Python", url: "https://roadmap.sh/python", cat: "Start here", note: "A map of topics, not a curriculum. Use it to find gaps." },
    { title: "Karpathy — Deep Dive into LLMs", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI", cat: "Start here", note: "The mental model lecture for tokens, context and tool use. Watch at 1.25x." },

    { title: "Python Data Model", url: "https://docs.python.org/3/reference/datamodel.html", cat: "Python", note: "The protocol reference behind dunders, iteration and context managers." },
    { title: "Python typing specification", url: "https://typing.readthedocs.io/en/latest/", cat: "Python", note: "When a type error confuses you, the answer is here." },
    { title: "mypy documentation", url: "https://mypy.readthedocs.io/en/stable/", cat: "Python", note: "Strict mode, config and what each flag actually buys you." },
    { title: "Pyright", url: "https://microsoft.github.io/pyright/", cat: "Python", note: "Faster checker with sharper inference. Know both checkers." },
    { title: "Pydantic v2", url: "https://docs.pydantic.dev/latest/", cat: "Python", note: "Parse, don't validate. The runtime boundary for Python services." },
    { title: "asyncio documentation", url: "https://docs.python.org/3/library/asyncio.html", cat: "Python", note: "Event loop, tasks and cancellation. Read the task and timeout pages twice." },
    { title: "pytest documentation", url: "https://docs.pytest.org/en/stable/", cat: "Python", note: "Fixtures, parametrization and plugins. The default test runner." },
    { title: "Ruff documentation", url: "https://docs.astral.sh/ruff/", cat: "Python", note: "Lint and format in one fast binary. Configure it once." },
    { title: "Python Packaging User Guide", url: "https://packaging.python.org/en/latest/", cat: "Python", note: "pyproject.toml, entry points and wheels. Needed for the Week 6 install gate." },

    { title: "Anthropic — Building Effective Agents", url: "https://www.anthropic.com/engineering/building-effective-agents", cat: "Agents & MCP", note: "Workflows versus agents. The best short taxonomy before you write a loop." },
    { title: "Anthropic — Writing Tools for Agents", url: "https://www.anthropic.com/engineering/writing-tools-for-agents", cat: "Agents & MCP", note: "Tool design is context design. Five principles you will use weekly." },
    { title: "Anthropic — Effective Context Engineering", url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents", cat: "Agents & MCP", note: "Compaction, memory and the discipline that replaced prompt tricks." },
    { title: "Claude Code Best Practices", url: "https://www.anthropic.com/engineering/claude-code-best-practices", cat: "Agents & MCP", note: "How to drive an agent through a real codebase without handing over judgment." },
    { title: "MCP — Introduction", url: "https://modelcontextprotocol.io/introduction", cat: "Agents & MCP", note: "Tools, resources, prompts and transports. Start at the protocol, not the SDK." },
    { title: "MCP — Python SDK", url: "https://github.com/modelcontextprotocol/python-sdk", cat: "Agents & MCP", note: "Read the server and client examples, then read the transport code." },
    { title: "JSON-RPC 2.0 specification", url: "https://www.jsonrpc.org/specification", cat: "Agents & MCP", note: "Requests, notifications, ids and error codes. MCP is this plus lifecycle." },
    { title: "OpenAI Cookbook", url: "https://cookbook.openai.com/", cat: "Agents & MCP", note: "Practical recipes for tool use, structured outputs and evals." },

    { title: "OpenCV Python tutorials", url: "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html", cat: "Computer vision", note: "Color spaces, filtering, contours and geometry. Type every example." },
    { title: "PyTorch tutorials", url: "https://pytorch.org/tutorials/", cat: "Computer vision", note: "Start with the 60-minute blitz, then the transfer-learning tutorial." },
    { title: "Ultralytics YOLO docs", url: "https://docs.ultralytics.com/", cat: "Computer vision", note: "Detection and tracking that works. Read the validation metrics section." },
    { title: "MediaPipe docs", url: "https://ai.google.dev/edge/mediapipe/solutions/guide", cat: "Computer vision", note: "Face, hand and pose landmarks for low-latency interaction." },
    { title: "CS231n course notes", url: "https://cs231n.github.io/", cat: "Computer vision", note: "The canonical notes on classification, CNNs and detection." },
    { title: "ONNX Runtime docs", url: "https://onnxruntime.ai/docs/", cat: "Computer vision", note: "Export, quantize and serve a model outside the training notebook." },
    { title: "Karpathy — A Recipe for Training Neural Networks", url: "http://karpathy.github.io/2019/04/25/recipe/", cat: "Computer vision", note: "The debugging checklist that saves entire weeks of loss-curve guessing." },
    { title: "COCO detection evaluation", url: "https://cocodataset.org/#detection-eval", cat: "Computer vision", note: "mAP, IoU thresholds and why accuracy is the wrong metric for detection." },

    { title: "FastAPI tutorial", url: "https://fastapi.tiangolo.com/tutorial/", cat: "Full-stack & production", note: "Typed APIs with OpenAPI for free. Read dependency injection and background tasks." },
    { title: "PostgreSQL tutorial", url: "https://www.postgresql.org/docs/current/tutorial.html", cat: "Full-stack & production", note: "The official walkthrough. Do the exercises before designing a schema." },
    { title: "Use The Index, Luke", url: "https://use-the-index-luke.com/", cat: "Full-stack & production", note: "Indexes explained by someone who has fixed real databases." },
    { title: "React — Learn", url: "https://react.dev/learn", cat: "Full-stack & production", note: "Read Thinking in React and the state/escape-hatch sections." },
    { title: "MDN — HTTP", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP", cat: "Full-stack & production", note: "The reference for methods, status codes, caching and headers." },
    { title: "Docker — Get started", url: "https://docs.docker.com/get-started/", cat: "Full-stack & production", note: "Multi-stage builds and non-root containers are the goal." },
    { title: "The Twelve-Factor App", url: "https://12factor.net/", cat: "Full-stack & production", note: "Still the cleanest checklist for deployable services." },
    { title: "Hamel — Your AI Product Needs Evals", url: "https://hamel.dev/blog/posts/evals/", cat: "Full-stack & production", note: "The practical guide to eval-driven development and failure taxonomies." },

    { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", cat: "Security & ops", note: "The baseline every web and AI product engineer should know cold." },
    { title: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", cat: "Security & ops", note: "Free hands-on labs for injection, auth and access-control failures." },
    { title: "OpenTelemetry documentation", url: "https://opentelemetry.io/docs/", cat: "Security & ops", note: "Traces, metrics and logs. Instrument LLM calls, not just HTTP." },
    { title: "Google SRE Book", url: "https://sre.google/sre-book/introduction/", cat: "Security & ops", note: "Read the introduction and postmortem chapter. Reliability is a feature." },
    { title: "Prometheus documentation", url: "https://prometheus.io/docs/introduction/overview/", cat: "Security & ops", note: "Counters, histograms and SLOs. Measure p95, not averages." },

    { title: "Google Engineering Practices", url: "https://google.github.io/eng-practices/", cat: "Consulting & career", note: "Code review and small changes. Adopt the small-PR culture." },
    { title: "Patrick McKenzie — Don't End the Week with Nothing", url: "https://www.kalzumeus.com/2012/01/23/improving-your-consulting-business/", cat: "Consulting & career", note: "Why shipped artifacts and written proof beat claimed skills." },
    { title: "Stripe Atlas — Guides", url: "https://stripe.com/atlas/guides", cat: "Consulting & career", note: "Free, practical guides on pricing, positioning and selling technical work." },
    { title: "Paul Graham — Essays", url: "https://paulgraham.com/articles.html", cat: "Consulting & career", note: "Read Do Things That Don't Scale and How to Do Great Work." },
    { title: "Anthropic — Economic Index", url: "https://www.anthropic.com/economic-index", cat: "Consulting & career", note: "Evidence about where AI is actually used at work. Useful for client conversations." }
  ]
};
