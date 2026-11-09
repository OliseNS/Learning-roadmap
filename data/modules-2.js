/* Modules 11–17 — Phase 2 (Builder) */
window.CURRICULUM.modules.push(
  {
    id: "m11", week: 11, phase: "p2",
    title: "HTTP & API Design",
    focus: "Design APIs people can use without reading your source.",
    why: "The API is the product. Most backend bugs are contract bugs wearing a costume.",
    outcomes: [
      "Model resources and relationships before writing handlers",
      "Choose status codes and error shapes clients can rely on",
      "Make writes idempotent and safe to retry",
      "Publish an OpenAPI contract and test against it"
    ],
    skills: ["systems", "shipping", "judgment"],
    tasks: [
      { id: "t1", type: "study", title: "HTTP semantics and resource modeling", est: 90, detail: "Methods, status codes, caching headers, conditional requests, REST tradeoffs." },
      { id: "t2", type: "build", title: "A FastAPI service with a real error model", est: 180, detail: "CRUD, validation, consistent error envelope, pagination, filtering, sorting." },
      { id: "t3", type: "build", title: "OpenAPI as the contract", est: 120, detail: "Generate a client, write contract tests, decide a versioning strategy." },
      { id: "t4", type: "drill", title: "Idempotency, retries and rate limits", est: 120, detail: "Idempotency keys on writes, budgeted retries, a rate limiter that fails politely." },
      { id: "t5", type: "review", title: "Review three public API docs", est: 60, detail: "Find five things that would confuse a competent client developer." },
      { id: "t6", type: "write", title: "Your API design checklist", est: 60, detail: "Ten questions to answer before the first handler is written." }
    ],
    deliverable: "A documented FastAPI service with OpenAPI and contract tests.",
    gate: "A client developer integrates from the docs alone in under thirty minutes.",
    resources: [
      { t: "FastAPI", u: "https://fastapi.tiangolo.com/tutorial/" },
      { t: "MDN — HTTP", u: "https://developer.mozilla.org/en-US/docs/Web/HTTP" },
      { t: "OpenAPI", u: "https://spec.openapis.org/oas/latest.html" }
    ]
  },
  {
    id: "m12", week: 12, phase: "p2",
    title: "Postgres & Data Modeling",
    focus: "Model data so the database enforces your invariants.",
    why: "Application code drifts; constraints do not. Most performance disasters are schema decisions made casually.",
    outcomes: [
      "Design a normalized schema with real constraints",
      "Read EXPLAIN plans and justify indexes",
      "Reason about transactions, isolation and deadlocks",
      "Ship reversible migrations"
    ],
    skills: ["systems", "judgment"],
    tasks: [
      { id: "t1", type: "study", title: "Postgres tutorial and index fundamentals", est: 150, detail: "Joins, indexes, EXPLAIN, MVCC. Use The Index, Luke for the second half." },
      { id: "t2", type: "build", title: "Schema for Atlas", est: 150, detail: "Entities, constraints, foreign keys, soft deletes, audit columns, tenancy boundary." },
      { id: "t3", type: "drill", title: "Five queries: explain, index, measure", est: 120, detail: "EXPLAIN ANALYZE before and after. A chart without a plan is a guess." },
      { id: "t4", type: "drill", title: "Transactions and isolation", est: 120, detail: "Lost updates, SELECT FOR UPDATE, serialization failures, deadlocks. Cause each on purpose." },
      { id: "t5", type: "build", title: "Migrations with Alembic", est: 120, detail: "Forward, rollback, seed, and one zero-downtime migration pattern." },
      { id: "t6", type: "drill", title: "Find and fix an N+1", est: 90, detail: "Detect it in logs, eager load, verify the query count." }
    ],
    deliverable: "A schema, a migration suite and a query-performance notebook.",
    gate: "You can read an EXPLAIN plan and say why it is slow, in plain language.",
    resources: [
      { t: "PostgreSQL Tutorial", u: "https://www.postgresql.org/docs/current/tutorial.html" },
      { t: "Use The Index, Luke", u: "https://use-the-index-luke.com/" },
      { t: "Alembic", u: "https://alembic.sqlalchemy.org/en/latest/" }
    ]
  },
  {
    id: "m13", week: 13, phase: "p2",
    title: "Frontend Foundations",
    focus: "React, state, forms and accessibility — the parts users actually feel.",
    why: "AI can generate a UI quickly. Taste, accessibility and failure states are what make it good.",
    outcomes: [
      "Own state at the right level",
      "Build forms with real validation and keyboard flow",
      "Pass an accessibility smoke test",
      "Design loading, empty, error and success states"
    ],
    skills: ["typescript", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "react.dev/learn", est: 150, detail: "Thinking in React, state structure, effects, escape hatches." },
      { id: "t2", type: "build", title: "Atlas UI: routes, data fetching, optimistic updates", est: 240 },
      { id: "t3", type: "build", title: "Forms that respect the user", est: 120, detail: "Inline validation, helpful errors, disabled and pending states, keyboard-only flow." },
      { id: "t4", type: "drill", title: "Accessibility pass", est: 90, detail: "Labels, focus order, contrast, landmarks, a screen-reader smoke test." },
      { id: "t5", type: "build", title: "Design tokens and all the states", est: 120, detail: "Tokens, dark mode, empty, loading, error and partial states. No spinner purgatory." },
      { id: "t6", type: "review", title: "Review the UI against ten heuristics", est: 60, detail: "Fix the worst three. Write down what you missed the first time." }
    ],
    deliverable: "An accessible React frontend integrated with a real API.",
    gate: "Keyboard-only and screen-reader smoke tests pass, and nothing shifts on load.",
    resources: [
      { t: "React — Learn", u: "https://react.dev/learn" },
      { t: "web.dev — Learn", u: "https://web.dev/learn" },
      { t: "Testing Library", u: "https://testing-library.com/docs/" }
    ]
  },
  {
    id: "m14", week: 14, phase: "p2",
    title: "Full-stack TypeScript",
    focus: "One language, two runtimes: server rendering, server actions and typed boundaries.",
    why: "Full-stack TS is the default stack for AI products. You need to know exactly where the type safety ends.",
    outcomes: [
      "Separate server and client responsibilities deliberately",
      "Use server actions and streaming without mystery",
      "Implement sessions and protected routes",
      "Debug hydration and caching bugs"
    ],
    skills: ["typescript", "systems", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "Next.js App Router", est: 150, detail: "Rendering models, caching, server actions, streaming. Do the official course." },
      { id: "t2", type: "build", title: "Port one Atlas flow to Next.js", est: 240, detail: "Server components, actions, validation, error boundaries." },
      { id: "t3", type: "build", title: "Auth: sessions, middleware, CSRF", est: 150, detail: "httpOnly cookies, rotation, protected routes, safe redirects." },
      { id: "t4", type: "drill", title: "Streaming, Suspense and error boundaries", est: 90, detail: "Make slow data feel fast. Measure perceived latency." },
      { id: "t5", type: "drill", title: "Debug hydration and caching", est: 90, detail: "Cause three classic bugs, fix them, write the checklist." },
      { id: "t6", type: "write", title: "When to choose Next.js versus FastAPI plus React", est: 60 }
    ],
    deliverable: "A full-stack TypeScript slice deployed to a preview URL.",
    gate: "You can explain what runs on the server, what ships to the browser, and why.",
    resources: [
      { t: "Next.js Learn", u: "https://nextjs.org/learn" },
      { t: "Next.js Docs", u: "https://nextjs.org/docs" }
    ]
  },
  {
    id: "m15", week: 15, phase: "p2",
    title: "Testing & CI/CD",
    focus: "A test suite is a product feature: fast, trustworthy and hard to ignore.",
    why: "AI makes code cheap. Verification is the bottleneck, so your safety net is the differentiator.",
    outcomes: [
      "Define a test strategy instead of chasing coverage",
      "Build factories and isolated test data",
      "Cover critical journeys end to end",
      "Make a red pipeline block merge"
    ],
    skills: ["shipping", "systems"],
    tasks: [
      { id: "t1", type: "study", title: "Test strategy: pyramid, trophy, contract tests", est: 90, detail: "What to test at each layer, and what not to test at all." },
      { id: "t2", type: "write", title: "Atlas test strategy document", est: 90, detail: "For each layer: purpose, speed budget, data strategy, examples." },
      { id: "t3", type: "build", title: "Factories, fixtures and a clean test database", est: 150, detail: "Migrations applied per run. No shared mutable state, no order dependence." },
      { id: "t4", type: "build", title: "Five Playwright journeys", est: 150, detail: "Critical paths only. Trace on failure, deterministic waits, no sleeps." },
      { id: "t5", type: "build", title: "GitHub Actions pipeline", est: 150, detail: "Lint, typecheck, unit, e2e, build, preview deploy. Required checks on main." },
      { id: "t6", type: "drill", title: "Kill a flaky test", est: 90, detail: "Quarantine policy, retry rules, root cause. Rewrite it so it cannot flake." }
    ],
    deliverable: "A CI pipeline with required checks and a documented test strategy.",
    gate: "A red pipeline blocks merge, and a broken test is fixed rather than skipped.",
    resources: [
      { t: "Playwright", u: "https://playwright.dev/docs/intro" },
      { t: "GitHub Actions", u: "https://docs.github.com/en/actions" },
      { t: "Vitest", u: "https://vitest.dev/guide/" }
    ]
  },
  {
    id: "m16", week: 16, phase: "p2",
    title: "Secure Defaults",
    focus: "Threat model first, then write code that fails safely.",
    why: "The cheapest security win is designed in. AI-generated code is confidently insecure.",
    outcomes: [
      "Run a STRIDE threat model on your own app",
      "Exploit and fix the OWASP classics",
      "Enforce authorization in the data layer",
      "Put secrets and supply-chain scanning in CI"
    ],
    skills: ["shipping", "systems", "judgment"],
    tasks: [
      { id: "t1", type: "study", title: "OWASP Top 10, ASVS level 2, STRIDE", est: 120 },
      { id: "t2", type: "build", title: "Threat model Atlas", est: 120, detail: "Assets, trust boundaries, ten threats, mitigations, residual risk." },
      { id: "t3", type: "drill", title: "Break your own app", est: 180, detail: "IDOR, XSS, CSRF, injection, open redirect, mass assignment. Fix each with a test." },
      { id: "t4", type: "build", title: "Auth hardening", est: 150, detail: "Password hashing, session rotation, rate limits, lockout, MFA-ready design." },
      { id: "t5", type: "build", title: "Secrets and supply chain", est: 120, detail: "gitleaks, dependency audit, semgrep in CI. Rotate a leaked key for practice." },
      { id: "t6", type: "write", title: "Security checklist and incident note template", est: 60 }
    ],
    deliverable: "A threat model, fixed vulnerabilities and scanning in CI.",
    gate: "You can name the trust boundary for every input and the control that protects it.",
    resources: [
      { t: "OWASP Top 10", u: "https://owasp.org/www-project-top-ten/" },
      { t: "OWASP ASVS", u: "https://owasp.org/www-project-application-security-verification-standard/" },
      { t: "Semgrep", u: "https://semgrep.dev/docs/" }
    ]
  },
  {
    id: "m17", week: 17, phase: "p2",
    title: "Deploy & Operate",
    focus: "Ship it, watch it, roll it back.",
    why: "The gap between a demo and a product is operations. This is where most self-taught developers stop.",
    outcomes: [
      "Build a small, non-root production image",
      "Run migrations safely against live data",
      "Instrument logs, metrics and traces",
      "Deploy, detect and roll back in minutes"
    ],
    skills: ["systems", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "12-Factor, SRE introduction, Docker fundamentals", est: 120 },
      { id: "t2", type: "build", title: "Production Dockerfile", est: 120, detail: "Multi-stage, non-root, pinned, healthcheck, small. Scan it for vulnerabilities." },
      { id: "t3", type: "build", title: "Deploy Atlas for real", est: 180, detail: "Managed Postgres, env config, TLS, custom domain, backups, a staging environment." },
      { id: "t4", type: "build", title: "Observability", est: 180, detail: "Structured logs, request IDs, RED metrics, OpenTelemetry traces, error tracking." },
      { id: "t5", type: "build", title: "Dashboards and alerts that wake nobody unnecessarily", est: 120, detail: "Error rate, p95 latency, saturation, queue depth. Every alert has an action." },
      { id: "t6", type: "drill", title: "Rollback and restore drill", est: 120, detail: "Bad deploy, bad migration, database restore. Time the whole thing." }
    ],
    deliverable: "A live URL, a dashboard, a runbook and a completed rollback drill.",
    gate: "You can deploy, detect and roll back a bad change in under fifteen minutes.",
    resources: [
      { t: "12-Factor App", u: "https://12factor.net/" },
      { t: "Google SRE Book", u: "https://sre.google/sre-book/introduction/" },
      { t: "OpenTelemetry", u: "https://opentelemetry.io/docs/" }
    ]
  }
);
