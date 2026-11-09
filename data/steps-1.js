/* Task steps for modules m01-m10, loaded as a classic script. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  /* ---------------- m01 The Workbench ---------------- */

  "m01.t1": {
    steps: [
      "Install uv: run curl -LsSf https://astral.sh/uv/install.sh | sh, then uv --version.",
      "Install Node with fnm: run curl -fsSL https://fnm.vercel.app/install | bash, then fnm install --lts and node -v.",
      "Install git, docker, ripgrep, fd, jq and a terminal (Ghostty, WezTerm or kitty) with your package manager.",
      "Create tools.md in your dotfiles repo and paste the output of uv --version, node -v, git --version, docker --version, rg --version."
    ],
    evidence: "tools.md lists the exact version of every installed tool."
  },
  "m01.t2": {
    steps: [
      "Open https://missing.csail.mit.edu/ and watch the Course overview and the shell lecture.",
      "Do the shell exercises from the lecture notes in your own terminal, not just by reading them.",
      "Watch the Command-line environment and Shell tools and scripting lectures and finish their exercises on find, xargs and jobs.",
      "Watch the Editors and Data wrangling lectures and redo their exercises in vim or your editor."
    ],
    evidence: "A notes file listing the exercises you completed and the commands that worked."
  },
  "m01.t3": {
    steps: [
      "Create drills/ and build this pipeline: ls -la /usr/bin | sort | uniq -c | sort -rn | head -20.",
      "Practice find with xargs: find . -name '*.py' -print0 | xargs -0 wc -l.",
      "Practice job control: start sleep 300, press Ctrl-Z, run jobs, bg, fg, then kill %1.",
      "Create an SSH key with ssh-keygen -t ed25519 and copy it to a host with ssh-copy-id.",
      "Write cheat-sheet.md with the 20 commands you can run without looking anything up."
    ],
    evidence: "cheat-sheet.md contains 20 commands you typed from memory."
  },
  "m01.t4": {
    steps: [
      "Open https://learngitbranching.js.org/?locale=en_US and finish the Main: Introduction Sequence levels.",
      "In a scratch repo run git switch -c feature, commit twice, then git rebase main and resolve the conflict by hand.",
      "Break history on purpose: git reset --hard HEAD~3, then recover the commits with git reflog.",
      "Run git bisect start, git bisect bad, then git bisect good with the last known good sha until git names the culprit.",
      "Read chapters 2, 3 and 7 of https://git-scm.com/book/en/v2 and repeat the rebase with two real branches."
    ],
    evidence: "A commit recovered through reflog plus a hand-resolved conflict in the repo log."
  },
  "m01.t5": {
    steps: [
      "Create a dotfiles repo: mkdir ~/dotfiles && git init, then move .zshrc, .gitconfig and your editor config into it.",
      "Write install.sh that symlinks those files with ln -sf and installs the missing tools.",
      "Run bash install.sh on your current machine and fix everything it breaks.",
      "Test it clean: docker run --rm -it -v $PWD:/dotfiles ubuntu:24.04 bash /dotfiles/install.sh.",
      "Commit, push to a public remote, and run the container again from a fresh clone."
    ],
    evidence: "A fresh container reaching a working shell from one clone and one command."
  },
  "m01.t6": {
    steps: [
      "In VS Code set editor.formatOnSave to true and install the Ruff, Prettier and ESLint extensions.",
      "Create .vscode/launch.json with a Python module entry and a Node attach entry.",
      "Set a breakpoint in a Python test, run it with the Python debugger, and inspect one variable.",
      "Set a breakpoint in a TypeScript file, run node --inspect-brk, and step once into the function.",
      "Screenshot both paused sessions and save them as debug-python.png and debug-ts.png."
    ],
    evidence: "Two screenshots showing a paused breakpoint in each debugger."
  },

  /* ---------------- m02 The Inner Loop ---------------- */

  "m02.t1": {
    steps: [
      "Read the pytest anatomy page at https://docs.pytest.org/en/stable/explanation/anatomy.html and rewrite one test as arrange-act-assert.",
      "Read https://docs.pytest.org/en/stable/how-to/fixtures.html and convert a repeated setup block into a fixture.",
      "Write notes.md comparing a fake and a mock for one dependency in your kata repo.",
      "Label every existing test as unit or integration and note which layer is missing."
    ],
    evidence: "notes.md classifying your tests and explaining fake versus mock."
  },
  "m02.t2": {
    steps: [
      "Create kata-py/ with uv init, add pytest, and write the first failing test for a calculator that handles an empty string.",
      "Make it pass for \"\", then 1, then 1,2 and commit after each red-green-refactor cycle.",
      "Create kata-ts/ with npm init -y and npm i -D vitest typescript, then repeat the same cycles.",
      "Move on to Roman numerals in both repos, committing after every green test."
    ],
    evidence: "Two repos whose git log shows one commit per red-green-refactor cycle."
  },
  "m02.t3": {
    steps: [
      "Pick a failing test in your kata repo and write the exact command that reproduces it.",
      "Write three hypotheses in debug.md, each with the observation that would prove it right or wrong.",
      "Instrument one hypothesis with a breakpoint or a log line instead of a print and record the result.",
      "Fix the cause and add a regression test that fails without the fix and passes with it."
    ],
    evidence: "debug.md with the reproduction command, hypotheses and the surviving explanation."
  },
  "m02.t4": {
    steps: [
      "Copy the repo with cp -r kata-py break-fix and seed ten bugs: off-by-one, wrong operator, swapped args.",
      "Fix bug one using only the debugger and remove any print you add before moving on.",
      "Log each bug in bug-log.md with the hypothesis and the breakpoint that proved it.",
      "Run the full suite after each fix and commit only when it is green."
    ],
    evidence: "Ten commits fixing ten seeded bugs, each explained in bug-log.md."
  },
  "m02.t5": {
    steps: [
      "Run uv add structlog in a small service repo and configure a JSON formatter in its entry point.",
      "Emit one log line per request with request_id, path, status and duration_ms.",
      "Write error-taxonomy.md separating user errors, system errors and programmer errors with one example each.",
      "Convert three existing except blocks to log the fields and return or raise a typed error."
    ],
    evidence: "A JSON log line in the console plus error-taxonomy.md with three categories."
  },
  "m02.t6": {
    steps: [
      "Create loop-baseline.md and time three fixes in your kata repos with the time command.",
      "Record change-to-verified-fix seconds for each in loop-baseline.md with the verifying command.",
      "Compute the median and name the slowest stage: edit, test run or environment startup.",
      "Write the target you will beat next week, for example under five minutes per fix."
    ],
    evidence: "loop-baseline.md with three timings, a median and a target."
  },

  /* ---------------- m03 Reading Code & First PR ---------------- */

  "m03.t1": {
    steps: [
      "Read https://google.github.io/eng-practices/review/reviewer/looking-for.html and list the four things reviewers check.",
      "Open a repo you use and find its entry point: package.json scripts, pyproject scripts or main().",
      "Trace one command from the entry point to its data store and sketch the path on one page.",
      "List the five files you would read first and why in reading-notes.md."
    ],
    evidence: "reading-notes.md with an entry point, a traced path and five named files."
  },
  "m03.t2": {
    steps: [
      "Pick a repo you use daily, clone it with git clone --depth 1, and open its root in your editor.",
      "Read README, CONTRIBUTING and the tests directory before any source file.",
      "Draw the module graph in map.md with a mermaid diagram or ASCII boxes and arrows.",
      "Name the five files that matter most with one line on what each owns."
    ],
    evidence: "map.md with a module diagram and five annotated files."
  },
  "m03.t3": {
    steps: [
      "Open CONTRIBUTING.md in your chosen repo and copy its checklist into review-notes.md.",
      "Read ten recently merged pull requests and note their size, commit style and test expectations.",
      "Read five PRs closed without merging and record why each was rejected or stalled.",
      "Summarize the norms as do and do-not lists at the bottom of review-notes.md."
    ],
    evidence: "review-notes.md with maintainer norms inferred from fifteen real PRs."
  },
  "m03.t4": {
    steps: [
      "Fork the repo, clone your fork, and create the environment with uv sync or npm install as the README says.",
      "Run the full suite with pytest -q or npm test and save the output to suite-before.txt.",
      "Find a flaky test by running the suite three times and diffing failures against suite-before.txt.",
      "Fix the flake or add the missing case, then rerun the whole suite into suite-after.txt."
    ],
    evidence: "A passing full-suite run with suite-before.txt and suite-after.txt kept."
  },
  "m03.t5": {
    steps: [
      "Pick a docs typo or an untested branch in the repo and open an issue first if the guide asks for one.",
      "Branch with git switch -c fix/short-name and make the smallest change that solves it.",
      "Add or update a test that fails before your change and passes after it.",
      "Push and open the PR with a body naming the problem, the change and how you tested it.",
      "Answer review comments within a day and push fixup commits until it merges."
    ],
    evidence: "A public pull request URL with your replies to review."
  },
  "m03.t6": {
    steps: [
      "Write codebase-lessons.md with three things the repo does differently from your habits.",
      "Quote the file and line for each observation so every claim is checkable.",
      "List one thing you would change and the test that would prove the change is safe.",
      "Publish it as a gist or in the PR description and link it from your notes."
    ],
    evidence: "A published write-up linked from your notes."
  },

  /* ---------------- m04 Python: The Data Model ---------------- */

  "m04.t1": {
    steps: [
      "Open Fluent Python 2nd edition chapter 1 and code the FrenchDeck and Vector examples yourself.",
      "Do the chapter 2 and 3 exercises on sequences, then write a slicing drill over a list of ten items.",
      "Read the special method names section of https://docs.python.org/3/reference/datamodel.html alongside chapter 1.",
      "Save each exercise in py-kata/ch01 with a test that asserts the behavior you just built."
    ],
    evidence: "py-kata chapters 1 to 3 exercises with passing tests."
  },
  "m04.t2": {
    steps: [
      "Create py-kata/collections/playlist.py with a Playlist class that wraps a list of tracks.",
      "Implement __len__, __getitem__, __iter__, __contains__, __eq__ and __repr__ on it.",
      "Write tests that use len(), indexing, slicing, for loops, in and == without calling dunders directly.",
      "Compare the class with a plain list in one test to prove the built-in behavior matches."
    ],
    evidence: "A test file where len, slicing and equality all pass on your class."
  },
  "m04.t3": {
    steps: [
      "Create py-kata/streams/log_pipeline.py with a generator read_lines(path) that yields lines lazily.",
      "Chain generators: parse each line to a dict, filter by level, then aggregate counts as you go.",
      "Prove it streams: build big.log with seq 1 5000000 and check with /usr/bin/time -v that peak memory stays flat.",
      "Replace one manual loop with itertools.islice or chain and add a test for it."
    ],
    evidence: "A pipeline whose peak memory does not grow with file size."
  },
  "m04.t4": {
    steps: [
      "Create py-kata/ctx/timed.py with a class-based Timer whose __enter__ starts and __exit__ stops a clock.",
      "Rewrite it with @contextlib.contextmanager and make both versions pass the same tests.",
      "Write a transaction guard that commits on success and rolls back when an exception escapes.",
      "Test the rollback path with pytest.raises and assert the database state is unchanged."
    ],
    evidence: "Tests covering both context manager styles and a rollback."
  },
  "m04.t5": {
    steps: [
      "Copy a 300-line script you wrote into refactor-script/ and commit it unchanged as the reference.",
      "Split it into a package: pyproject.toml plus src/pkg/ with io, core and cli modules.",
      "Replace dictionaries with dataclasses at the boundaries and keep behavior identical.",
      "Write tests against the public functions first, then refactor until they pass unchanged.",
      "Diff the old and new output on the same input and confirm it is byte-identical."
    ],
    evidence: "A package whose tests pass and whose output matches the original script."
  },
  "m04.t6": {
    steps: [
      "Create protocol-cheatsheet.md with rows for iteration, length, containment, equality, representation and calling.",
      "For each row write the dunder, when Python calls it, and one line of example code.",
      "Add a section on __iter__ versus __next__ with a two-line example of each.",
      "Add a generator versus list rule with one case where a generator is the wrong choice."
    ],
    evidence: "A one-page cheat sheet covering six protocols with examples."
  },

  /* ---------------- m05 Python: Types That Pay Rent ---------------- */

  "m05.t1": {
    steps: [
      "Read the spec at https://typing.readthedocs.io/en/latest/spec/ and take notes on narrowing and protocols.",
      "Read https://mypy.readthedocs.io/en/stable/getting_started.html and run mypy on one annotated file.",
      "Write typing-notes.md with one example each of TypedDict, Literal, Protocol and an overload.",
      "Annotate three untyped functions in py-kata and fix every error mypy reports."
    ],
    evidence: "typing-notes.md with four working examples and mypy clean on three functions."
  },
  "m05.t2": {
    steps: [
      "Add mypy to py-kata and run mypy --strict src to get the first error list.",
      "Fix errors file by file, starting with missing annotations on public functions.",
      "Remove every Any and replace it with a TypedDict, a Protocol or a generic TypeVar.",
      "For each remaining type: ignore add a comment naming the invariant it protects.",
      "Commit when mypy --strict passes and the test suite is still green."
    ],
    evidence: "mypy --strict passing with zero uncommented ignores."
  },
  "m05.t3": {
    steps: [
      "Create py-kata/typing/repository.py with a Repository Protocol exposing get, save and delete.",
      "Implement an in-memory version and a fake version, both typed against the Protocol.",
      "Build Result[T, E] as a generic union of Ok and Err with map and unwrap methods.",
      "Add a test where mypy rejects the wrong error type using assert_type or reveal_type."
    ],
    evidence: "A Protocol-typed repository and a Result type mypy accepts and rejects correctly."
  },
  "m05.t4": {
    steps: [
      "Add pydantic with uv add pydantic and create models/wire.py for the raw API shape.",
      "Define a WireUser model with model_config = ConfigDict(extra=\"forbid\") and required fields.",
      "Create models/domain.py with a User dataclass and a from_wire classmethod that converts.",
      "Test that a malformed payload raises ValidationError and a valid one maps to the domain type."
    ],
    evidence: "Tests where malformed JSON fails with a typed pydantic error."
  },
  "m05.t5": {
    steps: [
      "Add hypothesis with uv add hypothesis and write a test that round-trips str to Money and back.",
      "Add ordering properties: if a <= b then converting both keeps the order.",
      "Run with max_examples=500 and read the shrunk failing example the report prints.",
      "Fix one real bug found by a generated case and keep that example as a regression test."
    ],
    evidence: "A shrunk Hypothesis counterexample committed as a regression test."
  },
  "m05.t6": {
    steps: [
      "Create typing-decisions.md with sections for Protocol, ABC, unions and generics.",
      "For each write the case where it wins, a five-line example, and the case where it hurts.",
      "Add a decision table comparing structural versus nominal and runtime versus static checks.",
      "Take one real choice from py-kata and mark which table row it falls in."
    ],
    evidence: "A decision guide with four sections, examples and a table."
  },

  /* ---------------- m06 Python: Async, Performance & Packaging ---------------- */

  "m06.t1": {
    steps: [
      "Read https://docs.python.org/3/library/asyncio-task.html and run the gather and create_task examples.",
      "Wrap a slow coroutine in asyncio.timeout and catch the TimeoutError it raises.",
      "Cancel a running task with task.cancel() and handle CancelledError without leaking.",
      "Bound concurrency with asyncio.Semaphore(5) and log each acquire and release."
    ],
    evidence: "A script that times out, cancels and limits concurrency in its log."
  },
  "m06.t2": {
    steps: [
      "Create async-fetch/ with uv init, add httpx, and list 100 URLs in urls.txt.",
      "Fetch with asyncio.Semaphore(10), per-request httpx timeouts and tenacity retries with backoff.",
      "Handle SIGINT by cancelling in-flight requests and shutting down cleanly.",
      "Print a summary: succeeded, failed and the status code of each failure."
    ],
    evidence: "A run against unreachable URLs that ends with a per-URL failure report."
  },
  "m06.t3": {
    steps: [
      "Write jobs.py with three versions of the same job: asyncio, ThreadPoolExecutor and ProcessPoolExecutor.",
      "Use an IO-bound job first such as sleep or HTTP and time each version with time.perf_counter.",
      "Swap in a CPU-bound job such as hashing and repeat the same measurements.",
      "Record both tables in benchmarks.md and write a paragraph on why the winner changed."
    ],
    evidence: "benchmarks.md with both tables and an explanation of the difference."
  },
  "m06.t4": {
    steps: [
      "Run python -m cProfile -o before.prof script.py, then inspect it with python -m pstats before.prof.",
      "Attach py-spy to a live run with py-spy record -o before.svg -- python script.py.",
      "Fix the top function, for example by caching the call or removing an allocation.",
      "Re-profile into after.prof and compare call counts and total time in profile.md."
    ],
    evidence: "profile.md showing the hot function and before and after timings."
  },
  "m06.t5": {
    steps: [
      "Create the package with uv init --package and set name, version and requires-python in pyproject.toml.",
      "Add [tool.ruff] and [tool.mypy] config, then run ruff check and mypy --strict.",
      "Add pytest with a tests/ directory and run uv run pytest -q.",
      "Write README.md with install, usage and a runnable example, then build with uv build."
    ],
    evidence: "A wheel in dist/ built by uv build with ruff, mypy and pytest green."
  },
  "m06.t6": {
    steps: [
      "Set version 0.1.0, run uv build, and check the wheel with twine check dist/*.",
      "Upload with uv publish --publish-url https://test.pypi.org/legacy/ and your API token.",
      "In a fresh directory run uv venv, then uv pip install --index-url https://test.pypi.org/simple/ your-package.",
      "Import the module or run the installed command there and save the terminal output."
    ],
    evidence: "A terminal log of the package installing and importing from a fresh venv."
  },

  /* ---------------- m07 TypeScript: The Type System I ---------------- */

  "m07.t1": {
    steps: [
      "Open https://www.typescriptlang.org/docs/handbook/2/everyday-types.html and type every example in the Playground.",
      "Work through Narrowing, More on Functions, Object Types and Classes in the same handbook.",
      "Read the Generics chapter and rewrite one function with a constrained type parameter.",
      "Save each snippet in ts-kata/notes with the inferred type commented above it."
    ],
    evidence: "ts-kata notes with each handbook example typed and its inferred type recorded."
  },
  "m07.t2": {
    steps: [
      "Open https://github.com/type-challenges/type-challenges and select the easy difficulty.",
      "Solve Warm Up Hello World in https://www.typescriptlang.org/play before opening any solution.",
      "Set a ten-minute timer per challenge and only then read the official answer.",
      "Commit each solved challenge under ts-kata/type-challenges/easy/ with a note on what blocked you."
    ],
    evidence: "Fifteen easy challenges solved in your repo with notes on each."
  },
  "m07.t3": {
    steps: [
      "Create ts-kata/state-machine.ts with a State union of idle, loading, success and error, each with a kind field.",
      "Add a transition function that switches on state.kind with an assertNever default branch.",
      "Write a test proving an impossible state such as loading with data fails to compile.",
      "Add a payload only to the success variant and make every consumer narrow it first."
    ],
    evidence: "A state machine where the impossible state fails tsc, shown by a test."
  },
  "m07.t4": {
    steps: [
      "Create ts-kata/api-client.ts with a generic request<TResponse, TParams> function wrapping fetch.",
      "Model endpoints as a map from path to its param and response types.",
      "Return a Result union instead of throwing so typed errors are part of the signature.",
      "Test with a fake fetch and confirm tsc --noImplicitAny reports no any in the exports."
    ],
    evidence: "A client with typed paths, params and errors and zero any in its exports."
  },
  "m07.t5": {
    steps: [
      "Rename module.js to module.ts and enable strict and noUncheckedIndexedAccess in tsconfig.json.",
      "Fix the first tsc error batch by annotating function boundaries.",
      "Replace each any with a real type, or with unknown plus a narrowing check.",
      "Remove ts-ignore and non-null assertions; if one must stay, comment the invariant it relies on."
    ],
    evidence: "A module where tsc strict passes with no any and no ts-ignore."
  },
  "m07.t6": {
    steps: [
      "Create notes/types.md with three sections: structural versus nominal, unknown versus any, satisfies versus as.",
      "Write a two-line code example for each side of every pair.",
      "Explain when as is acceptable and when satisfies prevents a real bug.",
      "Link one line from your ts-kata where you chose one over the other."
    ],
    evidence: "notes/types.md with three pairs, examples and one real decision linked."
  },

  /* ---------------- m08 TypeScript: The Type System II ---------------- */

  "m08.t1": {
    steps: [
      "Open https://type-level-typescript.com/ and complete the Conditional Types chapter exercises.",
      "Work through the Infer, Mapped Types and Template Literal Types chapters, typing each example.",
      "Write a conditional type that distributes over a union and predict the result before compiling.",
      "Save the exercises in ts-kata/type-level/ with the resolved type in a comment."
    ],
    evidence: "Type-level exercises in your repo with resolved types commented."
  },
  "m08.t2": {
    steps: [
      "Open https://github.com/type-challenges/type-challenges and filter to the medium difficulty.",
      "Solve Get Return Type, Omit and Readonly 2 in the Playground, aiming at ten medium tasks.",
      "For each task write the expected usage from the prompt before writing the type.",
      "Commit ten solved tasks under ts-kata/type-challenges/medium/ with one note line each."
    ],
    evidence: "Ten medium challenges solved and committed with notes."
  },
  "m08.t3": {
    steps: [
      "Add zod with npm i zod and define a User schema in ts-kata/schema/user.ts.",
      "Export type User = z.infer<typeof UserSchema> and use that as the only type in handlers.",
      "Parse request bodies with UserSchema.parse and type each handler from the same schema.",
      "Add a test where changing the schema breaks compilation in the consuming module."
    ],
    evidence: "One zod schema producing both the runtime check and the compile-time type."
  },
  "m08.t4": {
    steps: [
      "Fork a small untyped JS library on GitHub and clone it with git clone.",
      "Create index.d.ts beside its entry file and declare its exports with typed function signatures.",
      "Link the fork into a strict project with npm link or a file: dependency.",
      "Run tsc in the strict project and fix the declaration until autocomplete and types resolve."
    ],
    evidence: "A strict project consuming the fork with full types from your .d.ts."
  },
  "m08.t5": {
    steps: [
      "Create packages/app and packages/lib and wire them with npm workspaces in the root package.json.",
      "Add a shared tsconfig.base.json and extend it from each package.",
      "Enable project references with composite true and build with tsc --build.",
      "Change one file in lib and confirm only the dependent package rebuilds."
    ],
    evidence: "An incremental tsc --build that rebuilds only changed packages."
  },
  "m08.t6": {
    steps: [
      "Write type-tricks.md with three sections covering tricks you actually used in ts-kata.",
      "For each keep, show the code, the bug it prevents and the cheaper alternative.",
      "Add three tricks you tried and rejected with the readability cost that made you drop them.",
      "Publish it and link it from the ts-kata README."
    ],
    evidence: "A published explainer with three kept and three rejected tricks."
  },

  /* ---------------- m09 Runtime Boundaries ---------------- */

  "m09.t1": {
    steps: [
      "Open https://zod.dev/?id=basic-usage and define a schema with string, number and optional fields.",
      "Add a transform with .transform and a refinement with .refine to that same schema.",
      "Format errors with error.format() and print one message per invalid field.",
      "Compose an object schema from two smaller ones with .extend and .merge."
    ],
    evidence: "A schema file exercising transform, refine, formatting and composition."
  },
  "m09.t2": {
    steps: [
      "Create packages/contract/ with zod schemas for the request and response bodies.",
      "Export z.infer types next to each schema and import them from both apps.",
      "Add a boundary test that rejects a malformed payload with a typed error.",
      "Rename one field in the contract and confirm both apps fail to typecheck."
    ],
    evidence: "One contract change breaking compile in both consumers at once."
  },
  "m09.t3": {
    steps: [
      "Create result.ts with type Result<T, E> = { ok: true; value: T } | { ok: false; error: E }.",
      "Wrap fetch with AbortSignal.timeout(5000) and map a timeout to a typed error.",
      "Add retries with exponential backoff for 5xx only and never for 4xx.",
      "Test cancellation with controller.abort() and assert the Result error kind."
    ],
    evidence: "Tests covering timeout, retry and abort as typed error values."
  },
  "m09.t4": {
    steps: [
      "Create config.ts that parses process.env with a zod schema at module load.",
      "Mark required variables required and give explicit defaults to optional ones.",
      "Throw a startup error that names the missing variable and shows the expected format.",
      "Start the server with the variable unset and confirm it exits with that message."
    ],
    evidence: "A startup failure message naming the missing variable and the fix."
  },
  "m09.t5": {
    steps: [
      "Create a Hono app following https://hono.dev/docs/getting-started/nodejs and add one POST route.",
      "Validate the body with the contract schema and return 400 when it fails.",
      "Deploy to Cloudflare Workers with npx wrangler deploy, then hit the public URL with curl.",
      "Read the platform logs for that request and copy the cold-start time."
    ],
    evidence: "A deployed URL returning your response plus request logs."
  },
  "m09.t6": {
    steps: [
      "Add tsup with npm i -D tsup and build with npx tsup src/index.ts --format esm --dts.",
      "Add vitest and write one test that hits the boundary validation.",
      "Create .github/workflows/ci.yml running npm ci, tsc --noEmit, tsup build and vitest run.",
      "Push a branch and make the workflow green on the pull request."
    ],
    evidence: "A green CI run showing typecheck, bundle and tests."
  },

  /* ---------------- m10 Polyglot Judgment ---------------- */

  "m10.t1": {
    steps: [
      "Create shorten-py/ with uv init, add fastapi and uvicorn, and write POST /links and GET /{code}.",
      "Create shorten-ts/ with npm create hono@latest and implement the same two endpoints.",
      "Use one error shape in both: a code, a message, and 404 for an unknown short code.",
      "Run both servers and shorten the same URL with curl to compare the JSON."
    ],
    evidence: "Two servers returning identical JSON for the same request."
  },
  "m10.t2": {
    steps: [
      "Write openapi.yaml for the shortener and lint it with npx @redocly/cli lint openapi.yaml.",
      "Export the FastAPI schema from /openapi.json and diff it against openapi.yaml in CI.",
      "Write one black-box suite that reads BASE_URL and runs against either server.",
      "Run the suite twice with BASE_URL set to each server and make both pass."
    ],
    evidence: "One test command passing against both servers from a single env var."
  },
  "m10.t3": {
    steps: [
      "Load test each server with ab -n 10000 -c 200 http://localhost:8000/links and save the output.",
      "Record p50, p95, requests per second and memory from docker stats for both.",
      "Write methodology.md naming the tool, concurrency, duration, hardware and warm-up run.",
      "Repeat each run three times and report the median instead of a single best number."
    ],
    evidence: "methodology.md plus a results table from three runs per server."
  },
  "m10.t4": {
    steps: [
      "Write a Dockerfile for the Python service from python:3.12-slim using uv sync --frozen.",
      "Write a Dockerfile for the Node service from node:22-alpine with a multi-stage build.",
      "Run both containers as a non-root USER and add the same HEALTHCHECK path to each.",
      "Start with docker compose up --build and compare image sizes with docker images."
    ],
    evidence: "docker compose up running both services with matching health checks."
  },
  "m10.t5": {
    steps: [
      "Create comparison.md with sections for types, ergonomics, async, tooling and hiring.",
      "For each section cite one concrete example from your two shorteners.",
      "Add a decision table: project shape, recommended language, reason.",
      "Cut it to 1,000 words, publish it, and link the polyglot repo."
    ],
    evidence: "A published 1,000-word comparison linked to the polyglot repo."
  }
});
