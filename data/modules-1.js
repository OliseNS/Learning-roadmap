/* Modules 01–06 — Arc 01 (p0) Command */
window.CURRICULUM.modules.push(
  {
    id: "m01", week: 1, phase: "p0",
    title: "AI-Native Workbench & First Raw Agent Loop",
    focus: "Modern Python tooling (uv, ruff, pytest, debugger), the Spec → Trace → Verify workflow, and a raw LLM tool-calling loop with zero frameworks.",
    why: "The fastest way to stop fearing agents is to build the smallest one yourself. This week sets the toolchain and the discipline the next 23 weeks depend on.",
    outcomes: [
      "Run uv, ruff, pytest and a debugger as one repeatable inner loop",
      "Turn a rough idea into a one-page spec with acceptance checks before prompting",
      "Call an LLM with a tool schema and execute a real tool from raw JSON",
      "Trace one tool-call round trip and explain every message in plain English"
    ],
    skills: ["python", "agents"],
    cert: "c01",
    sideProjectBridge: "Give your active side project one read-only action (search notes, list files, fetch a status) and expose it as the first tool your raw loop can call.",
    tasks: [
      { id: "t1", type: "setup", title: "Install and pin the AI-native toolchain", est: 150, detail: "uv, Python 3.12, ruff, pytest, git, jq, an LLM API key and a tools.md manifest with exact versions." },
      { id: "t2", type: "cert", title: "Claude Code 101 and the Spec → Trace → Verify protocol", est: 180, detail: "Complete c01, then write a one-page spec for a tiny tool-using CLI before prompting any code." },
      { id: "t3", type: "build", title: "Call an LLM and execute one tool from raw JSON", est: 300, detail: "No framework: one HTTP request with a tool schema, parse tool_calls, run a local function, send the result back, print the final answer." },
      { id: "t4", type: "drill", title: "Break the loop on purpose and trace it", est: 240, detail: "Inject a malformed tool argument, a timeout and a wrong tool name. Add a readable trace of every message and fix each failure." },
      { id: "t5", type: "build", title: "Bootstrap the workbench and record the demo", est: 240, detail: "A fresh-shell script that checks tools, runs tests and reproduces the loop; README plus a 60-second terminal recording." }
    ],
    deliverable: "agent-lab/ repo: pinned toolchain, one-page spec, raw tool-calling loop, trace log and a reproducible README demo.",
    gate: "From a fresh terminal, one command runs the agent loop and its tests; you can explain each request/response and name two failure modes you handled.",
    resources: [
      { t: "Anthropic Academy — Claude Code 101", u: "https://anthropic.skilljar.com/" },
      { t: "uv documentation", u: "https://docs.astral.sh/uv/" },
      { t: "Python Tutorial", u: "https://docs.python.org/3/tutorial/" },
      { t: "Anthropic — Tool use", u: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use" },
      { t: "MIT Missing Semester", u: "https://missing.csail.mit.edu/" }
    ]
  },

  {
    id: "m02", week: 2, phase: "p0",
    title: "Python Deep Dive I: Data Model, Types & Contracts",
    focus: "Objects, protocols, iterators, context managers, strict typing (mypy/pyright), Pydantic v2 runtime boundaries and clean package architecture.",
    why: "Frameworks hide Python. When an agent misbehaves, the bug is often a plain object contract: a mutable default, a silent coercion or a half-typed boundary.",
    outcomes: [
      "Implement dunder protocols so your own types behave like built-ins",
      "Choose dataclasses, protocols and generics deliberately",
      "Run mypy --strict with zero unexplained escapes",
      "Validate every external payload once at a Pydantic boundary"
    ],
    skills: ["python"],
    sideProjectBridge: "Type your side project's core domain object and add one Pydantic boundary where JSON, files or HTTP enter the system.",
    tasks: [
      { id: "t1", type: "study", title: "Data model, protocols and iteration", est: 240, detail: "Fluent Python chapters 1–3 plus a custom collection implementing len, getitem, iter, eq, repr and contains." },
      { id: "t2", type: "drill", title: "Context managers and resource safety", est: 240, detail: "Class-based and contextlib guards for files, database transactions and temporary model/config state; test the failure path." },
      { id: "t3", type: "study", title: "Strict typing and runtime contracts", est: 240, detail: "mypy and pyright strict, generics, Protocols, TypedDict versus dataclass, and Pydantic v2 parse-don't-validate boundaries." },
      { id: "t4", type: "build", title: "Refactor a 400-line script into a typed package", est: 300, detail: "No behavior change: package layout, domain dataclasses, adapters, tests and strict typing." },
      { id: "t5", type: "write", title: "Contract review and failure memo", est: 180, detail: "Review the package for mutable defaults, coercion holes and primitive obsession; write a one-page memo with fixes." }
    ],
    deliverable: "A typed package with strict mypy, protocol-based seams, Pydantic boundaries, tests and a one-page contract review.",
    gate: "mypy --strict and pytest pass from a clean environment, and you can point to one bug the type checker or Pydantic caught before runtime.",
    resources: [
      { t: "Python Data Model", u: "https://docs.python.org/3/reference/datamodel.html" },
      { t: "mypy documentation", u: "https://mypy.readthedocs.io/en/stable/" },
      { t: "Pydantic v2", u: "https://docs.pydantic.dev/latest/" },
      { t: "Python typing specification", u: "https://typing.readthedocs.io/en/latest/" }
    ]
  },

  {
    id: "m03", week: 3, phase: "p0",
    title: "Python Deep Dive II: Async, Concurrency & Debugging",
    focus: "asyncio event loops, tasks, cancellation, timeouts, semaphores, CPU versus I/O bound work, real breakpoint debugging, profiling and structured JSON logs.",
    why: "Agents fan out network calls and vision loops must never block. This week makes concurrency predictable and debugging evidence-based.",
    outcomes: [
      "Reason about the event loop, tasks, cancellation and clean shutdown",
      "Bound concurrency with semaphores, timeouts and a global deadline",
      "Diagnose a hang or hot path with a debugger or profiler",
      "Emit structured logs that answer new questions without new code"
    ],
    skills: ["python", "production"],
    sideProjectBridge: "Find the slowest network or file operation in your side project, make it async and measure p50/p95 before and after.",
    tasks: [
      { id: "t1", type: "study", title: "Event loop, tasks, cancellation and timeouts", est: 240, detail: "Read the asyncio docs; write experiments that show blocking calls, task groups, timeouts and clean shutdown." },
      { id: "t2", type: "drill", title: "Concurrency lab: I/O versus CPU bound", est: 240, detail: "Benchmark sequential versus gather versus process pool; cap with semaphores; measure p50/p95." },
      { id: "t3", type: "drill", title: "Debug and profile a stuck pipeline", est: 240, detail: "Use breakpoints, faulthandler, cProfile and py-spy on a seeded deadlock and a hot loop." },
      { id: "t4", type: "build", title: "Async tool fan-out with budgets", est: 300, detail: "Run 20 fake tool calls with per-call timeout, global deadline, retries, cancellation and JSON logs." },
      { id: "t5", type: "write", title: "Concurrency incident write-up", est: 180, detail: "One page: symptom, evidence, root cause, fix, regression test and the rule you will keep." }
    ],
    deliverable: "An async fan-out service with bounded concurrency plus a profiler-backed incident write-up.",
    gate: "You can reproduce the seeded hang, name the root cause from evidence, and show the regression test that now protects it.",
    resources: [
      { t: "asyncio documentation", u: "https://docs.python.org/3/library/asyncio.html" },
      { t: "pytest-asyncio", u: "https://pytest-asyncio.readthedocs.io/" },
      { t: "py-spy", u: "https://github.com/benfred/py-spy" },
      { t: "Python logging cookbook", u: "https://docs.python.org/3/howto/logging-cookbook.html" }
    ]
  },

  {
    id: "m04", week: 4, phase: "p0",
    title: "Build Your Own Agent Harness & Tool Engine",
    focus: "Tool registry and JSON-schema generation, multi-step ReAct/tool loop, retries/backoff, token and step budgets, context compaction and trajectory logging.",
    why: "Off-the-shelf agents are opaque. A harness you built gives you traces, budgets and failure modes you can defend in an interview or a client review.",
    outcomes: [
      "Generate strict tool schemas from Python functions",
      "Run a bounded multi-step tool loop with retries and backoff",
      "Compact context without losing task state",
      "Replay a trajectory and explain exactly where it failed"
    ],
    skills: ["agents", "python"],
    cert: "c02",
    sideProjectBridge: "Wrap one real side-project action (search, fetch, render, summarize) as a typed tool in the harness and use it in the weekly demo.",
    tasks: [
      { id: "t1", type: "study", title: "Tool design and schema contracts", est: 180, detail: "Read the Anthropic tool-use docs; design three tools with narrow inputs, good errors and read/write separation." },
      { id: "t2", type: "build", title: "Build the registry and schema generator", est: 240, detail: "Python functions plus docstrings plus Pydantic args become JSON schema; validate arguments before execution." },
      { id: "t3", type: "build", title: "Implement the bounded tool loop", est: 300, detail: "ReAct-style messages, max steps, token budget, retry with jitter, tool error isolation and a final answer." },
      { id: "t4", type: "build", title: "Add context compaction and trajectory logging", est: 240, detail: "Summarize old tool results, keep task state, write JSONL traces with step, tokens, latency and outcome." },
      { id: "t5", type: "cert", title: "Claude API patterns, evals and a harness demo", est: 240, detail: "Complete c02; add ten golden tasks and score pass rate, steps and cost." }
    ],
    deliverable: "A reusable Python harness with a typed tool registry, bounded loop, compaction, JSONL traces and a ten-task eval.",
    gate: "The harness completes a five-step task without exceeding its step or token budget, and the trace explains every model and tool decision.",
    resources: [
      { t: "Anthropic Academy — Building with the Claude API", u: "https://anthropic.skilljar.com/" },
      { t: "Anthropic — Writing Tools for Agents", u: "https://www.anthropic.com/engineering/writing-tools-for-agents" },
      { t: "Anthropic — Building Effective Agents", u: "https://www.anthropic.com/engineering/building-effective-agents" },
      { t: "Pydantic v2", u: "https://docs.pydantic.dev/latest/" }
    ]
  },

  {
    id: "m05", week: 5, phase: "p0",
    title: "Model Context Protocol (MCP) From the Wire Up",
    focus: "JSON-RPC 2.0, stdio and Streamable HTTP transports, tools/resources/prompts, and building both an MCP server and client in Python.",
    why: "MCP is how agents reach real systems. Building both ends makes you immune to SDK magic and able to debug integrations at the frame level.",
    outcomes: [
      "Speak JSON-RPC 2.0 correctly, including ids, notifications and error codes",
      "Ship an MCP server over stdio with tools, resources and prompts",
      "Connect a client over Streamable HTTP and handle reconnects and timeouts",
      "Wire MCP tools into your Week 4 harness with permissions and traces"
    ],
    skills: ["agents", "python", "production"],
    cert: "c03",
    sideProjectBridge: "Expose one side-project read-only resource as an MCP resource and one safe action as a tool, then call both from the harness.",
    tasks: [
      { id: "t1", type: "study", title: "JSON-RPC 2.0 and MCP architecture", est: 180, detail: "Requests, responses, notifications, ids, error codes, capabilities, lifecycle and transport differences." },
      { id: "t2", type: "build", title: "Build a stdio MCP server", est: 300, detail: "Python server exposing three tools, one resource template and one prompt; test it with a raw JSON-RPC script." },
      { id: "t3", type: "build", title: "Build the client and add Streamable HTTP", est: 300, detail: "Client handshake, list/call tools, read resources, handle notifications, reconnect and timeouts." },
      { id: "t4", type: "build", title: "Plug MCP into the Week 4 harness", est: 240, detail: "Map MCP tools into the registry, add allowlists, timeouts and trace spans; demo a real multi-server run." },
      { id: "t5", type: "cert", title: "MCP course and wire-level write-up", est: 180, detail: "Complete c03; capture one full JSON-RPC exchange and annotate each frame." }
    ],
    deliverable: "A Python MCP server and client (stdio plus Streamable HTTP) wired into the harness, with an annotated JSON-RPC trace.",
    gate: "You can hand-edit a JSON-RPC frame, predict the server response and explain every field; the harness calls the MCP tool with an enforced allowlist.",
    resources: [
      { t: "Anthropic Academy — Introduction to MCP", u: "https://anthropic.skilljar.com/" },
      { t: "MCP — Introduction", u: "https://modelcontextprotocol.io/introduction" },
      { t: "MCP — Python SDK", u: "https://github.com/modelcontextprotocol/python-sdk" },
      { t: "JSON-RPC 2.0 specification", u: "https://www.jsonrpc.org/specification" }
    ]
  },

  {
    id: "m06", week: 6, phase: "p0",
    title: "Arc 1 Build Week: Ship Your Agent Harness",
    focus: "Harden your custom Python agent harness and MCP toolkit with tests, CI, uv tool install, failure drills, a one-page architecture doc and a real side-project use.",
    why: "A demo that runs on your laptop is not a harness. Shipping forces the seams, errors and docs that make it usable by someone else.",
    outcomes: [
      "Install the harness on a clean machine with uv tool install",
      "Pass deterministic tests and failure drills in CI",
      "Explain the architecture and one tradeoff in a one-page doc",
      "Apply the harness to a side project or starter spec and measure the result"
    ],
    skills: ["agents", "production", "python"],
    cert: "c09",
    sideProjectBridge: "Make your side project the first real consumer of the installed harness and record the before/after time, steps and failures.",
    tasks: [
      { id: "t1", type: "build", title: "Harden tests and run failure drills", est: 300, detail: "Unit tests for registry and loop, integration tests with a fake LLM, and drills for timeout, bad args, tool crash and budget exhaustion." },
      { id: "t2", type: "build", title: "CI, packaging and uv tool install", est: 240, detail: "pyproject.toml, entry point, lockfile, GitHub Actions matrix, build and install from a clean container." },
      { id: "t3", type: "build", title: "Permissions, secrets and structured logs", est: 240, detail: "Allowlist tools, redact secrets, add request ids, cost and latency fields; document the threat model." },
      { id: "t4", type: "build", title: "Ship one real side-project feature", est: 240, detail: "Use the installed harness for a real task; record baseline versus harness time, steps and failures." },
      { id: "t5", type: "write", title: "Architecture doc, demo and optional c09", est: 240, detail: "One-page architecture with dataflow, tradeoff and failure modes; a 3-minute demo; optionally complete c09." }
    ],
    deliverable: "Jarvis Core v1: an installable harness plus MCP toolkit, CI, failure drills, architecture doc, demo and one real use.",
    gate: "A clean container installs the tool, runs the eval suite and completes a five-step task; traces prove budgets, permissions and errors are handled.",
    resources: [
      { t: "freeCodeCamp — Scientific Computing with Python", u: "https://www.freecodecamp.org/learn/scientific-computing-with-python/" },
      { t: "Python Packaging User Guide", u: "https://packaging.python.org/en/latest/" },
      { t: "GitHub Actions documentation", u: "https://docs.github.com/en/actions" },
      { t: "uv — Tools", u: "https://docs.astral.sh/uv/guides/tools/" }
    ]
  }
);
