/* Modules 11-20 - concrete task steps */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {
  "m11.t1": {
    steps: [
      "Open https://developer.mozilla.org/en-US/docs/Web/HTTP and read the Methods and Status codes overviews.",
      "List every HTTP method Atlas will support and the status codes each planned route returns.",
      "Draw the resource tree on paper: /users, /users/{id}, /users/{id}/orders with methods per node.",
      "Read the paths section of https://spec.openapis.org/oas/latest.html and note one tradeoff per choice."
    ],
    evidence: "A one-page resource tree listing methods and status codes for every Atlas route."
  },
  "m11.t2": {
    steps: [
      "Run `pip install fastapi uvicorn` then create `api/main.py` with a GET /health route and start it.",
      "Add CRUD routes for one resource and define a shared error envelope with code, message and details.",
      "Add limit and offset pagination plus one filter and one sort param, validated by Pydantic models.",
      "Write `api/errors.py` mapping validation and 404 failures to the same envelope, then test with curl."
    ],
    evidence: "Every endpoint returns the same error envelope and curl shows paginated, filtered output."
  },
  "m11.t3": {
    steps: [
      "Start the service and open http://127.0.0.1:8000/docs to confirm FastAPI emits a schema.",
      "Export it: `curl http://127.0.0.1:8000/openapi.json > openapi.yaml`.",
      "Lint it with `npx @redocly/cli lint openapi.yaml` and fix every error before continuing.",
      "Generate a client with `npx openapi-typescript openapi.yaml -o web/src/api-types.ts` and call one route.",
      "Write `docs/versioning.md` choosing URL versioning or a header, with one sentence of rationale."
    ],
    evidence: "openapi.yaml lints clean, the generated client typechecks, and versioning is written down."
  },
  "m11.t4": {
    steps: [
      "Accept an Idempotency-Key header on POST routes and store each key with its response in a table.",
      "Send the same POST twice with one key via curl and confirm the second replays the stored response.",
      "Add a retry wrapper in `api/client.py` with exponential backoff and a hard maximum of three attempts.",
      "Add a token-bucket limiter returning 429 with Retry-After, then hit it with 100 requests in a loop."
    ],
    evidence: "Duplicate POST returns the stored body, retries stop at three, and the limiter returns 429."
  },
  "m11.t5": {
    steps: [
      "Open the docs for three public APIs you have used, such as Stripe, GitHub and Twilio.",
      "Pick one endpoint in each and try to make a request using only the docs, logging every stuck point.",
      "Write five confusions in `docs/api-doc-review.md`, each with the wording you would use instead.",
      "Compare against the MDN status code list and note where the docs omit error shapes entirely."
    ],
    evidence: "docs/api-doc-review.md lists five concrete confusions with proposed fixes."
  },
  "m11.t6": {
    steps: [
      "Create `docs/api-checklist.md` with ten headings: resources, methods, status codes, errors, pagination.",
      "Add versioning, idempotency, rate limits, auth and observability to that heading list.",
      "Answer each heading with a yes or no rule a reviewer can check against Atlas.",
      "Score your existing routes against the checklist and list every violation you find."
    ],
    evidence: "docs/api-checklist.md has ten answerable questions and a list of violations found."
  },

  "m12.t1": {
    steps: [
      "Open https://www.postgresql.org/docs/current/tutorial.html and work through sections 1 to 3 in psql.",
      "Create a scratch database with `createdb scratch` and load the tutorial tables there.",
      "Read https://use-the-index-luke.com/ chapters on where and order by, noting the index each query needs.",
      "Write `docs/postgres-notes.md` with one EXPLAIN plan you ran and your plain-language reading of it."
    ],
    evidence: "docs/postgres-notes.md holds a real EXPLAIN plan with your reading of why it ran that way."
  },
  "m12.t2": {
    steps: [
      "Create `db/schema.sql` with tables for users, teams, projects and items, each with a primary key.",
      "Add NOT NULL, UNIQUE, CHECK and FOREIGN KEY constraints so the database rejects invalid rows.",
      "Add created_at, updated_at, deleted_at and a tenant_id column on every tenant-owned table.",
      "Apply it with `psql -d atlas -f db/schema.sql` and insert one bad row to prove a constraint fires."
    ],
    evidence: "db/schema.sql applies cleanly and a deliberately invalid insert is rejected by the database."
  },
  "m12.t3": {
    steps: [
      "Create `db/queries.sql` with five queries Atlas needs, including one join and one aggregate.",
      "Run each under `EXPLAIN (ANALYZE, BUFFERS)` and save the output to `docs/explain-before.txt`.",
      "Add the index each plan asks for in `db/schema.sql`, then re-run into `docs/explain-after.txt`.",
      "Write a table of query, runtime before and runtime after in `docs/query-results.md`."
    ],
    evidence: "docs/query-results.md shows before and after timings backed by saved EXPLAIN plans."
  },
  "m12.t4": {
    steps: [
      "Open two psql sessions and reproduce a lost update by reading one row in both, then writing in both.",
      "Fix it with SELECT FOR UPDATE and confirm the second session blocks until the first commits.",
      "Set `BEGIN ISOLATION LEVEL SERIALIZABLE` in both sessions and force a serialization failure.",
      "Lock two rows in opposite order to cause a deadlock, then log all three cases in `docs/isolation.md`."
    ],
    evidence: "docs/isolation.md records the lost update, the serialization failure and the deadlock."
  },
  "m12.t5": {
    steps: [
      "Run `pip install alembic` and `alembic init migrations` inside the api project.",
      "Set sqlalchemy.url in alembic.ini and run `alembic revision --autogenerate -m add_users`.",
      "Apply it with `alembic upgrade head`, then `alembic downgrade -1` and confirm the table is gone.",
      "Add `db/seed.py` and a zero-downtime pattern: add a nullable column, backfill it, then set NOT NULL."
    ],
    evidence: "Migrations upgrade and downgrade cleanly and db/seed.py repopulates a fresh database."
  },
  "m12.t6": {
    steps: [
      "Enable query logging in the API and hit a list endpoint that loads related rows inside a loop.",
      "Count the queries in the log and write that number in `docs/n-plus-one.md`.",
      "Fix it with eager loading, such as selectinload in SQLAlchemy, and count the queries again.",
      "Add a test that asserts the query count stays at two for that endpoint."
    ],
    evidence: "docs/n-plus-one.md shows the query count dropping and a test now enforces it."
  },

  "m13.t1": {
    steps: [
      "Open https://react.dev/learn and read Thinking in React and Managing State with notes open.",
      "Rebuild the Thinking in React example in a fresh app from `npm create vite@latest`.",
      "Write `docs/react-notes.md` mapping each piece of Atlas UI state to the component that owns it."
    ],
    evidence: "docs/react-notes.md maps each Atlas state value to the component that should own it."
  },
  "m13.t2": {
    steps: [
      "Run `npm create vite@latest atlas-web -- --template react-ts` and add a router with two routes.",
      "Fetch the list endpoint with fetch inside useEffect and render loading, error and data branches.",
      "Add an optimistic create: render the new row before the response, roll back if the request fails.",
      "Stop the API and confirm the error branch shows a retry button that works when it comes back."
    ],
    evidence: "Atlas UI lists real API data, survives an API outage, and updates optimistically on create."
  },
  "m13.t3": {
    steps: [
      "Build `src/components/TaskForm.tsx` with labelled inputs and a submit button disabled while pending.",
      "Validate on blur and on submit, showing each message next to its field rather than in an alert.",
      "Tab through the entire form without a mouse and fix any focus that is lost or skipped.",
      "Add a Testing Library test that types invalid input, submits, and asserts the error text appears."
    ],
    evidence: "TaskForm.tsx passes a keyboard-only run and a Testing Library test for invalid input."
  },
  "m13.t4": {
    steps: [
      "Run `npx @axe-core/cli http://localhost:5173` and save the report to `docs/a11y-before.txt`.",
      "Fix every label, landmark and contrast issue it lists, then run the scan again.",
      "Navigate with Tab only and confirm focus is always visible and in a logical order.",
      "Do a screen-reader smoke test with VoiceOver or NVDA on the main flow and note what confused you."
    ],
    evidence: "docs/a11y-before.txt has zero serious violations after the fixes and the flow reads cleanly."
  },
  "m13.t5": {
    steps: [
      "Create `src/styles/tokens.css` with color, spacing, radius and type-scale custom properties.",
      "Add a dark theme by overriding the same variables under `[data-theme=dark]`.",
      "Build Empty, Loading, Error and Partial components in `src/components/states/` using skeletons.",
      "Screenshot each state into `docs/states/` so you can compare them on the next pass."
    ],
    evidence: "tokens.css drives both themes and docs/states/ holds a screenshot of all four states."
  },
  "m13.t6": {
    steps: [
      "Open Nielsen's ten usability heuristics and score Atlas one to five on each in `docs/heuristics.md`.",
      "Pick the three lowest scores and write the specific fix for each one.",
      "Implement those three fixes and re-score the same ten heuristics."
    ],
    evidence: "docs/heuristics.md shows scores before and after for all ten heuristics."
  },

  "m14.t1": {
    steps: [
      "Open https://nextjs.org/learn and complete the first four chapters, building the starter app.",
      "Create `docs/next-notes.md` and write one line on when a component must be a client component.",
      "List the caching layers the course names and note one place each can surprise you."
    ],
    evidence: "docs/next-notes.md explains server versus client boundaries and the cache layers in your words."
  },
  "m14.t2": {
    steps: [
      "Run `npx create-next-app@latest atlas-next --typescript --app` and copy one Atlas screen into it.",
      "Move the fetch into a server component and read data directly in `app/tasks/page.tsx`.",
      "Add a server action for create with validation plus an error boundary at `app/tasks/error.tsx`.",
      "Deploy with `npx vercel` and open the preview URL it prints."
    ],
    evidence: "One Atlas flow runs on Next.js server components with a working action and error boundary."
  },
  "m14.t3": {
    steps: [
      "Add a login route that sets an httpOnly, Secure, SameSite=Lax cookie holding a signed session id.",
      "Write `middleware.ts` that redirects unauthenticated requests away from the /app routes.",
      "Rotate the session id on login and logout, and expire the session server-side.",
      "Add a CSRF token to every mutating form and reject any request that arrives without it."
    ],
    evidence: "Protected routes redirect when logged out, the cookie is httpOnly, and CSRF-less posts fail."
  },
  "m14.t4": {
    steps: [
      "Wrap the slow data section in `<Suspense fallback={<Skeleton />}>` and give it a real skeleton.",
      "Add `loading.tsx` next to the route so navigation paints something immediately.",
      "Measure first meaningful paint in Chrome DevTools Performance before and after the change.",
      "Add an error boundary around the slow section and force a throw to see its fallback."
    ],
    evidence: "The route paints a skeleton immediately and DevTools shows a faster first meaningful paint."
  },
  "m14.t5": {
    steps: [
      "Cause a hydration mismatch by rendering `Date.now()` in a client component and read the console error.",
      "Cause a stale cache bug by fetching with `cache: 'force-cache'` and then editing the data.",
      "Fix them with useEffect for the timestamp and revalidatePath or `cache: 'no-store'` for the data.",
      "Write each symptom and fix into `docs/hydration-cache.md`."
    ],
    evidence: "docs/hydration-cache.md lists each bug, its console symptom and the fix that removed it."
  },
  "m14.t6": {
    steps: [
      "Create `docs/next-vs-fastapi.md` with a table: auth, background jobs, streaming, cost, team skills.",
      "Write the decision rule you will apply to Atlas in three sentences.",
      "Name one concrete case where you would pick each option and why."
    ],
    evidence: "docs/next-vs-fastapi.md states a decision rule and one worked example per option."
  },

  "m15.t1": {
    steps: [
      "Read https://vitest.dev/guide/ and https://playwright.dev/docs/intro to see what each layer costs.",
      "Read the test pyramid and testing trophy write-ups and note where the two disagree.",
      "List five things in Atlas you will not test at all, with a reason for each."
    ],
    evidence: "A note states what you test at each layer and five things you deliberately will not test."
  },
  "m15.t2": {
    steps: [
      "Create `docs/test-strategy.md` with one section per layer: unit, integration, contract, e2e.",
      "For each layer give purpose, speed budget in seconds, data strategy and one example test name.",
      "Add a rule for what blocks merge and what may be quarantined."
    ],
    evidence: "docs/test-strategy.md gives every layer a purpose, a speed budget and a merge rule."
  },
  "m15.t3": {
    steps: [
      "Create `tests/factories.py` with make_user and make_task helpers that build valid rows.",
      "Add a pytest fixture that rebuilds the schema per run by calling `alembic upgrade head`.",
      "Make each test create only the rows it needs, with no shared mutable state between tests.",
      "Run `pytest -p no:randomly` twice in a row and confirm identical results."
    ],
    evidence: "The suite runs green twice in a row from a clean database with no order dependence."
  },
  "m15.t4": {
    steps: [
      "Run `npm init playwright@latest` and write your first test in `tests/e2e/login.spec.ts`.",
      "Add the other four critical journeys: create, edit, delete and a validation failure.",
      "Replace every waitForTimeout with a web-first assertion such as expect(locator).toBeVisible().",
      "Enable `trace: 'on-first-retry'` in playwright.config.ts and open a trace from a failed run."
    ],
    evidence: "Five e2e specs pass reliably and a failing run produces a trace you opened."
  },
  "m15.t5": {
    steps: [
      "Create `.github/workflows/ci.yml` with jobs for lint, typecheck, unit, e2e and build.",
      "Cache dependencies with actions/setup-node or actions/cache so the pipeline stays under ten minutes.",
      "Add a preview deploy job that comments the deployed URL on the pull request.",
      "Enable branch protection on main and mark the CI checks as required."
    ],
    evidence: ".github/workflows/ci.yml runs every stage and main refuses to merge when it is red."
  },
  "m15.t6": {
    steps: [
      "Find a flaky test by running the suite ten times with `for i in {1..10}; do pytest -q; done`.",
      "Read the failure output and name the root cause: timing, shared state or network.",
      "Rewrite the test to remove the cause rather than adding a retry, then prove it with twenty runs.",
      "Add a quarantine rule with a fix deadline to `docs/test-strategy.md`."
    ],
    evidence: "The rewritten test passes twenty consecutive runs and the quarantine rule is documented."
  },

  "m16.t1": {
    steps: [
      "Open https://owasp.org/www-project-top-ten/ and read all ten categories, noting which apply to Atlas.",
      "Open the ASVS project page and skim the level 2 requirements that touch your stack.",
      "Write the STRIDE acronym out and give one Atlas example for each letter in `docs/threat-notes.md`."
    ],
    evidence: "docs/threat-notes.md maps each OWASP category and STRIDE letter to an Atlas example."
  },
  "m16.t2": {
    steps: [
      "Create `docs/threat-model.md` and draw the trust boundaries: browser, API, database, third parties.",
      "List the assets that matter and what an attacker gains by reading or writing each one.",
      "Write ten threats, each with a mitigation and the residual risk you accept.",
      "Rank the ten by likelihood times impact and pick the top three to fix this week."
    ],
    evidence: "docs/threat-model.md has ten ranked threats with mitigations and residual risk."
  },
  "m16.t3": {
    steps: [
      "Try IDOR: change the id in `GET /tasks/123` to another user's id and see if data comes back.",
      "Try XSS: submit `<img src=x onerror=alert(1)>` in a text field and see whether it renders as HTML.",
      "Try CSRF, SQL injection, open redirect and mass assignment, one request each, recording results.",
      "Fix each finding and add one regression test per fix under `tests/security/`."
    ],
    evidence: "tests/security/ has one passing regression test for every attack you made work."
  },
  "m16.t4": {
    steps: [
      "Hash passwords with argon2 or bcrypt in `api/auth.py` and remove every plaintext comparison.",
      "Rotate the session id on privilege change and enforce both idle and absolute timeouts.",
      "Add a rate limit and a lockout on the login route, returning 429 with Retry-After.",
      "Design the MFA step: store a TOTP secret and recovery codes, even if you enable it later."
    ],
    evidence: "api/auth.py hashes passwords, rotates sessions and locks out after repeated failed logins."
  },
  "m16.t5": {
    steps: [
      "Add `gitleaks detect --source . --redact` to CI and clean anything it finds in git history.",
      "Run `npm audit --audit-level=high` and pip-audit, then upgrade or pin every flagged package.",
      "Add `semgrep --config auto` as a CI job and triage each finding.",
      "Rotate one real key: revoke it, issue a new one, update the store, confirm the old one now fails."
    ],
    evidence: "CI fails on a leaked secret and every scanner finding is either fixed or documented."
  },
  "m16.t6": {
    steps: [
      "Create `docs/security-checklist.md` with one line per control: auth, authz, input, secrets, logging.",
      "Create `docs/incident-template.md` with timeline, impact, detection, containment and follow-ups.",
      "Walk the checklist against Atlas and mark each item pass, fail or not applicable."
    ],
    evidence: "docs/security-checklist.md is fully scored and the incident template is ready to fill in."
  },

  "m17.t1": {
    steps: [
      "Read https://12factor.net/ and list which factors Atlas follows today and which it does not.",
      "Read https://sre.google/sre-book/introduction/ and define SLI, SLO and error budget in one line each.",
      "Work through https://docs.docker.com/get-started/ and build one image of your own."
    ],
    evidence: "A note scores Atlas against the twelve factors and defines SLI, SLO and error budget."
  },
  "m17.t2": {
    steps: [
      "Create `Dockerfile` with a builder stage and a slim runtime stage that copies only built artifacts.",
      "Add a non-root user, pin the base image digest and add a HEALTHCHECK hitting /health.",
      "Build with `docker build -t atlas:local .` and check the size with `docker images atlas`.",
      "Scan it with `docker scout cves atlas:local` or `trivy image atlas:local` and fix high findings."
    ],
    evidence: "The image runs as non-root, has a healthcheck, stays small and scans with no high CVEs."
  },
  "m17.t3": {
    steps: [
      "Provision managed Postgres and set DATABASE_URL in the host environment, never in git.",
      "Deploy the container, point a custom domain at it and confirm TLS with `curl -I https://your-domain`.",
      "Enable automated backups and restore one into a separate staging database.",
      "Create a staging environment from the same config and deploy there before main."
    ],
    evidence: "A live HTTPS URL, a working staging copy and a successfully restored backup all exist."
  },
  "m17.t4": {
    steps: [
      "Switch logging to JSON carrying request_id, user_id, route, status and duration on every line.",
      "Add RED metrics for rate, errors and duration on a /metrics endpoint and confirm they appear.",
      "Add OpenTelemetry tracing and follow one request across the API and database in the trace view.",
      "Wire error tracking so an unhandled exception lands with a stack trace and a request id."
    ],
    evidence: "One request is traceable end to end by its request id in logs, metrics and traces."
  },
  "m17.t5": {
    steps: [
      "Build a dashboard with error rate, p95 latency, CPU and memory saturation, and queue depth.",
      "Add four alerts on those signals, each carrying a runbook link and an owner.",
      "Delete or silence any alert that has no action a human can take.",
      "Trigger one alert on purpose in staging and time how long until you see it."
    ],
    evidence: "The dashboard shows all four signals and every alert has an action and a runbook."
  },
  "m17.t6": {
    steps: [
      "Deploy a deliberately broken build to staging and start a timer.",
      "Roll back to the previous image tag and record the elapsed time in `docs/rollback-drill.md`.",
      "Apply a bad migration, restore the database from backup, and time that recovery too.",
      "Write the runbook steps you actually used, in order, so the next person can follow them."
    ],
    evidence: "docs/rollback-drill.md records both rollback times and the runbook that achieved them."
  },

  "m18.t1": {
    steps: [
      "Open https://www.youtube.com/watch?v=7xTGNNLPyMI and watch the first hour with a notebook open.",
      "After each section, pause and explain it out loud in two sentences before continuing.",
      "Write your remaining questions in `docs/llm-notes.md` and answer each from the docs."
    ],
    evidence: "docs/llm-notes.md holds your section notes and answers to your own questions."
  },
  "m18.t2": {
    steps: [
      "Run `pip install tiktoken` and tokenize the string hello world in a Python REPL.",
      "Tokenize a 200-line Python file, a JSON payload and a paragraph of prose; record each count.",
      "Find one string where the token count surprises you, such as a long number or a rare word.",
      "Write the cost per 1000 calls at your model price into `docs/token-notes.md`."
    ],
    evidence: "docs/token-notes.md shows token counts for code, JSON and prose with a cost estimate."
  },
  "m18.t3": {
    steps: [
      "Write `scripts/sample.py` calling your model at temperature 0, 0.7 and 1.2 on one prompt.",
      "Run each setting ten times and record how often the output differs.",
      "Repeat with top_p 0.1 and 0.95 and compare quality on a real classification task.",
      "Write which settings you will default to, and why, in `docs/sampling-notes.md`."
    ],
    evidence: "docs/sampling-notes.md shows determinism and quality per setting with a default chosen."
  },
  "m18.t4": {
    steps: [
      "Create `scripts/router.py` with twenty real tasks and three candidate models in a config list.",
      "Run every task on every model and log quality, latency, input and output tokens and cost.",
      "Write results to `results/router.csv` and compute cost per task and p95 latency.",
      "Pick the default model per task type and state the rule in `docs/router.md`."
    ],
    evidence: "results/router.csv holds all sixty runs and docs/router.md states the rule with numbers."
  },
  "m18.t5": {
    steps: [
      "Induce a hallucinated API by asking for a library function that does not exist, then check the docs.",
      "Induce broken JSON by asking for JSON without a schema, then count parse failures over ten runs.",
      "Induce context overflow by pasting a document larger than the window and read the error.",
      "Induce stale knowledge and an ignored instruction, then log all five in `docs/failures.md`."
    ],
    evidence: "docs/failures.md lists all five failure modes with the prompt that caused each and the fix."
  },
  "m18.t6": {
    steps: [
      "Create `docs/llm-mental-model.md` with one paragraph each on tokens, context and sampling.",
      "Add a section on what causes hallucination and what does not.",
      "Add three rules a reviewer can apply to predict a prompt failure before running it."
    ],
    evidence: "docs/llm-mental-model.md fits on one page and predicts failures with three rules."
  },

  "m19.t1": {
    steps: [
      "Open https://www.promptingguide.ai/ and note five techniques you have never deliberately used.",
      "Read https://cloud.google.com/discover/what-is-prompt-engineering and compare its advice.",
      "Open https://github.com/mihail911/modern-software-dev-assignments and read the week 1 assignment."
    ],
    evidence: "A note lists five new techniques and the requirements of the week 1 assignment."
  },
  "m19.t2": {
    steps: [
      "Create `playground/app.py` with a prompt text box, a model selector and a run button.",
      "Add two output columns side by side so you can compare variants on the same input.",
      "Add temperature and top_p controls and log every run to `playground/runs.jsonl`.",
      "Add a score field per output so you can rate runs without leaving the page."
    ],
    evidence: "The playground compares two variants side by side and logs every run with a score."
  },
  "m19.t3": {
    steps: [
      "Create `eval/golden.jsonl` with thirty cases, each holding input, expected output and an edge tag.",
      "Include eight edge cases: empty input, wrong language, very long input and an ambiguous request.",
      "Use exact-match scoring where possible and a three-criterion rubric where it is not.",
      "Run the set and save the baseline score to `eval/baseline.json`."
    ],
    evidence: "eval/golden.jsonl has thirty scored cases and eval/baseline.json records the start score."
  },
  "m19.t4": {
    steps: [
      "Define the output JSON schema in `eval/schema.json` and validate runs with jsonschema.",
      "Run fifty inputs and count schema failures, writing the rate in `docs/structured-output.md`.",
      "Add a repair loop that feeds the validation error back once, then fails loudly after two retries.",
      "Re-run the same fifty inputs and show the new failure rate next to the old one."
    ],
    evidence: "docs/structured-output.md shows the failure rate dropping and the retry budget enforced."
  },
  "m19.t5": {
    steps: [
      "Create `.github/workflows/prompt-eval.yml` running the golden set on every prompt change.",
      "Fail the job when the score drops more than two points below `eval/baseline.json`.",
      "Upload the run output as an artifact so you can diff scores between commits.",
      "Open a pull request that makes a prompt worse and confirm CI blocks it."
    ],
    evidence: "A prompt regression turns CI red and the artifact shows the score drop."
  },
  "m19.t6": {
    steps: [
      "Create `docs/prompt-findings.md` and list three changes that measurably improved the score.",
      "List three changes that moved the score inside the noise band, with the numbers.",
      "State how many runs you need before you trust a one-point difference."
    ],
    evidence: "docs/prompt-findings.md separates real wins from noise using the recorded numbers."
  },

  "m20.t1": {
    steps: [
      "Read https://www.anthropic.com/engineering/building-effective-agents and list its workflow patterns.",
      "Read the CS146S week 2 material at https://themodernsoftware.dev and note the agent loop described.",
      "Write one Atlas feature where a workflow beats an agent and one where an agent wins."
    ],
    evidence: "A note names each workflow pattern and one Atlas case for and against agents."
  },
  "m20.t2": {
    steps: [
      "Create `agent/loop.py` with a messages list, a tool registry dict and a while loop with max_steps.",
      "Parse tool calls from the model response, execute them and append the result as a tool message.",
      "Stop on a final answer or at max_steps, and log every step to `agent/trace.jsonl`.",
      "Run one task that needs two tool calls and read the trace end to end."
    ],
    evidence: "agent/loop.py completes a two-tool task and agent/trace.jsonl shows every step."
  },
  "m20.t3": {
    steps: [
      "Add a filesystem search tool at `agent/tools/search.py` with a path allowlist and result limit.",
      "Add an HTTP fetch tool with a timeout, a size cap and a clear error for non-200 responses.",
      "Add one domain tool, such as create_task, with a strict JSON schema and typed errors.",
      "Write a description per tool saying when to use it and when not to."
    ],
    evidence: "All three tools have strict schemas, clear error messages and usable descriptions."
  },
  "m20.t4": {
    steps: [
      "Send a tool call with a missing argument and confirm the agent returns a helpful error to the model.",
      "Make a tool raise an exception and verify the loop catches it instead of crashing.",
      "Force a repeated tool loop and confirm max_steps stops it with a clear final message.",
      "Overflow the context and confirm the loop truncates old turns but keeps the system prompt."
    ],
    evidence: "Each of the four failures is caught and the agent ends with a readable message."
  },
  "m20.t5": {
    steps: [
      "Create `eval/agent_tasks.jsonl` with ten tasks of increasing difficulty and an expected outcome.",
      "Run the agent on all ten and record success, steps, tokens and cost per task.",
      "Save every trace under `eval/traces/` and link each one from the results table.",
      "Write the success rate and the two most common failure reasons in `docs/agent-eval.md`."
    ],
    evidence: "docs/agent-eval.md reports success rate, steps and cost with traces for all ten tasks."
  },
  "m20.t6": {
    steps: [
      "Create `docs/agent-vs-workflow.md` with a table: determinism, cost, latency, debuggability, failure cost.",
      "Write the rule you will use to choose one for a new feature.",
      "Give one case where an agent is the wrong tool and say what you would build instead."
    ],
    evidence: "docs/agent-vs-workflow.md states a decision rule and a concrete case for each option."
  }
});
