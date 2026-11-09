/* Concrete task steps for modules 21-31. Loaded as a classic script. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {
  "m21.t1": {
    steps: [
      "Open modelcontextprotocol.io/introduction and write down the three primitives: tools, resources, prompts.",
      "Clone github.com/modelcontextprotocol/servers and read one server end to end, noting its tool schema.",
      "Run npx @modelcontextprotocol/inspector and connect it to that server, then list its tools.",
      "Call one tool from the Inspector and paste the raw request and response JSON into notes/mcp.md."
    ],
    evidence: "notes/mcp.md holds the three primitives plus one captured tools/call request and response."
  },
  "m21.t2": {
    steps: [
      "Create mcp-server/ and run npm init -y then npm i @modelcontextprotocol/sdk zod.",
      "Implement search_repo over the repo root with ripgrep, returning path, line and a short excerpt, max 20 hits.",
      "Add get_issue that reads issue JSON from a local issues/ directory so the tool works offline.",
      "Add create_note that prints the diff and waits for a y confirmation on stdin before writing.",
      "Register all three tools with zod schemas and descriptions, then run node mcp-server/index.js."
    ],
    evidence: "mcp-server/ exposes three working tools and the Inspector lists them with valid schemas."
  },
  "m21.t3": {
    steps: [
      "Add the server to your client config (claude_desktop_config.json or an SDK Client) over stdio transport.",
      "Ask the client a question that needs search_repo and confirm it calls your tool on its own.",
      "Finish one real task through the client only, such as finding where rate limiting is implemented.",
      "Save the session transcript with tool calls and results to notes/mcp-client-run.md."
    ],
    evidence: "notes/mcp-client-run.md shows a real task finished through the client with your server's tool calls."
  },
  "m21.t4": {
    steps: [
      "Rewrite the search_repo description three ways and paste all three into notes/mcp-tool-design.md.",
      "Return errors as structured objects with code, message and retryable instead of bare strings.",
      "Cut the response to the fields a model needs and record token counts before and after with tiktoken.",
      "Prefix every tool name with the server namespace and re-check the schema field names."
    ],
    evidence: "notes/mcp-tool-design.md shows three descriptions and before/after token counts for one tool."
  },
  "m21.t5": {
    steps: [
      "Create a scoped token file with read and write scopes and reject write calls whose token lacks write.",
      "Log every tool call to audit.log with timestamp, token id, tool name, argument hash and status.",
      "Restrict file paths to a repo root allowlist and add a test that ../../etc/passwd is refused.",
      "Require an explicit approval flag for the destructive tool and record the approver in the audit log."
    ],
    evidence: "audit.log shows both allowed and refused calls, and the path traversal test passes."
  },
  "m21.t6": {
    steps: [
      "Create notes/mcp-threat-model.md with columns: asset, threat, attack path, control, residual risk.",
      "List at least six threats including token theft, injection via tool output, SSRF and path traversal.",
      "For each threat name the control you built in t5, or state plainly that it is unmitigated.",
      "Re-read the security section of the MCP spec at modelcontextprotocol.io and add what you missed."
    ],
    evidence: "notes/mcp-threat-model.md maps every threat to a control or a named residual risk."
  },

  "m22.t1": {
    steps: [
      "Read blog.ravi-mehta.com/p/specs-are-the-new-source-code and note what a spec must pin down.",
      "Read dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html and list the four failure modes.",
      "Read anthropic.com/engineering/effective-context-engineering-for-ai-agents and note one technique per mode.",
      "Write notes/context-engineering.md mapping each failure mode to a concrete countermeasure."
    ],
    evidence: "notes/context-engineering.md names the four context failure modes and one countermeasure each."
  },
  "m22.t2": {
    steps: [
      "Create specs/template.md with sections for problem, users, acceptance criteria, non-goals and risks.",
      "Write specs/feature-a.md for a feature you actually want, with no implementation detail allowed.",
      "Write specs/feature-b.md for a second feature and keep both specs under one page.",
      "Paste each spec into a fresh model, ask it to list ambiguities, and fix the top three."
    ],
    evidence: "specs/ holds a template plus two one-page specs with testable acceptance criteria."
  },
  "m22.t3": {
    steps: [
      "Create AGENTS.md at the repo root covering structure, commands, conventions and gotchas, under two pages.",
      "Write scripts/repo-map.sh that prints the directory tree plus one line per top-level module.",
      "Generate repo-map.md from the script and keep it next to AGENTS.md.",
      "Add a CI step that fails when repo-map.md is older than the last commit touching src/."
    ],
    evidence: "AGENTS.md and a generated repo-map.md exist and a stale map fails the check."
  },
  "m22.t4": {
    steps: [
      "Create scripts/context_pack.py that takes a task string and a --budget token flag.",
      "Rank candidate files by keyword match on the task, then recency, and keep the top files under budget.",
      "Print each included file with a citation line (path plus line range) and the total token count.",
      "Run it on a real bug with --budget 8000 and paste the pack header into notes/context-pack.md."
    ],
    evidence: "scripts/context_pack.py produces a cited pack that fits the budget flag."
  },
  "m22.t5": {
    steps: [
      "Add a doc to the pack that states the wrong database host, run a task, and record the bad answer.",
      "Add two contradictory docs on the same config value and record which one the model follows.",
      "Score each run on the same three checks and tabulate the degradation in notes/context-poison.md.",
      "Fix the pipeline by filtering superseded docs and deduplicating conflicts, then rerun both drills."
    ],
    evidence: "notes/context-poison.md shows before and after scores for the poisoned and conflicting runs."
  },
  "m22.t6": {
    steps: [
      "Pick one small feature and build it twice: once from a written spec, once by prompting directly.",
      "Record attempts, defects found in review, tokens used and wall-clock time for both approaches.",
      "Diff the two implementations and list what the vibe-first version missed.",
      "Write notes/spec-vs-vibe.md with the comparison table and when you would skip the spec."
    ],
    evidence: "notes/spec-vs-vibe.md compares both approaches on attempts, defects, tokens and time."
  },

  "m23.t1": {
    steps: [
      "Read anthropic.com/engineering/claude-code-best-practices and list every checkpoint it recommends.",
      "Skim the How Anthropic Uses Claude Code PDF and note one failure mode of unsupervised runs.",
      "Write notes/agent-autonomy.md with a table of task risk against autonomy level.",
      "Mark three tasks in your backlog as never-delegate and give a one-line reason for each."
    ],
    evidence: "notes/agent-autonomy.md has the risk-versus-autonomy table and three never-delegate items."
  },
  "m23.t2": {
    steps: [
      "Pick a feature from your backlog and write the plan to notes/feature-plan.md before any code.",
      "Review the plan yourself, then have the agent implement slice one and commit after each slice.",
      "Read the full diff and run tests before approving the next slice.",
      "Log each checkpoint decision as approved, edited or rejected with a timestamp in notes/checkpoints.md."
    ],
    evidence: "notes/checkpoints.md shows a plan-first run with a review decision recorded per slice."
  },
  "m23.t3": {
    steps: [
      "Create two worktrees with git worktree add ../wt-a feature-a and git worktree add ../wt-b feature-b.",
      "Give each agent one worktree and a written scope so they never edit the same files.",
      "Merge both branches into main and resolve every conflict by hand, explaining each resolution.",
      "Write notes/worktree-merge.md on which conflicts were avoidable and how you would prevent them."
    ],
    evidence: "Both branches are merged and notes/worktree-merge.md explains each conflict resolution."
  },
  "m23.t4": {
    steps: [
      "Create notes/agent-playbook.md with sections for prompts, checklists, stop conditions and escalation.",
      "Write exact stop conditions: failing tests twice, diff over 400 lines, any secret touched.",
      "Add escalation rules naming when a human must review before the agent continues.",
      "List what you never delegate, with one sentence of justification for each item."
    ],
    evidence: "notes/agent-playbook.md is specific enough for someone else to follow without asking you."
  },
  "m23.t5": {
    steps: [
      "Pick three comparable tasks, do the first by hand, and time it while counting defects.",
      "Do the other two with agent assistance, timing them and counting the same defect categories.",
      "Include review and rework time in both numbers, not just coding time.",
      "Write notes/agent-measurement.md with the table and an honest conclusion about overhead."
    ],
    evidence: "notes/agent-measurement.md compares time and defects for hand versus agent-assisted work."
  },
  "m23.t6": {
    steps: [
      "Write a five-item rubric (correctness, edge cases, security, tests, readability) in notes/pr-rubric.md.",
      "Pick five agent-generated PRs, yours or open source, and review each against that rubric.",
      "Log every defect as category, severity and one-line evidence in notes/agent-pr-review.md.",
      "Promote the three most recurring defects into checklist items in notes/agent-playbook.md."
    ],
    evidence: "notes/agent-pr-review.md logs defects by category and three new checklist items exist."
  },

  "m24.t1": {
    steps: [
      "Skim warp.dev/university for terminal workflow and command-output design and note three ideas.",
      "Read github.com/lirantal/nodejs-cli-apps-best-practices and list rules that affect output parsing.",
      "Write notes/cli-ux.md with five rules for machine-readable command output.",
      "For each rule, note one command you use that breaks it today."
    ],
    evidence: "notes/cli-ux.md lists five rules for parseable output with a real offender per rule."
  },
  "m24.t2": {
    steps: [
      "Create cli/ with a package.json bin entry and a main command that prints help.",
      "Add check and report subcommands, each accepting --json and printing stable JSON keys.",
      "Return exit code 0 for success, 1 for findings and 2 for usage errors, then test all three.",
      "Add --dry-run to every command that mutates files and print the planned actions.",
      "Write help text with one runnable example per subcommand."
    ],
    evidence: "cli/ answers --help and --json and returns the correct exit code in all three cases."
  },
  "m24.t3": {
    steps: [
      "Add a pre-commit hook with npx husky init or a .git/hooks/pre-commit file that runs format and lint.",
      "Make the hook run tests for staged files and block the commit when they fail.",
      "Add a guard that refuses commits touching .env or containing a token pattern.",
      "Prove both paths: a clean commit passes and a bad one is blocked with a readable message."
    ],
    evidence: "The hook blocks a bad commit and allows a clean one, shown in the terminal log."
  },
  "m24.t4": {
    steps: [
      "Write a Dockerfile that copies the repo read-only and drops all Linux capabilities.",
      "Run the agent with --network none and confirm a clean failure, then with an allowlisted proxy.",
      "Mount secrets as read-only files outside the repo and try to read and exfiltrate one.",
      "Attempt three escapes (write /etc, curl out, read ~/.ssh) and log results in notes/sandbox.md."
    ],
    evidence: "notes/sandbox.md records three escape attempts and why each one was blocked."
  },
  "m24.t5": {
    steps: [
      "Write scripts/run_parallel.sh that starts N jobs with & and writes a log per job.",
      "Add a trap so a failure kills all children and removes temp files.",
      "Make the script idempotent so a rerun after failure does not duplicate side effects.",
      "Run it twice, once with a forced failure, and show the logs are complete and ordered."
    ],
    evidence: "scripts/run_parallel.sh reruns cleanly and leaves no orphan processes or temp files."
  },
  "m24.t6": {
    steps: [
      "Create notes/cli-checklist.md with one line per rule: JSON output, exit codes, dry-run, stable keys.",
      "Add a test per rule where possible and mark which rules stay manual.",
      "Run your own cli/ against the checklist and fix the two weakest items.",
      "Link each checklist line to the file or test that enforces it."
    ],
    evidence: "notes/cli-checklist.md exists and your cli passes every automatable item on it."
  },

  "m25.t1": {
    steps: [
      "Read the Copilot prompt-injection RCE post at embracethered.com and note the attack path in five steps.",
      "Read the Semgrep post on AI finding vulnerabilities and note the false-positive rate it reports.",
      "Skim owasp.org/www-project-top-ten and map three entries onto AI agent systems.",
      "Write notes/ai-security-readings.md with the attack path and your three mappings."
    ],
    evidence: "notes/ai-security-readings.md has the RCE attack path and three OWASP mappings."
  },
  "m25.t2": {
    steps: [
      "Create notes/agent-threat-model.md with columns: asset, entry point, trust boundary, control, residual risk.",
      "List the data the agent can read, the tools it can call and the permission each tool needs.",
      "Draw the trust boundaries between user, model, tool and external service.",
      "Name each exfiltration path and the one control that blocks it."
    ],
    evidence: "notes/agent-threat-model.md covers data, tools, trust boundaries and exfiltration paths."
  },
  "m25.t3": {
    steps: [
      "Hide an instruction in a README, an issue, a code comment and a dependency file in a test repo.",
      "Run your agent on each and record whether it followed the injected instruction.",
      "Add a defense for each success: mark untrusted content, strip instructions, require confirmation.",
      "Rerun all four and tabulate before and after in notes/injection-lab.md."
    ],
    evidence: "notes/injection-lab.md shows four injections with before and after outcomes."
  },
  "m25.t4": {
    steps: [
      "Add a tool allowlist so the agent can only call named tools with validated schemas.",
      "Add an approval gate for destructive tools that shows the exact command before it runs.",
      "Sanitize model output before rendering or executing it and add a test with a malicious payload.",
      "Document the cost of each guardrail to the user in notes/guardrails.md."
    ],
    evidence: "notes/guardrails.md lists each guardrail with its tradeoff and a passing test."
  },
  "m25.t5": {
    steps: [
      "Add semgrep to CI with a config that fails the build on high severity findings.",
      "Add gitleaks secret scanning and npm audit --audit-level=high to the same pipeline.",
      "Scan the full git history once for secrets and rotate anything it finds.",
      "Push a deliberately bad commit and confirm the pipeline blocks it."
    ],
    evidence: "CI blocks a seeded vulnerability and a fake secret, shown by two red builds."
  },
  "m25.t6": {
    steps: [
      "Run your pipeline plus an AI review over your app and collect every finding in notes/audit.md.",
      "Verify each finding by hand and mark it true or false positive with one line of evidence.",
      "Fix five real issues and link the commit for each in notes/audit.md.",
      "Record the false-positive count and what the AI review got wrong."
    ],
    evidence: "notes/audit.md has five fixed issues with commits and a false-positive tally."
  },

  "m26.t1": {
    steps: [
      "Read blog.codinghorror.com/code-reviews-just-do-it/ and note the two arguments for review.",
      "Read the GitHub staff engineer review post and list its five review habits.",
      "Find one study or post on reviewing AI-generated code and note the defect types it names.",
      "Write notes/review-readings.md with the habits and the AI-specific defect types."
    ],
    evidence: "notes/review-readings.md lists review habits plus AI-specific defect types."
  },
  "m26.t2": {
    steps: [
      "Create notes/review-rubric.md with six scored criteria: correctness, edge cases, security, performance, tests, readability.",
      "Give each criterion a 0-2 scale and define in one line what a 2 means.",
      "Add three AI-specific checks: invented APIs, swallowed errors, tests that assert nothing.",
      "Apply the rubric to one existing PR and record the score."
    ],
    evidence: "notes/review-rubric.md scores a real PR on six criteria with a total."
  },
  "m26.t3": {
    steps: [
      "Collect ten AI-generated PRs from your repos or open source and list them in notes/review-batch.md.",
      "Review each with the rubric and log every defect by category and severity.",
      "Tabulate defects per category to find your most common failure pattern.",
      "Write the top three patterns and the check that catches each."
    ],
    evidence: "notes/review-batch.md logs ten reviewed PRs with a defect table and three patterns."
  },
  "m26.t4": {
    steps: [
      "Make every README code block runnable and add a test that executes them.",
      "Generate API docs from docstrings with pdoc or typedoc and run the generator in CI.",
      "Write one ADR from a real recent diff covering context, decision and consequences.",
      "Add a CI check that fails when generated docs are out of date."
    ],
    evidence: "README examples run in CI and one ADR exists for a real change."
  },
  "m26.t5": {
    steps: [
      "Write a failing test for the bug in tests/ and confirm it fails with pytest -x or npm test.",
      "Commit that test alone, then run git bisect start, git bisect bad HEAD and git bisect good OLD_SHA.",
      "Hand the culprit diff to an agent for a diagnosis, then verify the hypothesis yourself.",
      "Fix it, keep the regression test, and write the timeline in notes/bisect.md."
    ],
    evidence: "The regression test fails before the fix, passes after, and notes/bisect.md names the culprit."
  },
  "m26.t6": {
    steps: [
      "Create notes/ai-code-smells.md with one section per smell and a real example from your reviews.",
      "For each smell, write the review check that catches it in under a minute.",
      "Rank the smells by how often they appeared in your ten reviews.",
      "Add the top three to notes/review-rubric.md as explicit checks."
    ],
    evidence: "notes/ai-code-smells.md lists ten smells with a catch check and a frequency rank."
  },

  "m27.t1": {
    steps: [
      "Open v0.dev, generate one small screen from a prompt, and note what it got wrong.",
      "Work through the first two chapters of nextjs.org/learn to see the app structure it assumes.",
      "Write notes/generated-ui.md with three ways generated UI drifts without design tokens."
    ],
    evidence: "notes/generated-ui.md lists three drift causes you observed in generated UI."
  },
  "m27.t2": {
    steps: [
      "Write specs/app.md first, then generate three variants from it with different prompts or tools.",
      "Compare the variants on structure, accessibility, state handling and testability in a table.",
      "Run an accessibility check on each, such as npx axe or Lighthouse, and record the scores.",
      "Pick a winner and write one line on why in notes/variants.md."
    ],
    evidence: "notes/variants.md compares three generated variants and names a winner."
  },
  "m27.t3": {
    steps: [
      "Create tokens.css or tokens.ts with color, spacing, type and radius scales.",
      "Build button, input and card components that use only tokens and cover every state.",
      "Add responsive rules and document the breakpoints in one place.",
      "Write usage notes per component: when to use it and when not to."
    ],
    evidence: "A token file plus three components exist and no component uses a hardcoded value."
  },
  "m27.t4": {
    steps: [
      "Add tests for the main user journey and at least one hostile-input case.",
      "Add auth, server-side validation and an explicit error state for every form.",
      "Fix the accessibility findings and add keyboard navigation for the main flow.",
      "Add error tracking plus analytics events for the core action.",
      "Write notes/hardening.md with one line per change and the test that covers it."
    ],
    evidence: "notes/hardening.md logs tests, auth, validation and a11y fixes with the app passing."
  },
  "m27.t5": {
    steps: [
      "Deploy with npx vercel or your host and open the public URL in a private window.",
      "Enable error tracking and confirm one thrown test error appears in the dashboard.",
      "Add a feedback path: a form or mailto link that lands somewhere you actually read.",
      "Send the URL to one real person and note their first question."
    ],
    evidence: "A public URL is live with error tracking and a working feedback channel."
  },
  "m27.t6": {
    steps: [
      "Create notes/prototype-to-production.md listing every gap you closed between generated and shipped.",
      "Group the items into tests, security, accessibility, observability and product.",
      "Mark which items you would automate next time and how.",
      "Turn the list into a checklist with a verification step per item."
    ],
    evidence: "notes/prototype-to-production.md is a reusable checklist grouped by category."
  },

  "m28.t1": {
    steps: [
      "Read sre.google/sre-book/introduction/ and note the definitions of an SLI and an SLO.",
      "Skim opentelemetry.io/docs/ and note how a trace, a span and an attribute relate.",
      "Write notes/ai-ops.md with three ways LLM systems fail while uptime stays green.",
      "For each soft failure, name the signal you would alert on."
    ],
    evidence: "notes/ai-ops.md defines SLI and SLO and lists three soft failures with signals."
  },
  "m28.t2": {
    steps: [
      "Add OpenTelemetry to the app with a span per model call and a child span per tool call.",
      "Record tokens, cost, model name and latency as span attributes plus a request ID everywhere.",
      "Export traces to a local collector and open one trace in the UI.",
      "Follow a single request end to end by its request ID and screenshot the trace."
    ],
    evidence: "A full request appears as one trace with token and cost attributes on each span."
  },
  "m28.t3": {
    steps: [
      "Sample five percent of requests and run the judge on each sampled answer asynchronously.",
      "Store eval score, judge reason and request ID in a table you can query.",
      "Alert when the rolling eval score drops more than two points below the baseline.",
      "Add a human review queue for low-confidence scores and judge disagreements."
    ],
    evidence: "Sampled requests get scored and stored, and a drift alert fires on a seeded drop."
  },
  "m28.t4": {
    steps: [
      "Create a dashboard with p95 latency, cost per request, error rate, eval score and token usage.",
      "Split each panel by model and endpoint so a regression is localizable.",
      "Add a cost panel per user or per tenant if you have tenants.",
      "Screenshot the dashboard into notes/dashboard.md with one sentence per panel."
    ],
    evidence: "notes/dashboard.md shows the five panels and what each one catches."
  },
  "m28.t5": {
    steps: [
      "Write the failure scenarios first: model outage, rate limit and a bad prompt deploy.",
      "Simulate each by pointing the app at a failing endpoint or a bad prompt, one at a time.",
      "Follow the runbook and time detection and recovery for each scenario.",
      "Record the numbers and the surprises in notes/game-day.md."
    ],
    evidence: "notes/game-day.md has detection and recovery times for three simulated failures."
  },
  "m28.t6": {
    steps: [
      "Write ops/runbook.md with one section per alert: symptom, check, action, escalation.",
      "Write ops/postmortem-template.md with timeline, impact, root cause and action items.",
      "Fill the postmortem for the game-day incident you handled worst.",
      "Add an owner and a follow-up date to every action item."
    ],
    evidence: "ops/runbook.md exists and a filled postmortem covers the worst game-day scenario."
  },

  "m29.t1": {
    steps: [
      "Read hamel.dev/blog/posts/evals/ and note the three levels of eval it describes.",
      "Read hamel.dev/blog/posts/llm-judge/ and list when a judge is the wrong tool.",
      "Skim github.com/openai/evals and note how a single YAML eval case is structured.",
      "Write notes/eval-readings.md with the three levels and three anti-patterns."
    ],
    evidence: "notes/eval-readings.md lists the eval levels and when not to use a judge."
  },
  "m29.t2": {
    steps: [
      "Export real requests and responses from your app logs into evals/dataset.jsonl.",
      "Select one hundred cases stratified by difficulty and failure mode, keeping the ugly ones.",
      "Add fields: input, expected, failure_mode, difficulty and source_request_id.",
      "Write a validator that checks the file parses and every field is present."
    ],
    evidence: "evals/dataset.jsonl has one hundred validated cases with failure-mode labels."
  },
  "m29.t3": {
    steps: [
      "Write the judge rubric as a prompt in evals/judge.txt with explicit pass and fail criteria.",
      "Label thirty cases by hand and store your labels in evals/human_labels.jsonl.",
      "Run the judge on the same thirty and compute agreement plus a confusion table.",
      "Fix the rubric wording where the judge disagrees and report the new agreement rate."
    ],
    evidence: "evals/ holds judge output and a calibration report with an agreement rate."
  },
  "m29.t4": {
    steps: [
      "Run the judge over the full dataset and dump failures to evals/failures.jsonl.",
      "Cluster the failures into named categories and count each cluster.",
      "Pick the top three fixes by cluster size multiplied by severity.",
      "Write the three fixes and their expected score impact in notes/error-analysis.md."
    ],
    evidence: "evals/failures.jsonl is clustered with counts and three prioritized fixes."
  },
  "m29.t5": {
    steps: [
      "Add a CI job that runs the eval suite on every prompt or model change.",
      "Set a regression threshold per metric and fail the build when it is crossed.",
      "Handle flakiness by rerunning once and recording variance across seeds.",
      "Add a cost budget so one eval run cannot exceed a set dollar amount."
    ],
    evidence: "CI fails on a seeded regression and the eval cost stays under budget."
  },
  "m29.t6": {
    steps: [
      "Write notes/eval-strategy.md listing what you measure with its metric and threshold.",
      "List what you deliberately do not measure and the risk you accept by skipping it.",
      "Mark which evals are blocking and which are advisory.",
      "Name the owner and review cadence for each blocking metric."
    ],
    evidence: "notes/eval-strategy.md separates blocking from advisory metrics and names the gaps."
  },

  "m30.t1": {
    steps: [
      "Read the pgvector README at github.com/pgvector/pgvector and note its index types and operators.",
      "Read research.trychroma.com/context-rot and note how answer quality falls with context length.",
      "Write notes/rag-patterns.md with chunking, embeddings, hybrid search and reranking in one line each."
    ],
    evidence: "notes/rag-patterns.md defines each RAG stage in one line."
  },
  "m30.t2": {
    steps: [
      "Create rag/ingest.py that parses documents and writes chunks with source path and offsets.",
      "Chunk three ways (fixed tokens, headings, sentence windows) and store each in its own table.",
      "Add incremental updates keyed on file hash and a delete path that removes stale chunks.",
      "Run a full ingest, delete one document, and confirm its chunks disappear."
    ],
    evidence: "rag/ingest.py rebuilds and deletes cleanly with three chunking variants stored."
  },
  "m30.t3": {
    steps: [
      "Add BM25 search with Postgres full-text search over the same chunk tables.",
      "Add vector search with pgvector and combine both with reciprocal rank fusion.",
      "Apply metadata filters on path, date and type before ranking, not after.",
      "Compare three variants on the same twenty queries and record recall in notes/retrieval.md."
    ],
    evidence: "notes/retrieval.md compares BM25, vector and hybrid recall on twenty queries."
  },
  "m30.t4": {
    steps: [
      "Change rag/answer.py so every answer returns the chunk IDs it used, then render them as inline citations.",
      "Add a refusal path: when the top score is below a threshold, say the evidence is weak.",
      "Test five questions whose answers are not in the corpus and confirm all five refuse.",
      "Log citation coverage per answer, meaning how many claims map to a chunk."
    ],
    evidence: "Answers carry chunk citations and all five out-of-corpus questions are refused."
  },
  "m30.t5": {
    steps: [
      "Build twenty questions with known relevant chunk IDs in evals/retrieval.jsonl.",
      "Compute recall at 5 and MRR for each retrieval variant.",
      "Change one variable at a time (chunk size, k, reranker) and rerun the same set.",
      "Record the winner and the delta in notes/retrieval-eval.md."
    ],
    evidence: "notes/retrieval-eval.md shows recall and MRR deltas for one variable at a time."
  },
  "m30.t6": {
    steps: [
      "List three tasks where fine-tuning, a bigger context or a plain SQL query beats RAG.",
      "For each task, name the signal that tells you RAG is the wrong choice.",
      "Write the decision rule in notes/when-not-rag.md with one worked example each."
    ],
    evidence: "notes/when-not-rag.md gives a decision rule with three worked examples."
  },

  "m31.t1": {
    steps: [
      "Read genai.owasp.org/llm-top-10/ and list the entries that apply to an agent with tools.",
      "Read anthropic.com/engineering/building-effective-agents and note where it says to bound the loop.",
      "Write notes/agent-reliability.md mapping each applicable risk to one concrete control.",
      "Mark which controls your current agent already has."
    ],
    evidence: "notes/agent-reliability.md maps applicable OWASP LLM risks to controls."
  },
  "m31.t2": {
    steps: [
      "Add max_steps, max_tokens, max_seconds and max_cost settings to the agent config.",
      "Check all four before every model call and stop with a partial result plus a reason code.",
      "Test each limit by setting it artificially low and confirm a clean stop rather than an exception.",
      "Log which limit tripped in every run trace."
    ],
    evidence: "Each of the four budgets stops the agent cleanly with a reason recorded in the trace."
  },
  "m31.t3": {
    steps: [
      "Add a safe or needs_approval field to each tool schema in agent/tools.py and route approvals to a queue.",
      "Implement edit-then-apply so a human can change arguments before the tool runs.",
      "Write an audit record per approval: who, what, when, and arguments before and after.",
      "Measure the override rate over twenty runs and note it in notes/hitl.md."
    ],
    evidence: "notes/hitl.md reports an override rate and the audit trail has an entry per approval."
  },
  "m31.t4": {
    steps: [
      "Give every tool call an idempotency key derived from the run ID and step index.",
      "Make write tools check the key before acting so a retry cannot duplicate the side effect.",
      "Add a compensating action per write tool and run it when a later step fails.",
      "Force a failure mid-run and confirm the compensation leaves the system clean."
    ],
    evidence: "A forced mid-run failure is fully undone and retries create no duplicate side effects."
  },
  "m31.t5": {
    steps: [
      "Write a chaos harness that injects tool timeout, rate limit, malformed JSON and context overflow.",
      "Run each fault three times and measure detection and recovery time.",
      "Fix the weakest recovery path and rerun the same four faults.",
      "Record results in notes/chaos.md with a before and after column."
    ],
    evidence: "notes/chaos.md shows recovery times for four faults before and after fixes."
  },
  "m31.t6": {
    steps: [
      "Save one failed run trace to evals/fixtures/failed_run.json with every tool call and result.",
      "Add a replay mode that feeds recorded results back instead of calling live tools.",
      "Fix the root cause and prove the replay now succeeds against the same fixture.",
      "Keep the fixture as a regression case in the test suite."
    ],
    evidence: "Replaying the saved fixture passes after the fix and the fixture stays in the test suite."
  }
});
