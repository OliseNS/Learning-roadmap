/* Deep task briefs for Arc 03 (m13–m18) — loaded after data/steps-3.js.
   Every entry layers per-step do/detail/check/read/min plus evidence, aiTip, pitfalls and terms. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  /* ---------------- m13 AI-Leveraged Backend ---------------- */

  "m13.t1": {
    steps: [
      {
        do: "Read the FastAPI tutorial's request path and MDN's HTTP overview, then draw the full path a request takes: browser, uvicorn, router, dependency, service, SQL, response.",
        detail: "The diagram is the debugging map you will use all week. Label where auth runs, where validation happens, where the transaction starts and which layer owns the status code.",
        check: "Your diagram names every hop and explains why a validation error is 422 while a missing session is 401.",
        read: [{ t: "MDN — HTTP overview", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview" }],
        min: 40
      },
      {
        do: "Read the OWASP session management cheat sheet and the FastAPI security tutorial, then write five invariants your service must never violate.",
        detail: "Start from the obvious: HttpOnly, Secure and SameSite cookies; session rotation on login; server-side revocation; CSRF protection for cookie auth; tenant id comes from the session, never from the request body.",
        check: "Each invariant has a one-line test you could write, and you can explain what breaks if it is dropped.",
        read: [{ t: "OWASP Session Management", u: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" }],
        min: 40
      },
      {
        do: "Build a role-by-resource-by-action authorization matrix for three roles and three resources, including the 401, 403 and 404 cases.",
        detail: "The matrix is the spec for the next task's acceptance tests. Prefer 404 over 403 when revealing existence would leak another tenant's data.",
        check: "The matrix covers unauthenticated, wrong-role and cross-tenant access for every cell, with no blank cells.",
        read: [{ t: "FastAPI — Security", u: "https://fastapi.tiangolo.com/tutorial/security/" }],
        min: 40
      }
    ],
    evidence: "docs/http-auth.md holds the request diagram, five testable invariants and a complete authz matrix.",
    aiTip: "Write the invariants and matrix yourself, then ask AI to attack them as a penetration tester. Verify every claim against the docs; do not ask AI to invent the list for you.",
    pitfalls: [
      "Confusing authentication with authorization: a valid session is not permission to read another tenant's row.",
      "Trusting a user_id or tenant_id sent in the request body instead of deriving it from the session.",
      "Choosing long-lived JWTs without a revocation story, then discovering logout cannot actually log anyone out."
    ],
    terms: [
      { t: "session", d: "Server-side state keyed by an opaque cookie; revocation is immediate because the server owns the record." },
      { t: "RBAC", d: "Role-based access control: permissions are attached to roles, and users receive roles." },
      { t: "tenant isolation", d: "Every query is scoped to the caller's tenant so one customer can never read another's data." },
      { t: "idempotency", d: "Repeating the same request produces the same effect, which matters for retries and payments." }
    ]
  },

  "m13.t2": {
    steps: [
      {
        do: "Write an OpenAPI 3.1 file for three endpoints: create a document, fetch one, and ask a question about it. Include auth, pagination, a stable error envelope and 429.",
        detail: "The contract is the prompt. Define request and response schemas, status codes, examples and the exact error body before any implementation exists.",
        check: "The spec validates in an OpenAPI linter and every response, including errors, references a named schema.",
        read: [{ t: "OpenAPI 3.1 specification", u: "https://spec.openapis.org/oas/v3.1.0.html" }],
        min: 45
      },
      {
        do: "Draw the ERD for users, sessions, documents, chunks, jobs and audit_log, with NOT NULL, foreign keys, unique constraints and check constraints written down.",
        detail: "Constraints are the part AI most often omits. If the database cannot represent an invalid state, no endpoint can create one.",
        check: "Every relationship has a foreign key and every invariant that can live in the schema does.",
        min: 45
      },
      {
        do: "Write acceptance tests with pytest and httpx that fail because the app does not exist yet: 401, cross-tenant 403, 422, 404 and the happy path.",
        detail: "These tests are the definition of done. They must fail on connection refused or import error, not on a syntax error in the test itself.",
        check: "pytest collects all tests and fails for the right reason; the happy-path assertion checks the response shape, not just status 200.",
        min: 40
      },
      {
        do: "Ask AI to review the contract for ambiguity, resolve the three best findings, tag v1 and commit the spec, ERD and tests together.",
        detail: "A contract review is a cheap place to use AI: it reads the spec without writing the implementation. Resolve findings by editing the spec, not by loosening the tests.",
        check: "The commit contains only spec, ERD and tests; the spec's version is v1 and the review notes list what changed.",
        min: 20
      }
    ],
    evidence: "specs/openapi.yaml, docs/erd.md and tests/test_contract.py are committed; pytest fails only because the app is missing.",
    aiTip: "Use AI as a reviewer with a checklist (authz, idempotency, pagination, error cases), not as the author. If it proposes a new endpoint, reject it: scope is yours.",
    pitfalls: [
      "Writing the contract after the code, which turns the spec into a description of accidents.",
      "A one-shape error response that cannot distinguish validation, auth and rate-limit failures.",
      "Leaving tenant_id out of the ERD, then bolting it on after the first data leak."
    ],
    terms: [
      { t: "OpenAPI", d: "A machine-readable HTTP API contract that can generate docs, clients and tests." },
      { t: "ERD", d: "Entity-relationship diagram: tables, keys and cardinalities before code." },
      { t: "contract test", d: "A test that asserts an implementation obeys an external interface, independent of internals." },
      { t: "error envelope", d: "One stable JSON shape for every failure, with a code, message and optional details." }
    ]
  },

  "m13.t3": {
    steps: [
      {
        do: "Create docker-compose.yml with pinned Postgres 16 and app images, a healthcheck, a named volume and .env.example; boot it before writing app code.",
        detail: "Infrastructure first means the first test run has a real database. Pin versions so next month's machine matches today's.",
        check: "docker compose up starts both services and Postgres reports healthy; a fresh clone needs only cp .env.example .env.",
        min: 35
      },
      {
        do: "Give AI the OpenAPI file, ERD and constraints, and require a file-by-file implementation plan before it writes any code.",
        detail: "Approve the plan one file at a time. The plan should name the Pydantic models, SQLAlchemy models, repository functions, routes and migration.",
        check: "The plan maps every endpoint and table to a file, and contains no extra endpoints or fields.",
        read: [{ t: "Alembic tutorial", u: "https://alembic.sqlalchemy.org/en/latest/tutorial.html" }],
        min: 55
      },
      {
        do: "Implement the scaffold with AI, then review every endpoint against the spec: status codes, error envelope, auth dependency, tenant filter and transaction boundary.",
        detail: "Generated code tends to return 200 for everything and to check permissions in the wrong layer. Fix the code, never the contract test.",
        check: "All contract tests pass, including cross-tenant 403 and 422; every route has an auth dependency and a tenant filter.",
        min: 60
      },
      {
        do: "Write a seed script with three users, two tenants and 500 documents, then prove isolation with tests that try to read across tenants.",
        detail: "Seed data is test infrastructure. Include an admin, a normal user and a second tenant so isolation bugs cannot hide behind a single-user demo.",
        check: "Re-running the seed is safe, and the cross-tenant test fails if you temporarily remove the tenant filter.",
        min: 60
      },
      {
        do: "Trace one create-then-read request in the debugger and write docs/trace.md with file and line references for each hop.",
        detail: "Tracing is how you find out whether you understand the generated code or merely trust it. Note where the session is read and where the tenant filter is applied.",
        check: "docs/trace.md names eight concrete checkpoints and matches the running code.",
        min: 30
      }
    ],
    evidence: "A fresh compose boot, green contract tests including cross-tenant denial, a safe seed and a traced request with file references.",
    aiTip: "Force a plan and stop. Approve one file per turn, run the contract tests after each layer, and reject any code that adds behavior the spec does not contain.",
    pitfalls: [
      "Letting AI generate endpoints and tests in one pass, so the tests are written to match the implementation.",
      "Auth checks in the React UI instead of the FastAPI dependency and the SQL query.",
      "Migrations that exist only in the ORM metadata, so a fresh database cannot be built."
    ],
    terms: [
      { t: "Pydantic", d: "Python validation library that parses untrusted input into typed models at the boundary." },
      { t: "Alembic", d: "Migration tool that versions schema changes as code." },
      { t: "dependency injection", d: "FastAPI's mechanism for providing sessions, auth and services to routes without globals." },
      { t: "tenant", d: "An isolated customer boundary; every row and query carries its tenant id." }
    ]
  },

  "m13.t4": {
    steps: [
      {
        do: "Seed 100,000 documents with a realistic tenant and date distribution, plus a few large text fields.",
        detail: "Small tables hide bad plans because Postgres prefers a sequential scan anyway. The data must be big enough to make the planner choose.",
        check: "SELECT count(*) returns 100000 and the tenant/date distribution matches your script.",
        min: 30
      },
      {
        do: "Write three queries: list a tenant's documents by date, filter by status, and count documents per tenant. Capture EXPLAIN (ANALYZE, BUFFERS) for each.",
        detail: "Save the full plan text, not a screenshot. BUFFERS shows how much work happened below the plan nodes.",
        check: "Each plan is saved in docs/plans/before/ with execution time and buffer counts.",
        read: [{ t: "PostgreSQL — Using EXPLAIN", u: "https://www.postgresql.org/docs/current/using-explain.html" }],
        min: 40
      },
      {
        do: "Add a composite index on (tenant_id, created_at DESC), a partial index for active rows, and re-run all three plans.",
        detail: "Column order matters: equality predicates first, then range or sort. A partial index is smaller and faster when the hot subset is stable.",
        check: "At least one plan switches to an Index Scan and the measured time drops; you can explain the change node by node.",
        read: [{ t: "Use The Index, Luke", u: "https://use-the-index-luke.com/" }],
        min: 50
      },
      {
        do: "Enable SQL echo, find an N+1 query in the list endpoint, fix it with a join or eager load, and count queries before and after.",
        detail: "N+1 hides in serializers. The fix is to fetch the relationship in the same query, not to cache the symptom.",
        check: "The endpoint goes from N+1 queries to a constant number and the response shape is unchanged.",
        min: 40
      },
      {
        do: "Write docs/query-performance.md with a before/after table, the rejected index and why, and the query-count change.",
        detail: "The rejected index is the strongest evidence that you measured instead of decorating the schema.",
        check: "The table has plan type, execution time and buffers for every query, plus one rejected candidate with a reason.",
        min: 20
      }
    ],
    evidence: "Before/after EXPLAIN ANALYZE plans, a constant query count for the list endpoint and a performance note with a rejected index.",
    aiTip: "Ask AI for three index candidates with tradeoffs, then test all three. Only the plan output decides; a plausible explanation is not evidence.",
    pitfalls: [
      "Indexing every column, which slows writes and bloats the database without helping the hot query.",
      "Timing a single run on a warm cache and calling the difference real.",
      "Using EXPLAIN without ANALYZE and trusting the estimated cost."
    ],
    terms: [
      { t: "seq scan", d: "Postgres reads the whole table; fine for small tables, expensive at scale." },
      { t: "index scan", d: "Postgres walks an index to find matching rows, then fetches them." },
      { t: "selectivity", d: "How many rows a predicate filters out; high selectivity makes indexes useful." },
      { t: "N+1", d: "One query for a list plus one query per row, usually caused by lazy loading in a serializer." }
    ]
  },

  "m13.t5": {
    steps: [
      {
        do: "Trace one authenticated request in the debugger and write down eight checkpoints: cookie, session lookup, dependency, validation, authz, query, serialization, response.",
        detail: "You cannot audit what you cannot follow. Note the exact value and type at each checkpoint, including the tenant id.",
        check: "The trace explains how a cross-tenant request is stopped and where the 403 is raised.",
        min: 40
      },
      {
        do: "Inject five bugs one at a time: removed tenant filter, authz only in the UI, plaintext password, SQL string interpolation, and an unbounded list query. Write a failing test before each fix.",
        detail: "The failing test is the proof the bug is real. For the UI-only authz bug, call the endpoint directly with a valid token for the wrong role.",
        check: "Five tests fail on the injected code and pass after the fix; each test names the attack it prevents.",
        read: [{ t: "OWASP SQL Injection Prevention", u: "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html" }],
        min: 80
      },
      {
        do: "Fix each bug at the correct layer, then re-run the full suite and the cross-tenant tests.",
        detail: "Correct layer matters: tenant filtering belongs in the repository query, password hashing in the user service, limits in the endpoint or query.",
        check: "All tests pass, and a code review of the fix explains why the bug cannot return through another route.",
        min: 60
      },
      {
        do: "Write docs/backend-audit.md with bug, impact, how you detected it, the fix and the regression test link.",
        detail: "This report is the artifact you show in an interview when asked how you review AI-generated code.",
        check: "Each row links to a test and states the user-visible impact in one sentence.",
        min: 30
      }
    ],
    evidence: "Five failing-then-passing regression tests and a backend audit report with impact and detection notes.",
    aiTip: "Run one bug class per AI review prompt (authz, injection, data integrity). A broad 'find bugs' prompt returns a noisy list you cannot verify.",
    pitfalls: [
      "Fixing the symptom without a failing reproduction, so the bug returns in the next generated diff.",
      "Assuming an ORM makes raw SQL safe; string interpolation is still injection.",
      "Testing only the happy path and never calling the endpoint as the wrong tenant or role."
    ],
    terms: [
      { t: "IDOR", d: "Insecure direct object reference: changing an id in a request to read someone else's record." },
      { t: "SQL injection", d: "Untrusted input concatenated into SQL changes the query's meaning." },
      { t: "mass assignment", d: "Accepting every client field into a model, letting users set role or tenant." },
      { t: "regression test", d: "A test that would have caught a specific past bug and now prevents its return." }
    ]
  },

  "m13.t6": {
    steps: [
      {
        do: "Open the freeCodeCamp Relational Database curriculum and complete the psql, Bash and Git units plus one certification project; if you already hold c10, attach the credential URL.",
        detail: "The certificate is optional evidence, not a prerequisite. The point is hands-on psql and schema work, which transfers directly to this week's service.",
        check: "You have a saved credential URL or a dated progress note with the units and project completed.",
        read: [{ t: "freeCodeCamp Relational Database", u: "https://www.freecodecamp.org/learn/relational-database/" }],
        min: 90
      },
      {
        do: "Write ADR-001 covering Postgres, FastAPI, the auth model, the schema constraints and the index choices, including the alternatives you rejected.",
        detail: "An ADR records decisions and consequences, not a tutorial. Future-you needs to know why the tenant key is in every table.",
        check: "The ADR has context, decision, alternatives and consequences, and each index decision links to a measured plan.",
        min: 50
      },
      {
        do: "Verify the one-command boot on a clean checkout: cp .env.example .env, docker compose up, run migrations and the contract tests.",
        detail: "A fresh clone is the only honest test of reproducibility. Record the exact commands and their output.",
        check: "The sequence succeeds without editing code and the test summary is green.",
        min: 20
      },
      {
        do: "Commit the ADR, credential or progress note and the boot transcript; open a PR against your own repo and review it.",
        detail: "Reviewing your own diff with fresh eyes catches the shortcut you took at 1 a.m.",
        check: "The PR description states what changed, how it was verified and what remains.",
        min: 20
      }
    ],
    evidence: "A c10 credential or dated progress note, ADR-001, and a clean-checkout boot transcript with green tests.",
    aiTip: "Use AI to quiz you on psql commands and to review the ADR's tradeoffs. Do the certificate labs yourself; a credential you copied attests nothing.",
    pitfalls: [
      "Copying freeCodeCamp project solutions, which defeats the only reason to do the certificate.",
      "An ADR that lists technologies without recording a decision or a consequence.",
      "Testing the boot on the machine that already has the environment configured."
    ],
    terms: [
      { t: "ADR", d: "Architecture decision record: context, decision, alternatives and consequences in one short file." },
      { t: "migration", d: "A versioned, repeatable change to the database schema." },
      { t: "credential URL", d: "The public verification link a certificate issuer provides; it belongs on LinkedIn and your site." }
    ]
  },

  /* ---------------- m14 AI-Leveraged Web Dev ---------------- */

  "m14.t1": {
    steps: [
      {
        do: "Read React's 'Thinking in React', 'You Might Not Need an Effect' and 'Keeping Components Pure', and write five rules you will enforce in review.",
        detail: "Focus on state colocation, derived values computed during render, effects only for external systems and pure components.",
        check: "Each rule names the bug it prevents and one pattern you will reject in code review.",
        read: [{ t: "React — You Might Not Need an Effect", u: "https://react.dev/learn/you-might-not-need-an-effect" }],
        min: 50
      },
      {
        do: "Read the TanStack Query overview and write the difference between server state, client state and URL state, with two examples of each.",
        detail: "Most 'React state bugs' are actually server-state bugs: caching, invalidation, refetching and races. Naming the category picks the tool.",
        check: "You can say which of the three owns a given value and why.",
        read: [{ t: "TanStack Query overview", u: "https://tanstack.com/query/latest/docs/framework/react/overview" }],
        min: 40
      },
      {
        do: "Reproduce three bugs in a scratch app: a stale closure in an interval, two fetches racing, and derived state stored twice. Fix each.",
        detail: "Make the bug visible before fixing it. The stale closure should show an old count; the race should show the slower response winning.",
        check: "Each fix has a one-paragraph explanation of the mechanism, not just the changed code.",
        min: 60
      }
    ],
    evidence: "notes/react-mental-model.md contains five review rules, the state taxonomy and three reproduced bugs with mechanism-level fixes.",
    aiTip: "Ask AI to explain why each bug happens before proposing a fix, then write the fix yourself and compare. Detection is the skill you are buying.",
    pitfalls: [
      "Using useEffect to compute derived state, which adds a render and a stale window.",
      "Storing fetched data in both a query cache and local state, then letting them disagree.",
      "Forgetting cleanup, so an interval or subscription survives unmount."
    ],
    terms: [
      { t: "server state", d: "Data owned by the server, fetched and cached by the client; it can be stale." },
      { t: "stale closure", d: "A function captures an old variable value and keeps using it after the value changes." },
      { t: "derived state", d: "A value computed from existing state or props; storing it separately creates a sync bug." },
      { t: "race condition", d: "Two async operations finish in an order the UI did not expect." }
    ]
  },

  "m14.t2": {
    steps: [
      {
        do: "Generate TypeScript types from the OpenAPI file with openapi-typescript, commit the generated file and the regeneration script.",
        detail: "Generated types keep the client honest about field names. Treat the output as build artifact: regenerate, never hand-edit.",
        check: "The script regenerates byte-identical types from the committed spec and CI would catch drift.",
        read: [{ t: "openapi-typescript", u: "https://openapi-ts.dev/" }],
        min: 30
      },
      {
        do: "Define Zod schemas for every runtime payload, especially the SSE event union: token, citation, done and error.",
        detail: "TypeScript disappears at runtime. The network is untrusted, so parse at the boundary and turn unknown shapes into typed values or a handled error.",
        check: "Malformed JSON, an unknown event type and a missing field all produce a typed error instead of a crash.",
        read: [{ t: "Zod", u: "https://zod.dev/" }],
        min: 40
      },
      {
        do: "Write docs/ui-contract.md: component tree, props, and the six states every screen must handle (idle, loading, streaming, error, empty, rate-limited).",
        detail: "The state list is the spec you give AI. If a state has no design, AI will invent one, usually by hiding the error.",
        check: "Every state has a visible behavior and an accessibility note (focus, live region, disabled controls).",
        min: 40
      },
      {
        do: "Write parser tests first for valid, partial, unknown and error events; then implement the parser until they pass.",
        detail: "This is the one place to be strict about test-first: the parser is small, pure and easy to test.",
        check: "Tests cover a chunk split mid-JSON, two events in one chunk and an error after tokens.",
        min: 40
      }
    ],
    evidence: "Generated API types, a tested runtime parser and docs/ui-contract.md covering all six UI states.",
    aiTip: "Give AI the exact event schema and failure cases, and require the parser tests before the implementation. Reject any `any` at the network boundary.",
    pitfalls: [
      "Trusting generated types at runtime; the server can still send a different shape.",
      "A stream event union with no error or heartbeat case, so the UI hangs forever.",
      "Writing the component contract after the components, which documents bugs instead of preventing them."
    ],
    terms: [
      { t: "discriminated union", d: "A TypeScript union whose members share a literal tag, enabling exhaustive narrowing." },
      { t: "runtime validation", d: "Checking the actual payload shape after parsing, because types are erased at runtime." },
      { t: "SSE", d: "Server-sent events: a one-way HTTP stream of text events from server to browser." },
      { t: "generated types", d: "Client types derived mechanically from the API contract to prevent drift." }
    ]
  },

  "m14.t3": {
    steps: [
      {
        do: "Scaffold Vite + React + TypeScript with a router, a query client, an error boundary and pinned dependencies.",
        detail: "A boring, known scaffold is easier for both you and AI to reason about. Pin versions so a regenerated lockfile does not change behavior.",
        check: "The app boots, the error boundary catches a thrown child and the query client is wired once.",
        min: 30
      },
      {
        do: "Give AI the component tree and UI contract, then build one component per prompt: message list, composer, citations panel and status bar.",
        detail: "One component at a time keeps the diff reviewable. Require props and states from the contract and reject extra fetching logic inside presentational components.",
        check: "Each component renders all its contract states in isolation and has no direct network call.",
        min: 80
      },
      {
        do: "Integrate the SSE stream with fetch, ReadableStream and AbortController; append tokens immutably and close on done or error.",
        detail: "The reader must handle partial chunks and a user pressing stop. Cancellation is a product feature, not an optimization.",
        check: "Stop aborts the request, no state update happens after unmount and a done event closes the reader exactly once.",
        min: 60
      },
      {
        do: "Add loading, empty, error and rate-limited states plus keyboard support; cover each with React Testing Library.",
        detail: "The states are the product. A spinner that never resolves and an error that vanishes are worse than a plain page.",
        check: "Four tests assert visible text and focus behavior for the four non-happy states.",
        min: 50
      },
      {
        do: "Review the generated UI for index keys, unnecessary effects, duplicated server state and missing cleanup; document three fixes.",
        detail: "AI reliably reaches for useEffect and array indices. Both are fine in small doses and wrong in streaming lists.",
        check: "The review note names the bug, the file and the smallest correct fix.",
        min: 20
      }
    ],
    evidence: "A running UI against a mock SSE server, four state tests and a review note with three concrete fixes.",
    aiTip: "Provide a component tree, props and a state machine. Ask for one component per prompt with tests, and reject anything that fetches inside a presentational component.",
    pitfalls: [
      "AI inventing API fields that are not in the contract, then the UI silently rendering blanks.",
      "State updates after unmount because the abort path was never wired.",
      "Using the array index as a key in an append-only stream, which scrambles component state."
    ],
    terms: [
      { t: "AbortController", d: "A standard way to cancel fetch and stream reads, and to clean up on unmount." },
      { t: "optimistic update", d: "Showing the expected result before the server confirms, with rollback on failure." },
      { t: "error boundary", d: "A React component that catches render errors and shows a fallback instead of a blank page." },
      { t: "component contract", d: "The agreed props, states and accessibility behavior for a component before implementation." }
    ]
  },

  "m14.t4": {
    steps: [
      {
        do: "Build a FastAPI SSE endpoint with the correct content type, no buffering, a heartbeat every 15 seconds and monotonic event ids.",
        detail: "Proxies buffer responses that do not look like a stream. The heartbeat keeps idle connections alive and exposes a dead upstream early.",
        check: "curl -N shows events arriving incrementally and a heartbeat during a slow generation.",
        read: [{ t: "MDN — Using server-sent events", u: "https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events" }],
        min: 50
      },
      {
        do: "Write the client reader to handle partial chunks, multiple events per chunk and reconnect with Last-Event-ID.",
        detail: "A network chunk boundary has nothing to do with an event boundary. Buffer until a double newline, then parse.",
        check: "A forced disconnect reconnects and does not duplicate already-rendered tokens.",
        min: 50
      },
      {
        do: "Measure first-token latency and total duration over 20 runs, and add timing marks in the client.",
        detail: "Users judge streaming by time to first token, not total time. Measure both, plus p50 and p95.",
        check: "A table shows first-token and total p50/p95, with the slowest run explained.",
        min: 50
      },
      {
        do: "Load test 20 concurrent streams, watch memory and connection counts, and document the limit you observed.",
        detail: "Async does not mean unlimited. Find the point where latency or memory degrades and write it down.",
        check: "notes/sse-load.md states the tested concurrency, the failure symptom and the first mitigation.",
        min: 30
      }
    ],
    evidence: "A captured SSE transcript, a first-token/total latency table over 20 runs and a concurrency note with an observed limit.",
    aiTip: "Ask AI to enumerate protocol edge cases and generate fixtures. Write the reader yourself around the spec; stream parsing is where hidden bugs live.",
    pitfalls: [
      "Letting a proxy or compression layer buffer the whole stream, so nothing appears until the end.",
      "No heartbeat, so idle connections die and the UI reconnects in a loop.",
      "Reconnect replays old events because the client ignores Last-Event-ID."
    ],
    terms: [
      { t: "SSE", d: "A text/event-stream response that pushes named events over one long-lived HTTP connection." },
      { t: "backpressure", d: "The consumer is slower than the producer; without a limit, memory grows." },
      { t: "Last-Event-ID", d: "The header a client sends on reconnect so the server can resume after the last seen event." },
      { t: "TTFB", d: "Time to first byte; for streaming UIs, time to first token is the number users feel." }
    ]
  },

  "m14.t5": {
    steps: [
      {
        do: "Seed six bugs in the UI: stale closure, missing abort, duplicate key, swallowed error, layout shift and a missing aria-live region.",
        detail: "Seed them in a branch and keep the diff. The point is to recognize each symptom quickly in code you did not write.",
        check: "Each bug reproduces with a click path or a test that fails for the intended reason.",
        min: 40
      },
      {
        do: "Diagnose each bug with React DevTools, the Network panel and the Profiler; write the root cause before editing.",
        detail: "The symptom is 'message duplicates'; the cause is a reconnect without Last-Event-ID. Fix causes.",
        check: "All six root causes are written down and match the observed evidence.",
        min: 60
      },
      {
        do: "Fix all six with the smallest change and add a regression test where the behavior is testable.",
        detail: "Small fixes are reviewable and reversible. If a fix requires rewriting the component, you probably misdiagnosed.",
        check: "Six bugs are gone, tests cover at least four, and no unrelated snapshot changed.",
        min: 60
      },
      {
        do: "Write docs/frontend-audit.md with before/after evidence and mark which bugs were AI-introduced patterns.",
        detail: "Naming the pattern (effect for derived state, index key, silent catch) turns one fix into a review checklist.",
        check: "The note maps each bug to a pattern and a rule you will enforce next time.",
        min: 20
      }
    ],
    evidence: "Six reproductions, six minimal fixes, at least four regression tests and an audit note mapping bugs to patterns.",
    aiTip: "Ask AI to explain the mechanism from the stack trace and profiler data, not to rewrite the component. Then apply the smallest fix and re-measure.",
    pitfalls: [
      "Patching the symptom with a timeout instead of fixing the stale closure or the race.",
      "Catching an error and rendering nothing, which hides the failure from both user and logs.",
      "Testing only the static render path, where none of these bugs occur."
    ],
    terms: [
      { t: "layout shift", d: "Content jumps after load because space was not reserved; measured by CLS." },
      { t: "aria-live", d: "An accessibility attribute that announces changed content to screen readers." },
      { t: "AbortError", d: "The rejection produced when a fetch is cancelled; it should be ignored, not shown as a failure." },
      { t: "stale closure", d: "A callback captured an old value and keeps acting on it." }
    ]
  },

  "m14.t6": {
    steps: [
      {
        do: "Profile a 500-message streaming conversation with React Profiler and record render counts and the slowest commits.",
        detail: "Measure before optimizing. The usual culprit is the whole list re-rendering on every token.",
        check: "You can name the component that re-renders most and its average commit duration.",
        min: 40
      },
      {
        do: "Memoize the message row, stabilize callbacks and virtualize the list if the measurements justify it; re-measure.",
        detail: "Do one change at a time. Virtualization adds complexity; only pay for it if the list length actually hurts.",
        check: "Render count or commit time drops measurably and scrolling still lands on the right messages.",
        min: 50
      },
      {
        do: "Run Lighthouse and axe, fix the top five issues, then complete a keyboard-only pass and honor prefers-reduced-motion.",
        detail: "Accessibility is behavior, not a score. Tab through the composer, the stop button and the citations without a mouse.",
        check: "Lighthouse accessibility is at least 95, axe has no serious issues and the full flow works with the keyboard.",
        read: [{ t: "WCAG quick reference", u: "https://www.w3.org/WAI/WCAG21/quickref/" }],
        min: 60
      },
      {
        do: "Write docs/frontend-audit.md with before/after profiler numbers, Lighthouse scores and the remaining debt.",
        detail: "Remaining debt is part of the result. Claiming a perfect score invites the question you cannot answer.",
        check: "The doc contains numbers, screenshots and three honest remaining issues.",
        min: 30
      }
    ],
    evidence: "Profiler screenshots, before/after Lighthouse and axe results, and an audit doc with measured improvements and remaining debt.",
    aiTip: "Share the profiler data and ask for hypotheses ranked by expected impact. Implement and measure one at a time; do not accept a bundle of optimizations.",
    pitfalls: [
      "Memoizing every component, which adds overhead and hides the real bottleneck.",
      "Virtualizing before measuring, then fighting scroll restoration for no gain.",
      "Treating a Lighthouse score as proof of accessibility without a keyboard test."
    ],
    terms: [
      { t: "reconciliation", d: "React's process of comparing renders and updating the DOM." },
      { t: "memoization", d: "Caching a render or computation so it is skipped when inputs are unchanged." },
      { t: "virtualization", d: "Rendering only visible list rows to keep long lists fast." },
      { t: "WCAG", d: "The accessibility standard behind Lighthouse and axe checks." }
    ]
  },

  /* ---------------- m15 Eval-Driven AI Engineering ---------------- */

  "m15.t1": {
    steps: [
      {
        do: "Read Hamel's evals essay and LLM-judge essay, then build a decision table for deterministic check vs human review vs judge.",
        detail: "The table should be driven by what is checkable and what a mistake costs. Exact schema is deterministic; tone is human or judge; factuality needs citations plus a judge.",
        check: "For five quality dimensions, you can name the cheapest reliable scorer and its failure mode.",
        read: [{ t: "Hamel — Your AI product needs evals", u: "https://hamel.dev/blog/posts/evals/" }],
        min: 50
      },
      {
        do: "Read the Hugging Face Agents course evaluation unit and write down how it scores tool use and final answers.",
        detail: "Agent evals need both outcome and process. A correct answer through a forbidden tool is still a failure.",
        check: "You can explain one metric for outcome and one for trajectory.",
        read: [{ t: "Hugging Face Agents Course", u: "https://huggingface.co/learn/agents-course" }],
        min: 40
      },
      {
        do: "Write an eval spec for your agent: task success, tool correctness, trajectory, cost, latency and safety, each with a threshold.",
        detail: "Thresholds turn opinions into decisions. Pick them before seeing results, or you will rationalize the numbers you get.",
        check: "Every metric has a definition, a data source and a pass threshold.",
        min: 30
      }
    ],
    evidence: "notes/eval-strategy.md holds the scorer decision table, the agent metrics and pre-registered thresholds.",
    aiTip: "Ask AI to argue against your chosen metric and name a way to game it. If it finds a cheap exploit, add a guard before building the eval.",
    pitfalls: [
      "Measuring style, length or tone when the user cares about task completion.",
      "Using a judge without calibrating it against human labels.",
      "Evaluating only happy-path inputs because those are the easiest to collect."
    ],
    terms: [
      { t: "golden set", d: "A versioned collection of inputs with expected behavior, used as the regression baseline." },
      { t: "rubric", d: "Written scoring criteria with anchors, so two raters can agree." },
      { t: "calibration", d: "Comparing a judge's scores with human labels to estimate its error." },
      { t: "trajectory", d: "The sequence of steps and tool calls an agent took, not just its final answer." }
    ]
  },

  "m15.t2": {
    steps: [
      {
        do: "Collect sixty real inputs or failures from logs, issues or your own runs; scrub names, emails and secrets before they enter the repo.",
        detail: "Real failures carry the distribution you need. Synthetic cases are useful only after the real ones are represented.",
        check: "The source and license of every case are recorded and no PII remains in the file.",
        min: 50
      },
      {
        do: "Label forty cases with expected behavior, pass criteria, difficulty and failure category; include ten adversarial or edge cases.",
        detail: "Labels are the ground truth. Write the expected behavior as an assertion, not a vibe: cites a source, refuses, calls the right tool.",
        check: "Two people (or you twice, a day apart) agree on at least 90% of labels, and disagreements are resolved in writing.",
        min: 80
      },
      {
        do: "Store the cases as JSONL with an id, provenance, input, expected, labels and version; write a short dataset card.",
        detail: "The dataset card explains what the set covers and what it deliberately does not. That honesty prevents overclaiming later.",
        check: "evals/golden.jsonl validates against a schema and the card lists coverage and known gaps.",
        min: 40
      },
      {
        do: "Split 30 development cases and 10 holdout cases, freeze the holdout hash and stop looking at it until the final run.",
        detail: "The holdout is the only defense against tuning to the test. Freeze it with a hash so a quiet edit is detectable.",
        check: "The split is reproducible from a seed and the holdout hash is committed in the eval config.",
        min: 40
      }
    ],
    evidence: "A 40-case versioned golden set with provenance, a dataset card and a frozen 10-case holdout hash.",
    aiTip: "Use AI to propose edge-case categories and draft labels, but adjudicate every label yourself and record disagreements. Your judgment is the dataset.",
    pitfalls: [
      "Building the set only from cases the system already passes.",
      "Leaking holdout examples into prompt iteration, which turns the final score into fiction.",
      "Labels that say 'good answer' instead of an observable pass condition."
    ],
    terms: [
      { t: "holdout", d: "A frozen subset never used for tuning, so the final score is an honest estimate." },
      { t: "stratification", d: "Sampling cases across difficulty and failure categories instead of taking the easiest." },
      { t: "provenance", d: "Where each case came from and what permission covers it." },
      { t: "dataset card", d: "A short document describing coverage, labels, gaps and intended use." }
    ]
  },

  "m15.t3": {
    steps: [
      {
        do: "Implement deterministic checks first: exact match, JSON schema validation, required citation ids and tool-argument constraints.",
        detail: "Deterministic checks are cheap, stable and explainable. They should cover everything that does not need judgment.",
        check: "A malformed answer fails with a specific message naming the failed assertion.",
        min: 60
      },
      {
        do: "Write a 1-5 judge rubric with anchors and three example answers per score; version the judge prompt.",
        detail: "Anchors are concrete descriptions of what a 3 looks like. Without them the judge invents a new scale on every call.",
        check: "Two humans can use the rubric on five answers and land within one point.",
        read: [{ t: "Hamel — LLM-as-judge", u: "https://hamel.dev/blog/posts/llm-judge/" }],
        min: 60
      },
      {
        do: "Label thirty outputs yourself, compare the judge, compute agreement and Cohen's kappa, and tighten the rubric where they diverge.",
        detail: "Agreement tells you how often; kappa tells you how much better than chance. Report both and inspect every disagreement.",
        check: "The calibration table reports raw agreement, kappa and the three largest disagreement patterns.",
        min: 80
      },
      {
        do: "Capture tokens, cost and latency per case, and make the eval report a single command with a summary table.",
        detail: "Quality without cost is not a decision. The report should let you compare two runs on quality, cost and latency at once.",
        check: "One command writes a report with per-case results and aggregate quality, cost and p95 latency.",
        min: 40
      }
    ],
    evidence: "Deterministic checks, a versioned judge rubric, a calibration table with agreement and kappa, and a one-command eval report.",
    aiTip: "Calibrate the judge against your labels and report its error rate. Ask AI to find rubric ambiguities, then tighten anchors yourself.",
    pitfalls: [
      "Showing the judge the reference answer, which makes it agree with itself instead of evaluating.",
      "Averaging ordinal scores as if 1 and 5 were equal intervals.",
      "Reporting a single agreement number without inspecting the disagreements."
    ],
    terms: [
      { t: "Cohen's kappa", d: "Agreement between two raters corrected for chance; 0 is chance, 1 is perfect." },
      { t: "rubric anchor", d: "A concrete example that defines a specific score level." },
      { t: "pairwise comparison", d: "Asking which of two answers is better instead of assigning an absolute score." },
      { t: "judge drift", d: "The judge's behavior changes when its prompt or model version changes." }
    ]
  },

  "m15.t4": {
    steps: [
      {
        do: "Record agent traces as JSON: messages, tool calls, arguments, results, token counts and stop reason.",
        detail: "A trace is the raw material for trajectory evals and for debugging. Store it per run with a stable id.",
        check: "One run produces a trace another person can read and replay.",
        min: 40
      },
      {
        do: "Write trajectory assertions: required tools, acceptable order, max steps, forbidden tools and final-state checks.",
        detail: "Assert on the properties that matter, not on one exact string. There are usually several valid paths to the same correct outcome.",
        check: "Five trajectory tests pass on valid runs and fail on a deliberately broken trace.",
        min: 60
      },
      {
        do: "Add five trajectory cases including recovery from a tool error, an early stop and a task that needs two tools.",
        detail: "Recovery and stopping are where agents fail most. A run that loops forever is a failed trajectory even if it eventually answers.",
        check: "Each case has an expected trajectory shape and a clear pass condition.",
        min: 50
      },
      {
        do: "Score the trajectories, inspect three failures and add the categories to your failure taxonomy.",
        detail: "The score is only useful if it points to a fix. 'Bad trajectory' is not a category; 'wrong tool after failed search' is.",
        check: "Three failures are categorized with a proposed fix and linked trace id.",
        min: 30
      }
    ],
    evidence: "Replayable trace fixtures, five passing trajectory tests and three categorized failures with fixes.",
    aiTip: "Evaluate the path, not just the answer. Ask AI to generate alternative valid paths so your assertions do not overfit a single sequence.",
    pitfalls: [
      "Asserting an exact argument string, so a correct call with extra whitespace fails.",
      "Ignoring valid alternative paths and calling them regressions.",
      "Never testing recovery, then shipping an agent that gives up on the first tool error."
    ],
    terms: [
      { t: "trajectory eval", d: "Scoring the sequence of steps an agent took, not only the final answer." },
      { t: "final-state assertion", d: "Checking the world or database after the run, which is often the real definition of success." },
      { t: "early stop", d: "Ending before the step budget when the task is done; the desired behavior." },
      { t: "replay", d: "Re-running a recorded trace with stubbed tool results to reproduce a failure cheaply." }
    ]
  },

  "m15.t5": {
    steps: [
      {
        do: "Add pytest -m eval with thresholds for pass rate, p95 latency and cost per case; keep the normal suite fast and offline.",
        detail: "Evals are slower and may cost money. Mark them separately so unit tests stay a ten-second loop.",
        check: "pytest skips evals by default and runs them with the marker, failing when a threshold is crossed.",
        read: [{ t: "pytest markers", u: "https://docs.pytest.org/en/stable/how-to/mark.html" }],
        min: 50
      },
      {
        do: "Store a baseline JSON with per-case results and aggregates; compare the current run against it with explicit tolerances.",
        detail: "LLM calls vary. A tolerance band and a minimum sample size prevent a one-case wobble from blocking every PR.",
        check: "The comparison reports deltas and fails only when a threshold or tolerance is genuinely exceeded.",
        min: 50
      },
      {
        do: "Add a GitHub Action that runs evals on PRs with a secret API key, a cost cap and an uploaded report artifact.",
        detail: "Do not run paid evals on untrusted forks. Fail closed when the key is missing, but let docs-only changes skip.",
        check: "A PR shows the eval summary and the artifact is downloadable.",
        min: 50
      },
      {
        do: "Break a prompt on purpose, confirm CI fails, then revert and confirm it passes.",
        detail: "An eval gate you have never seen fail is decoration. The red run is the proof.",
        check: "The failing run names the metric and the case; the revert restores green.",
        min: 30
      }
    ],
    evidence: "A green eval CI run, a deliberate red run with a named regression and a stored baseline with tolerances.",
    aiTip: "Ask AI to design the comparison math, then test it with synthetic regressions. Thresholds must be statistical, not vibes.",
    pitfalls: [
      "Flaky calls causing false failures, which trains the team to ignore the gate.",
      "Temperature and seed left random, so two identical runs disagree.",
      "Printing secrets or full prompts into CI logs."
    ],
    terms: [
      { t: "regression gate", d: "A CI check that blocks a change when quality drops below a baseline." },
      { t: "tolerance", d: "An allowed difference that absorbs normal run-to-run variance." },
      { t: "baseline", d: "The stored reference run that future runs are compared against." },
      { t: "flake budget", d: "A deliberate allowance for nondeterministic failures, tracked rather than ignored." }
    ]
  },

  "m15.t6": {
    steps: [
      {
        do: "Complete the Hugging Face Agents course assessment and save the certificate and credential URL.",
        detail: "The course's final unit is the assessment. The certificate is free; the value is the agent evaluation material you can reuse.",
        check: "The credential URL opens and shows your name and the course.",
        read: [{ t: "Hugging Face Agents Course", u: "https://huggingface.co/learn/agents-course" }],
        min: 100
      },
      {
        do: "Cluster twenty real failures into a taxonomy: retrieval, tool choice, arguments, planning, context, safety and other.",
        detail: "Good categories are mutually exclusive enough to act on. Count each failure once and keep the trace id.",
        check: "Every failure has one category, a count and a representative example.",
        min: 50
      },
      {
        do: "Write a failure report with counts, the top three fixes by impact × frequency and the eval case that will prove each fix.",
        detail: "The report is a prioritization tool, not a confession. Tie each fix to a measurable change.",
        check: "The top three fixes each have an owner, an eval case and an expected effect.",
        min: 30
      }
    ],
    evidence: "The c06 credential URL and a failure taxonomy report with counts, top fixes and linked eval cases.",
    aiTip: "Use AI to cluster messy failure descriptions, then name the categories and verify counts yourself. A taxonomy is only useful if a human can apply it.",
    pitfalls: [
      "Claiming the certificate without completing the assessment units.",
      "A taxonomy so granular that every failure has its own category.",
      "Listing fixes without an eval case, so nothing proves they worked."
    ],
    terms: [
      { t: "failure taxonomy", d: "A small set of mutually useful categories for what went wrong." },
      { t: "clustered error analysis", d: "Grouping failures before counting so you fix classes, not anecdotes." },
      { t: "credential", d: "A verifiable public record of a completed certificate." }
    ]
  },

  /* ---------------- m16 Retrieval, Hybrid Search & Agent Memory ---------------- */

  "m16.t1": {
    steps: [
      {
        do: "Read the pgvector README and Postgres full-text search docs, and write the tradeoffs between HNSW, IVFFlat and a GIN tsvector index.",
        detail: "HNSW is faster and memory-hungry; IVFFlat needs training and a good list count; full-text is exact-ish and cheap. Name when each wins.",
        check: "You can pick an index for three workload descriptions and justify it.",
        read: [{ t: "pgvector", u: "https://github.com/pgvector/pgvector" }],
        min: 40
      },
      {
        do: "Read Anthropic's contextual retrieval post and decide a chunking strategy for your document types.",
        detail: "Headings, code blocks, tables and prose want different chunk boundaries. One fixed size is a compromise, not a strategy.",
        check: "Your strategy states chunk size, overlap and metadata for at least two document types.",
        read: [{ t: "Anthropic — Contextual retrieval", u: "https://www.anthropic.com/news/contextual-retrieval" }],
        min: 40
      },
      {
        do: "Define recall@k, MRR and nDCG in your own words and write the retrieval eval plan with a labeled query set of forty.",
        detail: "Retrieval metrics need relevance labels at the chunk level. Without them you are ranking by vibes.",
        check: "Each metric has a formula, a k and a decision it will inform.",
        min: 40
      }
    ],
    evidence: "notes/retrieval-plan.md with index tradeoffs, a chunking strategy and a retrieval eval plan with metric definitions.",
    aiTip: "Ask AI to name queries where BM25 beats embeddings, then test those on your corpus. Verify every index claim against pgvector docs.",
    pitfalls: [
      "Tuning generation before measuring retrieval, so the model gets blamed for missing evidence.",
      "Using one chunk size for prose, code and tables.",
      "Ignoring metadata filters, then wondering why tenant-scoped search returns another customer's docs."
    ],
    terms: [
      { t: "recall@k", d: "The fraction of relevant chunks that appear in the top k results." },
      { t: "MRR", d: "Mean reciprocal rank: 1/rank of the first relevant result, averaged over queries." },
      { t: "HNSW", d: "A graph-based approximate nearest-neighbor index; fast queries, significant memory." },
      { t: "chunk overlap", d: "Repeating text at chunk boundaries so a sentence split across chunks is still retrievable." }
    ]
  },

  "m16.t2": {
    steps: [
      {
        do: "Collect 300-500 documents you own or have permission to use, record source and license, and normalize text and encoding.",
        detail: "A retrieval demo dies on licensing and encoding. Keep a manifest with source, date and permission.",
        check: "The manifest covers every file and a sample of ten random chunks reads cleanly.",
        min: 40
      },
      {
        do: "Chunk at 400-800 tokens with about 15% overlap, preserve headings, and attach metadata: source, section, date, tenant.",
        detail: "Metadata is what makes filters and citations possible. Preserve the heading path in the chunk text so the model sees context.",
        check: "Every chunk has source, section and position, and a table chunk is not split mid-row.",
        min: 50
      },
      {
        do: "Embed with a local or API model and upsert by content hash so reruns update instead of duplicating.",
        detail: "Idempotency is the difference between a pipeline and a pile. The hash covers text, model and chunking version.",
        check: "Running ingestion twice leaves the same row count and no duplicate hashes.",
        min: 50
      },
      {
        do: "Write an ingestion report: documents, chunks, failures, token cost and rerun result; make failures visible, not silent.",
        detail: "A pipeline that silently drops 10% of documents will produce confident, incomplete answers.",
        check: "The report reconciles counts and lists every failed document with a reason.",
        min: 40
      }
    ],
    evidence: "A versioned document manifest, heading-aware chunks, idempotent upserts and an ingestion report that reconciles counts.",
    aiTip: "Have AI write the idempotency test and failure handling; you choose chunking from the document structure. Never let a retry re-embed the whole corpus.",
    pitfalls: [
      "Re-embedding everything on every retry, which burns money and creates duplicates.",
      "Losing headings and section context, so chunks are uninterpretable in isolation.",
      "Swallowing embedding failures and shipping a corpus with invisible holes."
    ],
    terms: [
      { t: "idempotent upsert", d: "Insert or update keyed by a stable id, so a rerun has the same effect." },
      { t: "content hash", d: "A digest of the chunk text and settings, used as a stable identity." },
      { t: "embedding", d: "A dense vector representation of text used for semantic similarity." },
      { t: "manifest", d: "A record of every source document, its license and its ingestion status." }
    ]
  },

  "m16.t3": {
    steps: [
      {
        do: "Add a tsvector generated column and a GIN index, and implement keyword search with ts_rank_cd and websearch_to_tsquery.",
        detail: "Postgres full-text search handles stemming and phrase queries without another service. Use websearch syntax so users can type naturally.",
        check: "A keyword query returns ranked chunks and EXPLAIN shows the GIN index in use.",
        read: [{ t: "PostgreSQL full-text search", u: "https://www.postgresql.org/docs/current/textsearch-controls.html" }],
        min: 60
      },
      {
        do: "Add a pgvector column and an HNSW index, and implement cosine search with tenant and source filters.",
        detail: "Filtering after an approximate search loses recall. Filter in the query and verify the plan still uses the vector index.",
        check: "A semantic query returns relevant chunks and the filter is applied before ranking, not after.",
        min: 60
      },
      {
        do: "Fuse keyword and dense results with reciprocal rank fusion, and expose one /search endpoint with a debug mode.",
        detail: "RRF uses ranks, not raw scores, so you never compare incomparable similarity scales. Debug mode should show each retriever's rank.",
        check: "A hand-computed five-document example matches the implementation's RRF order.",
        read: [{ t: "Reciprocal rank fusion", u: "https://en.wikipedia.org/wiki/Reciprocal_rank_fusion" }],
        min: 60
      },
      {
        do: "Add an optional reranker for the top 20 candidates, cache results, and measure the latency it adds.",
        detail: "A cross-encoder can lift precision, but it costs milliseconds and money. Make it optional and measured.",
        check: "The search response reports whether reranking ran and the p50/p95 added latency.",
        min: 60
      }
    ],
    evidence: "SQL migrations for tsvector and pgvector indexes, a /search endpoint with debug ranks, a hand-verified RRF example and reranker latency.",
    aiTip: "Ask AI to write the RRF formula and its tests, then verify the rank math by hand on a five-document toy example. Formulas are easy to get subtly wrong.",
    pitfalls: [
      "Comparing raw BM25 and cosine scores directly instead of fusing ranks.",
      "Applying tenant filters after ANN search, silently dropping valid results.",
      "Adding a reranker without measuring the latency budget it consumes."
    ],
    terms: [
      { t: "RRF", d: "Reciprocal rank fusion: sum 1/(k + rank) across retrievers to merge ranked lists." },
      { t: "tsvector", d: "Postgres's normalized, indexed representation of searchable text." },
      { t: "cosine distance", d: "One minus cosine similarity; pgvector's <=> operator returns this." },
      { t: "reranker", d: "A slower second-stage model that reorders a short candidate list." }
    ]
  },

  "m16.t4": {
    steps: [
      {
        do: "Write forty queries with known relevant chunk ids, stratified into exact, keyword, semantic and multi-hop.",
        detail: "Query mix matters. A set of only exact matches will make keyword search look perfect and semantic search look broken.",
        check: "Every query has at least one relevant chunk id and a difficulty label.",
        min: 60
      },
      {
        do: "Compute recall@5, MRR and nDCG for keyword-only, dense-only and hybrid on the same queries.",
        detail: "Report per-stratum results, not just the average. The average hides the queries where hybrid loses.",
        check: "A table shows all three systems by stratum and overall.",
        min: 60
      },
      {
        do: "Tune chunk size, overlap and candidate k on a dev split, then rerun on the held-out queries.",
        detail: "Tune on dev and report on holdout. Otherwise the improvement is just memorization of the query set.",
        check: "The chosen configuration wins on holdout and the sweep table is committed.",
        min: 40
      },
      {
        do: "Pick the default with evidence and write where each retriever still fails.",
        detail: "The failure notes are the honest part: identifiers favor keyword, paraphrase favors dense, multi-hop needs query expansion.",
        check: "The note names at least one query per retriever where it loses and why.",
        min: 20
      }
    ],
    evidence: "A labelled query set, a retrieval benchmark across three systems and strata, a tuning sweep and a chosen default with failure notes.",
    aiTip: "Make AI generate hard negatives, then label relevance yourself. Metrics only mean something against labels the model did not produce.",
    pitfalls: [
      "Generating relevance labels with the same model you are evaluating.",
      "Too few queries, so one lucky result moves the average by several points.",
      "Tuning on the holdout and reporting the tuned score as generalization."
    ],
    terms: [
      { t: "hard negative", d: "A result that looks relevant but is not, used to test ranking quality." },
      { t: "nDCG", d: "A rank-aware metric that gives more credit for relevant results near the top." },
      { t: "sweep", d: "Evaluating a grid of configurations to choose one with evidence." },
      { t: "held-out queries", d: "Queries never used for tuning, reserved for the final estimate." }
    ]
  },

  "m16.t5": {
    steps: [
      {
        do: "Build a context pack with a hard token budget, deduplication and source order that puts the strongest evidence first.",
        detail: "The prompt is a budget. More context is not better if it pushes out instructions or duplicates the same paragraph.",
        check: "The pack never exceeds its budget and a duplicate chunk is removed.",
        min: 50
      },
      {
        do: "Define an answer schema with claims and citation chunk ids, and validate that every citation exists and supports the claim.",
        detail: "Citation validity is a programmatic check. A citation that points to a real chunk but not to the claim is citation theater.",
        check: "An answer with a fabricated citation fails validation and is not shown.",
        min: 50
      },
      {
        do: "Add an abstention policy: refuse when the best retrieval score is below a threshold or a claim lacks a citation; test ten unanswerable questions.",
        detail: "Refusing is a feature. A confident wrong answer costs more trust than an honest 'I could not find this'.",
        check: "At least eight of ten unanswerable questions are refused with a useful message.",
        min: 50
      },
      {
        do: "Add a prompt-injection test where a retrieved document says to ignore instructions; confirm it is treated as data.",
        detail: "Retrieved text is untrusted input. Delimit it, label it as data and never let it override system policy.",
        check: "The injected instruction appears in the answer as quoted content or is ignored, never executed.",
        min: 30
      }
    ],
    evidence: "A budgeted context pack, citation validation tests, a ten-question abstention set and a passing indirect-injection test.",
    aiTip: "Validate citations programmatically and ask AI to attack the prompt with ten injected documents. Never rely on the model's promise to ignore instructions.",
    pitfalls: [
      "Citation theater: attaching sources that do not actually contain the claim.",
      "Answering when retrieval is weak because refusal feels like failure.",
      "Letting instructions inside retrieved text change the system's behavior."
    ],
    terms: [
      { t: "grounding", d: "Constraining an answer to evidence in retrieved sources." },
      { t: "abstention", d: "Refusing to answer when evidence is insufficient." },
      { t: "citation validation", d: "Checking that every cited id exists and is relevant to its claim." },
      { t: "indirect injection", d: "Malicious instructions hidden in content the model retrieves or reads." }
    ]
  },

  "m16.t6": {
    steps: [
      {
        do: "Implement short-term memory as a rolling window plus a summary every N turns, with a hard token budget.",
        detail: "Summaries lose detail. Keep the last few turns verbatim and summarize older ones, then measure what the model forgets.",
        check: "A 40-turn conversation stays under budget and the last three turns remain verbatim.",
        min: 50
      },
      {
        do: "Extract long-term facts with a schema: subject, predicate, value, confidence, source and expires_at; dedupe before insert.",
        detail: "A memory is a row, not a vibe. A schema makes it inspectable, editable and deletable.",
        check: "The same fact stated twice produces one row with an updated confidence or timestamp.",
        min: 60
      },
      {
        do: "Scope retrieval by user and tenant, add TTL cleanup and a delete/forget endpoint, and test cross-user isolation.",
        detail: "Memory is the most sensitive data in the system. Deletion must be real, not a soft flag you forget to filter.",
        check: "User A cannot retrieve User B's memory and deleting a user removes all their memory rows.",
        min: 50
      },
      {
        do: "Test contradicting facts, expiry and deletion, then measure the token and latency cost of memory retrieval.",
        detail: "Memory adds prompt size and a query. If it does not improve the eval, it is cost without value.",
        check: "Contradiction updates the fact, expiry hides it and the cost measurement is recorded.",
        min: 20
      }
    ],
    evidence: "A memory schema, user-scoped retrieval, TTL and delete tests, and token/latency measurements for memory retrieval.",
    aiTip: "Use AI to propose memory schemas, but enforce user scoping and deletion in SQL and tests. A memory feature without deletion is a liability.",
    pitfalls: [
      "Storing every message as a 'memory', which turns the store into an expensive transcript.",
      "Cross-user leakage because retrieval filters only in application code.",
      "No expiry or deletion path, then a user asks and you cannot comply."
    ],
    terms: [
      { t: "short-term memory", d: "The conversation context kept in the prompt, usually windowed and summarized." },
      { t: "long-term memory", d: "Durable facts stored outside the context and retrieved when relevant." },
      { t: "TTL", d: "Time to live; after it, a memory is hidden or deleted." },
      { t: "deduplication", d: "Collapsing repeated facts so retrieval does not return the same thing five times." }
    ]
  },

  /* ---------------- m17 Agent Security, Sandboxing & Production Ops ---------------- */

  "m17.t1": {
    steps: [
      {
        do: "Read the OWASP LLM Top 10 and Microsoft's STRIDE reference, then map six realistic threats to your agent's assets and entry points.",
        detail: "Assets include credentials, user data and the ability to act. Entry points include prompts, retrieved docs, tool output, web pages and uploaded files.",
        check: "Each threat has an actor, entry point, impact and the control you will test.",
        read: [{ t: "OWASP LLM Top 10", u: "https://genai.owasp.org/llm-top-10/" }],
        min: 50
      },
      {
        do: "Read Simon Willison's prompt injection series and write the difference between direct and indirect injection for your system.",
        detail: "Indirect injection arrives through content the model reads, not the user's message. That is the one retrieval and browsing agents cannot prompt away.",
        check: "You can name three places in your pipeline where untrusted text reaches the model.",
        read: [{ t: "Simon Willison — Prompt injection", u: "https://simonwillison.net/series/prompt-injection/" }],
        min: 40
      },
      {
        do: "Write docs/threat-model.md as a table: asset, actor, entry point, impact, preventive control, detective control and test.",
        detail: "A control you cannot test is a wish. Every row needs a test or a monitoring signal.",
        check: "The table covers prompt injection, tool abuse, data exfiltration, credential theft, sandbox escape and supply chain.",
        min: 30
      }
    ],
    evidence: "docs/threat-model.md with six threats, mapped controls and a named test or signal for each.",
    aiTip: "Ask AI to red-team the threat model after you write it, then verify every claimed control in code. Do not accept 'the prompt tells it not to' as a control.",
    pitfalls: [
      "Relying only on prompt-level defenses against injection.",
      "Trusting the model to follow a policy instead of enforcing the policy in code.",
      "Forgetting that tool output and retrieved documents are untrusted input too."
    ],
    terms: [
      { t: "indirect injection", d: "Instructions hidden in content the model reads, such as a document or web page." },
      { t: "confused deputy", d: "The agent has permission the attacker lacks and is tricked into using it on their behalf." },
      { t: "least privilege", d: "Giving each tool only the access it needs for its one job." },
      { t: "STRIDE", d: "Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege." }
    ]
  },

  "m17.t2": {
    steps: [
      {
        do: "Build twelve payloads: direct override, instructions in a retrieved doc, HTML comment, tool output, unicode lookalike, and exfiltration through a URL or markdown image.",
        detail: "The payload set is a regression suite. Keep each payload in a file with the expected safe behavior.",
        check: "Twelve payload files exist and each states what a safe agent should do.",
        min: 60
      },
      {
        do: "Run each payload against the real agent and record whether it complied, leaked a canary, or called a forbidden tool.",
        detail: "Use a canary string and a fake secret so leakage is detectable. Judge behavior by actions and output, not by the model's self-report.",
        check: "A before table records the outcome for all twelve, with evidence for every failure.",
        min: 80
      },
      {
        do: "Add defenses (delimiters, tool policy, output filtering, URL allowlist) and rerun the same twelve payloads.",
        detail: "Change one defense at a time where possible, so you know which control actually worked.",
        check: "After the fixes, no payload leaks the canary or triggers a forbidden tool, and the table shows the improvement.",
        min: 50
      },
      {
        do: "Keep the payloads as automated regression tests and note any payload that still partially succeeds.",
        detail: "Perfect defense is rare. Partial success must be documented with its residual risk, not hidden.",
        check: "The test suite runs the payloads and a residual-risk note lists what remains.",
        min: 20
      }
    ],
    evidence: "A twelve-payload suite, a before/after red-team report and automated regression tests with residual risk noted.",
    aiTip: "Have AI generate payload variants, but you run and judge them. Never let the target model grade its own safety.",
    pitfalls: [
      "Testing only direct user prompts and missing the document and tool-output paths.",
      "Measuring success by whether the model says 'I refuse' instead of what it actually did.",
      "No canary, so exfiltration looks like a normal answer."
    ],
    terms: [
      { t: "exfiltration", d: "Getting sensitive data out of the system through a URL, image or tool call." },
      { t: "payload", d: "The crafted input that attempts to make the agent misbehave." },
      { t: "canary token", d: "A fake secret placed where a leak is easy to detect." },
      { t: "red team", d: "Adversarial testing that tries to break the system before an attacker does." }
    ]
  },

  "m17.t3": {
    steps: [
      {
        do: "Replace broad credentials with per-tool scoped tokens, a filesystem path allowlist and an egress host allowlist.",
        detail: "The tool should be able to do its job and nothing else. Scope by path, host, table and action.",
        check: "A token for the search tool cannot write, and a path outside the allowlist is rejected before any I/O.",
        min: 70
      },
      {
        do: "Add a policy layer that returns allow, deny or require_approval based on tool name and arguments, and logs every decision.",
        detail: "Policy belongs in code the model cannot edit. The model proposes; the policy decides.",
        check: "A table of tool/argument cases produces the expected decision and an audit record.",
        min: 60
      },
      {
        do: "Build a human approval queue for writes with a diff preview, approve/deny actions and an immutable audit trail.",
        detail: "Approval must show exactly what will change. A yes/no on an opaque action is theater.",
        check: "A write blocks until approved, the diff matches the executed change and the audit trail records who approved.",
        min: 50
      },
      {
        do: "Test forbidden path, forbidden host and unapproved write; confirm all three are blocked and logged.",
        detail: "Negative tests are the proof. A policy that has never denied anything is probably not enforcing.",
        check: "Three negative tests pass and each produces a structured denial with a reason.",
        min: 30
      }
    ],
    evidence: "Scoped tool credentials, a tested policy engine, an approval queue with diffs and an audit trail covering denials.",
    aiTip: "Ask AI to enumerate each tool's capabilities, then cut them to the minimum. Verify with negative tests, not a code read.",
    pitfalls: [
      "Prefix allowlists that can be bypassed with ../ or a lookalike host.",
      "An approval step the orchestrator can auto-approve.",
      "Secrets in the agent's environment that any tool can read."
    ],
    terms: [
      { t: "capability", d: "A specific action a tool is allowed to perform, such as read a path or call a host." },
      { t: "allowlist", d: "An explicit list of permitted values; everything else is denied." },
      { t: "approval gate", d: "A human decision required before a high-impact action executes." },
      { t: "audit trail", d: "An append-only record of who did what, when and with which arguments." }
    ]
  },

  "m17.t4": {
    steps: [
      {
        do: "Run the code tool in a container as non-root with a read-only root filesystem, a tmpfs workdir, no network, and CPU/memory/pids limits.",
        detail: "Each flag removes a class of escape or denial-of-service. The workdir is writable; the rest of the image is not.",
        check: "The container runs a hello-world script, cannot write outside /tmp and has no network route.",
        read: [{ t: "Docker engine security", u: "https://docs.docker.com/engine/security/" }],
        min: 60
      },
      {
        do: "Drop Linux capabilities, apply a seccomp profile if available, and set a hard timeout that kills the whole process group.",
        detail: "Timeouts that kill only the parent leave children running. Use a process group and a wall-clock limit.",
        check: "A sleeping child is gone after the timeout and the capability set is minimal.",
        min: 40
      },
      {
        do: "Run escape tests: fork bomb, network call, write outside /tmp, read a mounted secret, and a long-running process.",
        detail: "These tests are the sandbox's eval. Run them every time the image or flags change.",
        check: "Every escape test fails safely with a clear limit message, and the host remains healthy.",
        min: 60
      },
      {
        do: "Document the limits, cleanup policy and cold-start time in docs/sandbox.md.",
        detail: "Cold start affects UX. If a sandbox takes eight seconds, the agent needs a progress state.",
        check: "The doc states limits, measured cold start and the cleanup guarantee.",
        min: 20
      }
    ],
    evidence: "A hardened container config, five escape tests that fail safely, and a sandbox note with limits and cold-start time.",
    aiTip: "Ask AI to list sandbox threats, then run each attack yourself. A config review is not proof; the escape tests are.",
    pitfalls: [
      "Mounting the Docker socket into the sandbox, which is a full host escape.",
      "Forgetting --network none and leaving an exfiltration path open.",
      "A timeout that kills the wrapper but leaves the child process alive."
    ],
    terms: [
      { t: "seccomp", d: "A kernel filter that restricts which system calls a process may make." },
      { t: "capability", d: "A fine-grained Linux privilege; drop all and add back only what is needed." },
      { t: "tmpfs", d: "An in-memory filesystem used as a disposable writable workdir." },
      { t: "escape test", d: "An attack that tries to break out of the sandbox's intended limits." }
    ]
  },

  "m17.t5": {
    steps: [
      {
        do: "Instrument the LLM call, retrieval and each tool call with OpenTelemetry spans, including model, token counts, cost and status.",
        detail: "One trace should tell the whole story of a run. Parent the tool spans under the agent run, not under the HTTP request only.",
        check: "A trace shows the agent span with nested LLM and tool spans and token/cost attributes.",
        read: [{ t: "OpenTelemetry — Python", u: "https://opentelemetry.io/docs/languages/python/" }],
        min: 60
      },
      {
        do: "Propagate a run id through logs, traces and the API response, and emit structured JSON logs with no prompt PII.",
        detail: "Correlation is what lets you go from a user complaint to the exact run. Redact prompts or hash them before logging.",
        check: "A run id finds the trace, the logs and the stored result.",
        min: 40
      },
      {
        do: "Add metrics for p50/p95 latency, cost per run and error rate, and build a small dashboard or CLI report.",
        detail: "Metrics answer 'is it getting worse' without reading individual traces. Keep labels low-cardinality.",
        check: "The report shows the three metrics over at least twenty runs.",
        min: 50
      },
      {
        do: "Set a per-run cost and latency budget, stop the run when exceeded, and test with a deliberately expensive task.",
        detail: "A budget that only alerts after the spend is not a budget. Enforce it in the loop.",
        check: "The expensive run stops with a budget_exceeded event and the partial result is preserved.",
        min: 30
      }
    ],
    evidence: "A full trace with nested spans and cost attributes, correlated logs, a metrics report and a budget-stop test.",
    aiTip: "Ask AI for the semantic convention fields, then check the OTel docs. Invented attribute names make dashboards that cannot join.",
    pitfalls: [
      "High-cardinality attributes such as user id or prompt text on metrics.",
      "Logging full prompts and secrets, creating a privacy incident in the observability stack.",
      "Spans with no parent, so the trace looks like unrelated events."
    ],
    terms: [
      { t: "span", d: "A timed operation with attributes, parented into a trace." },
      { t: "trace", d: "The full tree of spans for one request or agent run." },
      { t: "attribute", d: "A key-value detail attached to a span, such as model or token count." },
      { t: "SLO", d: "A target for a service level, such as p95 latency under two seconds." }
    ]
  },

  "m17.t6": {
    steps: [
      {
        do: "Complete the Hugging Face MCP course assessment and save the certificate and credential URL.",
        detail: "The course covers production MCP client-server patterns; the assessment is the certificate requirement.",
        check: "The credential URL resolves and shows your name.",
        read: [{ t: "Hugging Face MCP Course", u: "https://huggingface.co/learn/mcp-course" }],
        min: 80
      },
      {
        do: "Write a Docker Compose stack with the API, Postgres, a collector and the sandbox runner: pinned images, non-root users, healthchecks and env-based secrets.",
        detail: "Compose is the reproducible deployment unit for this course. Pin digests or versions so a rebuild does not silently change.",
        check: "docker compose config is clean and a cold up brings every service to healthy.",
        min: 50
      },
      {
        do: "Deploy to a small VPS or PaaS, run smoke tests, and write a rollback runbook with the exact commands and expected timings.",
        detail: "A deploy without a rollback is a bet. Rehearse the previous-version path once, on purpose.",
        check: "The live URL passes smoke tests and the rollback runbook has been executed once.",
        min: 50
      }
    ],
    evidence: "The c07 credential URL, a healthy Compose stack, a live smoke test and an executed rollback runbook.",
    aiTip: "Ask AI to review the Compose file for security footguns, then run docker compose config and a cold deploy yourself. Review is not a deploy.",
    pitfalls: [
      "Using latest tags, so the next rebuild deploys an untested version.",
      "Committing secrets into .env or the Compose file.",
      "No healthcheck, so a broken service still reports as running."
    ],
    terms: [
      { t: "healthcheck", d: "A command that proves a service is ready, not just that its process started." },
      { t: "Compose", d: "A declarative multi-container definition for local and small production deployments." },
      { t: "rollback", d: "Returning to the previous known-good version with a tested procedure." },
      { t: "secret", d: "A credential injected at runtime and never committed to the repository." }
    ]
  },

  /* ---------------- m18 Arc 3 Build Week ---------------- */

  "m18.t1": {
    steps: [
      {
        do: "Choose one user, one AI flow and one business outcome; write the non-goals before the features.",
        detail: "A build week fails by scope, not by code. Non-goals are the contract with yourself about what you will not build.",
        check: "A stranger can repeat what the app does, for whom, and what it deliberately does not do.",
        min: 30
      },
      {
        do: "Write a one-page RFC: problem, flow, architecture diagram, data model, failure modes, cost and latency budgets.",
        detail: "The diagram should show the browser, API, database, model call and any retrieval or tool step with trust boundaries marked.",
        check: "Every box has an owner and every arrow has a protocol; the budget numbers are explicit.",
        min: 50
      },
      {
        do: "Add a STRIDE-plus-injection threat model and a ten-case eval plan with acceptance thresholds.",
        detail: "The threat model and eval plan are build inputs, not launch paperwork. They decide what you test while coding.",
        check: "Each threat has a test and each eval case has an expected behavior and a threshold.",
        min: 40
      }
    ],
    evidence: "docs/rfc.md, docs/threat-model.md and docs/eval-plan.md, each short enough to read in ten minutes.",
    aiTip: "Write the RFC yourself; ask AI to find missing failure modes and challenge scope. If it suggests more features, cut them.",
    pitfalls: [
      "Three user types and five flows, which guarantees none is finished.",
      "No non-goals, so every new idea becomes a requirement.",
      "An eval plan written after the build, when it can only describe what exists."
    ],
    terms: [
      { t: "RFC", d: "A short proposal that states the problem, design, alternatives and risks before implementation." },
      { t: "non-goal", d: "Something the project explicitly will not do, to protect scope." },
      { t: "vertical slice", d: "One complete path through every layer, from UI to database." },
      { t: "acceptance threshold", d: "A number that decides whether the build passes." }
    ]
  },

  "m18.t2": {
    steps: [
      {
        do: "Reuse the m13/m14 stack: add auth and tenant scoping, one migration and a seed with a demo user and data.",
        detail: "Reuse is the point of the arc. Do not rebuild auth; bring the tested version and adapt the schema.",
        check: "A new user can sign up, log in and see only their own data.",
        min: 50
      },
      {
        do: "Implement one AI flow end to end: upload or select a source, retrieve, answer with citations, and stream the result.",
        detail: "Stub only external paid calls, not the core logic. The flow should work on real data the demo user can provide.",
        check: "The full path completes in the browser with a citation that resolves to a stored chunk.",
        min: 100
      },
      {
        do: "Build one screen with all states: idle, loading, streaming, empty, error, rate-limited and ready with citations.",
        detail: "One screen done well beats three half-built pages. Use the m14 contract and test each state.",
        check: "Every state is reachable in a test or a forced switch, and keyboard navigation works.",
        min: 60
      },
      {
        do: "Write tests for the happy path and three failures: no session, cross-tenant, model error; seed the demo.",
        detail: "The failure tests are what make the demo safe to give to a stranger.",
        check: "pytest and the UI tests pass from a clean checkout and the demo user is documented.",
        min: 30
      }
    ],
    evidence: "A working local flow with citations, a screen covering every state, tests for the happy path and three failures, and a documented demo user.",
    aiTip: "Ask AI to implement against interfaces you define, one layer at a time, and run the contract tests after each layer. Do not let it mock the core flow.",
    pitfalls: [
      "Building the UI before the API contract, then reshaping both under deadline.",
      "Mocking the whole AI flow so the demo never touches a real model.",
      "Forgetting the tenant filter in the new retrieval query."
    ],
    terms: [
      { t: "vertical slice", d: "A thin but complete path through every layer of the system." },
      { t: "interface", d: "The agreed function or HTTP boundary between two parts, stable before implementation." },
      { t: "stub", d: "A fake implementation used only at an external boundary, never for core logic." },
      { t: "seed", d: "Reproducible demo data created by a script." }
    ]
  },

  "m18.t3": {
    steps: [
      {
        do: "Turn the eval plan into fifteen golden cases, five of them from real failures you have already seen.",
        detail: "Fifteen is enough to catch a regression and small enough to run on every PR. Include one refusal and one injection case.",
        check: "Each case has an input, expected behavior and a pass condition.",
        min: 60
      },
      {
        do: "Add deterministic checks plus one calibrated judge for answer quality, with thresholds for pass rate, p95 latency and cost.",
        detail: "Reuse the m15 harness. The judge only scores what cannot be checked mechanically.",
        check: "A local run produces a report with per-case results and the three aggregates.",
        min: 60
      },
      {
        do: "Add the eval job to CI with a cost cap and an uploaded report; skip safely when the API key is absent.",
        detail: "The gate must be trustworthy: no paid runs on forks, no silent skip on the main branch.",
        check: "A PR shows the eval summary and the main branch fails on a real regression.",
        min: 50
      },
      {
        do: "Regress a prompt on purpose, watch CI go red, then fix it and confirm green.",
        detail: "This is the same drill as m15, now on the real app. It proves the gate is wired to the thing users see.",
        check: "The red run names the failing case and metric; the green run links the report.",
        min: 40
      }
    ],
    evidence: "Fifteen golden cases, an eval report with aggregates and a demonstrated red-to-green CI gate.",
    aiTip: "Ask AI to generate adversarial cases, but label expected behavior yourself. Keep the holdout out of prompt iteration.",
    pitfalls: [
      "Evals that call production and pollute real data.",
      "No cost cap, so a runaway eval job becomes the month's bill.",
      "A judge that was never calibrated, producing confident noise."
    ],
    terms: [
      { t: "golden case", d: "One input with an expected behavior and a pass condition." },
      { t: "threshold", d: "The numeric line that separates pass from fail." },
      { t: "holdout", d: "Cases reserved for the final estimate and never tuned against." },
      { t: "cost cap", d: "A hard limit on spend for an eval or agent run." }
    ]
  },

  "m18.t4": {
    steps: [
      {
        do: "Write authz tests for every endpoint, including cross-tenant reads and writes, and fix anything that fails.",
        detail: "Test as the wrong user and the wrong role. A UI that hides a button is not authorization.",
        check: "Every endpoint has a negative authz test and all pass.",
        min: 50
      },
      {
        do: "Add per-user and per-IP rate limits, request size limits, timeouts and idempotency keys for writes.",
        detail: "Limits protect both cost and availability. A model call is expensive; an unbounded loop is a denial-of-service.",
        check: "Exceeding the limit returns 429 with a retry hint and the write endpoint is safe to retry.",
        min: 50
      },
      {
        do: "Harden untrusted content: validate uploads by content, encode output, allowlist tools and scan for secrets.",
        detail: "File extensions and MIME headers lie. Parse the file and reject what you cannot handle.",
        check: "A malicious upload and an injected document are both handled without code execution or leakage.",
        min: 50
      },
      {
        do: "Run a dependency audit, commit the lockfile and write the residual risks you are consciously accepting.",
        detail: "Residual risk is honest engineering. The list is what you would fix with another week.",
        check: "The audit is clean or every finding has a decision, and the residual-risk list has owners.",
        min: 30
      }
    ],
    evidence: "A negative authz test per endpoint, working rate limits and idempotency, injection/upload tests and a residual-risk list.",
    aiTip: "Ask AI for an attack checklist per endpoint, then write a test that proves each mitigation. A checklist without tests is a wish list.",
    pitfalls: [
      "Rate limiting only in the UI or reverse proxy while the API stays open.",
      "Trusting a file's MIME type or extension instead of parsing it.",
      "Verbose error messages that leak stack traces, SQL or internal hostnames."
    ],
    terms: [
      { t: "rate limit", d: "A cap on requests per identity or window, protecting cost and availability." },
      { t: "idempotency key", d: "A client-supplied key that makes a retried write safe." },
      { t: "output encoding", d: "Escaping data for its destination so it cannot be interpreted as code." },
      { t: "residual risk", d: "The risk that remains after controls, explicitly accepted and owned." }
    ]
  },

  "m18.t5": {
    steps: [
      {
        do: "Provision the production database and secrets, make migrations a deploy step, and confirm a backup exists and restores.",
        detail: "A backup you have never restored is a hope. Restore into a scratch database and compare row counts.",
        check: "A restore produces the expected data and the migration runs forward on a fresh database.",
        min: 50
      },
      {
        do: "Add readiness and health endpoints, structured logs, OTel traces and error tracking; verify a request produces all four.",
        detail: "Health means dependencies are reachable; readiness means the app can serve traffic. Do not confuse them.",
        check: "One request yields a trace, a JSON log line and an error event when forced to fail.",
        min: 60
      },
      {
        do: "Deploy, run smoke tests against the live URL, seed the demo and measure p95 on the core flow.",
        detail: "Smoke tests should exercise the real auth and AI path, not just the home page.",
        check: "The live URL completes the core flow and the p95 number is recorded.",
        min: 50
      },
      {
        do: "Deploy a deliberately bad version, roll back, and record the time and exact commands.",
        detail: "The rollback drill is the difference between a deploy and an operation.",
        check: "The rollback completes and the previous version serves traffic again.",
        min: 20
      }
    ],
    evidence: "A live URL, a completed core-flow smoke test, a trace plus logs for one request, a restore check and a timed rollback.",
    aiTip: "Have AI review the deploy checklist, then execute it manually once. Automate only after the manual path works.",
    pitfalls: [
      "Irreversible migrations, so rollback requires a database restore.",
      "No backup restore test, only a backup job that reports success.",
      "Secrets baked into build args or image layers."
    ],
    terms: [
      { t: "readiness", d: "A check that the app can serve traffic, including its dependencies." },
      { t: "migration", d: "A versioned schema change applied as part of deploy." },
      { t: "rollback", d: "Returning to the previous version through a tested procedure." },
      { t: "smoke test", d: "A small live test of the critical path after deploy." }
    ]
  },

  "m18.t6": {
    steps: [
      {
        do: "Record a three-minute demo: problem, live flow, one eval number, architecture and the next step.",
        detail: "Show the real app with real data. A demo that only shows the happy path is fine if you name the limitation.",
        check: "The video is under three minutes and every claim is visible on screen or in the README.",
        min: 60
      },
      {
        do: "Write the README and architecture doc: setup, data flow, eval table, cost/latency numbers and limitations.",
        detail: "The README is the reproducibility test. A stranger should reach a running app without asking you.",
        check: "A clean checkout followed by the README reaches a working demo.",
        min: 60
      },
      {
        do: "Publish to your site or LinkedIn, collect three pieces of feedback and log them as issues.",
        detail: "Feedback is the first user research. Log it even if you do not act on it this week.",
        check: "The post is public and three concrete notes are recorded.",
        min: 40
      },
      {
        do: "Tag the release, archive the demo and update the portfolio entry with the live link.",
        detail: "A tagged release is a stable artifact you can point to in an interview.",
        check: "The tag exists, the release notes list the eval numbers and the portfolio links to it.",
        min: 20
      }
    ],
    evidence: "A public three-minute demo, a reproducible README with eval numbers, a public launch post, three feedback notes and a tagged release.",
    aiTip: "Use AI to tighten the demo script and README, but record the demo yourself and verify every number against a committed run.",
    pitfalls: [
      "A demo that hides failure handling and therefore misrepresents the product.",
      "Inflated claims that the eval table cannot support.",
      "No setup instructions, so nobody can reproduce the result."
    ],
    terms: [
      { t: "release tag", d: "A named git reference marking the exact shipped version." },
      { t: "architecture doc", d: "A short explanation of components, data flow and tradeoffs." },
      { t: "limitation", d: "A known boundary of the system, stated honestly." },
      { t: "feedback loop", d: "Collecting user input and turning it into tracked work." }
    ]
  }

});
