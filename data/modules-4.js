/* Modules 19–24 — Arc 04 (p3): Tony Stark & AI Consulting */
window.CURRICULUM.modules.push(
  {
    id: "m19", week: 19, phase: "p3",
    title: "Multi-Agent Orchestration, Fine-Tuning & Model Economics",
    focus: "Choose the simplest architecture that passes the eval, then make it cheap enough to run.",
    why: "Multi-agent systems and fine-tunes are expensive answers to questions a workflow or a better prompt might solve. You will measure both against a single-agent baseline and build a router that spends money only where quality demands it.",
    outcomes: [
      "Decide between workflow, single agent, subagents and fine-tuning with evidence",
      "Build an orchestrator with explicit handoff contracts, budgets and traces",
      "Route tasks across cheap, frontier and local models by measured quality",
      "Evaluate whether LoRA/SFT beats prompting or RAG on your own data"
    ],
    skills: ["agents", "production", "python"],
    cert: "c08",
    sideProjectBridge: "Route your side project's cheap tasks to a local or small model and keep the frontier model for the hard 10%; measure the cost difference.",
    tasks: [
      { id: "t1", type: "study", title: "Single agent, subagents or workflow?", est: 120, detail: "Anthropic's production lessons, when orchestration multiplies cost, and a decision matrix by task properties." },
      { id: "t2", type: "build", title: "Orchestrator and three specialist subagents", est: 210, detail: "Typed handoffs, shared artifact store, per-agent budgets, timeouts, failure handoff and a full trace." },
      { id: "t3", type: "drill", title: "Model routing and unit economics", est: 240, detail: "Twenty tasks across cheap, frontier and local models; quality, tokens, cost and latency; rules plus fallback." },
      { id: "t4", type: "drill", title: "Does LoRA/SFT beat prompting or RAG?", est: 180, detail: "A clean 200-example dataset, a small LoRA or hosted fine-tune, a holdout comparison and a maintenance memo." },
      { id: "t5", type: "build", title: "Evaluate the orchestrator against a single agent", est: 180, detail: "Same tasks and tools, measure success, cost, latency, steps and human interventions; find where multi-agent loses." },
      { id: "t6", type: "cert", title: "c08 and the model economics memo", est: 180, detail: "Complete the Hugging Face LLM course assessment, then write cost per 1k requests, margin and break-even." }
    ],
    deliverable: "An orchestrated multi-agent system, a model-routing matrix and a fine-tuning decision memo, all compared to a single-agent baseline.",
    gate: "The orchestrator beats the single agent on at least one metric without exceeding its cost cap, or you can defend why it does not; the router's savings are measured, not assumed.",
    resources: [
      { t: "Anthropic — Multi-agent research system", u: "https://www.anthropic.com/engineering/multi-agent-research-system" },
      { t: "Anthropic — Building effective agents", u: "https://www.anthropic.com/engineering/building-effective-agents" },
      { t: "Hugging Face LLM Course", u: "https://huggingface.co/learn/llm-course" },
      { t: "PEFT / LoRA docs", u: "https://huggingface.co/docs/peft" }
    ]
  },
  {
    id: "m20", week: 20, phase: "p3",
    title: "AI Consulting I: Workflow Discovery, ROI & Architecture Memos",
    focus: "Find the real bottleneck, quantify it honestly, and write the memo a decision-maker will actually read.",
    why: "Businesses do not buy AI; they buy fewer hours, fewer errors or faster turnaround. This week you learn to find those numbers in a real workflow and to say 'don't use AI' when that is the truthful answer.",
    outcomes: [
      "Run a discovery interview that surfaces past behaviour and real costs",
      "Map a workflow and rank bottlenecks with measured or sourced numbers",
      "Build a three-scenario ROI model with explicit assumptions",
      "Write a two-page architecture memo a non-technical owner can act on"
    ],
    skills: ["consulting", "production", "agents"],
    sideProjectBridge: "Audit one workflow in your own side project or job and write the same memo; the practice is the product.",
    tasks: [
      { id: "t1", type: "study", title: "Discovery that finds the real workflow", est: 120, detail: "Past-behaviour questions, stakeholder maps, value-stream notation, baseline metrics and go/no-go criteria." },
      { id: "t2", type: "drill", title: "Audit a real business workflow", est: 180, detail: "One 45-minute interview, five to seven steps, volume, minutes, rework, tools and confidence levels." },
      { id: "t3", type: "build", title: "Three-scenario ROI model", est: 180, detail: "Time saved, error reduction, implementation and run cost, adoption sensitivity and payback months." },
      { id: "t4", type: "write", title: "The two-page client architecture memo", est: 240, detail: "Executive summary, current state, proposed system, data flow, risks, phased plan, ROI and when not to use AI." },
      { id: "t5", type: "drill", title: "Build-vs-buy and 12-month TCO", est: 210, detail: "Six weighted criteria, three real options, integration and exit costs, a recommendation with conditions." },
      { id: "t6", type: "write", title: "Red-team your own memo", est: 180, detail: "Pre-mortem, five mitigations with owners, adversarial review from finance, security and ops, then revise." }
    ],
    deliverable: "A current-state map, a three-scenario ROI model and a two-page client architecture memo for a real workflow.",
    gate: "The business owner can explain the proposed change, the expected payback and the top risk in their own words after reading the memo.",
    resources: [
      { t: "The Mom Test", u: "https://www.momtestbook.com/" },
      { t: "NIST AI Risk Management Framework", u: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { t: "Anthropic — Building effective agents", u: "https://www.anthropic.com/engineering/building-effective-agents" }
    ]
  },
  {
    id: "m21", week: 21, phase: "p3",
    title: "AI Consulting II: Scoping, Rapid Prototypes & Client Delivery",
    focus: "Turn a promising conversation into a bounded, priced, privacy-safe engagement that ships.",
    why: "The gap between a good demo and a paid engagement is scope, governance and handover. This week you build the commercial and operational scaffolding around the technical work.",
    outcomes: [
      "Write a scope and SOW with acceptance criteria, exclusions and change control",
      "Build a time-boxed discovery prototype that measures one workflow",
      "Apply data minimisation, retention and a DPIA-lite to a real engagement",
      "Set an SLA, pitch to a decision-maker and hand over a delivery pack"
    ],
    skills: ["consulting", "fullstack", "production"],
    sideProjectBridge: "Productise one thing you already built: write the offer, the demo script and the handover checklist for your side project.",
    tasks: [
      { id: "t1", type: "write", title: "Scope, SOW and pricing", est: 120, detail: "Deliverables, acceptance criteria, milestones, exclusions, client dependencies, change control and three pricing models." },
      { id: "t2", type: "build", title: "The 48-hour discovery prototype", est: 180, detail: "One workflow, anonymised data, happy path, a five-step demo script and measurements on ten examples." },
      { id: "t3", type: "drill", title: "Data privacy and governance basics", est: 240, detail: "Data map, PII classification, minimisation, redaction, retention, DPIA-lite, vendor terms and a tested delete path." },
      { id: "t4", type: "write", title: "Reliability SLA and support model", est: 180, detail: "Availability and latency targets, error budget, measurement, severities, response times, exclusions and model-deprecation clauses." },
      { id: "t5", type: "drill", title: "Pitch to a non-technical decision-maker", est: 180, detail: "Five slides, a three-minute script in business language, a recorded run and five handled objections." },
      { id: "t6", type: "ship", title: "Client delivery pack and handover", est: 180, detail: "Runbook, architecture, access transfer, training, acceptance checklist, known issues and next-step proposal." }
    ],
    deliverable: "A complete client pack: SOW, discovery prototype, privacy assessment, SLA, pitch deck and handover runbook.",
    gate: "A non-technical decision-maker can repeat the offer, price and next step after a three-minute pitch; the prototype's demo data contains no real PII.",
    resources: [
      { t: "GDPR checklist", u: "https://gdpr.eu/checklist/" },
      { t: "NIST AI RMF", u: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { t: "Google SRE — SLOs", u: "https://sre.google/sre-book/service-level-objectives/" }
    ]
  },
  {
    id: "m22", week: 22, phase: "p3",
    title: "Flagship Capstone I: Spec, Architecture & Core Engine",
    focus: "Combine two pillars into one system whose hardest path works end to end.",
    why: "A flagship is not a bigger tutorial. It is a system with a real user, a risky core, measured behaviour and a story. This week you build the spine and prove the riskiest assumption.",
    outcomes: [
      "Write an RFC with non-goals, interfaces, budgets and a threat model",
      "Stand up a repo skeleton whose contracts and CI work before features",
      "Build the hardest vertical slice with real data and instrumentation",
      "Create an eval and benchmark harness that can judge the flagship"
    ],
    skills: ["agents", "vision", "fullstack"],
    sideProjectBridge: "Make your flagship the side project you actually want to keep running; choose pillars that reuse W01–W21 artifacts instead of starting over.",
    tasks: [
      { id: "t1", type: "write", title: "Flagship RFC, threat model and eval plan", est: 120, detail: "Two pillars, one user, non-goals, interfaces, failure modes, cost/latency budgets and twenty eval cases." },
      { id: "t2", type: "build", title: "Architecture skeleton and contracts", est: 180, detail: "Repo layout, versioned interfaces, Docker Compose, CI on an empty skeleton and ADR-001." },
      { id: "t3", type: "build", title: "Core engine vertical slice", est: 240, detail: "The hardest path with real data, one graceful degradation, per-step latency and cost, and a user walkthrough." },
      { id: "t4", type: "build", title: "Eval and benchmark harness", est: 240, detail: "Twenty-five cases, deterministic checks, a judge, p50/p95 latency, cost per request and a failure gallery." },
      { id: "t5", type: "drill", title: "Failure injection and observability", est: 180, detail: "Model timeout, rate limit, malformed output, database down and empty retrieval; retries, circuit breakers, traces." },
      { id: "t6", type: "write", title: "Build log and demo script", est: 180, detail: "Decisions, dead ends, measurements, open gaps, a three-minute script and a rough recorded run." }
    ],
    deliverable: "A flagship repo with an RFC, architecture skeleton, working core slice, eval harness and measured latency/cost baseline.",
    gate: "A stranger can run the core slice from the README, and you can state the flagship's riskiest assumption plus the evidence that it works.",
    resources: [
      { t: "Google — Design docs", u: "https://www.industrialempathy.com/posts/design-docs-at-google/" },
      { t: "OWASP Threat Dragon", u: "https://owasp.org/www-project-threat-dragon/" },
      { t: "OpenTelemetry docs", u: "https://opentelemetry.io/docs/" }
    ]
  },
  {
    id: "m23", week: 23, phase: "p3",
    title: "Flagship Capstone II: Evals, Hardening & Public Launch",
    focus: "Turn a working system into a defensible one, then show it to the world.",
    why: "Launch quality is mostly subtraction: fix the few failures that matter, remove the claims you cannot prove, and make the demo honest. This is the week the flagship becomes a credential.",
    outcomes: [
      "Run repeatable evals and latency/cost benchmarks with variance reported",
      "Fix the top failure modes and keep them fixed with regression cases",
      "Deploy with backups, alerts, a rollback drill and a security review",
      "Publish a 3-minute demo and a technical breakdown with reproducible numbers"
    ],
    skills: ["production", "fullstack", "agents"],
    sideProjectBridge: "Treat the launch as part of the side project's life, not a school deadline: the demo, runbook and eval report are what future users and clients see.",
    tasks: [
      { id: "t1", type: "drill", title: "Repeatable eval and latency benchmark", est: 120, detail: "Three runs, variance, p50/p95/p99 under two concurrency levels, cost per request, comparison to W22." },
      { id: "t2", type: "drill", title: "Fix the top five failure modes", est: 240, detail: "Cluster failures, rank by impact × frequency, write a failing case per fix and prove before/after." },
      { id: "t3", type: "build", title: "Production deploy, backups and rollback", est: 210, detail: "Provision database and secrets, migration job, health checks, five alerts, restore drill and timed rollback." },
      { id: "t4", type: "build", title: "Security and privacy review", est: 180, detail: "Re-test authz, rate limits, injection, secrets and dependencies; check PII retention and deletion; record residual risk." },
      { id: "t5", type: "ship", title: "The three-minute walkthrough", est: 180, detail: "Problem, live demo, architecture, eval numbers, one honest limitation, captions and a clear next step." },
      { id: "t6", type: "write", title: "Deep technical breakdown and launch", est: 180, detail: "A 1,500-word post with diagrams, tradeoffs, eval table, failures and links; publish and request peer review." }
    ],
    deliverable: "A deployed flagship with a benchmark report, hardened security posture, rollback evidence, demo video and published technical breakdown.",
    gate: "The eval report reproduces from a clean checkout, the rollback drill completes in under ten minutes, and every number in the demo traces to a committed artifact.",
    resources: [
      { t: "Google SRE Workbook — Postmortems", u: "https://sre.google/workbook/postmortem-culture/" },
      { t: "OWASP ASVS", u: "https://owasp.org/www-project-application-security-verification-standard/" },
      { t: "OpenTelemetry docs", u: "https://opentelemetry.io/docs/" }
    ]
  },
  {
    id: "m24", week: 24, phase: "p3",
    title: "Portfolio, Certificates & Consulting Launchpad",
    focus: "Make the proof legible: one positioning, three case studies, all credentials, one offer.",
    why: "Work that cannot be found does not compound. This week you turn 23 weeks of artifacts into a portfolio, a credential wall and a consulting pipeline that can run without another course.",
    outcomes: [
      "State a specific positioning backed by three proof pillars",
      "Publish a portfolio with real case studies, demos and metrics",
      "Verify and display every earned certificate with credential URLs",
      "Leave with a productised offer, outreach kit and 90-day cadence"
    ],
    skills: ["consulting", "production"],
    sideProjectBridge: "Your side project becomes case study #1: write the problem, baseline, intervention and measured result while the details are fresh.",
    tasks: [
      { id: "t1", type: "write", title: "Positioning and the three proof pillars", est: 150, detail: "One-line thesis, three evidence-backed pillars, three audience bios and a ten-gap audit of the current site." },
      { id: "t2", type: "build", title: "Upgrade olisemeka.dev", est: 210, detail: "Home, three case studies, certificates, writing and contact; proof links, Lighthouse, SEO and accessibility." },
      { id: "t3", type: "build", title: "LinkedIn and the verified certificate wall", est: 210, detail: "Headline, about, featured links, every credential URL checked, two case-study posts, five recommendations requested." },
      { id: "t4", type: "write", title: "Two business AI consulting case studies", est: 210, detail: "Problem, baseline, intervention, measured outcome, architecture, ROI, what you would change; permission and anonymisation." },
      { id: "t5", type: "write", title: "Productised offer and outreach kit", est: 180, detail: "Three offers with scope and price, a twenty-target list, a 120-word email and a weekly pipeline cadence." },
      { id: "t6", type: "write", title: "The 90-day Tony Stark lab cadence", est: 180, detail: "Weekly deep-work and shipping blocks, output metrics, three quarterly themes and a scheduled first review." }
    ],
    deliverable: "An upgraded olisemeka.dev, a verified certificate wall, two published consulting case studies, a productised offer and a 90-day operating cadence.",
    gate: "Every claim on the site links to evidence, every certificate has a working credential URL, and the offer can be explained in one sentence with a price range.",
    resources: [
      { t: "Anthropic Academy", u: "https://anthropic.skilljar.com/" },
      { t: "Hugging Face Learn", u: "https://huggingface.co/learn" },
      { t: "Patrick McKenzie — Don't end the week with nothing", u: "https://training.kalzumeus.com/newsletters/archive/do-not-end-the-week-with-nothing" }
    ]
  }
);
