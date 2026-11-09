/* Modules 29–36 — Phase 4 (Production) and Phase 5 (Mastery) */
window.CURRICULUM.modules.push(
  {
    id: "m29", week: 29, phase: "p4",
    title: "Evals That Change Decisions",
    focus: "Evals are tests for non-deterministic systems.",
    why: "Without evals you are guessing whether the last change helped. With bad evals you are guessing confidently.",
    outcomes: [
      "Build datasets from real failures, not imagination",
      "Calibrate an LLM judge against human labels",
      "Cluster errors into fixable categories",
      "Gate deploys on eval results"
    ],
    skills: ["ai", "shipping", "judgment"],
    tasks: [
      { id: "t1", type: "study", title: "Hamel on evals and LLM-as-judge", est: 150, detail: "Read both essays. Note where a judge is the wrong tool." },
      { id: "t2", type: "build", title: "A dataset from real logs", est: 180, detail: "One hundred cases, stratified by difficulty and failure mode. Include the ugly ones." },
      { id: "t3", type: "build", title: "A judge you can defend", est: 150, detail: "Rubric, pairwise comparison, human calibration on thirty cases, agreement rate." },
      { id: "t4", type: "drill", title: "Error analysis", est: 120, detail: "Cluster failures, quantify each cluster, pick the top three fixes." },
      { id: "t5", type: "build", title: "Eval CI", est: 150, detail: "Regression thresholds, flake handling, cost budget, a dashboard humans read." },
      { id: "t6", type: "write", title: "Eval strategy: what you measure and what you deliberately do not", est: 90 }
    ],
    deliverable: "An eval suite, a calibration report and a CI gate.",
    gate: "An eval catches a real regression before a user does.",
    resources: [
      { t: "Hamel — Evals", u: "https://hamel.dev/blog/posts/evals/" },
      { t: "Hamel — LLM-as-judge", u: "https://hamel.dev/blog/posts/llm-judge/" },
      { t: "OpenAI Evals", u: "https://github.com/openai/evals" }
    ]
  },
  {
    id: "m30", week: 30, phase: "p4",
    title: "RAG & Retrieval",
    focus: "Retrieval quality is the ceiling on answer quality.",
    why: "Most RAG failures are retrieval failures. The model gets blamed for a search problem.",
    outcomes: [
      "Choose chunking and metadata deliberately",
      "Combine keyword and vector retrieval",
      "Answer with citations or refuse",
      "Measure retrieval quality separately from answer quality"
    ],
    skills: ["ai", "systems"],
    tasks: [
      { id: "t1", type: "study", title: "RAG patterns and pgvector", est: 120, detail: "Chunking, embeddings, hybrid search, reranking, context rot." },
      { id: "t2", type: "build", title: "Ingestion pipeline", est: 180, detail: "Parse, chunk three ways, metadata, incremental updates, deletion." },
      { id: "t3", type: "build", title: "Hybrid retrieval", est: 180, detail: "BM25 plus vectors plus filters, then rerank. Compare variants." },
      { id: "t4", type: "build", title: "Answers with citations and refusals", est: 150, detail: "Every claim traceable. Say I do not know when evidence is weak." },
      { id: "t5", type: "drill", title: "Retrieval evaluation", est: 150, detail: "Recall at k, MRR, faithfulness. Iterate on one variable at a time." },
      { id: "t6", type: "write", title: "When not to use RAG", est: 60 }
    ],
    deliverable: "A retrieval service with an evaluation dashboard.",
    gate: "You can show which retrieval change improved answers, and by how much.",
    resources: [
      { t: "pgvector", u: "https://github.com/pgvector/pgvector" },
      { t: "Context Rot", u: "https://research.trychroma.com/context-rot" }
    ]
  },
  {
    id: "m31", week: 31, phase: "p4",
    title: "Agent Reliability",
    focus: "Make agents boring: bounded, observable, recoverable.",
    why: "Reliability is the difference between a demo and a product people trust with real work.",
    outcomes: [
      "Enforce step, token, time and cost budgets",
      "Put humans at the right checkpoints",
      "Make tools idempotent and failures compensable",
      "Replay a failed run from its trace"
    ],
    skills: ["ai", "systems", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "Reliability patterns and the OWASP LLM Top 10", est: 120 },
      { id: "t2", type: "build", title: "Budgets and graceful stops", est: 120, detail: "Max steps, tokens, wall clock, cost. Stop with partial results and a useful reason." },
      { id: "t3", type: "build", title: "Human-in-the-loop gates", est: 150, detail: "Approve, edit-then-apply, audit trail. Measure how often humans override." },
      { id: "t4", type: "build", title: "Idempotency and compensation", est: 150, detail: "Retries without duplicate side effects. Undo for partial failures." },
      { id: "t5", type: "drill", title: "Chaos testing", est: 150, detail: "Tool timeouts, rate limits, malformed output, context overflow. Measure recovery time." },
      { id: "t6", type: "build", title: "Trace replay", est: 120, detail: "Reproduce a failed run from logs, fix the root cause, keep the fixture." }
    ],
    deliverable: "A reliable agent harness plus a chaos report.",
    gate: "A failed run is explainable and replayable from its trace.",
    resources: [
      { t: "OWASP LLM Top 10", u: "https://genai.owasp.org/llm-top-10/" },
      { t: "Anthropic — Building Effective Agents", u: "https://www.anthropic.com/engineering/building-effective-agents" }
    ]
  },
  {
    id: "m32", week: 32, phase: "p4",
    title: "Scale & Performance",
    focus: "Latency, throughput and cost are product features.",
    why: "AI apps get expensive and slow precisely when they start being useful.",
    outcomes: [
      "Cache at the right layer with sane invalidation",
      "Move long work to queues with backpressure",
      "Find the bottleneck with a load test",
      "Model cost per user at three scales"
    ],
    skills: ["systems", "shipping", "judgment"],
    tasks: [
      { id: "t1", type: "study", title: "Caching, queueing and performance engineering", est: 120 },
      { id: "t2", type: "build", title: "Cache layers", est: 150, detail: "Prompt cache, semantic cache, HTTP cache. Explicit invalidation and staleness rules." },
      { id: "t3", type: "build", title: "Background jobs", est: 180, detail: "Queue, workers, progress, idempotency, dead letter, retries." },
      { id: "t4", type: "drill", title: "Load test to failure", est: 180, detail: "Ramp until it breaks, identify the bottleneck, fix it, run again." },
      { id: "t5", type: "drill", title: "Database and connection tuning", est: 120, detail: "Slow query log, indexes, pooling, N+1 under load." },
      { id: "t6", type: "write", title: "Capacity and cost model", est: 90, detail: "1k, 10k and 100k users. The line where the architecture must change." }
    ],
    deliverable: "A load-test report, a tuned system and a capacity model.",
    gate: "You can state your p95, cost per request and next bottleneck without checking a dashboard.",
    resources: [
      { t: "System Design Primer", u: "https://github.com/donnemartin/system-design-primer" },
      { t: "Prometheus", u: "https://prometheus.io/docs/introduction/overview/" }
    ]
  },
  {
    id: "m33", week: 33, phase: "p4",
    title: "Platform & Team Leverage",
    focus: "Multiply other engineers, not just your own output.",
    why: "Senior impact is measured in team throughput and system quality, not lines written.",
    outcomes: [
      "Automate the checks your team forgets",
      "Write standards people actually follow",
      "Build a tool someone else depends on",
      "Measure developer experience"
    ],
    skills: ["shipping", "judgment", "systems"],
    tasks: [
      { id: "t1", type: "study", title: "Platform engineering, DORA and AI review at scale", est: 120 },
      { id: "t2", type: "build", title: "Repository automation", est: 180, detail: "Templates, required checks, auto-labeling, preview environments, release notes." },
      { id: "t3", type: "build", title: "Standards that fit on a page", est: 120, detail: "ADR template, style guide, definition of done, security checklist." },
      { id: "t4", type: "build", title: "An internal tool with a user", est: 240, detail: "A library, CLI or dashboard used by at least one other person for real work." },
      { id: "t5", type: "drill", title: "Measure before and after", est: 120, detail: "Lead time, deploy frequency, review turnaround. Attribute carefully." },
      { id: "t6", type: "write", title: "Tech lead memo: three bets for next quarter", est: 90 }
    ],
    deliverable: "Tooling, standards and an impact memo.",
    gate: "Someone else ships faster because of something you built.",
    resources: [
      { t: "Google Engineering Practices", u: "https://google.github.io/eng-practices/" },
      { t: "DORA", u: "https://dora.dev/" }
    ]
  },

  {
    id: "m34", week: 34, phase: "p5",
    title: "Capstone: Spec & Build",
    focus: "One ambitious AI-native product, spec-first and eval-first.",
    why: "The capstone is the proof. It should be the best thing you have built.",
    outcomes: [
      "Write a spec a stranger could build from",
      "Design architecture, threat model and evals before code",
      "Ship a vertical slice in production shape",
      "Put it in front of real users in week one"
    ],
    skills: ["ai", "shipping", "judgment", "systems"],
    tasks: [
      { id: "t1", type: "write", title: "Capstone spec", est: 150, detail: "Problem, users, non-goals, success metrics, risks, the job to be done." },
      { id: "t2", type: "build", title: "Architecture, threat model and eval plan", est: 120, detail: "Before code. Diagrams, boundaries, failure modes, what good looks like." },
      { id: "t3", type: "build", title: "Vertical slice end to end", est: 240, detail: "One user journey, production shape: auth, data, UI, logs, deploy." },
      { id: "t4", type: "build", title: "Eval harness before more features", est: 180, detail: "Golden set, judge, CI gate. Then expand scope." },
      { id: "t5", type: "ship", title: "Ship weekly to real users", est: 240, detail: "Feedback, traces, support. Iterate on evidence." },
      { id: "t6", type: "write", title: "Build log: decisions, tradeoffs, surprises", est: 90 }
    ],
    deliverable: "A deployed vertical slice, a spec and a working eval harness.",
    gate: "A real user completes the core job without your help.",
    resources: [
      { t: "The Modern Software Developer", u: "https://themodernsoftware.dev" }
    ]
  },
  {
    id: "m35", week: 35, phase: "p5",
    title: "Capstone: Harden & Launch",
    focus: "Harden, measure, launch and tell the story.",
    why: "Shipping is a skill. So is explaining what you shipped and what you learned.",
    outcomes: [
      "Harden for failure and abuse",
      "Put quality and cost on a dashboard",
      "Run a launch and collect feedback",
      "Write a case study worth reading"
    ],
    skills: ["shipping", "judgment", "ai"],
    tasks: [
      { id: "t1", type: "build", title: "Harden the system", est: 180, detail: "Errors, rate limits, backups, rollback, load test. Fail gracefully everywhere." },
      { id: "t2", type: "build", title: "Security review and dependency audit", est: 150, detail: "Threat model, secrets, authz, injection, supply chain. Fix the top findings." },
      { id: "t3", type: "build", title: "Dashboards, alerts and a runbook", est: 120, detail: "Quality, cost, latency, errors. Every alert has an owner and an action." },
      { id: "t4", type: "build", title: "Polish for strangers", est: 150, detail: "Onboarding, empty states, docs, demo data, a 3-minute path to value." },
      { id: "t5", type: "ship", title: "Launch publicly", est: 120, detail: "Public URL, announcement, feedback channel. Watch the first 48 hours." },
      { id: "t6", type: "write", title: "Case study", est: 180, detail: "Problem, architecture, evals, results, incidents, what you would do differently." }
    ],
    deliverable: "A live product, a case study and a demo video.",
    gate: "You would put this in front of a hiring manager without caveats.",
    resources: [
      { t: "Anthropic — Context Engineering", u: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" }
    ]
  },
  {
    id: "m36", week: 36, phase: "p5",
    title: "Career & The Frontier",
    focus: "Turn the program into the next role, then specialize.",
    why: "CS146S week 10: human value moves up the stack. Position yourself there deliberately.",
    outcomes: [
      "Present three projects with evidence",
      "Tell five stories with metrics",
      "Run a real interview loop",
      "State a thesis about where the field goes"
    ],
    skills: ["judgment", "shipping", "ai"],
    tasks: [
      { id: "t1", type: "build", title: "Portfolio with three deep projects", est: 180, detail: "README, demo, tests, architecture, writeup. No tutorial clones." },
      { id: "t2", type: "write", title: "Resume and narrative", est: 120, detail: "Five stories with metrics. AI leverage, judgment, shipped outcomes." },
      { id: "t3", type: "drill", title: "Interview loop preparation", est: 240, detail: "Thirty DS&A, ten system design, ten AI engineering scenarios. Timed and recorded." },
      { id: "t4", type: "build", title: "Public body of work", est: 180, detail: "Three meaningful open-source contributions or one maintained project." },
      { id: "t5", type: "write", title: "Thesis: where software engineering goes next", est: 150, detail: "And where you intend to sit in that picture." },
      { id: "t6", type: "review", title: "Mock interviews and gap repair", est: 120, detail: "Get feedback from someone who hires. Fix the top three gaps." }
    ],
    deliverable: "Portfolio, resume, interview log and thesis essay.",
    gate: "You can defend every line on your resume and every tradeoff in your projects.",
    resources: [
      { t: "The Pragmatic Engineer", u: "https://blog.pragmaticengineer.com/" },
      { t: "Teach Yourself CS", u: "https://teachyourselfcs.com/" },
      { t: "CS146S", u: "https://themodernsoftware.dev" }
    ]
  }
);
