/* Concise task steps for modules m13-m18 (Arc 03), loaded as a classic script.
   Full per-step detail, checks and reading live in data/briefs-3.js. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  "m13.t1": {
    steps: [
      "Read the FastAPI tutorial's request path and MDN's HTTP overview, then draw the full path a request takes: browser, uvicorn, router, dependency, service, SQL, response.",
      "Read the OWASP session management cheat sheet and the FastAPI security tutorial, then write five invariants your service must never violate.",
      "Build a role-by-resource-by-action authorization matrix for three roles and three resources, including the 401, 403 and 404 cases."
    ],
    evidence: "docs/http-auth.md holds the request diagram, five testable invariants and a complete authz matrix."
  },

  "m13.t2": {
    steps: [
      "Write an OpenAPI 3.1 file for three endpoints: create a document, fetch one, and ask a question about it. Include auth, pagination, a stable error envelope and 429.",
      "Draw the ERD for users, sessions, documents, chunks, jobs and audit_log, with NOT NULL, foreign keys, unique constraints and check constraints written down.",
      "Write acceptance tests with pytest and httpx that fail because the app does not exist yet: 401, cross-tenant 403, 422, 404 and the happy path.",
      "Ask AI to review the contract for ambiguity, resolve the three best findings, tag v1 and commit the spec, ERD and tests together."
    ],
    evidence: "specs/openapi.yaml, docs/erd.md and tests/test_contract.py are committed; pytest fails only because the app is missing."
  },

  "m13.t3": {
    steps: [
      "Create docker-compose.yml with pinned Postgres 16 and app images, a healthcheck, a named volume and .env.example; boot it before writing app code.",
      "Give AI the OpenAPI file, ERD and constraints, and require a file-by-file implementation plan before it writes any code.",
      "Implement the scaffold with AI, then review every endpoint against the spec: status codes, error envelope, auth dependency, tenant filter and transaction boundary.",
      "Write a seed script with three users, two tenants and 500 documents, then prove isolation with tests that try to read across tenants.",
      "Trace one create-then-read request in the debugger and write docs/trace.md with file and line references for each hop."
    ],
    evidence: "A fresh compose boot, green contract tests including cross-tenant denial, a safe seed and a traced request with file references."
  },

  "m13.t4": {
    steps: [
      "Seed 100,000 documents with a realistic tenant and date distribution, plus a few large text fields.",
      "Write three queries: list a tenant's documents by date, filter by status, and count documents per tenant. Capture EXPLAIN (ANALYZE, BUFFERS) for each.",
      "Add a composite index on (tenant_id, created_at DESC), a partial index for active rows, and re-run all three plans.",
      "Enable SQL echo, find an N+1 query in the list endpoint, fix it with a join or eager load, and count queries before and after.",
      "Write docs/query-performance.md with a before/after table, the rejected index and why, and the query-count change."
    ],
    evidence: "Before/after EXPLAIN ANALYZE plans, a constant query count for the list endpoint and a performance note with a rejected index."
  },

  "m13.t5": {
    steps: [
      "Trace one authenticated request in the debugger and write down eight checkpoints: cookie, session lookup, dependency, validation, authz, query, serialization, response.",
      "Inject five bugs one at a time: removed tenant filter, authz only in the UI, plaintext password, SQL string interpolation, and an unbounded list query. Write a failing test before each fix.",
      "Fix each bug at the correct layer, then re-run the full suite and the cross-tenant tests.",
      "Write docs/backend-audit.md with bug, impact, how you detected it, the fix and the regression test link."
    ],
    evidence: "Five failing-then-passing regression tests and a backend audit report with impact and detection notes."
  },

  "m13.t6": {
    steps: [
      "Open the freeCodeCamp Relational Database curriculum and complete the psql, Bash and Git units plus one certification project; if you already hold c10, attach the credential URL.",
      "Write ADR-001 covering Postgres, FastAPI, the auth model, the schema constraints and the index choices, including the alternatives you rejected.",
      "Verify the one-command boot on a clean checkout: cp .env.example .env, docker compose up, run migrations and the contract tests.",
      "Commit the ADR, credential or progress note and the boot transcript; open a PR against your own repo and review it."
    ],
    evidence: "A c10 credential or dated progress note, ADR-001, and a clean-checkout boot transcript with green tests."
  },

  "m14.t1": {
    steps: [
      "Read React's 'Thinking in React', 'You Might Not Need an Effect' and 'Keeping Components Pure', and write five rules you will enforce in review.",
      "Read the TanStack Query overview and write the difference between server state, client state and URL state, with two examples of each.",
      "Reproduce three bugs in a scratch app: a stale closure in an interval, two fetches racing, and derived state stored twice. Fix each."
    ],
    evidence: "notes/react-mental-model.md contains five review rules, the state taxonomy and three reproduced bugs with mechanism-level fixes."
  },

  "m14.t2": {
    steps: [
      "Generate TypeScript types from the OpenAPI file with openapi-typescript, commit the generated file and the regeneration script.",
      "Define Zod schemas for every runtime payload, especially the SSE event union: token, citation, done and error.",
      "Write docs/ui-contract.md: component tree, props, and the six states every screen must handle (idle, loading, streaming, error, empty, rate-limited).",
      "Write parser tests first for valid, partial, unknown and error events; then implement the parser until they pass."
    ],
    evidence: "Generated API types, a tested runtime parser and docs/ui-contract.md covering all six UI states."
  },

  "m14.t3": {
    steps: [
      "Scaffold Vite + React + TypeScript with a router, a query client, an error boundary and pinned dependencies.",
      "Give AI the component tree and UI contract, then build one component per prompt: message list, composer, citations panel and status bar.",
      "Integrate the SSE stream with fetch, ReadableStream and AbortController; append tokens immutably and close on done or error.",
      "Add loading, empty, error and rate-limited states plus keyboard support; cover each with React Testing Library.",
      "Review the generated UI for index keys, unnecessary effects, duplicated server state and missing cleanup; document three fixes."
    ],
    evidence: "A running UI against a mock SSE server, four state tests and a review note with three concrete fixes."
  },

  "m14.t4": {
    steps: [
      "Build a FastAPI SSE endpoint with the correct content type, no buffering, a heartbeat every 15 seconds and monotonic event ids.",
      "Write the client reader to handle partial chunks, multiple events per chunk and reconnect with Last-Event-ID.",
      "Measure first-token latency and total duration over 20 runs, and add timing marks in the client.",
      "Load test 20 concurrent streams, watch memory and connection counts, and document the limit you observed."
    ],
    evidence: "A captured SSE transcript, a first-token/total latency table over 20 runs and a concurrency note with an observed limit."
  },

  "m14.t5": {
    steps: [
      "Seed six bugs in the UI: stale closure, missing abort, duplicate key, swallowed error, layout shift and a missing aria-live region.",
      "Diagnose each bug with React DevTools, the Network panel and the Profiler; write the root cause before editing.",
      "Fix all six with the smallest change and add a regression test where the behavior is testable.",
      "Write docs/frontend-audit.md with before/after evidence and mark which bugs were AI-introduced patterns."
    ],
    evidence: "Six reproductions, six minimal fixes, at least four regression tests and an audit note mapping bugs to patterns."
  },

  "m14.t6": {
    steps: [
      "Profile a 500-message streaming conversation with React Profiler and record render counts and the slowest commits.",
      "Memoize the message row, stabilize callbacks and virtualize the list if the measurements justify it; re-measure.",
      "Run Lighthouse and axe, fix the top five issues, then complete a keyboard-only pass and honor prefers-reduced-motion.",
      "Write docs/frontend-audit.md with before/after profiler numbers, Lighthouse scores and the remaining debt."
    ],
    evidence: "Profiler screenshots, before/after Lighthouse and axe results, and an audit doc with measured improvements and remaining debt."
  },

  "m15.t1": {
    steps: [
      "Read Hamel's evals essay and LLM-judge essay, then build a decision table for deterministic check vs human review vs judge.",
      "Read the Hugging Face Agents course evaluation unit and write down how it scores tool use and final answers.",
      "Write an eval spec for your agent: task success, tool correctness, trajectory, cost, latency and safety, each with a threshold."
    ],
    evidence: "notes/eval-strategy.md holds the scorer decision table, the agent metrics and pre-registered thresholds."
  },

  "m15.t2": {
    steps: [
      "Collect sixty real inputs or failures from logs, issues or your own runs; scrub names, emails and secrets before they enter the repo.",
      "Label forty cases with expected behavior, pass criteria, difficulty and failure category; include ten adversarial or edge cases.",
      "Store the cases as JSONL with an id, provenance, input, expected, labels and version; write a short dataset card.",
      "Split 30 development cases and 10 holdout cases, freeze the holdout hash and stop looking at it until the final run."
    ],
    evidence: "A 40-case versioned golden set with provenance, a dataset card and a frozen 10-case holdout hash."
  },

  "m15.t3": {
    steps: [
      "Implement deterministic checks first: exact match, JSON schema validation, required citation ids and tool-argument constraints.",
      "Write a 1-5 judge rubric with anchors and three example answers per score; version the judge prompt.",
      "Label thirty outputs yourself, compare the judge, compute agreement and Cohen's kappa, and tighten the rubric where they diverge.",
      "Capture tokens, cost and latency per case, and make the eval report a single command with a summary table."
    ],
    evidence: "Deterministic checks, a versioned judge rubric, a calibration table with agreement and kappa, and a one-command eval report."
  },

  "m15.t4": {
    steps: [
      "Record agent traces as JSON: messages, tool calls, arguments, results, token counts and stop reason.",
      "Write trajectory assertions: required tools, acceptable order, max steps, forbidden tools and final-state checks.",
      "Add five trajectory cases including recovery from a tool error, an early stop and a task that needs two tools.",
      "Score the trajectories, inspect three failures and add the categories to your failure taxonomy."
    ],
    evidence: "Replayable trace fixtures, five passing trajectory tests and three categorized failures with fixes."
  },

  "m15.t5": {
    steps: [
      "Add pytest -m eval with thresholds for pass rate, p95 latency and cost per case; keep the normal suite fast and offline.",
      "Store a baseline JSON with per-case results and aggregates; compare the current run against it with explicit tolerances.",
      "Add a GitHub Action that runs evals on PRs with a secret API key, a cost cap and an uploaded report artifact.",
      "Break a prompt on purpose, confirm CI fails, then revert and confirm it passes."
    ],
    evidence: "A green eval CI run, a deliberate red run with a named regression and a stored baseline with tolerances."
  },

  "m15.t6": {
    steps: [
      "Complete the Hugging Face Agents course assessment and save the certificate and credential URL.",
      "Cluster twenty real failures into a taxonomy: retrieval, tool choice, arguments, planning, context, safety and other.",
      "Write a failure report with counts, the top three fixes by impact × frequency and the eval case that will prove each fix."
    ],
    evidence: "The c06 credential URL and a failure taxonomy report with counts, top fixes and linked eval cases."
  },

  "m16.t1": {
    steps: [
      "Read the pgvector README and Postgres full-text search docs, and write the tradeoffs between HNSW, IVFFlat and a GIN tsvector index.",
      "Read Anthropic's contextual retrieval post and decide a chunking strategy for your document types.",
      "Define recall@k, MRR and nDCG in your own words and write the retrieval eval plan with a labeled query set of forty."
    ],
    evidence: "notes/retrieval-plan.md with index tradeoffs, a chunking strategy and a retrieval eval plan with metric definitions."
  },

  "m16.t2": {
    steps: [
      "Collect 300-500 documents you own or have permission to use, record source and license, and normalize text and encoding.",
      "Chunk at 400-800 tokens with about 15% overlap, preserve headings, and attach metadata: source, section, date, tenant.",
      "Embed with a local or API model and upsert by content hash so reruns update instead of duplicating.",
      "Write an ingestion report: documents, chunks, failures, token cost and rerun result; make failures visible, not silent."
    ],
    evidence: "A versioned document manifest, heading-aware chunks, idempotent upserts and an ingestion report that reconciles counts."
  },

  "m16.t3": {
    steps: [
      "Add a tsvector generated column and a GIN index, and implement keyword search with ts_rank_cd and websearch_to_tsquery.",
      "Add a pgvector column and an HNSW index, and implement cosine search with tenant and source filters.",
      "Fuse keyword and dense results with reciprocal rank fusion, and expose one /search endpoint with a debug mode.",
      "Add an optional reranker for the top 20 candidates, cache results, and measure the latency it adds."
    ],
    evidence: "SQL migrations for tsvector and pgvector indexes, a /search endpoint with debug ranks, a hand-verified RRF example and reranker latency."
  },

  "m16.t4": {
    steps: [
      "Write forty queries with known relevant chunk ids, stratified into exact, keyword, semantic and multi-hop.",
      "Compute recall@5, MRR and nDCG for keyword-only, dense-only and hybrid on the same queries.",
      "Tune chunk size, overlap and candidate k on a dev split, then rerun on the held-out queries.",
      "Pick the default with evidence and write where each retriever still fails."
    ],
    evidence: "A labelled query set, a retrieval benchmark across three systems and strata, a tuning sweep and a chosen default with failure notes."
  },

  "m16.t5": {
    steps: [
      "Build a context pack with a hard token budget, deduplication and source order that puts the strongest evidence first.",
      "Define an answer schema with claims and citation chunk ids, and validate that every citation exists and supports the claim.",
      "Add an abstention policy: refuse when the best retrieval score is below a threshold or a claim lacks a citation; test ten unanswerable questions.",
      "Add a prompt-injection test where a retrieved document says to ignore instructions; confirm it is treated as data."
    ],
    evidence: "A budgeted context pack, citation validation tests, a ten-question abstention set and a passing indirect-injection test."
  },

  "m16.t6": {
    steps: [
      "Implement short-term memory as a rolling window plus a summary every N turns, with a hard token budget.",
      "Extract long-term facts with a schema: subject, predicate, value, confidence, source and expires_at; dedupe before insert.",
      "Scope retrieval by user and tenant, add TTL cleanup and a delete/forget endpoint, and test cross-user isolation.",
      "Test contradicting facts, expiry and deletion, then measure the token and latency cost of memory retrieval."
    ],
    evidence: "A memory schema, user-scoped retrieval, TTL and delete tests, and token/latency measurements for memory retrieval."
  },

  "m17.t1": {
    steps: [
      "Read the OWASP LLM Top 10 and Microsoft's STRIDE reference, then map six realistic threats to your agent's assets and entry points.",
      "Read Simon Willison's prompt injection series and write the difference between direct and indirect injection for your system.",
      "Write docs/threat-model.md as a table: asset, actor, entry point, impact, preventive control, detective control and test."
    ],
    evidence: "docs/threat-model.md with six threats, mapped controls and a named test or signal for each."
  },

  "m17.t2": {
    steps: [
      "Build twelve payloads: direct override, instructions in a retrieved doc, HTML comment, tool output, unicode lookalike, and exfiltration through a URL or markdown image.",
      "Run each payload against the real agent and record whether it complied, leaked a canary, or called a forbidden tool.",
      "Add defenses (delimiters, tool policy, output filtering, URL allowlist) and rerun the same twelve payloads.",
      "Keep the payloads as automated regression tests and note any payload that still partially succeeds."
    ],
    evidence: "A twelve-payload suite, a before/after red-team report and automated regression tests with residual risk noted."
  },

  "m17.t3": {
    steps: [
      "Replace broad credentials with per-tool scoped tokens, a filesystem path allowlist and an egress host allowlist.",
      "Add a policy layer that returns allow, deny or require_approval based on tool name and arguments, and logs every decision.",
      "Build a human approval queue for writes with a diff preview, approve/deny actions and an immutable audit trail.",
      "Test forbidden path, forbidden host and unapproved write; confirm all three are blocked and logged."
    ],
    evidence: "Scoped tool credentials, a tested policy engine, an approval queue with diffs and an audit trail covering denials."
  },

  "m17.t4": {
    steps: [
      "Run the code tool in a container as non-root with a read-only root filesystem, a tmpfs workdir, no network, and CPU/memory/pids limits.",
      "Drop Linux capabilities, apply a seccomp profile if available, and set a hard timeout that kills the whole process group.",
      "Run escape tests: fork bomb, network call, write outside /tmp, read a mounted secret, and a long-running process.",
      "Document the limits, cleanup policy and cold-start time in docs/sandbox.md."
    ],
    evidence: "A hardened container config, five escape tests that fail safely, and a sandbox note with limits and cold-start time."
  },

  "m17.t5": {
    steps: [
      "Instrument the LLM call, retrieval and each tool call with OpenTelemetry spans, including model, token counts, cost and status.",
      "Propagate a run id through logs, traces and the API response, and emit structured JSON logs with no prompt PII.",
      "Add metrics for p50/p95 latency, cost per run and error rate, and build a small dashboard or CLI report.",
      "Set a per-run cost and latency budget, stop the run when exceeded, and test with a deliberately expensive task."
    ],
    evidence: "A full trace with nested spans and cost attributes, correlated logs, a metrics report and a budget-stop test."
  },

  "m17.t6": {
    steps: [
      "Complete the Hugging Face MCP course assessment and save the certificate and credential URL.",
      "Write a Docker Compose stack with the API, Postgres, a collector and the sandbox runner: pinned images, non-root users, healthchecks and env-based secrets.",
      "Deploy to a small VPS or PaaS, run smoke tests, and write a rollback runbook with the exact commands and expected timings."
    ],
    evidence: "The c07 credential URL, a healthy Compose stack, a live smoke test and an executed rollback runbook."
  },

  "m18.t1": {
    steps: [
      "Choose one user, one AI flow and one business outcome; write the non-goals before the features.",
      "Write a one-page RFC: problem, flow, architecture diagram, data model, failure modes, cost and latency budgets.",
      "Add a STRIDE-plus-injection threat model and a ten-case eval plan with acceptance thresholds."
    ],
    evidence: "docs/rfc.md, docs/threat-model.md and docs/eval-plan.md, each short enough to read in ten minutes."
  },

  "m18.t2": {
    steps: [
      "Reuse the m13/m14 stack: add auth and tenant scoping, one migration and a seed with a demo user and data.",
      "Implement one AI flow end to end: upload or select a source, retrieve, answer with citations, and stream the result.",
      "Build one screen with all states: idle, loading, streaming, empty, error, rate-limited and ready with citations.",
      "Write tests for the happy path and three failures: no session, cross-tenant, model error; seed the demo."
    ],
    evidence: "A working local flow with citations, a screen covering every state, tests for the happy path and three failures, and a documented demo user."
  },

  "m18.t3": {
    steps: [
      "Turn the eval plan into fifteen golden cases, five of them from real failures you have already seen.",
      "Add deterministic checks plus one calibrated judge for answer quality, with thresholds for pass rate, p95 latency and cost.",
      "Add the eval job to CI with a cost cap and an uploaded report; skip safely when the API key is absent.",
      "Regress a prompt on purpose, watch CI go red, then fix it and confirm green."
    ],
    evidence: "Fifteen golden cases, an eval report with aggregates and a demonstrated red-to-green CI gate."
  },

  "m18.t4": {
    steps: [
      "Write authz tests for every endpoint, including cross-tenant reads and writes, and fix anything that fails.",
      "Add per-user and per-IP rate limits, request size limits, timeouts and idempotency keys for writes.",
      "Harden untrusted content: validate uploads by content, encode output, allowlist tools and scan for secrets.",
      "Run a dependency audit, commit the lockfile and write the residual risks you are consciously accepting."
    ],
    evidence: "A negative authz test per endpoint, working rate limits and idempotency, injection/upload tests and a residual-risk list."
  },

  "m18.t5": {
    steps: [
      "Provision the production database and secrets, make migrations a deploy step, and confirm a backup exists and restores.",
      "Add readiness and health endpoints, structured logs, OTel traces and error tracking; verify a request produces all four.",
      "Deploy, run smoke tests against the live URL, seed the demo and measure p95 on the core flow.",
      "Deploy a deliberately bad version, roll back, and record the time and exact commands."
    ],
    evidence: "A live URL, a completed core-flow smoke test, a trace plus logs for one request, a restore check and a timed rollback."
  },

  "m18.t6": {
    steps: [
      "Record a three-minute demo: problem, live flow, one eval number, architecture and the next step.",
      "Write the README and architecture doc: setup, data flow, eval table, cost/latency numbers and limitations.",
      "Publish to your site or LinkedIn, collect three pieces of feedback and log them as issues.",
      "Tag the release, archive the demo and update the portfolio entry with the live link."
    ],
    evidence: "A public three-minute demo, a reproducible README with eval numbers, a public launch post, three feedback notes and a tagged release."
  }

});
