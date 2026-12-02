/* Deep task briefs for Arc 04 (m19–m24) — loaded after data/steps-4.js.
   Every entry layers per-step do/detail/check/read/min plus evidence, aiTip, pitfalls and terms. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  /* ---------------- m19 Multi-Agent, Fine-Tuning & Model Economics ---------------- */

  "m19.t1": {
    steps: [
      {
        do: "Read Anthropic's multi-agent research system post and 'Building effective agents', and list the three conditions where multi-agent actually pays for itself.",
        detail: "Look for breadth-first research, independent parallel work and context isolation. If your task is sequential and tightly coupled, orchestration mostly adds latency and cost.",
        check: "You can name a task where multi-agent loses and explain the mechanism.",
        read: [{ t: "Anthropic — Multi-agent research system", u: "https://www.anthropic.com/engineering/multi-agent-research-system" }],
        min: 50
      },
      {
        do: "Skim the Hugging Face LLM course chapters on fine-tuning and preference alignment, and write when fine-tuning beats prompting or RAG.",
        detail: "Fine-tuning changes behavior and format well; it is a poor way to add fresh facts. RAG adds knowledge; prompting adds instructions.",
        check: "You can place five task types on a prompt / RAG / fine-tune / workflow map with a reason.",
        read: [{ t: "Hugging Face LLM Course", u: "https://huggingface.co/learn/llm-course" }],
        min: 40
      },
      {
        do: "Write a decision matrix: task shape, latency sensitivity, cost ceiling, data privacy, quality floor, and the simplest architecture that passes.",
        detail: "Order the options from simplest to most complex: deterministic workflow, single agent, orchestrator plus subagents, fine-tune, combination.",
        check: "Each row ends in one recommendation and the evidence you would need to change it.",
        min: 30
      }
    ],
    evidence: "notes/orchestration-decision.md with the three multi-agent conditions, the fine-tune map and a completed decision matrix.",
    aiTip: "Ask AI to argue for the simplest option and to name the cost of orchestration. If a workflow passes your eval, do not build agents.",
    pitfalls: [
      "Choosing multi-agent for status rather than for measurable quality or latency.",
      "Fine-tuning before establishing a prompting or RAG baseline.",
      "Ignoring the latency multiplication: every subagent is another round trip."
    ],
    terms: [
      { t: "orchestrator", d: "The controller that decomposes work, delegates to subagents and assembles results." },
      { t: "subagent", d: "A scoped agent with its own prompt, tools and budget, invoked by an orchestrator." },
      { t: "handoff", d: "The typed payload passed from one agent to another." },
      { t: "workflow", d: "A predetermined sequence of steps, cheaper and more predictable than an agent." }
    ]
  },

  "m19.t2": {
    steps: [
      {
        do: "Define a delegation contract: task, inputs, output schema, allowed tools, token/cost budget and deadline for each specialist.",
        detail: "The contract is what prevents agents from chatting. Every handoff should produce an artifact with a schema, not a paragraph of vibes.",
        check: "Three specialist contracts exist and each output validates against a Pydantic schema.",
        min: 50
      },
      {
        do: "Implement an orchestrator with three specialists (researcher, builder, reviewer) and a shared artifact store keyed by run id.",
        detail: "Agents should communicate through artifacts, not through the orchestrator's summary. Summaries lose evidence.",
        check: "A five-step task produces artifacts that the reviewer reads directly, with no lossy re-summarization.",
        min: 80
      },
      {
        do: "Add per-agent budgets, max turns, timeouts and a failure handoff; trace every delegation and result.",
        detail: "A subagent that hangs must not hang the run. Fail the branch, preserve the artifact and let the orchestrator decide.",
        check: "A forced subagent timeout produces a typed failure, the run continues or stops cleanly and the trace shows it.",
        min: 50
      },
      {
        do: "Run five real tasks and record success, cost, latency, duplicate work and human interventions.",
        detail: "Five tasks are enough to see whether the architecture is promising. Record the ugly runs.",
        check: "A table shows the five runs and names at least one place where orchestration duplicated work.",
        min: 30
      }
    ],
    evidence: "Three typed specialist contracts, a working orchestrator with an artifact store, budget/timeout tests and a five-run report.",
    aiTip: "Use AI to draft specialist prompts, but you own the handoff schema and the budget enforcement in code. Prompts cannot enforce budgets.",
    pitfalls: [
      "Agents talking in free text with no artifact, so evidence disappears at each hop.",
      "No per-agent budget, so one runaway specialist consumes the whole run.",
      "The orchestrator paraphrasing results and dropping the citations the reviewer needs."
    ],
    terms: [
      { t: "artifact", d: "A typed, stored output that another agent can read directly." },
      { t: "handoff schema", d: "The validated shape of data passed between agents." },
      { t: "budget", d: "A hard limit on tokens, cost, steps or time for one agent or run." },
      { t: "fan-out", d: "Running several subagents in parallel over independent work." }
    ]
  },

  "m19.t3": {
    steps: [
      {
        do: "Pick twenty tasks with known good answers and a shared rubric; freeze the prompts before comparing models.",
        detail: "The comparison is only valid if the only variable is the model. Same prompt, same tools, same temperature, same seed where possible.",
        check: "The prompt hash is recorded and identical across all three arms.",
        min: 40
      },
      {
        do: "Run every task on a cheap model, a frontier model and a local model; record quality, input/output tokens, cost and latency.",
        detail: "Capture retries and failures too. A cheap model that retries three times is not cheap.",
        check: "The matrix has 60 rows and every cost is computed from actual token counts, not estimates.",
        read: [{ t: "LiteLLM routing", u: "https://docs.litellm.ai/docs/routing" }],
        min: 100
      },
      {
        do: "Build routing rules by task class with a confidence check and a frontier fallback on error or low confidence.",
        detail: "Route on properties you can detect before the call: task type, input length, required schema, risk. Do not route on the model's own confidence alone.",
        check: "The router sends at least three task classes to different models and falls back correctly on a forced error.",
        min: 60
      },
      {
        do: "Compare routed cost and quality against always-frontier and always-cheap; choose a default with a quality floor.",
        detail: "A 70% cost reduction with a 20-point quality drop is not a win. Set the floor before looking at the savings.",
        check: "A one-page decision states the floor, the savings and the tasks where routing is disabled.",
        min: 40
      }
    ],
    evidence: "A 20-task, three-model results matrix, a working router with fallback, and a cost/quality decision with a stated quality floor.",
    aiTip: "Use AI to design the matrix and analyze results; run the calls yourself with fixed prompts and caching. Verify one cost row by hand from the raw token counts.",
    pitfalls: [
      "Comparing different prompts or tool sets across models, which confounds the result.",
      "Ignoring retries, which makes the cheap model look cheaper than it is.",
      "Using stale list prices instead of the actual billed amount."
    ],
    terms: [
      { t: "model routing", d: "Sending each request to the cheapest model likely to meet the quality floor." },
      { t: "unit economics", d: "Cost and margin per request, user or task, not per month." },
      { t: "fallback", d: "A second model or path used when the first fails or is uncertain." },
      { t: "quality floor", d: "The minimum acceptable score below which savings do not count." }
    ]
  },

  "m19.t4": {
    steps: [
      {
        do: "Read the PEFT/LoRA docs and write a when-to-fine-tune checklist covering format, tone, latency, privacy, data volume and maintenance.",
        detail: "Fine-tuning is good at teaching a consistent format or style and at shrinking a prompt. It is bad at facts and at fast-changing knowledge.",
        check: "The checklist produces a clear yes or no for three example tasks.",
        read: [{ t: "PEFT / LoRA docs", u: "https://huggingface.co/docs/peft" }],
        min: 40
      },
      {
        do: "Build a 200-example instruction dataset from your domain, split train/validation, and audit it for leakage and label noise.",
        detail: "Two hundred clean examples beat two thousand scraped ones. Every example needs an input, an ideal output and a reason it is correct.",
        check: "No eval example appears in training and a sample of twenty labels is reviewed by hand.",
        min: 50
      },
      {
        do: "Run a small LoRA or a hosted fine-tune with a fixed seed, then evaluate it against prompting and RAG on the same twenty holdout cases.",
        detail: "The baseline is the whole point. A fine-tune that beats nothing is an expensive way to feel productive.",
        check: "The comparison table includes quality, cost per request and maintenance burden for all three approaches.",
        min: 60
      },
      {
        do: "Write a memo: did it beat the baseline, on which cases, at what serving and maintenance cost, and what you recommend.",
        detail: "Include the failure cases. A fine-tune that improves average quality but breaks edge cases may still be the wrong choice.",
        check: "The memo has a recommendation, a cost model and the conditions that would reverse it.",
        min: 30
      }
    ],
    evidence: "A clean instruction dataset, a reproducible LoRA/fine-tune run, a holdout comparison against prompting and RAG, and a decision memo.",
    aiTip: "Ask AI to critique the dataset for leakage and label noise before training. A fine-tune on bad labels is expensive noise.",
    pitfalls: [
      "Training on examples that also appear in the eval set.",
      "No prompting baseline, so any result looks like progress.",
      "Ignoring serving cost and the ongoing cost of re-training when data changes."
    ],
    terms: [
      { t: "LoRA", d: "Low-rank adaptation: training a small set of adapter weights instead of the full model." },
      { t: "SFT", d: "Supervised fine-tuning on input/output examples." },
      { t: "catastrophic forgetting", d: "A fine-tune degrades general ability while learning a narrow behavior." },
      { t: "holdout", d: "Examples never seen in training, used for the honest comparison." }
    ]
  },

  "m19.t5": {
    steps: [
      {
        do: "Run the same fifteen tasks through the single-agent baseline and the orchestrator with identical tools and prompts.",
        detail: "An ablation only works if one variable changes. Keep the model, tools and rubric fixed; change only the architecture.",
        check: "Both arms use the same task set, tool versions and scoring script.",
        min: 60
      },
      {
        do: "Measure success, cost, latency, steps and human interventions for both arms, with variance across three runs.",
        detail: "Single runs lie. Three runs give you a sense of variance and keep a lucky sample from deciding the architecture.",
        check: "The comparison table reports mean and range for every metric.",
        min: 50
      },
      {
        do: "Categorize failures and identify the task types where multi-agent hurts.",
        detail: "Look for duplicated work, coordination overhead, lost context and tasks that are simply sequential.",
        check: "At least two task types are marked 'single agent wins' with evidence.",
        min: 40
      },
      {
        do: "Choose the default architecture with evidence and document when to escalate to orchestration.",
        detail: "The best answer is often a router: single agent by default, orchestrator for breadth-heavy tasks.",
        check: "The decision names the default, the escalation trigger and the measured tradeoff.",
        min: 30
      }
    ],
    evidence: "A three-run single-agent vs orchestrator comparison, failure categories and an architecture decision with an escalation trigger.",
    aiTip: "Keep prompts and tools identical across arms and ask AI to check for confounders. Architecture claims need an ablation, not an anecdote.",
    pitfalls: [
      "Giving the orchestrator better tools, then attributing the win to architecture.",
      "A sample so small that one task changes the conclusion.",
      "Reporting the mean and hiding a long tail of expensive failures."
    ],
    terms: [
      { t: "ablation", d: "Removing or changing one component to measure its contribution." },
      { t: "baseline", d: "The simpler system the new architecture must beat." },
      { t: "confounder", d: "A hidden difference that explains the result instead of the variable you meant to test." },
      { t: "variance", d: "How much results move across repeated runs." }
    ]
  },

  "m19.t6": {
    steps: [
      {
        do: "Complete the Hugging Face LLM course assessment and save the certificate and credential URL.",
        detail: "The course covers transformers, fine-tuning and deployment. The certificate is free; the assessment is the requirement.",
        check: "The credential URL resolves and shows your name and the course.",
        read: [{ t: "Hugging Face LLM Course", u: "https://huggingface.co/learn/llm-course" }],
        min: 100
      },
      {
        do: "Write a model economics memo: cost per 1,000 requests, gross margin at your price, break-even volume and the top three cost risks.",
        detail: "Include retries, cache hit rate and human review time. The model bill is rarely the whole cost.",
        check: "Every number has a formula and one row is recalculated by hand.",
        min: 50
      },
      {
        do: "Present the memo in five slides to a peer and record the three questions you could not answer.",
        detail: "The unanswered questions are your next research tasks. A memo that survives a skeptical reader is an asset.",
        check: "The slides fit in five minutes and the open questions are written down.",
        min: 30
      }
    ],
    evidence: "The c08 credential URL, an economics memo with formulas and a five-slide summary with recorded open questions.",
    aiTip: "Use AI to check the unit math, then recalculate one row by hand. Ask it to find hidden costs: retries, review time, maintenance, evals.",
    pitfalls: [
      "Ignoring retries, caching and human review, which often dominate the model bill.",
      "Using list prices without the discounts or committed-use rates you actually pay.",
      "Quoting margin per request without including fixed engineering cost."
    ],
    terms: [
      { t: "unit economics", d: "Revenue and cost per unit, such as one request or one customer." },
      { t: "gross margin", d: "Revenue minus direct cost, as a percentage of revenue." },
      { t: "break-even", d: "The volume at which revenue covers fixed and variable costs." },
      { t: "token cost", d: "The billed price of input and output tokens for a model." }
    ]
  },

  /* ---------------- m20 AI Consulting I ---------------- */

  "m20.t1": {
    steps: [
      {
        do: "Read the first three chapters of The Mom Test and write ten discovery questions about past behavior, not hypotheticals.",
        detail: "Ask what they did last time, how long it took, what it cost and what went wrong. Never ask 'would you use...'.",
        check: "All ten questions ask about something that already happened.",
        read: [{ t: "The Mom Test", u: "https://www.momtestbook.com/" }],
        min: 50
      },
      {
        do: "Read the NIST AI Risk Management Framework overview and define five go/no-go criteria for an AI project.",
        detail: "Useful criteria include data availability, error tolerance, volume, human review capacity and regulatory exposure.",
        check: "Each criterion has a threshold and a way to check it during discovery.",
        read: [{ t: "NIST AI RMF", u: "https://www.nist.gov/itl/ai-risk-management-framework" }],
        min: 40
      },
      {
        do: "Write a one-page discovery template: trigger, steps, handoffs, systems, volume, cycle time, error/rework and cost.",
        detail: "The template keeps the interview concrete. Fill it live so the owner corrects numbers while the memory is fresh.",
        check: "The template has a field for confidence and source on every number.",
        min: 30
      }
    ],
    evidence: "notes/discovery-playbook.md with ten past-behavior questions, five go/no-go criteria and a one-page discovery template.",
    aiTip: "Ask AI to role-play a skeptical owner and critique your questions. Keep questions about past behavior; hypothetical answers are polite fiction.",
    pitfalls: [
      "Leading questions that pitch the solution before understanding the workflow.",
      "Interviewing someone who does not do the work and cannot give real numbers.",
      "Falling in love with the solution before establishing a baseline."
    ],
    terms: [
      { t: "discovery", d: "Structured interviews and observation to understand a workflow before proposing a change." },
      { t: "value stream", d: "The sequence of steps that turns a trigger into a delivered outcome." },
      { t: "baseline", d: "The current measured cost, time and error rate before any intervention." },
      { t: "go/no-go", d: "A pre-agreed criterion that decides whether to pursue a project." }
    ]
  },

  "m20.t2": {
    steps: [
      {
        do: "Find a real small business and book a 45-minute interview; say you are learning, not selling, and ask permission to take notes.",
        detail: "A bakery, clinic, agency or family business works. The goal is a real workflow with real numbers, not a hypothetical.",
        check: "The meeting is booked and the owner agrees to a follow-up to correct your map.",
        min: 30
      },
      {
        do: "Map five to seven steps and capture volume per day, minutes per step, error/rework rate, tools and who does the work.",
        detail: "Follow one real job through the process. Exceptions are where the cost hides; ask what happens when something is missing or wrong.",
        check: "Every step has a number or an explicit 'unknown' with a plan to find it.",
        min: 80
      },
      {
        do: "Validate the numbers with a second person or a sample of records, and label each with high, medium or low confidence.",
        detail: "Owners estimate from memory. A sample of ten jobs is often enough to correct the story.",
        check: "At least three numbers are validated against a record or a second interview.",
        min: 40
      },
      {
        do: "Write a one-page current-state map with the bottlenecks ranked by time, cost and error impact.",
        detail: "The map is a communication tool: boxes, arrows, volumes and a highlighted bottleneck. No jargon.",
        check: "The owner can point to the bottleneck and agree or correct it.",
        min: 30
      }
    ],
    evidence: "Interview notes, a one-page current-state map with sourced numbers and confidence labels, and the owner's corrections.",
    aiTip: "Use AI to turn messy notes into a process map, then send the map to the owner for correction. The owner's correction is the validation.",
    pitfalls: [
      "Estimating every number yourself instead of asking and sampling.",
      "Mapping the ideal process rather than the one people actually use.",
      "Ignoring exceptions, which are usually where the expensive rework lives."
    ],
    terms: [
      { t: "current state", d: "How the workflow actually runs today, including workarounds." },
      { t: "bottleneck", d: "The step that limits throughput or creates the most delay and rework." },
      { t: "rework", d: "Doing a step again because the first attempt was wrong or incomplete." },
      { t: "cycle time", d: "Elapsed time from trigger to delivered outcome." }
    ]
  },

  "m20.t3": {
    steps: [
      {
        do: "Build a Python or spreadsheet ROI model with volume, minutes saved, loaded hourly cost, error reduction, implementation and run cost.",
        detail: "Loaded cost includes salary, benefits and overhead. Minutes saved only count if the work actually disappears or is redeployed.",
        check: "Every input cell is labelled with its source and a low/base/high value.",
        min: 60
      },
      {
        do: "Add low, base and high scenarios plus sensitivity on adoption rate and accuracy; show payback months and 12-month ROI.",
        detail: "The model should make the uncertainty visible. A single number is a sales pitch, not an analysis.",
        check: "A tornado-style table shows which two assumptions move the result most.",
        min: 50
      },
      {
        do: "Include human review time and maintenance as first-class costs, not footnotes.",
        detail: "AI output that needs review may save less than it appears. Maintenance includes prompt drift, model changes and support.",
        check: "Review and maintenance together are at least 20% of run cost or you can justify why not.",
        min: 40
      },
      {
        do: "Have someone challenge three assumptions, then revise the ranges and write an assumption log.",
        detail: "The assumption log is what lets a reader disagree with you precisely instead of vaguely.",
        check: "Three assumptions changed or were defended with evidence, and the log records both.",
        min: 30
      }
    ],
    evidence: "A three-scenario ROI model with a sensitivity table, review/maintenance costs, and an assumption log with challenges.",
    aiTip: "Ask AI to find optimistic assumptions and hidden costs (review, maintenance, integration). You set the ranges and own the conclusion.",
    pitfalls: [
      "Assuming 100% adoption and perfect accuracy in the base case.",
      "Ignoring human review, which can erase the entire saving.",
      "Forgetting maintenance and model-deprecation costs after year one."
    ],
    terms: [
      { t: "ROI", d: "Return on investment: net benefit divided by cost, over a stated period." },
      { t: "payback", d: "The time it takes for cumulative benefit to cover the investment." },
      { t: "sensitivity analysis", d: "Testing how the result changes when key assumptions move." },
      { t: "TCO", d: "Total cost of ownership across build, run, maintain and exit." }
    ]
  },

  "m20.t4": {
    steps: [
      {
        do: "Draft the two-page memo: executive summary, current state, proposed change, architecture, data flow, risks, phased plan and ROI.",
        detail: "The executive summary must stand alone: problem, recommendation, cost, payback and the one risk that matters.",
        check: "A reader who stops after the summary can make a decision.",
        min: 90
      },
      {
        do: "Add a simple architecture diagram and a short 'when not to use AI' section.",
        detail: "The diagram should show where data comes from, where it goes and where a human reviews. The non-AI section builds credibility.",
        check: "The diagram has no unexplained boxes and the non-AI section names a real alternative.",
        min: 50
      },
      {
        do: "Ask AI for a clarity and missing-risk critique, then revise without adding length.",
        detail: "Use AI as an editor, not an author. The memo's judgment must be yours, especially the risk section.",
        check: "The revision removes jargon and adds at least one risk the first draft missed.",
        min: 50
      },
      {
        do: "Send the memo to the business owner, capture their questions and annotate what was unclear.",
        detail: "The owner's questions are the real review. An unanswered question is a gap in the memo, not a failure of the reader.",
        check: "At least three questions are recorded with the section that should have answered them.",
        min: 50
      }
    ],
    evidence: "A two-page client memo with diagram, ROI, risks and a non-AI alternative, plus the owner's questions and the resulting edits.",
    aiTip: "Ask AI to rewrite the executive summary for a non-technical reader, then check every claim against your data. Do not let it add numbers you did not measure.",
    pitfalls: [
      "Leading with architecture when the owner cares about cost and risk.",
      "No risks section, which makes the memo read like a sales brochure.",
      "Overpromising accuracy or adoption that the ROI model does not support."
    ],
    terms: [
      { t: "architecture memo", d: "A short decision document describing the current state, proposed system, risks and plan." },
      { t: "executive summary", d: "The standalone first page a decision-maker reads." },
      { t: "phased rollout", d: "Delivering in stages with a checkpoint after each." },
      { t: "risk register", d: "A list of risks with impact, likelihood, mitigation and owner." }
    ]
  },

  "m20.t5": {
    steps: [
      {
        do: "Define six weighted criteria: fit, time-to-value, 12-month TCO, lock-in, security/data residency and support.",
        detail: "Set the weights before evaluating options so the scoring cannot be reverse-engineered to a preferred answer.",
        check: "The weights sum to 100 and each criterion has a scoring rubric.",
        min: 40
      },
      {
        do: "Evaluate three real options: buy a vendor product, build custom, and a hybrid; collect pricing, docs and contract terms.",
        detail: "Get pricing in writing. A vendor demo is not evidence of fit, and 'contact us' is a risk.",
        check: "Each option has a source for price, a named owner and a fit score with a comment.",
        min: 80
      },
      {
        do: "Build a 12-month TCO including integration, ops, training, support and exit cost.",
        detail: "Exit cost is the number vendors hope you forget: data export, retraining, contract notice and replacement time.",
        check: "The TCO table has all five cost categories for all three options.",
        min: 60
      },
      {
        do: "Write a recommendation with the conditions that would change it.",
        detail: "A recommendation without conditions is dogma. Name the price, scale or risk change that flips the decision.",
        check: "The recommendation names a winner, a runner-up and two reversal conditions.",
        min: 30
      }
    ],
    evidence: "A weighted build-vs-buy matrix, a 12-month TCO for three options and a recommendation with reversal conditions.",
    aiTip: "Ask AI to steelman each option and surface hidden costs, then verify vendor claims in writing. Weights set after the scores are a rigged election.",
    pitfalls: [
      "Comparing sticker price and ignoring integration and exit costs.",
      "Setting criteria weights after seeing the scores.",
      "Treating a vendor's security page as proof instead of asking for a report."
    ],
    terms: [
      { t: "TCO", d: "Total cost of ownership: build, integrate, operate, maintain and exit." },
      { t: "lock-in", d: "The cost and difficulty of leaving a vendor or architecture." },
      { t: "build-vs-buy", d: "The decision between custom development and an existing product." },
      { t: "exit cost", d: "What it takes to migrate away: export, retraining, notice and downtime." }
    ]
  },

  "m20.t6": {
    steps: [
      {
        do: "Run a pre-mortem: assume the project failed after six months and list ten plausible causes.",
        detail: "Pre-mortems surface risks that optimism suppresses. Include adoption, data quality, model drift, cost overrun and ownership.",
        check: "Ten causes are written, each with a plausible mechanism.",
        min: 50
      },
      {
        do: "Map the top five causes to mitigations, owners and checkpoints in the memo.",
        detail: "A mitigation without an owner and a date is a sentence, not a control.",
        check: "Each of the top five has a named owner, a date and a signal to watch.",
        min: 50
      },
      {
        do: "Run a 30-minute adversarial review with a peer or AI playing CFO, CISO and ops lead in turn.",
        detail: "Each role finds different risks: CFO attacks the ROI, CISO the data flow, ops the support model.",
        check: "At least five objections are logged with a response or an accepted risk.",
        min: 50
      },
      {
        do: "Revise the memo and record what changed because of the review.",
        detail: "The changelog is evidence that the review was real, not a rubber stamp.",
        check: "The final memo differs from the draft in at least three substantive places.",
        min: 30
      }
    ],
    evidence: "A ten-cause pre-mortem, five owned mitigations, an objection log and a revised memo with a changelog.",
    aiTip: "Ask AI to play CFO, CISO and ops lead separately. One generic 'find risks' prompt produces generic risks.",
    pitfalls: [
      "Defending the proposal instead of improving it.",
      "Vague mitigations such as 'monitor quality' with no threshold or owner.",
      "Accepting a risk without recording who accepted it."
    ],
    terms: [
      { t: "pre-mortem", d: "Imagining the project already failed, then working backward to causes." },
      { t: "objection handling", d: "Responding to a specific concern with evidence or a changed plan." },
      { t: "mitigation", d: "An action that reduces the likelihood or impact of a risk." },
      { t: "owner", d: "The one person accountable for a risk or mitigation." }
    ]
  },

  /* ---------------- m21 AI Consulting II ---------------- */

  "m21.t1": {
    steps: [
      {
        do: "Read a sample statement of work and a fixed-fee vs time-and-materials explainer; note where each model shifts risk.",
        detail: "Fixed fee rewards scope discipline; T&M rewards uncertainty but can punish the client. Retainers fit ongoing operations.",
        check: "You can name the project type where each model is the wrong choice.",
        min: 30
      },
      {
        do: "Write the scope: deliverables, acceptance criteria, milestones, exclusions, assumptions, client dependencies and change control.",
        detail: "The exclusions and client dependencies prevent most disputes. 'Client provides clean data by week one' is a real clause.",
        check: "Every deliverable has a binary acceptance test and every exclusion is specific.",
        read: [{ t: "Basecamp — Shape Up", u: "https://basecamp.com/shapeup" }],
        min: 50
      },
      {
        do: "Price the work three ways (fixed, T&M, retainer), choose one and write the rationale and the risk buffer.",
        detail: "Price the risk, not just the hours. Unknown data quality and slow approvals are real costs.",
        check: "The chosen model has a rate, a buffer and a sentence explaining what happens if scope changes.",
        min: 40
      }
    ],
    evidence: "A reusable SOW template with acceptance criteria, exclusions, dependencies, change control and a priced model with rationale.",
    aiTip: "Ask AI to list scope-creep traps for your project, then add each as an exclusion or a change-order trigger. Do not ask it to price your risk.",
    pitfalls: [
      "Vague deliverables such as 'improve the workflow' with no acceptance test.",
      "Unlimited revisions and undefined client response times.",
      "A fixed fee with no buffer for data cleanup and approvals."
    ],
    terms: [
      { t: "SOW", d: "Statement of work: deliverables, timeline, price, assumptions and exclusions." },
      { t: "milestone", d: "A dated checkpoint with a concrete deliverable." },
      { t: "change control", d: "The agreed process for handling work outside the scope." },
      { t: "acceptance criteria", d: "The binary test that says a deliverable is done." }
    ]
  },

  "m21.t2": {
    steps: [
      {
        do: "Pick one workflow and one success metric, and write a five-step demo script before building.",
        detail: "The demo script defines the product. If a step is not in the script, it is not in the prototype.",
        check: "The script names the input, the action, the output and the metric for each step.",
        min: 30
      },
      {
        do: "Build the prototype in 48 hours with anonymised or synthetic data, happy path only, and no hidden hardcoded answers.",
        detail: "Hardcoding the demo output is a lie that survives until the first real input. Stub only external services.",
        check: "The prototype runs on a new sample and the output changes with the input.",
        min: 100
      },
      {
        do: "Measure latency and quality on ten examples and record both the good and the bad.",
        detail: "A discovery prototype is an experiment, not a pitch. The bad examples tell the client what the next phase must fix.",
        check: "A table shows ten results with latency and a pass/fail judgment.",
        min: 30
      },
      {
        do: "Demo to two people and capture questions, objections and the moment they leaned in.",
        detail: "The lean-in moment is the value hypothesis. The objections are the risk list for the proposal.",
        check: "Notes record at least three questions and one clear moment of interest or disinterest.",
        min: 20
      }
    ],
    evidence: "A working prototype on anonymised data, a five-step demo script, a ten-example measurement table and demo feedback notes.",
    aiTip: "Use AI to scaffold the UI and stubs; you own the data flow and the honesty of the demo. Never let it hardcode the output.",
    pitfalls: [
      "Using real customer data without permission in a demo.",
      "Overfitting the prototype to one perfect sample.",
      "Showing only the happy path and hiding the failure rate."
    ],
    terms: [
      { t: "discovery prototype", d: "A time-boxed build that tests whether a workflow can be improved." },
      { t: "happy path", d: "The main flow assuming everything works; useful for a demo, insufficient for production." },
      { t: "demo script", d: "The exact sequence shown to a stakeholder, written before the build." },
      { t: "success metric", d: "The one number the prototype is trying to move." }
    ]
  },

  "m21.t3": {
    steps: [
      {
        do: "Build a data map: what data, where it comes from, where it is stored, who accesses it, how long it is kept.",
        detail: "Include the model vendor and any subprocessors. 'Sent to an API' is a data transfer, not a magic trick.",
        check: "Every data flow has a source, destination, legal basis or consent note, and retention period.",
        min: 60
      },
      {
        do: "Classify PII and sensitive data, then apply minimisation, redaction, encryption and least-privilege access.",
        detail: "The safest data is data you never collect. Redact before sending to a model when the task does not need identity.",
        check: "A sample payload shows redaction and the access matrix shows only the roles that need each field.",
        read: [{ t: "ICO — DPIA guidance", u: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/" }],
        min: 70
      },
      {
        do: "Draft a DPIA-lite: purpose, necessity, risks to individuals, mitigations and residual risk; review vendor terms and cross-border transfers.",
        detail: "The DPIA is a thinking tool, not a form. The risk to individuals is the part most technical teams skip.",
        check: "The DPIA names three risks to individuals and a concrete mitigation for each.",
        min: 60
      },
      {
        do: "Add a deletion and export path and test it end to end, including backups and vendor-side data.",
        detail: "Deletion that misses backups or the vendor is not deletion. Document the lag.",
        check: "A test user's data is gone from the primary store, the vector index and the documented backup window.",
        min: 50
      }
    ],
    evidence: "A data map, PII classification with redaction, a DPIA-lite, vendor terms review and a tested deletion/export path.",
    aiTip: "Ask AI to identify regulated data categories, then verify with official guidance. Never paste real PII into a tool to test redaction.",
    pitfalls: [
      "Calling data anonymous when it can be re-identified by combination.",
      "Retention set to forever because nobody decided.",
      "Ignoring subprocessors and cross-border transfers in the vendor chain."
    ],
    terms: [
      { t: "PII", d: "Information that can identify a person directly or in combination." },
      { t: "DPIA", d: "Data protection impact assessment: risks to individuals and mitigations." },
      { t: "data minimisation", d: "Collecting only the data the task actually needs." },
      { t: "retention", d: "How long data is kept and what happens at the end of that period." }
    ]
  },

  "m21.t4": {
    steps: [
      {
        do: "Define availability, latency, quality and support hours, tied to the business impact rather than an arbitrary 99.99%.",
        detail: "A 99.99% promise on a single VM is a liability. Match the SLA to what the workflow can tolerate.",
        check: "Each target has a measurement method and a stated business consequence.",
        read: [{ t: "Google SRE — SLOs", u: "https://sre.google/sre-book/service-level-objectives/" }],
        min: 50
      },
      {
        do: "Set an error budget and a measurement plan using synthetic checks, logs and a monthly report.",
        detail: "If you cannot measure it, do not promise it. Define the window, the data source and the exclusion rules.",
        check: "The plan names the checks, the window and who reviews the report.",
        min: 50
      },
      {
        do: "Write incident severities, response times, a communication template and service credits or remedies.",
        detail: "The client needs to know what happens at 2 a.m. A severity table with examples prevents arguments during an incident.",
        check: "Three example incidents map cleanly to a severity and a response time.",
        min: 50
      },
      {
        do: "Review with a lawyer or experienced peer, simplify, and add a model-deprecation clause.",
        detail: "Model providers retire versions. The SLA should say how changes are communicated and tested.",
        check: "The final SLA is one page plus a schedule and has no undefined terms such as 'best efforts downtime'.",
        min: 30
      }
    ],
    evidence: "A one-page SLA with measurement, error budget, severities, comms template, remedies and a model-deprecation clause.",
    aiTip: "Ask AI to stress-test the SLA with edge cases (vendor outage, model deprecation, data breach). Cap liability realistically; do not promise what you cannot measure.",
    pitfalls: [
      "Promising 99.99% on infrastructure you do not control.",
      "Undefined 'downtime' that excludes every failure that actually happens.",
      "No clause for model deprecation or provider price changes."
    ],
    terms: [
      { t: "SLA", d: "The contractual service commitment and remedies." },
      { t: "SLO", d: "The internal target that keeps the SLA achievable." },
      { t: "error budget", d: "The allowed amount of unreliability in a period." },
      { t: "incident severity", d: "A classification that determines response time and communication." }
    ]
  },

  "m21.t5": {
    steps: [
      {
        do: "Build five slides: problem, cost of inaction, proposed system, proof/metrics, plan and price.",
        detail: "One idea per slide. The cost of inaction is the slide technical founders forget, and it is the one the buyer remembers.",
        check: "Each slide has one headline and one visual or number.",
        min: 60
      },
      {
        do: "Write a three-minute script in business language and remove every term the buyer would not use.",
        detail: "Translate 'RAG pipeline' into 'answers with sources your team can check'. Translate 'evals' into 'a quality check before launch'.",
        check: "No unexplained acronyms and every technical claim has a business consequence.",
        min: 40
      },
      {
        do: "Record the pitch, review for filler and jargon, and re-record once.",
        detail: "The first recording is always too long. Cut 20% and slow down.",
        check: "The recording is under three minutes and the ask is explicit.",
        min: 40
      },
      {
        do: "Present to a non-technical friend and handle five objections without defensiveness.",
        detail: "Rehearse the price objection, the security objection, the 'we can do it with ChatGPT' objection, the timeline and the data question.",
        check: "Five objections have a short, honest answer and one is recorded as a genuine gap.",
        min: 40
      }
    ],
    evidence: "Five slides, a sub-three-minute recording, and notes from a non-technical listener with five handled objections.",
    aiTip: "Ask AI to translate each technical claim into a business outcome, then cut anything you cannot measure. Rehearse the objections out loud.",
    pitfalls: [
      "A feature dump with no cost of inaction.",
      "Jargon that makes the buyer feel stupid instead of informed.",
      "No clear next step, so the meeting ends with 'sounds interesting'."
    ],
    terms: [
      { t: "value proposition", d: "The specific outcome a buyer gets, in their language." },
      { t: "objection", d: "A reason the buyer hesitates; handle it with evidence, not pressure." },
      { t: "call to action", d: "The specific next step you ask for at the end." },
      { t: "stakeholder", d: "Anyone who influences or pays for the decision." }
    ]
  },

  "m21.t6": {
    steps: [
      {
        do: "Assemble the delivery pack: README, runbook, architecture, access transfer, training notes and support contacts.",
        detail: "Handover is a product. If the client cannot operate it without you, you have created dependency, not value.",
        check: "A client employee can follow the runbook to restart the service and find the logs.",
        min: 60
      },
      {
        do: "Walk the acceptance checklist against the SOW and log known issues with severity and workaround.",
        detail: "Acceptance should be boring. If it is a negotiation, the acceptance criteria were vague.",
        check: "Every SOW deliverable is marked met or not met with evidence, and known issues are listed.",
        min: 40
      },
      {
        do: "Run the handover session, record it, and collect written feedback.",
        detail: "Recording respects the client's time and gives them something to revisit. Feedback is your next case study.",
        check: "The session is recorded and at least one improvement is logged.",
        min: 40
      },
      {
        do: "Send the invoice and a next-step proposal, then archive the engagement folder.",
        detail: "The next step can be a retainer, a phase two or a referral request. Do not end with silence.",
        check: "The invoice is sent, the proposal has one clear option and the archive is complete.",
        min: 40
      }
    ],
    evidence: "A complete delivery pack, a signed or written acceptance against the SOW, a recorded handover and a sent invoice plus next-step proposal.",
    aiTip: "Use AI to turn your runbook into a client-friendly checklist, then test it with someone who was not on the build. Their confusion is the bug.",
    pitfalls: [
      "Handover without transferring credentials and ownership.",
      "No known-issues list, so the client discovers them in production.",
      "Invoicing before acceptance, which turns a small issue into a payment dispute."
    ],
    terms: [
      { t: "handover", d: "Transferring operation, access and knowledge to the client." },
      { t: "runbook", d: "Step-by-step operational instructions for common tasks and failures." },
      { t: "acceptance", d: "Formal confirmation that deliverables meet the agreed criteria." },
      { t: "retainer", d: "An ongoing support agreement billed monthly." }
    ]
  },

  /* ---------------- m22 Flagship Capstone I ---------------- */

  "m22.t1": {
    steps: [
      {
        do: "Choose two pillars and one user, then write the problem, the demo sentence and the non-goals.",
        detail: "The demo sentence is what you will show in three minutes: 'A user does X and gets Y with evidence Z.' If you cannot say it, the scope is unclear.",
        check: "The sentence names the user, the action and the measurable outcome.",
        min: 30
      },
      {
        do: "Write the RFC: architecture diagram, interfaces between pillars, data flow, failure modes, cost and latency budgets.",
        detail: "Mark the trust boundaries and the contract between the two pillars. The contract is what lets you build them independently.",
        check: "Every interface has a schema and every budget has a number.",
        read: [{ t: "Google — Design docs", u: "https://www.industrialempathy.com/posts/design-docs-at-google/" }],
        min: 50
      },
      {
        do: "Add a threat model and an eval plan with twenty cases and acceptance thresholds.",
        detail: "The eval plan should include the failure you are most afraid of. If it does not, you are measuring the easy part.",
        check: "The threat model covers the new trust boundary and the eval plan includes five adversarial cases.",
        min: 40
      }
    ],
    evidence: "docs/flagship-rfc.md, a threat model and a twenty-case eval plan with the riskiest assumption named.",
    aiTip: "Ask AI to find the riskiest assumption and design the cheapest test for it. Cut every feature that is not needed for the demo sentence.",
    pitfalls: [
      "Trying to combine three pillars and finishing none.",
      "No named user, so the demo becomes a technology showcase.",
      "Writing the eval plan after the build, when it can only justify what exists."
    ],
    terms: [
      { t: "flagship", d: "The one cross-domain system that demonstrates the whole skill set." },
      { t: "vertical slice", d: "A complete path through every layer, built before breadth." },
      { t: "riskiest assumption", d: "The belief that, if false, makes the project pointless." },
      { t: "interface", d: "The typed boundary between two components or pillars." }
    ]
  },

  "m22.t2": {
    steps: [
      {
        do: "Create the repo layout: apps/api, apps/web, packages/contracts, infra and evals, with a README at the root.",
        detail: "A predictable layout reduces the context an agent needs. Put shared schemas in one package so both apps import the same contract.",
        check: "Every directory has a purpose and the README maps them.",
        min: 40
      },
      {
        do: "Define and version the interfaces between pillars: event schemas, HTTP contracts or queue messages.",
        detail: "If the vision pipeline emits events, the agent should consume a typed event, not a loose dictionary.",
        check: "The contract package has a version and a test that validates an example message.",
        min: 50
      },
      {
        do: "Stand up Docker Compose and CI (lint, types, tests) on the empty skeleton before adding features.",
        detail: "A green pipeline on an empty repo is the cheapest time to fix the pipeline.",
        check: "CI is green with no features, and compose brings up every service.",
        min: 60
      },
      {
        do: "Write ADR-001 with the one tradeoff you expect to revisit.",
        detail: "Naming the tradeoff now makes the later decision a revision, not a surprise.",
        check: "The ADR states the decision, the alternative and the signal that would change your mind.",
        min: 30
      }
    ],
    evidence: "A running skeleton with versioned contracts, green CI on an empty feature set and ADR-001.",
    aiTip: "Have AI generate the tree from your interface list, then delete anything you cannot explain. A skeleton you do not understand is technical debt on day one.",
    pitfalls: [
      "Premature microservices that add network failure before the product works.",
      "Both apps reading and writing the same tables without a contract.",
      "Adding CI after the code, when the first failures are already tangled."
    ],
    terms: [
      { t: "monorepo", d: "One repository containing multiple apps and shared packages." },
      { t: "contract", d: "A versioned, typed agreement between two components." },
      { t: "ADR", d: "A short record of an architectural decision and its consequences." },
      { t: "event schema", d: "The validated shape of a message emitted by one component and consumed by another." }
    ]
  },

  "m22.t3": {
    steps: [
      {
        do: "Implement the hardest path end to end with real data; stub only external paid services.",
        detail: "The hardest path is usually the integration between pillars, not either pillar alone. Build it before the polish.",
        check: "A real input produces a real output through both pillars, with no hand-edited intermediate file.",
        min: 120
      },
      {
        do: "Add error handling and one graceful degradation path for the most likely failure.",
        detail: "If the vision model is slow, can the system use the last frame or a cheaper detector? Degradation is a design decision.",
        check: "A forced failure triggers the degradation and the user sees a coherent state.",
        min: 50
      },
      {
        do: "Instrument latency and cost per step, and record a baseline run.",
        detail: "You cannot improve the flagship later without a baseline. Capture p50/p95 and cost per request now.",
        check: "A trace or table shows the time and cost of each step in the core path.",
        min: 40
      },
      {
        do: "Demo the slice to one person and log every point of confusion.",
        detail: "Confusion is product feedback. Write it down before you explain it away.",
        check: "At least three confusions are logged with the UI or flow element that caused them.",
        min: 30
      }
    ],
    evidence: "A working cross-pillar slice on real data, a tested degradation path, a latency/cost baseline and a user walkthrough with confusions logged.",
    aiTip: "Ask AI to implement one interface at a time and write a test per interface; you run the integration. Never let it mock the hardest path.",
    pitfalls: [
      "Building the easy 80% and postponing the integration risk.",
      "Mocking the core so the demo never touches the hard part.",
      "No baseline, so week 23 cannot prove improvement."
    ],
    terms: [
      { t: "critical path", d: "The sequence of steps that determines whether the core flow works." },
      { t: "graceful degradation", d: "A reduced but coherent behavior when a dependency fails." },
      { t: "instrumentation", d: "Code that records timing, cost and errors for later analysis." },
      { t: "integration test", d: "A test that exercises two or more real components together." }
    ]
  },

  "m22.t4": {
    steps: [
      {
        do: "Build a 25-case golden set including eight failures observed during the slice.",
        detail: "The failures are the valuable cases. Include the ugly input, the slow path and the ambiguous request.",
        check: "Each case has an input, expected behavior, category and pass condition.",
        min: 70
      },
      {
        do: "Add deterministic checks and one judge for the qualities that need judgment; set thresholds before running.",
        detail: "Reuse the m15 harness. For vision, add checks on detection count, labels or latency as appropriate.",
        check: "A report shows per-case results and aggregate quality, cost and p95 latency.",
        min: 70
      },
      {
        do: "Benchmark p50/p95 latency and cost per request, and build a failure gallery with images or traces.",
        detail: "The failure gallery is the most convincing part of a demo because it shows you know where the system breaks.",
        check: "The benchmark states the hardware, concurrency and warm/cold cache conditions.",
        min: 60
      },
      {
        do: "Wrap it in a single make eval command that writes a versioned report.",
        detail: "One command is the difference between an eval suite and a folder of notebooks.",
        check: "make eval runs from a clean checkout and writes a report with a timestamp and git sha.",
        min: 40
      }
    ],
    evidence: "A 25-case golden set, a one-command eval report, a benchmark table with conditions and a failure gallery.",
    aiTip: "Use AI to expand failure categories, but label outcomes yourself and freeze a holdout. A benchmark without conditions is marketing.",
    pitfalls: [
      "Evaluating only synthetic cases that avoid the real distribution.",
      "Measuring quality but not cost, then discovering the flagship is unaffordable.",
      "Benchmarking only a warm cache and reporting it as typical."
    ],
    terms: [
      { t: "benchmark", d: "A repeatable measurement under stated conditions." },
      { t: "p95", d: "The latency below which 95% of requests fall." },
      { t: "failure gallery", d: "A curated set of failures that shows where and how the system breaks." },
      { t: "holdout", d: "Cases kept out of tuning for an honest final estimate." }
    ]
  },

  "m22.t5": {
    steps: [
      {
        do: "Inject five failures: model timeout, rate limit, malformed output, database down and empty retrieval.",
        detail: "Inject them in the real system, not in a unit test of the handler. The integration is where recovery breaks.",
        check: "Each failure produces a trace and a defined user-visible state.",
        min: 60
      },
      {
        do: "Verify retries, circuit breakers, fallbacks and user messages; fix the worst gap.",
        detail: "Retries need jitter and a cap. A retry storm turns a slow dependency into an outage.",
        check: "A retry stops after the budget, the circuit opens and the user sees a useful message.",
        min: 60
      },
      {
        do: "Trace each failure and write the timeline from trigger to recovery.",
        detail: "The timeline exposes where time was spent: detection, retry, fallback or human intervention.",
        check: "Each failure has a timeline and a measured recovery time.",
        min: 40
      },
      {
        do: "Keep five regression tests for the failures and add them to CI.",
        detail: "A chaos test that runs once is a story. A regression test is a guarantee.",
        check: "Five tests fail when the recovery is removed and pass when it is restored.",
        min: 20
      }
    ],
    evidence: "A five-failure chaos log with traces and recovery times, one fixed gap and five regression tests in CI.",
    aiTip: "Ask AI to design failure injections, then run them against the real system. Testing the handler in isolation proves nothing about the integration.",
    pitfalls: [
      "Retry storms without jitter or a cap.",
      "Swallowing the error and returning a confident empty answer.",
      "A fallback that lies, such as showing stale data without a timestamp."
    ],
    terms: [
      { t: "circuit breaker", d: "A guard that stops calling a failing dependency for a cooldown period." },
      { t: "retry budget", d: "The maximum number or time of retries before failing." },
      { t: "fallback", d: "An alternative path used when the primary one fails." },
      { t: "chaos test", d: "A deliberate fault injection to verify recovery behavior." }
    ]
  },

  "m22.t6": {
    steps: [
      {
        do: "Write the build log: decisions, dead ends, measurements, open gaps and what you would do next.",
        detail: "The dead ends are the most useful part for future-you and for interviewers. They show judgment, not just output.",
        check: "The log covers five decisions, two dead ends and three measured numbers.",
        min: 60
      },
      {
        do: "Write a three-minute demo script with timestamps and the one number that matters.",
        detail: "One number is memorable; ten numbers are noise. Choose the metric that proves the user outcome.",
        check: "The script fits in three minutes and names the one number on screen.",
        min: 50
      },
      {
        do: "Record a rough demo, watch it, and fix the three worst issues in flow or clarity.",
        detail: "Rough recordings expose what the live demo hides: confusion, dead air and unexplained screens.",
        check: "The second recording is clearer and shorter than the first.",
        min: 50
      },
      {
        do: "Update the README and a portfolio stub with the current state and next milestone.",
        detail: "The portfolio entry can be a draft now; week 23 will add the final numbers and video.",
        check: "The README runs from a clean checkout and the portfolio stub links to the repo.",
        min: 20
      }
    ],
    evidence: "A build log with decisions and measurements, a three-minute script, a rough demo recording and an updated README plus portfolio stub.",
    aiTip: "Ask AI to cut the demo to the single most impressive truthful claim, then rehearse the answer to 'what does not work yet?'",
    pitfalls: [
      "Waiting for polish before recording, so the demo is never made.",
      "Hiding gaps instead of naming one limitation honestly.",
      "Showing too many numbers and leaving the audience with none."
    ],
    terms: [
      { t: "build log", d: "A running record of decisions, experiments and results." },
      { t: "demo script", d: "The timed sequence of what to show and say." },
      { t: "narrative", d: "The problem-to-result story that makes the demo legible." },
      { t: "gap", d: "A known missing capability, stated rather than hidden." }
    ]
  },

  /* ---------------- m23 Flagship Capstone II ---------------- */

  "m23.t1": {
    steps: [
      {
        do: "Freeze the code and seed, run the eval three times, and record mean and variance for quality, latency and cost.",
        detail: "Three runs separate a real change from noise. Report the range, not just one lucky number.",
        check: "The report shows all three runs and the variance for each metric.",
        min: 50
      },
      {
        do: "Benchmark p50/p95/p99 latency and cost per request at one and ten concurrent users.",
        detail: "Concurrency changes the picture. A system that is fast alone can collapse under ten users.",
        check: "The table states hardware, concurrency, cache state and the exact command.",
        min: 50
      },
      {
        do: "Compare against the W22 baseline and list every regression with a suspected cause.",
        detail: "A regression you can name is a fix; a regression you cannot name is a risk.",
        check: "At least one regression is identified with a cause and a planned fix.",
        min: 20
      }
    ],
    evidence: "A benchmark report with three runs, variance, p50/p95/p99 at two concurrency levels and a regression list.",
    aiTip: "Ask AI to check your methodology for confounders: warm cache, background jobs, different prompts, changing data. Then rerun the suspicious arm.",
    pitfalls: [
      "One run reported as the result.",
      "Benchmarking warm cache and calling it typical.",
      "Changing prompts or data between the baseline and the new run."
    ],
    terms: [
      { t: "variance", d: "How much a metric moves across repeated runs." },
      { t: "warmup", d: "Discarded early runs that let caches and JIT settle." },
      { t: "p99", d: "The latency below which 99% of requests fall; the tail users notice." },
      { t: "concurrency", d: "The number of requests in flight at the same time." }
    ]
  },

  "m23.t2": {
    steps: [
      {
        do: "Cluster eval failures into at most five categories with counts and representative traces.",
        detail: "Five categories force prioritization. If you have fifteen, you have descriptions, not a taxonomy.",
        check: "Every failure belongs to one category and the counts sum to the total.",
        min: 50
      },
      {
        do: "Rank the top five fixes by impact times frequency, and write a failing case for each.",
        detail: "Impact times frequency prevents fixing the most dramatic one-off. A frequent small failure can cost more.",
        check: "The ranked list has a rationale and a failing eval case per fix.",
        min: 60
      },
      {
        do: "Fix, rerun the full eval, and prove the improvement without regressing other categories.",
        detail: "Watch the whole table, not just the target case. Prompt fixes especially tend to move three other cases.",
        check: "The targeted cases pass, the overall score improves or holds, and no category drops materially.",
        min: 100
      },
      {
        do: "Document before/after per category and the remaining failures you are accepting.",
        detail: "Accepted failures are a product decision. Name them so nobody assumes they are unknown.",
        check: "The report has a before/after table and an accepted-failure list.",
        min: 30
      }
    ],
    evidence: "A five-category failure table, five regression cases, a before/after eval score and an accepted-failure list.",
    aiTip: "Ask AI for three fix hypotheses per failure, then test the cheapest first. Do not let it rewrite the whole prompt at once; you will not know what worked.",
    pitfalls: [
      "Fixing one case and breaking three because the prompt was rewritten wholesale.",
      "Overfitting to the eval set until the holdout disagrees.",
      "Fixing a dramatic one-off instead of a frequent failure."
    ],
    terms: [
      { t: "failure mode", d: "A recurring way the system fails, distinct from a single bad output." },
      { t: "impact times frequency", d: "A prioritization score combining how bad and how often a failure is." },
      { t: "overfitting", d: "Tuning to the eval set so gains do not generalize." },
      { t: "regression", d: "A previously working case that now fails." }
    ]
  },

  "m23.t3": {
    steps: [
      {
        do: "Provision the production database, secrets, domain and TLS; make migrations a deploy step with a backup before change.",
        detail: "The database is the part you cannot redeploy. Back up before migrating and know the restore path.",
        check: "A fresh migration runs on an empty database and a backup exists before the first production change.",
        min: 70
      },
      {
        do: "Deploy the app and worker, add health/readiness checks and alerts for 5xx, latency and cost.",
        detail: "Alerts need an owner and a threshold. A dashboard nobody checks is not monitoring.",
        check: "A forced error triggers the alert and the runbook names the responder.",
        min: 70
      },
      {
        do: "Verify backups by restoring into staging, and record the time and row counts.",
        detail: "A backup is unproven until restored. Compare a real table count and a checksum.",
        check: "The staging restore matches the production snapshot and the time is recorded.",
        min: 40
      },
      {
        do: "Deploy a bad release, roll back to the previous version and record the time and commands.",
        detail: "The rollback drill is the proof of operability. Time it and keep the log.",
        check: "The rollback completes in under ten minutes and the previous version serves traffic.",
        min: 30
      }
    ],
    evidence: "A live deployment with health checks and owned alerts, a verified staging restore and a timed rollback log.",
    aiTip: "Ask AI to review the runbook for missing steps, then do a cold run yourself and time every step. The stopwatch finds the lies.",
    pitfalls: [
      "No restore test, only a backup job that reports success.",
      "Irreversible migrations, making rollback a database restore.",
      "Alerts with no owner or threshold, which everyone learns to ignore."
    ],
    terms: [
      { t: "provisioning", d: "Creating the infrastructure and configuration a service needs." },
      { t: "readiness", d: "A check that the app and dependencies can serve traffic." },
      { t: "restore drill", d: "A rehearsal of recovering data from backup." },
      { t: "MTTR", d: "Mean time to recovery after an incident." }
    ]
  },

  "m23.t4": {
    steps: [
      {
        do: "Re-run the threat model and test authz, rate limits, injection, secrets and dependencies against the live system.",
        detail: "A threat model is stale the moment the architecture changes. Re-check the trust boundaries you added since week 22.",
        check: "Every threat has a current test result, not a 'should be fine'.",
        read: [{ t: "OWASP ASVS", u: "https://owasp.org/www-project-application-security-verification-standard/" }],
        min: 70
      },
      {
        do: "Check PII retention, logging, deletion and vendor data flow; fix anything that leaks more than necessary.",
        detail: "Observability is a common leak: prompts, tokens and user text end up in logs with no retention policy.",
        check: "Logs contain no PII beyond the documented policy and deletion reaches the vector store.",
        min: 50
      },
      {
        do: "Fix the top five findings and document residual risk with an owner for each accepted item.",
        detail: "Not every finding must be fixed before launch; every accepted risk must be named.",
        check: "Five fixes are merged and the residual-risk table has owners.",
        min: 40
      },
      {
        do: "Add secrets scanning and a dependency audit to CI.",
        detail: "Prevention beats a quarterly cleanup. The scan should fail the build on a new secret or a high-severity dependency.",
        check: "A planted test secret fails CI and is removed before merge.",
        min: 20
      }
    ],
    evidence: "A current security checklist with test results, five fixes, a residual-risk table with owners and CI secret/dependency scans.",
    aiTip: "Ask AI to attack each trust boundary, then verify with a test. Automated scans find patterns; they do not understand your data flow.",
    pitfalls: [
      "Relying on an automated scan and skipping the threat model.",
      "Logging prompts and tokens, creating a privacy incident in observability.",
      "Accepting a risk without naming who accepted it."
    ],
    terms: [
      { t: "trust boundary", d: "A place where data or control crosses from one trust level to another." },
      { t: "dependency audit", d: "Checking third-party packages for known vulnerabilities." },
      { t: "PII", d: "Data that can identify a person, directly or in combination." },
      { t: "residual risk", d: "Risk that remains after controls and is explicitly accepted." }
    ]
  },

  "m23.t5": {
    steps: [
      {
        do: "Write the three-minute script: problem, live demo, architecture, eval numbers, one honest limitation and the ask.",
        detail: "The limitation builds trust. The ask gives the viewer a next step: try it, hire you, or read the breakdown.",
        check: "The script is timed and every claim is visible on screen.",
        min: 40
      },
      {
        do: "Record with captions, showing real data and one failure or boundary honestly.",
        detail: "Captions make the demo usable without sound, which is how most people watch. Do not hide the failure; explain it.",
        check: "The video is under three minutes, captioned and shows a real run.",
        min: 60
      },
      {
        do: "Edit, add chapter markers and publish to YouTube or Loom with a clear title and description.",
        detail: "The title should name the outcome, not the technology. The description links the repo and the breakdown.",
        check: "The public link works in an incognito window and the description has the links.",
        min: 50
      },
      {
        do: "Share with five people and collect specific feedback.",
        detail: "Ask 'what was unclear?' rather than 'did you like it?'. Specific feedback improves the next demo.",
        check: "Five shares and at least three concrete notes are recorded.",
        min: 30
      }
    ],
    evidence: "A public captioned three-minute demo showing a real run and one limitation, plus five shares and three feedback notes.",
    aiTip: "Use AI to tighten the script, but record live. A polished lie is worse than a rough truth, and viewers can tell.",
    pitfalls: [
      "Reading slides instead of showing the product.",
      "Speaking too fast to fit every feature.",
      "No numbers, no limitation and no next step."
    ],
    terms: [
      { t: "walkthrough", d: "A guided demo of the product's core flow." },
      { t: "captions", d: "On-screen text of the narration, essential for silent viewing." },
      { t: "chapter marker", d: "A timestamped section that lets viewers jump to a topic." },
      { t: "call to action", d: "The specific next step you ask the viewer to take." }
    ]
  },

  "m23.t6": {
    steps: [
      {
        do: "Write a 1,500-word technical breakdown: architecture, tradeoffs, eval table, failures and next steps.",
        detail: "The tradeoffs are what make it credible. Explain what you chose not to do and why.",
        check: "Every number in the post links to a committed artifact or report.",
        min: 90
      },
      {
        do: "Add diagrams and short code excerpts, and link the repo, demo and eval report.",
        detail: "One diagram beats three paragraphs. Code excerpts should illustrate a decision, not prove you can write code.",
        check: "The post has at least two diagrams and every link resolves.",
        min: 40
      },
      {
        do: "Publish on olisemeka.dev and LinkedIn, then ask three peers for a technical review.",
        detail: "Peer review catches the claim you cannot defend. Fix it before a client or interviewer finds it.",
        check: "Both posts are live and three reviewers have responded or been asked.",
        min: 50
      }
    ],
    evidence: "A published 1,500-word breakdown with diagrams, reproducible numbers, working links and three peer-review requests.",
    aiTip: "Ask AI to find unsupported claims and tighten the argument. Every number must trace to a file; if it does not, cut it.",
    pitfalls: [
      "Marketing language with no evidence.",
      "No tradeoffs, which makes the post read like a tutorial.",
      "Broken links to the repo or demo."
    ],
    terms: [
      { t: "technical breakdown", d: "An engineering narrative of what was built, why and what it cost." },
      { t: "tradeoff", d: "A choice that gains one property at the expense of another." },
      { t: "reproducibility", d: "The ability for someone else to rerun and verify the result." },
      { t: "launch", d: "Publishing the artifact and inviting real feedback." }
    ]
  },

  /* ---------------- m24 Portfolio, Certificates & Consulting Launchpad ---------------- */

  "m24.t1": {
    steps: [
      {
        do: "List three proof pillars: agents/MCP, vision/edge and production full-stack plus consulting, each with one artifact and one number.",
        detail: "A pillar without an artifact is a claim. The number can be an eval score, a latency, a cost saving or a shipped user count.",
        check: "Each pillar has a link and a measurable result.",
        min: 40
      },
      {
        do: "Write a one-line thesis and a 100-word bio for three audiences: recruiter, client and peer.",
        detail: "The thesis should be specific enough to be falsifiable: 'I build agents that see' beats 'I am passionate about AI'.",
        check: "The three bios share the thesis but change the emphasis and vocabulary.",
        min: 60
      },
      {
        do: "Audit your current site and LinkedIn against the thesis and list ten gaps.",
        detail: "Gaps include missing proof, outdated projects, no certificate URLs, vague headline and no clear next step.",
        check: "Ten gaps are listed with the page or section they affect.",
        min: 50
      }
    ],
    evidence: "A positioning note with three evidenced pillars, three audience bios and a ten-item gap list.",
    aiTip: "Ask AI to interview you about evidence, then write the thesis from your answers. Reject generic phrases; specificity is the whole game.",
    pitfalls: [
      "A thesis so broad it describes every AI engineer.",
      "Claims without a link or a number.",
      "Writing for peers when the site's job is to convert recruiters and clients."
    ],
    terms: [
      { t: "positioning", d: "The specific problem you solve, for whom, backed by proof." },
      { t: "proof pillar", d: "A capability backed by a shipped artifact and a measured result." },
      { t: "ICP", d: "Ideal customer profile: the person or company most likely to buy." },
      { t: "thesis", d: "A one-sentence claim about the work you do and why it matters." }
    ]
  },

  "m24.t2": {
    steps: [
      {
        do: "Rebuild olisemeka.dev around the thesis: home, three case studies, certificates, writing and contact.",
        detail: "The home page should answer who you are, what you build and what to do next in under ten seconds.",
        check: "Every navigation item leads to a page with real content, not a placeholder.",
        min: 90
      },
      {
        do: "Add proof to each case study: demo video, metrics, repo link and certificate credential URLs.",
        detail: "Proof should be one click away. A claim without a link is a story.",
        check: "Every case study has at least one external proof link.",
        min: 60
      },
      {
        do: "Fix performance, SEO and accessibility: Lighthouse above 90, meta tags, sitemap and keyboard navigation.",
        detail: "A portfolio that fails its own audit undermines the claim that you ship production software.",
        check: "Lighthouse performance/accessibility/SEO are at least 90 and the keyboard path works.",
        read: [{ t: "Google SEO starter guide", u: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide" }],
        min: 40
      },
      {
        do: "Deploy, add analytics and test the contact form from a real device.",
        detail: "The contact path is the conversion. Test it like a checkout.",
        check: "A test message arrives and analytics records the visit.",
        min: 20
      }
    ],
    evidence: "A live site with three case studies, proof links, Lighthouse scores above 90 and a tested contact form.",
    aiTip: "Use AI to draft copy from your notes and critique layout, but verify every metric and link. A portfolio is evidence, not a design exercise.",
    pitfalls: [
      "A template look that hides the work.",
      "Dead links or a contact form that silently fails.",
      "No clear call to action for a recruiter or client."
    ],
    terms: [
      { t: "case study", d: "A problem-to-result story with evidence and a measurable outcome." },
      { t: "CTA", d: "Call to action: the next step you want a visitor to take." },
      { t: "Lighthouse", d: "A browser audit for performance, accessibility, SEO and best practices." },
      { t: "sitemap", d: "A file that tells search engines which pages exist." }
    ]
  },

  "m24.t3": {
    steps: [
      {
        do: "Update the LinkedIn headline, about and featured section with the thesis and three proof links.",
        detail: "The headline is searchable; put the role and domain in it. The featured section is the only place most visitors click.",
        check: "The headline names the role and the three featured links open without login.",
        min: 70
      },
      {
        do: "Add every earned certificate with its credential URL and verify each link.",
        detail: "A certificate without a URL is a claim. The credential URL is what makes it checkable.",
        check: "Every certificate has a working verification link and the correct issue date.",
        min: 50
      },
      {
        do: "Publish two case-study posts: problem, baseline, intervention, result and one lesson.",
        detail: "Native posts with a visual and a specific number outperform link dumps. Tell the story, then link the detail.",
        check: "Both posts are live and each contains a measured result.",
        min: 60
      },
      {
        do: "Ask five people for recommendations and log the requests.",
        detail: "Specific asks get specific recommendations: 'Could you speak to the reliability work on the eval pipeline?'",
        check: "Five requests are sent with a specific memory prompt.",
        min: 30
      }
    ],
    evidence: "An updated LinkedIn profile, a verified certificate wall with working URLs, two published case-study posts and five recommendation requests.",
    aiTip: "Ask AI to adapt the same proof into LinkedIn format, never to invent achievements. Specific numbers and a lesson beat buzzwords.",
    pitfalls: [
      "Listing certificates without verification URLs.",
      "A headline full of buzzwords and no role.",
      "Publishing a case study with no baseline, so the result means nothing."
    ],
    terms: [
      { t: "featured section", d: "The LinkedIn area where you pin your strongest proof links." },
      { t: "credential URL", d: "A public link that verifies a certificate." },
      { t: "social proof", d: "Evidence from other people, such as recommendations or client results." },
      { t: "recommendation", d: "A LinkedIn endorsement written by someone who worked with you." }
    ]
  },

  "m24.t4": {
    steps: [
      {
        do: "Pick two real engagements or side projects and write problem, baseline, intervention and measured result for each.",
        detail: "The baseline is what makes the result credible. 'Reduced handling time from 12 to 4 minutes' beats 'improved efficiency'.",
        check: "Each case study has a before number, an after number and the measurement method.",
        min: 100
      },
      {
        do: "Add an architecture diagram, cost/ROI and a 'what I would do differently' section.",
        detail: "The retrospective is the trust signal. It shows you can evaluate your own work.",
        check: "Each case study has a diagram, a cost line and one honest lesson.",
        min: 60
      },
      {
        do: "Get permission from the client or peer, anonymise where needed, and remove confidential details.",
        detail: "Permission is not optional. Anonymisation must remove identifying numbers and names, not just the logo.",
        check: "Written permission exists or the case is anonymised enough that the client cannot be identified.",
        min: 30
      },
      {
        do: "Publish both and link them from the site, LinkedIn and your proposal.",
        detail: "A case study that lives in a folder does no work. Put it where buyers and recruiters already look.",
        check: "Both are public and linked from at least two places.",
        min: 20
      }
    ],
    evidence: "Two published case studies with baseline, intervention, measured result, diagram, cost and a lesson, plus permission or anonymisation.",
    aiTip: "Use AI to structure the narrative and find missing evidence, but never fabricate a metric. One verifiable number beats five impressive adjectives.",
    pitfalls: [
      "No baseline, so the result has no scale.",
      "Vanity metrics such as page views instead of business outcomes.",
      "Publishing confidential data without permission."
    ],
    terms: [
      { t: "baseline", d: "The measured starting point before the intervention." },
      { t: "intervention", d: "The change you made: a system, process or tool." },
      { t: "outcome", d: "The measured result that matters to the client." },
      { t: "testimonial", d: "A client's own words about the result." }
    ]
  },

  "m24.t5": {
    steps: [
      {
        do: "Define three offers: a fixed-fee workflow audit, a fixed-fee discovery prototype and a build/retainer range.",
        detail: "Three offers cover the buying stages: diagnose, prove, build. Each needs a clear outcome and a price anchor.",
        check: "Each offer states who it is for, the deliverable, the timeline and the price or range.",
        min: 60
      },
      {
        do: "Write scope, deliverables, exclusions and acceptance criteria for each offer.",
        detail: "The exclusions are the margin. Unlimited data cleanup or revisions will erase the profit.",
        check: "A client could accept or reject each offer without a meeting.",
        min: 50
      },
      {
        do: "Build a 20-target list and a 120-word outreach email; personalise five.",
        detail: "Target the ICP, not everyone. The email should name a specific workflow and a specific outcome, not 'AI transformation'.",
        check: "Twenty targets have a contact and a reason; five emails are personalised with a concrete observation.",
        min: 50
      },
      {
        do: "Set a weekly outreach cadence and a simple CRM sheet with stage, next action and date.",
        detail: "Pipeline is a habit, not a launch. Ten conversations a week beats a perfect website with no outreach.",
        check: "The sheet has stages, a next action per row and a recurring calendar block.",
        min: 20
      }
    ],
    evidence: "A three-offer sheet with scope and prices, a 20-target list, a personalised outreach email and a CRM with a weekly cadence.",
    aiTip: "Ask AI to pressure-test pricing and draft three subject lines, then send from your own voice. Generic AI outreach reads like generic AI outreach.",
    pitfalls: [
      "Too many offers, so the buyer cannot choose.",
      "Underpricing the audit, then giving away the implementation for free.",
      "Generic outreach with no specific observation about the business."
    ],
    terms: [
      { t: "productised offer", d: "A fixed-scope service with a clear outcome and price." },
      { t: "retainer", d: "An ongoing monthly support agreement." },
      { t: "ICP", d: "The ideal customer profile you target deliberately." },
      { t: "pipeline", d: "The set of conversations moving from first contact to signed work." }
    ]
  },

  "m24.t6": {
    steps: [
      {
        do: "Design the weekly cadence: four deep-work blocks, one shipping block, one learning block and one review.",
        detail: "The cadence must survive a consulting week. Put the blocks in the calendar, not on a wish list.",
        check: "The calendar shows the blocks for the next four weeks.",
        min: 50
      },
      {
        do: "Define monthly and quarterly metrics: shipped artifacts, eval improvements, conversations, proposals and revenue.",
        detail: "Measure output and leading indicators, not hours. A shipped commit and a booked conversation are different but both necessary.",
        check: "The metrics have a target and a data source.",
        min: 50
      },
      {
        do: "Write the 90-day plan with three themes and one flagship improvement.",
        detail: "Three themes prevent thrash: for example, consulting pipeline, flagship hardening and one new technical depth.",
        check: "Each theme has one measurable outcome and a first action this week.",
        min: 50
      },
      {
        do: "Put the plan in the repo README and calendar, and schedule the first monthly review.",
        detail: "A review with a date is a commitment; without one, the plan decays in ten days.",
        check: "The review is on the calendar and the README links the plan.",
        min: 30
      }
    ],
    evidence: "A cadence document, a calendar screenshot with the blocks and first review, a 90-day plan with three themes and a metrics table.",
    aiTip: "Ask AI to stress-test the plan against 20 hours a week and your consulting load, then cut until it fits. A plan you cannot keep is fiction.",
    pitfalls: [
      "Overplanning and leaving no room for client work.",
      "Measuring input hours instead of shipped output.",
      "No review date, so the plan is never revised."
    ],
    terms: [
      { t: "cadence", d: "A repeatable weekly rhythm of deep work, shipping and review." },
      { t: "deep work", d: "Uninterrupted time on one hard task." },
      { t: "leading indicator", d: "A metric that predicts a later outcome, such as conversations booked." },
      { t: "quarterly theme", d: "A small set of priorities for a three-month period." }
    ]
  }

});
