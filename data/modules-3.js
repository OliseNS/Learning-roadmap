/* Modules 13–18 — Arc 03 (p2): Production & AI-Leveraged Full-Stack */
window.CURRICULUM.modules.push(
  {
    id: "m13", week: 13, phase: "p2",
    title: "AI-Leveraged Backend: FastAPI, Postgres & Query Plans",
    focus: "Own the contract, the data model and the query plan — then let AI scaffold the CRUD.",
    why: "AI can produce a CRUD backend in an afternoon; it cannot decide what must be true of your data, who may read it, or whether a query survives 100k rows. This week you write those truths down first and make the generated code obey them.",
    outcomes: [
      "Trace an HTTP request through auth, validation, service and SQL layers",
      "Write an OpenAPI contract and ERD that an AI can implement without guessing",
      "Use EXPLAIN ANALYZE to justify every index you add",
      "Audit AI-generated backend code for authz, injection and data-integrity bugs"
    ],
    skills: ["fullstack", "production", "python"],
    cert: "c10",
    sideProjectBridge: "Apply the same loop to your side project: write its OpenAPI contract, ERD and five acceptance tests before asking AI for any backend code, then make the AI pass the tests.",
    tasks: [
      { id: "t1", type: "study", title: "HTTP lifecycle, sessions and authz invariants", est: 120, detail: "Request path, status-code semantics, cookie vs token sessions, rotation and revocation, roles, tenant isolation and idempotency." },
      { id: "t2", type: "write", title: "Write the contract before the code", est: 150, detail: "OpenAPI 3.1 for three endpoints, an ERD with real constraints, an error envelope and failing acceptance tests." },
      { id: "t3", type: "build", title: "Scaffold FastAPI + Postgres from the contract", est: 240, detail: "Direct AI file by file against the spec; review every endpoint, add auth and tenant filters, seed data and make the contract tests pass." },
      { id: "t4", type: "drill", title: "Migrations, indexes and EXPLAIN ANALYZE", est: 180, detail: "Seed 100k rows, capture plans, add composite and partial indexes, kill an N+1 and record before/after numbers." },
      { id: "t5", type: "drill", title: "Audit the AI-generated backend", est: 210, detail: "Trace one request, then inject authz, injection, hashing and unbounded-query bugs; write a failing test before each fix." },
      { id: "t6", type: "cert", title: "Optional c10 and the backend ADR", est: 180, detail: "Make progress on the freeCodeCamp Relational Database credential or attach it if already earned, then write ADR-001 and verify the one-command boot." }
    ],
    deliverable: "A containerised FastAPI + Postgres service that passes its contract tests, with migration history, benchmarked query plans and an audit report.",
    gate: "A fresh clone starts with one command, cross-tenant access returns 403, and every added index has a before/after EXPLAIN ANALYZE in the repo.",
    resources: [
      { t: "FastAPI tutorial", u: "https://fastapi.tiangolo.com/tutorial/" },
      { t: "PostgreSQL — Using EXPLAIN", u: "https://www.postgresql.org/docs/current/using-explain.html" },
      { t: "Use The Index, Luke", u: "https://use-the-index-luke.com/" },
      { t: "freeCodeCamp Relational Database", u: "https://www.freecodecamp.org/learn/relational-database/" }
    ]
  },
  {
    id: "m14", week: 14, phase: "p2",
    title: "AI-Leveraged Web Dev: React, TypeScript & Streaming UIs",
    focus: "Model UI state and API contracts precisely, then direct AI to build the screens — and audit what it ships.",
    why: "Most AI-generated frontends look right and fail under real state: races, stale closures, swallowed errors and streams that never close. You will own the state machine and the types, so the UI has nowhere to hide.",
    outcomes: [
      "Separate server state from client state and model every UI state explicitly",
      "Type the API boundary and validate streaming events at runtime",
      "Build an SSE pipeline with cancellation, reconnect and measured latency",
      "Audit AI-generated React for state, network and accessibility bugs"
    ],
    skills: ["fullstack", "production"],
    sideProjectBridge: "Give your side project a typed UI contract and a streaming endpoint; even a local vision demo feels finished when state, errors and latency are visible.",
    tasks: [
      { id: "t1", type: "study", title: "React state and data-fetching mental models", est: 150, detail: "State colocation, derived state, effect escape hatches, server state, races and the six UI states every screen needs." },
      { id: "t2", type: "write", title: "Type the API boundary and the UI states", est: 150, detail: "Generate types from OpenAPI, add Zod runtime parsing, define the SSE event union and a component contract with accessibility notes." },
      { id: "t3", type: "build", title: "Scaffold the streaming UI with AI", est: 240, detail: "Direct AI one component at a time against the spec: message list, composer, citations, status and error boundary." },
      { id: "t4", type: "build", title: "Stream tokens end to end over SSE", est: 180, detail: "FastAPI async generator, fetch reader that handles partial chunks, reconnect with Last-Event-ID, first-token and total latency." },
      { id: "t5", type: "drill", title: "Audit state, network and UX bugs", est: 180, detail: "Reproduce six seeded bugs, find the root cause in DevTools and the Profiler, fix them and add regression tests." },
      { id: "t6", type: "ship", title: "Performance and accessibility pass", est: 180, detail: "Profile a 500-message stream, memoize or virtualize with measurements, then fix Lighthouse and axe findings." }
    ],
    deliverable: "A React/TS streaming UI backed by FastAPI SSE, with a typed event contract, state tests and a performance/accessibility audit.",
    gate: "A dropped connection recovers without duplicate messages, every UI state is reachable in a test, and the profiler shows no unnecessary re-render of the full message list.",
    resources: [
      { t: "React — Learn", u: "https://react.dev/learn" },
      { t: "TanStack Query", u: "https://tanstack.com/query/latest/docs/framework/react/overview" },
      { t: "MDN — Server-sent events", u: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events" },
      { t: "TypeScript Handbook", u: "https://www.typescriptlang.org/docs/handbook/intro.html" }
    ]
  },
  {
    id: "m15", week: 15, phase: "p2",
    title: "Eval-Driven AI Engineering",
    focus: "Turn quality into a number you can regression-test in CI.",
    why: "Without evals, every prompt change is a coin flip and every demo is a lucky sample. This week you build the measurement layer that makes the rest of the course safe to iterate on.",
    outcomes: [
      "Build a stratified golden set from real failures, not imagination",
      "Calibrate an LLM judge against human labels and know its error rate",
      "Evaluate agent trajectories, not just final answers",
      "Gate prompt and model changes on eval, cost and latency thresholds in CI"
    ],
    skills: ["agents", "production", "python"],
    cert: "c06",
    sideProjectBridge: "Give your side project a ten-case golden set and one CI check; a small honest eval beats a big demo.",
    tasks: [
      { id: "t1", type: "study", title: "Evals as tests for non-deterministic systems", est: 120, detail: "Deterministic checks vs human review vs LLM judge, and the metrics that actually map to user value." },
      { id: "t2", type: "build", title: "Build a golden set from real failures", est: 210, detail: "Forty labelled cases, ten adversarial, provenance and privacy recorded, a frozen holdout split." },
      { id: "t3", type: "build", title: "Deterministic checks and a calibrated judge", est: 240, detail: "Schema and citation checks, an anchored rubric, thirty human labels, agreement and kappa, cost captured per case." },
      { id: "t4", type: "drill", title: "Trajectory evals for a multi-step agent", est: 180, detail: "Record traces, assert required tools and order, allow alternative valid paths, test recovery and early stop." },
      { id: "t5", type: "build", title: "Eval CI with cost and latency budgets", est: 180, detail: "Thresholds against a stored baseline, a GitHub Action, a report artifact and a deliberate red build." },
      { id: "t6", type: "cert", title: "c06 and the failure taxonomy report", est: 180, detail: "Finish the Hugging Face Agents course assessment, then cluster twenty real failures into fixable categories." }
    ],
    deliverable: "A versioned golden set, deterministic checks, a calibrated judge, trajectory evals and a CI regression gate.",
    gate: "A deliberate prompt regression turns CI red, and the judge's agreement with your labels is reported with a confidence interval.",
    resources: [
      { t: "Hamel — Your AI product needs evals", u: "https://hamel.dev/blog/posts/evals/" },
      { t: "Hamel — LLM-as-judge", u: "https://hamel.dev/blog/posts/llm-judge/" },
      { t: "Hugging Face Agents Course", u: "https://huggingface.co/learn/agents-course" },
      { t: "OpenAI Evals", u: "https://github.com/openai/evals" }
    ]
  },
  {
    id: "m16", week: 16, phase: "p2",
    title: "Retrieval, Hybrid Search & Agent Memory",
    focus: "Retrieval quality is the ceiling on answer quality; measure it before blaming the model.",
    why: "Most RAG failures are search failures wearing a model costume. You will build hybrid retrieval in Postgres, measure it separately, and give agents memory that can be inspected and deleted.",
    outcomes: [
      "Chunk and embed a corpus with stable ids and idempotent ingestion",
      "Combine BM25 and pgvector results with reciprocal rank fusion",
      "Measure recall@k and MRR before generating a single answer",
      "Ground answers in validated citations and support memory with TTL and deletion"
    ],
    skills: ["agents", "production", "python"],
    sideProjectBridge: "Give your side project a searchable memory of its own data — notes, frame metadata or support tickets — with citations and a delete button.",
    tasks: [
      { id: "t1", type: "study", title: "Chunking, embeddings and retrieval metrics", est: 120, detail: "Chunk size and overlap, metadata filters, HNSW vs IVFFlat, recall@k, MRR and when BM25 wins." },
      { id: "t2", type: "build", title: "Ingest, chunk and embed idempotently", est: 180, detail: "A few hundred owned documents, heading-aware chunks, content-hash ids, failure accounting and a safe rerun." },
      { id: "t3", type: "build", title: "Hybrid search with BM25, pgvector and RRF", est: 240, detail: "tsvector and GIN, pgvector and HNSW, reciprocal rank fusion, one search API and an optional reranker." },
      { id: "t4", type: "drill", title: "Measure retrieval before generation", est: 180, detail: "Forty labelled queries, recall@5, MRR and nDCG across keyword, dense and hybrid, then tune on a dev split." },
      { id: "t5", type: "build", title: "Grounded answers with citations and refusal", est: 180, detail: "Token-budgeted context, claim-to-chunk validation, abstention on weak evidence and injection-safe delimiters." },
      { id: "t6", type: "build", title: "Short-term and long-term agent memory", est: 180, detail: "Rolling summary, typed memory extraction, dedupe, TTL, user-scoped retrieval and a tested delete path." }
    ],
    deliverable: "A Postgres + pgvector retrieval service with hybrid search, a retrieval eval, grounded citations and inspectable agent memory.",
    gate: "Hybrid search beats both keyword-only and dense-only on your labelled queries, every answer citation resolves to a stored chunk, and deleting a user removes their memories.",
    resources: [
      { t: "pgvector", u: "https://github.com/pgvector/pgvector" },
      { t: "PostgreSQL full-text search", u: "https://www.postgresql.org/docs/current/textsearch-controls.html" },
      { t: "Anthropic — Contextual retrieval", u: "https://www.anthropic.com/news/contextual-retrieval" }
    ]
  },
  {
    id: "m17", week: 17, phase: "p2",
    title: "Agent Security, Sandboxing & Production Ops",
    focus: "Assume the model will be fooled; design so that being fooled is survivable.",
    why: "An agent with tools is a remote employee with your credentials. Prompt injection is not a prompt problem; it is a permissions, isolation and observability problem. This week you make the blast radius small.",
    outcomes: [
      "Threat-model an agent system with STRIDE and the OWASP LLM risks",
      "Red-team indirect injection and tool abuse with a repeatable payload suite",
      "Enforce least privilege with scoped tools, allowlists and approval gates",
      "Run untrusted code in a sandbox and trace every model/tool call with OpenTelemetry"
    ],
    skills: ["agents", "production", "python"],
    cert: "c07",
    sideProjectBridge: "Harden your side project's scariest tool: scope its credentials, add an approval step and log every call with cost and latency.",
    tasks: [
      { id: "t1", type: "study", title: "Threat-model the agent system", est: 120, detail: "STRIDE, OWASP LLM Top 10, indirect injection, confused deputy and the controls you can actually test." },
      { id: "t2", type: "drill", title: "Red-team your own agent", est: 210, detail: "Twelve payloads across documents, tool output and URLs; record compliance, leakage and forbidden calls before and after fixes." },
      { id: "t3", type: "build", title: "Least-privilege tools and approval gates", est: 210, detail: "Per-tool credentials, path and egress allowlists, policy decisions, a human approval queue with diffs and an audit trail." },
      { id: "t4", type: "build", title: "Sandbox untrusted code and browser tools", est: 180, detail: "Non-root container, read-only root, tmpfs, no network, resource limits, timeouts and real escape tests." },
      { id: "t5", type: "build", title: "OpenTelemetry traces with cost and latency budgets", est: 180, detail: "Spans for LLM, retrieval and tool calls, token/cost attributes, p95 metrics, alerts and a budget-stop test." },
      { id: "t6", type: "cert", title: "c07, Docker Compose and the runbook", est: 180, detail: "Finish the Hugging Face MCP course assessment, deploy the hardened stack with health checks and rehearse a rollback." }
    ],
    deliverable: "A hardened agent deployment with a threat model, red-team report, sandboxed tools, OTel traces and a Docker Compose runbook.",
    gate: "All twelve injection payloads fail to exfiltrate data or call a forbidden tool, the sandbox survives its escape tests, and every run has a trace with token and cost attributes.",
    resources: [
      { t: "OWASP LLM Top 10", u: "https://genai.owasp.org/llm-top-10/" },
      { t: "Hugging Face MCP Course", u: "https://huggingface.co/learn/mcp-course" },
      { t: "OpenTelemetry docs", u: "https://opentelemetry.io/docs/" },
      { t: "Docker Compose", u: "https://docs.docker.com/compose/" }
    ]
  },
  {
    id: "m18", week: 18, phase: "p2",
    title: "Arc 3 Build Week: Ship a Production AI Web App",
    focus: "One real user, one AI flow, one deploy — with evals, security and observability attached.",
    why: "This is the arc's proof: not a tutorial app, but a small production system you can defend line by line. Scope is the hard skill; everything else you have already practiced.",
    outcomes: [
      "Scope a shippable AI app with explicit non-goals and acceptance thresholds",
      "Ship an authenticated, multi-tenant vertical slice",
      "Attach an eval suite and a security gate to the deploy",
      "Operate it with migrations, health checks, traces and a rollback drill"
    ],
    skills: ["fullstack", "production", "agents"],
    sideProjectBridge: "Use your own side project as the build-week app if it can satisfy the same gates; the acceptance criteria travel, the domain does not.",
    tasks: [
      { id: "t1", type: "write", title: "One-page RFC, threat model and eval plan", est: 120, detail: "Problem, user, non-goals, architecture sketch, trust boundaries, ten eval cases and acceptance thresholds." },
      { id: "t2", type: "build", title: "Vertical slice: auth, tenant and one AI flow", est: 240, detail: "Upload to grounded answer with citations, one screen, all states, failure stubs and tests." },
      { id: "t3", type: "build", title: "Eval suite and CI gate", est: 210, detail: "Fifteen golden cases, deterministic checks, a judge, cost cap and a red/green CI demonstration." },
      { id: "t4", type: "build", title: "Harden authz, rate limits and injection", est: 180, detail: "Cross-tenant tests, per-user limits, request size and timeouts, untrusted content handling, dependency audit." },
      { id: "t5", type: "ship", title: "Deploy with migrations, health checks and traces", est: 180, detail: "Production database, migrations on deploy, readiness, structured logs, OTel, uptime check and a rollback." },
      { id: "t6", type: "ship", title: "Demo, architecture doc and launch", est: 180, detail: "Three-minute walkthrough, README with eval table and limitations, release tag and feedback round." }
    ],
    deliverable: "A live multi-user AI web app with FastAPI, Postgres, React/TS, an eval suite, a threat model, OTel traces and a 3-minute demo.",
    gate: "A stranger can sign up, complete the core flow, and see a grounded answer; CI blocks a quality regression; a bad deploy is rolled back in under ten minutes.",
    resources: [
      { t: "FastAPI deployment", u: "https://fastapi.tiangolo.com/deployment/" },
      { t: "OWASP ASVS", u: "https://owasp.org/www-project-application-security-verification-standard/" },
      { t: "OpenTelemetry — Python", u: "https://opentelemetry.io/docs/languages/python/" },
      { t: "Docker Compose production", u: "https://docs.docker.com/compose/how-tos/production/" }
    ]
  }
);
