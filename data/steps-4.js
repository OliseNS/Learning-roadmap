/* Concise task steps for modules m19-m24 (Arc 04), loaded as a classic script.
   Full per-step detail, checks and reading live in data/briefs-4.js. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  "m19.t1": {
    steps: [
      "Read Anthropic's multi-agent research system post and 'Building effective agents', and list the three conditions where multi-agent actually pays for itself.",
      "Skim the Hugging Face LLM course chapters on fine-tuning and preference alignment, and write when fine-tuning beats prompting or RAG.",
      "Write a decision matrix: task shape, latency sensitivity, cost ceiling, data privacy, quality floor, and the simplest architecture that passes."
    ],
    evidence: "notes/orchestration-decision.md with the three multi-agent conditions, the fine-tune map and a completed decision matrix."
  },

  "m19.t2": {
    steps: [
      "Define a delegation contract: task, inputs, output schema, allowed tools, token/cost budget and deadline for each specialist.",
      "Implement an orchestrator with three specialists (researcher, builder, reviewer) and a shared artifact store keyed by run id.",
      "Add per-agent budgets, max turns, timeouts and a failure handoff; trace every delegation and result.",
      "Run five real tasks and record success, cost, latency, duplicate work and human interventions."
    ],
    evidence: "Three typed specialist contracts, a working orchestrator with an artifact store, budget/timeout tests and a five-run report."
  },

  "m19.t3": {
    steps: [
      "Pick twenty tasks with known good answers and a shared rubric; freeze the prompts before comparing models.",
      "Run every task on a cheap model, a frontier model and a local model; record quality, input/output tokens, cost and latency.",
      "Build routing rules by task class with a confidence check and a frontier fallback on error or low confidence.",
      "Compare routed cost and quality against always-frontier and always-cheap; choose a default with a quality floor."
    ],
    evidence: "A 20-task, three-model results matrix, a working router with fallback, and a cost/quality decision with a stated quality floor."
  },

  "m19.t4": {
    steps: [
      "Read the PEFT/LoRA docs and write a when-to-fine-tune checklist covering format, tone, latency, privacy, data volume and maintenance.",
      "Build a 200-example instruction dataset from your domain, split train/validation, and audit it for leakage and label noise.",
      "Run a small LoRA or a hosted fine-tune with a fixed seed, then evaluate it against prompting and RAG on the same twenty holdout cases.",
      "Write a memo: did it beat the baseline, on which cases, at what serving and maintenance cost, and what you recommend."
    ],
    evidence: "A clean instruction dataset, a reproducible LoRA/fine-tune run, a holdout comparison against prompting and RAG, and a decision memo."
  },

  "m19.t5": {
    steps: [
      "Run the same fifteen tasks through the single-agent baseline and the orchestrator with identical tools and prompts.",
      "Measure success, cost, latency, steps and human interventions for both arms, with variance across three runs.",
      "Categorize failures and identify the task types where multi-agent hurts.",
      "Choose the default architecture with evidence and document when to escalate to orchestration."
    ],
    evidence: "A three-run single-agent vs orchestrator comparison, failure categories and an architecture decision with an escalation trigger."
  },

  "m19.t6": {
    steps: [
      "Complete the Hugging Face LLM course assessment and save the certificate and credential URL.",
      "Write a model economics memo: cost per 1,000 requests, gross margin at your price, break-even volume and the top three cost risks.",
      "Present the memo in five slides to a peer and record the three questions you could not answer."
    ],
    evidence: "The c08 credential URL, an economics memo with formulas and a five-slide summary with recorded open questions."
  },

  "m20.t1": {
    steps: [
      "Read the first three chapters of The Mom Test and write ten discovery questions about past behavior, not hypotheticals.",
      "Read the NIST AI Risk Management Framework overview and define five go/no-go criteria for an AI project.",
      "Write a one-page discovery template: trigger, steps, handoffs, systems, volume, cycle time, error/rework and cost."
    ],
    evidence: "notes/discovery-playbook.md with ten past-behavior questions, five go/no-go criteria and a one-page discovery template."
  },

  "m20.t2": {
    steps: [
      "Find a real small business and book a 45-minute interview; say you are learning, not selling, and ask permission to take notes.",
      "Map five to seven steps and capture volume per day, minutes per step, error/rework rate, tools and who does the work.",
      "Validate the numbers with a second person or a sample of records, and label each with high, medium or low confidence.",
      "Write a one-page current-state map with the bottlenecks ranked by time, cost and error impact."
    ],
    evidence: "Interview notes, a one-page current-state map with sourced numbers and confidence labels, and the owner's corrections."
  },

  "m20.t3": {
    steps: [
      "Build a Python or spreadsheet ROI model with volume, minutes saved, loaded hourly cost, error reduction, implementation and run cost.",
      "Add low, base and high scenarios plus sensitivity on adoption rate and accuracy; show payback months and 12-month ROI.",
      "Include human review time and maintenance as first-class costs, not footnotes.",
      "Have someone challenge three assumptions, then revise the ranges and write an assumption log."
    ],
    evidence: "A three-scenario ROI model with a sensitivity table, review/maintenance costs, and an assumption log with challenges."
  },

  "m20.t4": {
    steps: [
      "Draft the two-page memo: executive summary, current state, proposed change, architecture, data flow, risks, phased plan and ROI.",
      "Add a simple architecture diagram and a short 'when not to use AI' section.",
      "Ask AI for a clarity and missing-risk critique, then revise without adding length.",
      "Send the memo to the business owner, capture their questions and annotate what was unclear."
    ],
    evidence: "A two-page client memo with diagram, ROI, risks and a non-AI alternative, plus the owner's questions and the resulting edits."
  },

  "m20.t5": {
    steps: [
      "Define six weighted criteria: fit, time-to-value, 12-month TCO, lock-in, security/data residency and support.",
      "Evaluate three real options: buy a vendor product, build custom, and a hybrid; collect pricing, docs and contract terms.",
      "Build a 12-month TCO including integration, ops, training, support and exit cost.",
      "Write a recommendation with the conditions that would change it."
    ],
    evidence: "A weighted build-vs-buy matrix, a 12-month TCO for three options and a recommendation with reversal conditions."
  },

  "m20.t6": {
    steps: [
      "Run a pre-mortem: assume the project failed after six months and list ten plausible causes.",
      "Map the top five causes to mitigations, owners and checkpoints in the memo.",
      "Run a 30-minute adversarial review with a peer or AI playing CFO, CISO and ops lead in turn.",
      "Revise the memo and record what changed because of the review."
    ],
    evidence: "A ten-cause pre-mortem, five owned mitigations, an objection log and a revised memo with a changelog."
  },

  "m21.t1": {
    steps: [
      "Read a sample statement of work and a fixed-fee vs time-and-materials explainer; note where each model shifts risk.",
      "Write the scope: deliverables, acceptance criteria, milestones, exclusions, assumptions, client dependencies and change control.",
      "Price the work three ways (fixed, T&M, retainer), choose one and write the rationale and the risk buffer."
    ],
    evidence: "A reusable SOW template with acceptance criteria, exclusions, dependencies, change control and a priced model with rationale."
  },

  "m21.t2": {
    steps: [
      "Pick one workflow and one success metric, and write a five-step demo script before building.",
      "Build the prototype in 48 hours with anonymised or synthetic data, happy path only, and no hidden hardcoded answers.",
      "Measure latency and quality on ten examples and record both the good and the bad.",
      "Demo to two people and capture questions, objections and the moment they leaned in."
    ],
    evidence: "A working prototype on anonymised data, a five-step demo script, a ten-example measurement table and demo feedback notes."
  },

  "m21.t3": {
    steps: [
      "Build a data map: what data, where it comes from, where it is stored, who accesses it, how long it is kept.",
      "Classify PII and sensitive data, then apply minimisation, redaction, encryption and least-privilege access.",
      "Draft a DPIA-lite: purpose, necessity, risks to individuals, mitigations and residual risk; review vendor terms and cross-border transfers.",
      "Add a deletion and export path and test it end to end, including backups and vendor-side data."
    ],
    evidence: "A data map, PII classification with redaction, a DPIA-lite, vendor terms review and a tested deletion/export path."
  },

  "m21.t4": {
    steps: [
      "Define availability, latency, quality and support hours, tied to the business impact rather than an arbitrary 99.99%.",
      "Set an error budget and a measurement plan using synthetic checks, logs and a monthly report.",
      "Write incident severities, response times, a communication template and service credits or remedies.",
      "Review with a lawyer or experienced peer, simplify, and add a model-deprecation clause."
    ],
    evidence: "A one-page SLA with measurement, error budget, severities, comms template, remedies and a model-deprecation clause."
  },

  "m21.t5": {
    steps: [
      "Build five slides: problem, cost of inaction, proposed system, proof/metrics, plan and price.",
      "Write a three-minute script in business language and remove every term the buyer would not use.",
      "Record the pitch, review for filler and jargon, and re-record once.",
      "Present to a non-technical friend and handle five objections without defensiveness."
    ],
    evidence: "Five slides, a sub-three-minute recording, and notes from a non-technical listener with five handled objections."
  },

  "m21.t6": {
    steps: [
      "Assemble the delivery pack: README, runbook, architecture, access transfer, training notes and support contacts.",
      "Walk the acceptance checklist against the SOW and log known issues with severity and workaround.",
      "Run the handover session, record it, and collect written feedback.",
      "Send the invoice and a next-step proposal, then archive the engagement folder."
    ],
    evidence: "A complete delivery pack, a signed or written acceptance against the SOW, a recorded handover and a sent invoice plus next-step proposal."
  },

  "m22.t1": {
    steps: [
      "Choose two pillars and one user, then write the problem, the demo sentence and the non-goals.",
      "Write the RFC: architecture diagram, interfaces between pillars, data flow, failure modes, cost and latency budgets.",
      "Add a threat model and an eval plan with twenty cases and acceptance thresholds."
    ],
    evidence: "docs/flagship-rfc.md, a threat model and a twenty-case eval plan with the riskiest assumption named."
  },

  "m22.t2": {
    steps: [
      "Create the repo layout: apps/api, apps/web, packages/contracts, infra and evals, with a README at the root.",
      "Define and version the interfaces between pillars: event schemas, HTTP contracts or queue messages.",
      "Stand up Docker Compose and CI (lint, types, tests) on the empty skeleton before adding features.",
      "Write ADR-001 with the one tradeoff you expect to revisit."
    ],
    evidence: "A running skeleton with versioned contracts, green CI on an empty feature set and ADR-001."
  },

  "m22.t3": {
    steps: [
      "Implement the hardest path end to end with real data; stub only external paid services.",
      "Add error handling and one graceful degradation path for the most likely failure.",
      "Instrument latency and cost per step, and record a baseline run.",
      "Demo the slice to one person and log every point of confusion."
    ],
    evidence: "A working cross-pillar slice on real data, a tested degradation path, a latency/cost baseline and a user walkthrough with confusions logged."
  },

  "m22.t4": {
    steps: [
      "Build a 25-case golden set including eight failures observed during the slice.",
      "Add deterministic checks and one judge for the qualities that need judgment; set thresholds before running.",
      "Benchmark p50/p95 latency and cost per request, and build a failure gallery with images or traces.",
      "Wrap it in a single make eval command that writes a versioned report."
    ],
    evidence: "A 25-case golden set, a one-command eval report, a benchmark table with conditions and a failure gallery."
  },

  "m22.t5": {
    steps: [
      "Inject five failures: model timeout, rate limit, malformed output, database down and empty retrieval.",
      "Verify retries, circuit breakers, fallbacks and user messages; fix the worst gap.",
      "Trace each failure and write the timeline from trigger to recovery.",
      "Keep five regression tests for the failures and add them to CI."
    ],
    evidence: "A five-failure chaos log with traces and recovery times, one fixed gap and five regression tests in CI."
  },

  "m22.t6": {
    steps: [
      "Write the build log: decisions, dead ends, measurements, open gaps and what you would do next.",
      "Write a three-minute demo script with timestamps and the one number that matters.",
      "Record a rough demo, watch it, and fix the three worst issues in flow or clarity.",
      "Update the README and a portfolio stub with the current state and next milestone."
    ],
    evidence: "A build log with decisions and measurements, a three-minute script, a rough demo recording and an updated README plus portfolio stub."
  },

  "m23.t1": {
    steps: [
      "Freeze the code and seed, run the eval three times, and record mean and variance for quality, latency and cost.",
      "Benchmark p50/p95/p99 latency and cost per request at one and ten concurrent users.",
      "Compare against the W22 baseline and list every regression with a suspected cause."
    ],
    evidence: "A benchmark report with three runs, variance, p50/p95/p99 at two concurrency levels and a regression list."
  },

  "m23.t2": {
    steps: [
      "Cluster eval failures into at most five categories with counts and representative traces.",
      "Rank the top five fixes by impact times frequency, and write a failing case for each.",
      "Fix, rerun the full eval, and prove the improvement without regressing other categories.",
      "Document before/after per category and the remaining failures you are accepting."
    ],
    evidence: "A five-category failure table, five regression cases, a before/after eval score and an accepted-failure list."
  },

  "m23.t3": {
    steps: [
      "Provision the production database, secrets, domain and TLS; make migrations a deploy step with a backup before change.",
      "Deploy the app and worker, add health/readiness checks and alerts for 5xx, latency and cost.",
      "Verify backups by restoring into staging, and record the time and row counts.",
      "Deploy a bad release, roll back to the previous version and record the time and commands."
    ],
    evidence: "A live deployment with health checks and owned alerts, a verified staging restore and a timed rollback log."
  },

  "m23.t4": {
    steps: [
      "Re-run the threat model and test authz, rate limits, injection, secrets and dependencies against the live system.",
      "Check PII retention, logging, deletion and vendor data flow; fix anything that leaks more than necessary.",
      "Fix the top five findings and document residual risk with an owner for each accepted item.",
      "Add secrets scanning and a dependency audit to CI."
    ],
    evidence: "A current security checklist with test results, five fixes, a residual-risk table with owners and CI secret/dependency scans."
  },

  "m23.t5": {
    steps: [
      "Write the three-minute script: problem, live demo, architecture, eval numbers, one honest limitation and the ask.",
      "Record with captions, showing real data and one failure or boundary honestly.",
      "Edit, add chapter markers and publish to YouTube or Loom with a clear title and description.",
      "Share with five people and collect specific feedback."
    ],
    evidence: "A public captioned three-minute demo showing a real run and one limitation, plus five shares and three feedback notes."
  },

  "m23.t6": {
    steps: [
      "Write a 1,500-word technical breakdown: architecture, tradeoffs, eval table, failures and next steps.",
      "Add diagrams and short code excerpts, and link the repo, demo and eval report.",
      "Publish on olisemeka.dev and LinkedIn, then ask three peers for a technical review."
    ],
    evidence: "A published 1,500-word breakdown with diagrams, reproducible numbers, working links and three peer-review requests."
  },

  "m24.t1": {
    steps: [
      "List three proof pillars: agents/MCP, vision/edge and production full-stack plus consulting, each with one artifact and one number.",
      "Write a one-line thesis and a 100-word bio for three audiences: recruiter, client and peer.",
      "Audit your current site and LinkedIn against the thesis and list ten gaps."
    ],
    evidence: "A positioning note with three evidenced pillars, three audience bios and a ten-item gap list."
  },

  "m24.t2": {
    steps: [
      "Rebuild olisemeka.dev around the thesis: home, three case studies, certificates, writing and contact.",
      "Add proof to each case study: demo video, metrics, repo link and certificate credential URLs.",
      "Fix performance, SEO and accessibility: Lighthouse above 90, meta tags, sitemap and keyboard navigation.",
      "Deploy, add analytics and test the contact form from a real device."
    ],
    evidence: "A live site with three case studies, proof links, Lighthouse scores above 90 and a tested contact form."
  },

  "m24.t3": {
    steps: [
      "Update the LinkedIn headline, about and featured section with the thesis and three proof links.",
      "Add every earned certificate with its credential URL and verify each link.",
      "Publish two case-study posts: problem, baseline, intervention, result and one lesson.",
      "Ask five people for recommendations and log the requests."
    ],
    evidence: "An updated LinkedIn profile, a verified certificate wall with working URLs, two published case-study posts and five recommendation requests."
  },

  "m24.t4": {
    steps: [
      "Pick two real engagements or side projects and write problem, baseline, intervention and measured result for each.",
      "Add an architecture diagram, cost/ROI and a 'what I would do differently' section.",
      "Get permission from the client or peer, anonymise where needed, and remove confidential details.",
      "Publish both and link them from the site, LinkedIn and your proposal."
    ],
    evidence: "Two published case studies with baseline, intervention, measured result, diagram, cost and a lesson, plus permission or anonymisation."
  },

  "m24.t5": {
    steps: [
      "Define three offers: a fixed-fee workflow audit, a fixed-fee discovery prototype and a build/retainer range.",
      "Write scope, deliverables, exclusions and acceptance criteria for each offer.",
      "Build a 20-target list and a 120-word outreach email; personalise five.",
      "Set a weekly outreach cadence and a simple CRM sheet with stage, next action and date."
    ],
    evidence: "A three-offer sheet with scope and prices, a 20-target list, a personalised outreach email and a CRM with a weekly cadence."
  },

  "m24.t6": {
    steps: [
      "Design the weekly cadence: four deep-work blocks, one shipping block, one learning block and one review.",
      "Define monthly and quarterly metrics: shipped artifacts, eval improvements, conversations, proposals and revenue.",
      "Write the 90-day plan with three themes and one flagship improvement.",
      "Put the plan in the repo README and calendar, and schedule the first monthly review."
    ],
    evidence: "A cadence document, a calendar screenshot with the blocks and first review, a 90-day plan with three themes and a metrics table."
  }

});
