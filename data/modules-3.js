/* Modules 18–28 — Phase 3 (AI Engineer), a build-first reconstruction of CS146S */
window.CURRICULUM.modules.push(
  {
    id: "m18", week: 18, phase: "p3",
    title: "How LLMs Actually Work",
    focus: "Mental models that predict failures before you run the prompt.",
    why: "You cannot debug what you believe is magic. CS146S week 1 starts here for a reason.",
    outcomes: [
      "Explain tokens, context windows and sampling without hand-waving",
      "Predict hallucination, drift and instruction-following failures",
      "Build a cost and latency model for three models",
      "Diagnose five canonical failure modes"
    ],
    skills: ["ai"],
    tasks: [
      { id: "t1", type: "study", title: "Karpathy: Deep Dive into LLMs", est: 240, detail: "Take notes. Pause and explain each section out loud before continuing." },
      { id: "t2", type: "drill", title: "Tokenization lab", est: 60, detail: "Tokenize code, docs and prompts. Find where token counts surprise you." },
      { id: "t3", type: "drill", title: "Sampling lab", est: 90, detail: "Temperature and top-p effects on determinism, quality and cost. Use a real task, not trivia." },
      { id: "t4", type: "build", title: "Model router", est: 120, detail: "Twenty tasks across three models. Record quality, latency, tokens, cost. Pick defaults with evidence." },
      { id: "t5", type: "drill", title: "Induce and diagnose five failure modes", est: 120, detail: "Hallucinated API, ignored instruction, broken JSON, context overflow, stale knowledge." },
      { id: "t6", type: "write", title: "A one-page LLM mental model for engineers", est: 60 }
    ],
    deliverable: "LLM field notes plus a cost/latency router with a recommendation.",
    gate: "You can predict when a prompt will fail before running it.",
    resources: [
      { t: "Karpathy — Deep Dive into LLMs", u: "https://www.youtube.com/watch?v=7xTGNNLPyMI" },
      { t: "CS146S", u: "https://themodernsoftware.dev" },
      { t: "tiktoken", u: "https://github.com/openai/tiktoken" }
    ]
  },
  {
    id: "m19", week: 19, phase: "p3",
    title: "Prompting as Experiment",
    focus: "From prompt vibes to measured prompt engineering.",
    why: "CS146S week 1 treats prompts as experiments with hypotheses, baselines and metrics. So should you.",
    outcomes: [
      "Design prompts with explicit success criteria",
      "Get reliable structured output",
      "Build a golden set and automated scoring",
      "Gate prompt changes in CI"
    ],
    skills: ["ai", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "Prompting guides and CS146S week 1", est: 120, detail: "Google, OpenAI and the course slides. Note techniques you have never deliberately used." },
      { id: "t2", type: "build", title: "Prompt Playground", est: 240, detail: "Variants, model parameters, side-by-side outputs, scoring. The CS146S week 1 assignment, extended." },
      { id: "t3", type: "build", title: "Golden set with rubrics", est: 180, detail: "Thirty cases including edge cases. Score exact-match where possible, rubric or judge where not." },
      { id: "t4", type: "drill", title: "Structured output reliability", est: 120, detail: "JSON schema, validation, repair loop, retry budget. Measure the failure rate." },
      { id: "t5", type: "build", title: "Prompt CI", est: 120, detail: "Run the golden set on every prompt change. Fail the build on regression." },
      { id: "t6", type: "write", title: "Findings: three changes that mattered, three that were noise", est: 90 }
    ],
    deliverable: "A playground, a golden set and prompt CI.",
    gate: "You can prove a prompt change is better, with numbers and a reproducible run.",
    resources: [
      { t: "Google — Prompt engineering", u: "https://cloud.google.com/discover/what-is-prompt-engineering" },
      { t: "Prompting Guide", u: "https://www.promptingguide.ai/" },
      { t: "CS146S assignments", u: "https://github.com/mihail911/modern-software-dev-assignments" }
    ]
  },
  {
    id: "m20", week: 20, phase: "p3",
    title: "Anatomy of an Agent",
    focus: "Build the loop yourself before you let a framework hide it.",
    why: "Agents are loops, tools, state and error handling. CS146S week 2 makes you write one for a reason.",
    outcomes: [
      "Implement a tool-calling loop from scratch",
      "Design tool schemas models can actually use",
      "Add budgets and recover from tool failure",
      "Trace and evaluate agent runs"
    ],
    skills: ["ai", "python", "systems"],
    tasks: [
      { id: "t1", type: "study", title: "Building Effective Agents and CS146S week 2", est: 120, detail: "Workflows versus agents. Write down when each is the wrong tool." },
      { id: "t2", type: "build", title: "Agent from scratch", est: 240, detail: "Messages, tool registry, call loop, max steps, trace log. No framework." },
      { id: "t3", type: "build", title: "Three real tools", est: 150, detail: "Filesystem search, HTTP fetch, one domain tool. Strict schemas, clear errors." },
      { id: "t4", type: "drill", title: "Failure modes and guards", est: 120, detail: "Bad arguments, tool exceptions, loops, context overflow. Add recovery for each." },
      { id: "t5", type: "build", title: "Evaluate ten tasks", est: 120, detail: "Success rate, steps, tokens, cost. Keep the traces." },
      { id: "t6", type: "write", title: "Design note: agent versus workflow", est: 60 }
    ],
    deliverable: "An agent-zero repo with traces and an eval suite.",
    gate: "Your agent fails gracefully, and you can explain every step it took.",
    resources: [
      { t: "Anthropic — Building Effective Agents", u: "https://www.anthropic.com/engineering/building-effective-agents" },
      { t: "Anthropic — Writing Tools for Agents", u: "https://www.anthropic.com/engineering/writing-tools-for-agents" }
    ]
  },
  {
    id: "m21", week: 21, phase: "p3",
    title: "MCP: The Tool Port",
    focus: "Connect agents to your systems through one protocol with a real security model.",
    why: "MCP is becoming the standard interface for agent tools. CS146S week 2 asks you to build one from scratch.",
    outcomes: [
      "Build and publish an MCP server",
      "Design tools, resources and prompts that models can use",
      "Integrate a client into a real workflow",
      "Scope permissions and confirm destructive actions"
    ],
    skills: ["ai", "typescript", "systems"],
    tasks: [
      { id: "t1", type: "study", title: "MCP introduction, SDK and reference servers", est: 150, detail: "Read the protocol and the code. Notice what makes a tool easy for a model." },
      { id: "t2", type: "build", title: "MCP server for your own repo", est: 240, detail: "Repository search, issue lookup, one write action with confirmation." },
      { id: "t3", type: "build", title: "Client integration", est: 120, detail: "Use it from a real agent client to complete a real task without copy-paste." },
      { id: "t4", type: "drill", title: "Tool design review", est: 120, detail: "Descriptions, schemas, errors, token efficiency, namespacing. Rewrite one tool three ways." },
      { id: "t5", type: "build", title: "Auth and permissions", est: 150, detail: "Scoped tokens, audit log, destructive-action approval, path restrictions." },
      { id: "t6", type: "write", title: "Threat model for a remote MCP server", est: 60 }
    ],
    deliverable: "A published MCP server, a client demo and a threat model.",
    gate: "An agent completes a real task through your server without a human translating.",
    resources: [
      { t: "MCP — Introduction", u: "https://modelcontextprotocol.io/introduction" },
      { t: "MCP — TypeScript SDK", u: "https://github.com/modelcontextprotocol/typescript-sdk" },
      { t: "MCP — Servers", u: "https://github.com/modelcontextprotocol/servers" }
    ]
  },
  {
    id: "m22", week: 22, phase: "p3",
    title: "Context Engineering",
    focus: "Control what the model knows. It is the highest-leverage skill in the course.",
    why: "CS146S week 3: code is a lossy projection of the spec. Context quality sets the ceiling on AI output.",
    outcomes: [
      "Write specs that agents can implement",
      "Recognize the four context failure modes",
      "Generate repo maps and agent instructions",
      "Assemble context packs under a token budget"
    ],
    skills: ["ai", "judgment"],
    tasks: [
      { id: "t1", type: "study", title: "Specs, context failure and tool design", est: 150, detail: "Read Specs Are the New Source Code, How Contexts Fail and Anthropic's context engineering guide." },
      { id: "t2", type: "build", title: "Spec template plus two real specs", est: 120, detail: "Problem, users, acceptance criteria, non-goals, risks. No implementation detail." },
      { id: "t3", type: "build", title: "AGENTS.md and a repo map generator", est: 150, detail: "Structure, commands, conventions, gotchas. Keep it under two pages and current." },
      { id: "t4", type: "build", title: "Context pack builder", est: 180, detail: "Relevant files, symbols, docs and tests, ranked, cited and capped at a token budget." },
      { id: "t5", type: "drill", title: "Poison and conflict drills", est: 120, detail: "Inject wrong context and contradictory docs. Measure degradation, then fix the pipeline." },
      { id: "t6", type: "write", title: "Case study: spec-first versus vibe-first", est: 120, detail: "Same feature, two approaches. Compare attempts, defects, tokens and time." }
    ],
    deliverable: "Context Forge v0 plus a spec-to-feature case study.",
    gate: "Given a task, you assemble a context pack under budget that a model succeeds with.",
    resources: [
      { t: "Specs Are the New Source Code", u: "https://blog.ravi-mehta.com/p/specs-are-the-new-source-code" },
      { t: "How Long Contexts Fail", u: "https://www.dbreunig.com/2025/06/22/how-contexts-fail-and-how-to-fix-them.html" },
      { t: "Anthropic — Context Engineering", u: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" }
    ]
  },
  {
    id: "m23", week: 23, phase: "p3",
    title: "The Agent Manager",
    focus: "Direct agents like a tech lead, not a typist.",
    why: "CS146S week 4: autonomy is a dial. The skill is matching the dial to the risk and verifying the result.",
    outcomes: [
      "Choose autonomy level per task",
      "Run plan, approve, implement and review loops",
      "Parallelize work with worktrees and subagents",
      "Measure agent-assisted output against a baseline"
    ],
    skills: ["ai", "judgment", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "How Anthropic uses Claude Code and the course week 4", est: 120, detail: "Best practices, checkpoints and the failure modes of unsupervised agents." },
      { id: "t2", type: "build", title: "Run a real feature with checkpoints", est: 240, detail: "Plan, approve, implement in slices, review each slice. No YOLO mode." },
      { id: "t3", type: "drill", title: "Parallel work with worktrees", est: 150, detail: "Two agents, two branches, one merge. Resolve the conflicts deliberately." },
      { id: "t4", type: "write", title: "Your agent workflow document", est: 90, detail: "Prompts, checklists, stop conditions, escalation rules, what never to delegate." },
      { id: "t5", type: "drill", title: "Measure baseline versus agent-assisted", est: 120, detail: "Three comparable tasks. Time, defects, review effort. Be honest about the overhead." },
      { id: "t6", type: "review", title: "Review five agent PRs with a rubric", est: 120, detail: "Log recurring failure patterns. Turn the top three into checklist items." }
    ],
    deliverable: "An agent playbook and a measurement report.",
    gate: "You trust agent output because you verified it, not because it looked convincing.",
    resources: [
      { t: "Claude Code Best Practices", u: "https://www.anthropic.com/engineering/claude-code-best-practices" },
      { t: "How Anthropic Uses Claude Code", u: "https://www-cdn.anthropic.com/58284b19e702b49db9302d5b6f135ad8871e7658.pdf" }
    ]
  },
  {
    id: "m24", week: 24, phase: "p3",
    title: "The Modern Terminal",
    focus: "Automate the shell and build CLIs agents can actually drive.",
    why: "CS146S week 5: builds, deploys and agents all run in the terminal. Output design is an interface.",
    outcomes: [
      "Design CLIs with JSON output and real exit codes",
      "Automate checks with hooks",
      "Sandbox an agent's blast radius",
      "Write idempotent shell automation"
    ],
    skills: ["systems", "shipping", "ai"],
    tasks: [
      { id: "t1", type: "study", title: "Agentic terminals and CLI UX", est: 90, detail: "Warp University, hook patterns, and what makes command output parseable." },
      { id: "t2", type: "build", title: "A CLI for your project", est: 180, detail: "Subcommands, --json, meaningful exit codes, dry-run, help text." },
      { id: "t3", type: "build", title: "Hooks that enforce quality", est: 120, detail: "Format, lint and test on save or commit. Block dangerous commands." },
      { id: "t4", type: "drill", title: "Sandbox an agent", est: 150, detail: "Container, read-only paths, network allowlist, isolated secrets. Try to escape it." },
      { id: "t5", type: "build", title: "Parallel shell automation", est: 120, detail: "Jobs, logs, cleanup on failure, idempotent reruns." },
      { id: "t6", type: "write", title: "Agent-friendly CLI checklist", est: 60 }
    ],
    deliverable: "A CLI, a hook suite and a sandbox recipe.",
    gate: "An agent runs your tooling safely and parses its output without regex guessing.",
    resources: [
      { t: "Warp University", u: "https://www.warp.dev/university" },
      { t: "Node — CLI best practices", u: "https://github.com/lirantal/nodejs-cli-apps-best-practices" }
    ]
  },
  {
    id: "m25", week: 25, phase: "p3",
    title: "Security of AI-Generated Code",
    focus: "AI writes confidently; attackers exploit confidently.",
    why: "CS146S week 6 is the hardcore week: prompt injection, insecure defaults and 86% false positives. You are the reviewer.",
    outcomes: [
      "Threat model an agent system end to end",
      "Demonstrate and defend against prompt injection",
      "Add guardrails and human approval gates",
      "Run SAST, secret and dependency scanning in CI"
    ],
    skills: ["shipping", "ai", "systems"],
    tasks: [
      { id: "t1", type: "study", title: "CS146S week 6 readings", est: 150, detail: "Copilot RCE, the Semgrep vulnerability study, OWASP and context rot." },
      { id: "t2", type: "build", title: "Agent threat model", est: 120, detail: "Data, tools, permissions, exfiltration paths, trust boundaries, residual risk." },
      { id: "t3", type: "drill", title: "Prompt injection lab", est: 180, detail: "Hide instructions in a README, issue, comment and dependency. Test your agent, then defend." },
      { id: "t4", type: "build", title: "Guardrails that do not ruin the product", est: 180, detail: "Allowlists, approval gates, output sanitization, sandboxing. Document the tradeoffs." },
      { id: "t5", type: "build", title: "Security pipeline", est: 120, detail: "semgrep, gitleaks, dependency audit, secret scanning. Fail the build on high severity." },
      { id: "t6", type: "review", title: "Audit your own app with AI plus manual review", est: 180, detail: "Fix five real issues. Record the false positives too." }
    ],
    deliverable: "An agent threat model, a hardened pipeline and an audit report.",
    gate: "You can demonstrate an attack on your own system and the control that stops it.",
    resources: [
      { t: "Copilot prompt-injection RCE", u: "https://embracethered.com/blog/posts/2025/github-copilot-remote-code-execution-via-prompt-injection/" },
      { t: "Semgrep — AI finds vulnerabilities", u: "https://semgrep.dev/blog/2025/finding-vulnerabilities-in-modern-web-apps-using-claude-code-and-openai-codex/" },
      { t: "OWASP Top 10", u: "https://owasp.org/www-project-top-ten/" }
    ]
  },
  {
    id: "m26", week: 26, phase: "p3",
    title: "Code Review & Software Support",
    focus: "Reviewing AI code is a different sport.",
    why: "CS146S week 7: AI code looks right. Your job is finding where it is systematically wrong.",
    outcomes: [
      "Use a review rubric that catches AI-specific defects",
      "Classify recurring defects instead of fixing one-offs",
      "Generate docs that stay true",
      "Debug and bisect a regression with agent help"
    ],
    skills: ["judgment", "shipping", "ai"],
    tasks: [
      { id: "t1", type: "study", title: "Code review classics and AI review research", est: 120 },
      { id: "t2", type: "build", title: "A review rubric", est: 90, detail: "Correctness, edge cases, security, performance, tests, readability. Scored, not vibes." },
      { id: "t3", type: "drill", title: "Review ten AI-generated PRs", est: 180, detail: "Yours or open source. Log every defect by category and severity." },
      { id: "t4", type: "build", title: "Docs that cannot rot", est: 120, detail: "Runnable examples, generated API docs, ADRs from real diffs." },
      { id: "t5", type: "build", title: "Bug hunt with bisect and agents", est: 150, detail: "Reproduce, bisect, agent-assisted diagnosis, regression test." },
      { id: "t6", type: "write", title: "Top ten AI code smells and how to catch them", est: 90 }
    ],
    deliverable: "A review rubric, a defect taxonomy and a docs kit.",
    gate: "Your review finds an issue the author, human or AI, missed — with evidence.",
    resources: [
      { t: "Code Reviews: Just Do It", u: "https://blog.codinghorror.com/code-reviews-just-do-it/" },
      { t: "How to Review Code Effectively", u: "https://github.blog/developer-skills/github/how-to-review-code-effectively-a-github-staff-engineers-philosophy/" }
    ]
  },
  {
    id: "m27", week: 27, phase: "p3",
    title: "Automated App Building",
    focus: "Generate fast, then earn the right to ship.",
    why: "CS146S week 8: a prototype is twenty percent of the product. The remaining eighty percent is engineering.",
    outcomes: [
      "Go from spec to working app quickly",
      "Build a coherent design system",
      "Harden a generated app for production",
      "Write the checklist for the last twenty percent"
    ],
    skills: ["typescript", "ai", "shipping", "judgment"],
    tasks: [
      { id: "t1", type: "study", title: "AI app generation and design systems", est: 90, detail: "v0 approach, component systems, and why generated UI drifts without tokens." },
      { id: "t2", type: "build", title: "Generate three variants from one spec", est: 180, detail: "Compare structure, accessibility, state handling and testability." },
      { id: "t3", type: "build", title: "A design system with rules", est: 150, detail: "Tokens, components, states, responsive rules, usage notes." },
      { id: "t4", type: "build", title: "Harden the best variant", est: 240, detail: "Tests, auth, validation, accessibility, error states, analytics." },
      { id: "t5", type: "ship", title: "Deploy to production", est: 120, detail: "Real users, error tracking, analytics, a feedback path." },
      { id: "t6", type: "write", title: "The prototype-to-production checklist", est: 90 }
    ],
    deliverable: "A generated app shipped to production with a hardening log.",
    gate: "A stranger can use the app without explanation, and it survives hostile input.",
    resources: [
      { t: "v0", u: "https://v0.dev/" },
      { t: "Next.js Learn", u: "https://nextjs.org/learn" }
    ]
  },
  {
    id: "m28", week: 28, phase: "p3",
    title: "Ops for AI Systems",
    focus: "Watch quality, not just uptime.",
    why: "CS146S week 9: AI systems fail softly. Metrics look green while answers get worse.",
    outcomes: [
      "Trace prompts, tools, tokens and cost",
      "Run online evals on sampled traffic",
      "Alert on quality drift",
      "Handle an AI incident with a runbook"
    ],
    skills: ["ai", "systems", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "SRE, OpenTelemetry and AI operations", est: 150, detail: "Traces, spans, SLIs, and how LLM systems break differently." },
      { id: "t2", type: "build", title: "Instrument an LLM app", est: 180, detail: "Spans for prompts, tools, tokens, cost and latency. Correlate with request IDs." },
      { id: "t3", type: "build", title: "Online evals on sampled traffic", est: 180, detail: "Sample, judge, store, alert. Include a human review queue for disagreements." },
      { id: "t4", type: "build", title: "Dashboards for quality and money", est: 120, detail: "p95 latency, cost per request, error rate, eval score, token usage." },
      { id: "t5", type: "drill", title: "Game day", est: 150, detail: "Simulate model outage, rate limit, bad prompt deploy. Follow the runbook, time the recovery." },
      { id: "t6", type: "write", title: "Runbook and postmortem template", est: 90 }
    ],
    deliverable: "An instrumented AI service, a dashboard, a runbook and a postmortem.",
    gate: "You detect a silent quality regression within twenty-four hours.",
    resources: [
      { t: "Google SRE Book", u: "https://sre.google/sre-book/introduction/" },
      { t: "OpenTelemetry", u: "https://opentelemetry.io/docs/" },
      { t: "Resolve AI", u: "https://resolve.ai/" }
    ]
  }
);
