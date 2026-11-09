/* Concrete task steps for modules 32-42.
   Classic script: no imports, no modules. Merged into window.TASK_STEPS.
   Key = moduleId + "." + taskId. Each entry: 3-5 imperative steps + one evidence line. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  /* ---------------- m32: Scale & Performance ---------------- */
  "m32.t1": {
    steps: [
      "Open https://github.com/donnemartin/system-design-primer and read the Caching section end to end.",
      "Create ~/lab/scale/notes.md and write one line each for cache-aside, write-through, TTL and thundering herd.",
      "Read https://prometheus.io/docs/introduction/overview/ and add the four metric types to the same file.",
      "Add a section naming one place in your own app where each cache pattern would and would not fit."
    ],
    evidence: "notes.md holds the four cache patterns, four metric types and a fit/no-fit decision for your app."
  },
  "m32.t2": {
    steps: [
      "Run `mkdir -p ~/lab/scale && cd ~/lab/scale && uv init` then `uv add fastapi uvicorn`.",
      "Add cache.py with a prompt cache keyed by sha256 of model plus messages, storing value and expiry.",
      "Add GET /cache/stats returning hits, misses and hit_rate, then curl it before and after a repeat call.",
      "Add a semantic cache with a 0.95 cosine threshold and a no_cache=1 flag that bypasses both layers.",
      "Curl the same prompt twice with and without no_cache=1 and record both latencies in notes.md."
    ],
    evidence: "cache/stats shows a hit on the repeat request and notes.md records the latency delta."
  },
  "m32.t3": {
    steps: [
      "Run `cd ~/lab/scale && uv add rq redis` and start redis with `docker run -p 6379:6379 redis`.",
      "Write worker.py with slow_task(job_id) that writes progress 0-100 into the Redis key job:{job_id}.",
      "Add POST /jobs to enqueue and GET /jobs/{id} returning status, progress and result.",
      "Make the task idempotent with a processed:{id} key and add 3 retries plus a dead-letter queue.",
      "Kill a worker with `kill -9` mid-job, restart it, and confirm the job retries and completes once."
    ],
    evidence: "GET /jobs/{id} reports one completed run after a killed worker, with no duplicate side effect."
  },
  "m32.t4": {
    steps: [
      "Run `cd ~/lab/scale && uv add locust` and write locustfile.py hitting your slowest endpoint.",
      "Run `uv run locust -f locustfile.py --headless -u 200 -r 20 -t 3m --csv=run1`.",
      "Put p95 latency and error rate per load level in notes.md and mark where p95 passes 2 seconds.",
      "Fix the top bottleneck: an index, a pool size or a cache. Rerun the identical load test as run2.",
      "Add a before/after p95 table to notes.md and name the bottleneck you expect to hit next."
    ],
    evidence: "notes.md has a run1/run2 p95 table at the breaking load level and the next expected bottleneck."
  },
  "m32.t5": {
    steps: [
      "Set `log_min_duration_statement = 200` in postgresql.conf, reload Postgres, and tail the slow query log.",
      "Reproduce an N+1: loop over 50 parent rows and query children inside the loop, counting queries.",
      "Run `EXPLAIN (ANALYZE, BUFFERS)` on the slowest query, then add the index it suggests.",
      "Set pool_size=10 and max_overflow=5 on the SQLAlchemy engine and rerun the locust test at 100 users.",
      "Record query count and p95 for the N+1 case before and after in notes.md."
    ],
    evidence: "notes.md shows the N+1 query count and p95 before and after the index and pooling change."
  },
  "m32.t6": {
    steps: [
      "Create ~/lab/scale/capacity.md with a table: users, requests/day, peak rps, cost/month.",
      "Fill the table for 1k, 10k and 100k users assuming 10 requests per user per day.",
      "Price each tier from your provider's current per-request and per-GB rates; cite the URL and date.",
      "Mark the row where one Postgres instance or one API box stops fitting and name the replacement.",
      "Add an assumptions list so a reader can recompute every number."
    ],
    evidence: "capacity.md has three priced tiers and an explicit architecture change point."
  },

  /* ---------------- m33: Platform & Team Leverage ---------------- */
  "m33.t1": {
    steps: [
      "Open https://dora.dev/quickcheck/ and complete it for your current project; save the four scores.",
      "Read https://google.github.io/eng-practices/review/ and note three review rules you do not follow.",
      "Read https://google.github.io/eng-practices/review/reviewer/looking-for.html and list what an AI reviewer misses.",
      "Create ~/lab/platform/notes.md naming one DORA metric you can move in four weeks and how you measure it."
    ],
    evidence: "notes.md has the DORA scores, three review rules to adopt and one metric with a measurement plan."
  },
  "m33.t2": {
    steps: [
      "On GitHub open your repo, then Settings > Branches > Add branch protection rule for main.",
      "Tick Require status checks to pass and select your CI test job, then save.",
      "Add .github/labeler.yml with one path rule per top folder and .github/workflows/labels.yml using actions/labeler.",
      "Add .github/pull_request_template.md with three required fields and a bug issue template.",
      "Open a test PR and confirm the label, the template and the blocked merge all fire."
    ],
    evidence: "A test PR shows the auto-label, the rendered template and a merge blocked until CI passes."
  },
  "m33.t3": {
    steps: [
      "Run `mkdir -p ~/lab/platform/docs/adr` and create 0001-use-adr.md with Context, Decision, Consequences, Status.",
      "Write docs/definition-of-done.md as ten checkboxes covering tests, docs, rollout and rollback.",
      "Write docs/style-guide.md with five rules, each with one good and one bad example line.",
      "Write docs/security-checklist.md with eight items: secrets, authz, input validation, dependencies.",
      "Apply the definition of done to your last merged PR and note which boxes it would have failed."
    ],
    evidence: "docs/ holds four one-page standards and an audit of your last PR against the definition of done."
  },
  "m33.t4": {
    steps: [
      "Create ~/lab/platform/tool-brief.md and write the repeated task you most want to delete, with its weekly cost.",
      "Interview one teammate for 15 minutes and replace that guess with their real task and duration.",
      "Write the exact one-line command the tool should offer, then build it under ~/lab/platform and tag v0.1.0.",
      "Hand it over and sit through the first run; log every point of confusion in the brief.",
      "Ship v0.2.0 with those fixes and record their before and after minutes per week."
    ],
    evidence: "The teammate ran v0.2.0 unaided and the brief records before and after minutes per week."
  },
  "m33.t5": {
    steps: [
      "Create ~/lab/platform/metrics.md, then export the last 20 merged PRs with created and merged timestamps.",
      "Compute median lead time and review turnaround in ~/lab/platform/metrics.py.",
      "Record the baseline in ~/lab/platform/metrics.md with the date and the exact query used.",
      "Rerun the same script after the automation from t2 has been live a week and record the new numbers.",
      "List the other changes that shipped in that window so the attribution stays honest."
    ],
    evidence: "metrics.md holds a dated before/after table plus the confounders you listed."
  },
  "m33.t6": {
    steps: [
      "Create ~/lab/platform/memo.md and open with one paragraph on the current bottleneck to team throughput.",
      "Write three bets, each with evidence, cost, the metric it moves and the kill criterion.",
      "Add a not-doing list of three things you are explicitly deferring and why.",
      "Ask one senior engineer to read it and append their objections as a comment section.",
      "Revise once and post it in the team channel with a request for a 30-minute review."
    ],
    evidence: "memo.md is one page with three bets, a not-doing list and one round of reviewer objections."
  },

  /* ---------------- m34: Capstone Spec & Build ---------------- */
  "m34.t1": {
    steps: [
      "Create ~/lab/capstone/spec.md and fill Problem, Users and Job to be done in one paragraph each.",
      "Add Non-goals with five things this product will not do in v1.",
      "Add Success metrics with a baseline, a target and how each is measured weekly.",
      "Add Risks: technical, data and legal, each with the cheapest test that would retire it.",
      "Hand the spec to someone outside the project and fix every question they had to ask."
    ],
    evidence: "spec.md covers all five sections and a stranger needed no verbal explanation."
  },
  "m34.t2": {
    steps: [
      "Create ~/lab/capstone/architecture.md and draw client, API, model calls, data store and queue.",
      "Mark every trust boundary and write the data that crosses it.",
      "Add a threat table with five rows: asset, attacker, vector, impact, mitigation.",
      "Add an eval plan naming the golden set size, the judge and the CI threshold that blocks a deploy.",
      "Get one engineer to review it and record the two design changes you accepted."
    ],
    evidence: "architecture.md has the diagram, threat table and eval plan with one engineer's review noted."
  },
  "m34.t3": {
    steps: [
      "Create the app skeleton for your stack under ~/lab/capstone and commit the runnable empty version.",
      "Add the database schema for the one core entity and run the migration locally.",
      "Build the single screen for the core journey that calls the API and shows a real model response.",
      "Add auth on that route, structured logs with a request_id, and deploy to a public URL.",
      "Click through the journey as a brand-new user with no local shortcuts and fix what breaks."
    ],
    evidence: "A public URL where a logged-in user completes the one core journey end to end."
  },
  "m34.t4": {
    steps: [
      "Create ~/lab/capstone/evals/cases.jsonl with 20 real inputs and the expected output for each.",
      "Write evals/run.py that calls your deployed endpoint, scores every case and prints the pass rate.",
      "Record that pass rate as the baseline in evals/baseline.json.",
      "Add a CI job that fails when pass rate drops more than 5 points below evals/baseline.json.",
      "Open a PR that breaks a prompt on purpose and confirm CI blocks it."
    ],
    evidence: "CI fails the deliberate regression PR and passes on main at the recorded baseline."
  },
  "m34.t5": {
    steps: [
      "Create ~/lab/capstone/users.md and list five people who could use the product this week.",
      "Deploy this week's version and send each one the link plus one sentence on what to try.",
      "Add trace capture with an interaction_id so any reported session can be replayed.",
      "Log every feedback item in a table with severity and the user's own words.",
      "Fix the top item, tell that user it shipped, and start next week's list."
    ],
    evidence: "users.md plus a feedback table where at least one item was fixed and reported back."
  },
  "m34.t6": {
    steps: [
      "Create ~/lab/capstone/build-log.md with one dated section per week.",
      "For each entry write Decision, Alternatives, Why, and what would change your mind.",
      "Add a Surprises section listing where reality differed from a spec assumption.",
      "Add a Tradeoffs table: speed vs quality and cost vs latency, with the choice you made.",
      "Ask one reader to summarize your last three decisions back to you and fix any mismatch."
    ],
    evidence: "build-log.md covers every build week with decisions, surprises and tradeoffs."
  },

  /* ---------------- m35: Capstone Harden & Launch ---------------- */
  "m35.t1": {
    steps: [
      "List five failure modes in ~/lab/capstone/hardening.md: model error, timeout, rate limit, bad input, dependency down.",
      "Add a timeout and one retry with jitter to every outbound model and HTTP call.",
      "Add a per-user rate limit and a global concurrency cap, then verify both with a curl loop.",
      "Add a nightly database backup and rehearse restoring it into a scratch database.",
      "Run a small load test and confirm the system degrades with a clear error instead of crashing."
    ],
    evidence: "hardening.md lists each failure mode with its mitigation and the restore rehearsal succeeded."
  },
  "m35.t2": {
    steps: [
      "Run `pip-audit` and `npm audit` where applicable and save both outputs under ~/lab/capstone/audit/.",
      "Run `gitleaks detect --source .` and rotate any secret it reports.",
      "Walk the threat model from m34.t2 and test the top three findings by hand.",
      "Add authz to every mutating route and prove with a second account that it returns 403.",
      "Fix the top three findings and write what remains plus why in audit/findings.md."
    ],
    evidence: "audit/findings.md lists fixes made, verified 403s and the accepted residual risks."
  },
  "m35.t3": {
    steps: [
      "Expose /metrics with request count, latency histogram, error rate and model cost per request.",
      "Build a dashboard with four panels: traffic, p95, errors and cost per hour.",
      "Create three alerts (error rate, p95, cost) each with a threshold, owner and runbook link.",
      "Write ~/lab/capstone/runbook.md: for each alert, the first three commands to run.",
      "Trigger one alert on purpose and follow your own runbook to resolution."
    ],
    evidence: "One alert fired, the runbook was followed, and the dashboard shows the incident window."
  },
  "m35.t4": {
    steps: [
      "Sign up for your own product in a private window and time the path to first value.",
      "Cut that path under three minutes by removing or defaulting every avoidable step.",
      "Add empty states with a one-line next action to every list and panel.",
      "Add seeded demo data and a README quickstart with the exact three commands to run.",
      "Watch one stranger onboard without help and fix the first two places they stalled."
    ],
    evidence: "An unassisted stranger reaches first value in under three minutes, recorded in notes."
  },
  "m35.t5": {
    steps: [
      "Verify the public URL on mobile data with no localhost and a fresh account.",
      "Write a launch post with the problem, a 20-second demo GIF and the link, and post it where users are.",
      "Add a feedback channel linked from the app footer.",
      "Watch the first 48 hours in the dashboard and answer every piece of feedback within a day.",
      "Log traffic, signups, errors and the top three complaints in ~/lab/capstone/launch.md."
    ],
    evidence: "A live public URL with a launch post plus launch.md covering the first 48 hours."
  },
  "m35.t6": {
    steps: [
      "Create ~/lab/capstone/case-study.md with Problem, Users, Architecture, Evals, Results, Incidents.",
      "Pull real numbers: pass rate, p95, cost per request, users, retention. No adjective without a number.",
      "Describe one incident with a timeline and the fix, including what monitoring missed.",
      "Add a What I would do differently section with three specific changes.",
      "Publish it and have one engineer fact-check every claim against the repo."
    ],
    evidence: "A published case study whose numbers an outside engineer verified against the repo."
  },

  /* ---------------- m36: Career & The Frontier ---------------- */
  "m36.t1": {
    steps: [
      "Create ~/lab/portfolio/ and list your three deepest projects with one outcome metric each.",
      "For each project write a README with problem, architecture diagram, tests or evals, and run commands.",
      "Add a demo section with a GIF under 5 MB committed to the repo.",
      "Drop the tutorial clones from your profile; three deep repos beat ten shallow ones.",
      "Open each repo in a private window and confirm a stranger can run it from the README alone."
    ],
    evidence: "Three public repos where each README alone reproduces a run and states a metric."
  },
  "m36.t2": {
    steps: [
      "Create ~/lab/career/resume.md and list every role with three bullets that each contain a number.",
      "Write five stories in STAR form: situation, task, action, result and the metric.",
      "Rewrite every bullet to lead with the outcome rather than the technology.",
      "Cut anything you cannot defend line by line in an interview and note what you removed.",
      "Have one engineer read it and ask you one question per bullet."
    ],
    evidence: "resume.md with five metric stories and no bullet you cannot defend."
  },
  "m36.t3": {
    steps: [
      "Create ~/lab/career/interview-log.md with columns: date, type, problem, time, result, gap.",
      "Book 45-minute blocks and solve 30 DS&A problems in a scratch doc while talking out loud.",
      "Do 10 system design prompts using the four-step framework from the system design primer.",
      "Do 10 AI scenarios: eval design, RAG failure, agent loop, cost blowup, prompt injection.",
      "Record two sessions and write in the log what you actually said wrong."
    ],
    evidence: "interview-log.md has 50 dated attempts with a recorded self-review for two of them."
  },
  "m36.t4": {
    steps: [
      "Pick one repo you already use and open its issues labeled good first issue.",
      "Reproduce one bug locally and comment with exact steps and your environment.",
      "Open a PR that fixes it with a test and answer every review comment within a day.",
      "Repeat for a second and third contribution, or commit to weekly triage on one project.",
      "Link the merged PRs under an Open source section in ~/lab/portfolio/README.md."
    ],
    evidence: "At least one merged upstream PR linked from your portfolio README."
  },
  "m36.t5": {
    steps: [
      "Create ~/lab/career/thesis.md and state one falsifiable claim about where software engineering goes next.",
      "List three pieces of evidence for it and one strong counter-argument.",
      "Name the roles and skills that gain value under your thesis and which get commoditized.",
      "Write where you intend to sit: the job, the team type and the skill stack.",
      "Publish it and ask two practitioners to attack the claim; record their objections."
    ],
    evidence: "A published thesis with one falsifiable claim and two practitioner critiques logged."
  },
  "m36.t6": {
    steps: [
      "Create ~/lab/career/mock-plan.md and name three people to ask for a mock, plus the date you will ask.",
      "Ask one person who hires to run a 45-minute mock using your target role's real loop.",
      "Record it and mark every answer where you rambled or skipped the outcome.",
      "Rank your top three gaps and write the specific drill for each in mock-plan.md.",
      "Run two more mocks two weeks later on the same gaps and compare the scores."
    ],
    evidence: "Three mocks with scores and a repaired gap visible in the second and third."
  },

  /* ---------------- m37: Vision Foundations ---------------- */
  "m37.t1": {
    steps: [
      "Open https://cs231n.github.io/ and read the Image Classification notes, not just the video.",
      "Create ~/lab/vision/notes.md and write the image-as-tensor shape and the data-driven approach in three sentences.",
      "Read the Linear Classification notes and hand-compute a score for a 3x3 image against a 2x3 template.",
      "Answer in the same file why a linear classifier cannot separate XOR-like pixel patterns."
    ],
    evidence: "notes.md has the pipeline summary, a hand-computed score and the linear-limits answer."
  },
  "m37.t2": {
    steps: [
      "Run `uv pip install opencv-python pillow numpy matplotlib` and open a new notebook.",
      "Load one photo with cv2.imread, print .shape, and show it with plt.imshow to reproduce the BGR bug.",
      "Fix it with cv2.cvtColor(img, cv2.COLOR_BGR2RGB) and save both versions side by side.",
      "Cast a uint8 image to float, subtract 10, and compare against the uint8 wrap-around result.",
      "Load an EXIF-rotated phone photo with PIL and with cv2 and show the orientation disagreement."
    ],
    evidence: "A notebook reproducing the BGR, dtype-range and EXIF bugs, each with its fix shown."
  },
  "m37.t3": {
    steps: [
      "Create ~/lab/vision/conv.py and implement gaussian_kernel(size, sigma) by hand.",
      "Implement convolve2d(image, kernel) with zero padding using loops, then vectorize it.",
      "Build sobel_x and sobel_y, compute gradient magnitude, and threshold at a value you justify.",
      "Compare each output to cv2.GaussianBlur, cv2.Sobel and cv2.threshold and print max abs difference.",
      "Write two sentences on why differences remain: border handling, kernel flip, truncation."
    ],
    evidence: "conv.py runs, prints max differences per operator, and explains the residual gaps."
  },
  "m37.t4": {
    steps: [
      "Download five ugly photos into ~/lab/vision/data/ and list the failure trait of each.",
      "Implement grayscale, blur, Canny, findContours and approxPolyDP down to four corners.",
      "Apply cv2.getPerspectiveTransform and cv2.warpPerspective and save each flattened output.",
      "Add a fallback that logs the corner count instead of crashing when no quadrilateral is found.",
      "Run all five photos and record pass or fail per photo in a table."
    ],
    evidence: "A saved output image per photo plus a pass/fail table over the five inputs."
  },
  "m37.t5": {
    steps: [
      "Create ~/lab/vision/geometry.py and implement iou(box_a, box_b) for xyxy boxes.",
      "Implement nms(boxes, scores, iou_thresh) and verify it on three overlapping boxes.",
      "Implement letterbox(image, new_shape) returning the image, scale and pad values.",
      "Map a box from the letterboxed image back to the original and assert it matches within 1 pixel.",
      "Apply a rotation and a flip with albumentations and check the box follows the image."
    ],
    evidence: "geometry.py passes asserts for IoU, NMS, letterbox round-trip and transform mapping."
  },
  "m37.t6": {
    steps: [
      "Create ~/lab/vision/checklist.md with channels, ranges, color order, orientation, resizing.",
      "For each section write the bug it causes, the one-line check, and the fix function.",
      "Add a sanity_check(img) snippet asserting dtype, value range, channel order and shape.",
      "Run the checker on three images from a phone, a screenshot and a download."
    ],
    evidence: "checklist.md plus a sanity_check that passes three differently sourced images."
  },

  /* ---------------- m38: Deep Learning for Vision ---------------- */
  "m38.t1": {
    steps: [
      "Open https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html and finish the notebooks.",
      "Read the CS231n Convolutional Networks notes and compute output size for 224 input, 3x3 conv, pad 1, stride 2.",
      "Write in ~/lab/dl/notes.md the receptive field of three stacked 3x3 convolutions.",
      "Note what batch norm changes in the loss curve and one sign that it is misconfigured."
    ],
    evidence: "notes.md has worked conv arithmetic, the receptive field numbers and a batch norm note."
  },
  "m38.t2": {
    steps: [
      "Create ~/lab/dl/train.py loading your dataset with ImageFolder and an 80/20 stratified split.",
      "Define a small CNN with cross-entropy and Adam at 1e-3, logging train and val loss per epoch to CSV.",
      "Run experiment 1 with no augmentation and save the config, CSV and checkpoint.",
      "Run experiment 2 with flips and crops, then experiment 3 with a different learning rate.",
      "Plot the three validation curves together and write which change helped and why."
    ],
    evidence: "Three logged runs with CSVs, checkpoints and one comparison plot."
  },
  "m38.t3": {
    steps: [
      "Load resnet18 with weights=DEFAULT in torchvision and replace the final layer for your classes.",
      "Run A: freeze the backbone, train the head for 5 epochs, log accuracy and wall time.",
      "Run B: unfreeze the last block, use 1e-4, train 5 epochs, log the same numbers.",
      "Compare accuracy, time and train/val gap in a table in ~/lab/dl/transfer.md.",
      "State the default for small datasets and the dataset size where you would switch."
    ],
    evidence: "transfer.md compares both regimes and states a default with a size threshold."
  },
  "m38.t4": {
    steps: [
      "Write ~/lab/dl/dataset.py with a torch Dataset and DataLoader at num_workers=4 and a fixed seed.",
      "Count classes and pass per-class weights to a weighted sampler.",
      "Hash every image and list duplicates that appear in both train and val.",
      "Drop duplicates from val and re-split with a group key so near-duplicates stay together.",
      "Apply augmentation only in the train transform and assert the val transform is deterministic."
    ],
    evidence: "The duplicates report is empty across splits and the val transform determinism assert passes."
  },
  "m38.t5": {
    steps: [
      "Print the confusion matrix and per-class precision, recall and F1 on the validation split.",
      "Compute a calibration curve and the expected calibration error for predicted confidence.",
      "Save the 20 highest-confidence wrong predictions as one grid image in ~/lab/dl/errors.png.",
      "Name the top three recurring patterns across those failures."
    ],
    evidence: "A metrics printout, a calibration plot and an error gallery with three named patterns."
  },
  "m38.t6": {
    steps: [
      "Create ~/lab/dl/report.md with a config table: data, model, optimizer, schedule, augmentation, seed.",
      "Paste the loss curves and the final metrics table from m38.t5.",
      "Write what overfit, where the curves diverged and what you would change with one more GPU-hour.",
      "Add the exact reproduce command and the git commit hash."
    ],
    evidence: "report.md reproduces the run from one command pinned to a commit."
  },

  /* ---------------- m39: Detection, Segmentation & Tracking ---------------- */
  "m39.t1": {
    steps: [
      "Open https://cocodataset.org/#detection-eval and read the 12 metrics and the IoU thresholds.",
      "Write in ~/lab/detect/notes.md how AP@0.5, AP@[.5:.95] and AP-small differ in computation.",
      "Compute the IoU of two boxes by hand and decide whether a detection at 0.5 counts.",
      "Explain why mAP can rise while the product gets worse, with one concrete example."
    ],
    evidence: "notes.md has the hand-computed IoU, the metric definitions and the degradation example."
  },
  "m39.t2": {
    steps: [
      "Create ~/lab/detect/label-guide.md with class definitions, edge cases and three example crops per class.",
      "Create a CVAT or Label Studio project and import 200 images.",
      "Label all 200, then re-label the same 20 in a second pass and compute box agreement at IoU 0.7.",
      "Write every ambiguous case you hit into the guide and apply the updated rule to the rest.",
      "Export as COCO JSON and tag the dataset v1 with a hash of the export."
    ],
    evidence: "A v1 COCO export of 200 images plus a measured agreement number on 20 of them."
  },
  "m39.t3": {
    steps: [
      "Run `uv pip install ultralytics` and train the reference set with `yolo detect train data=coco8.yaml model=yolo11n.pt`.",
      "Train on your v1 dataset with a dataset.yaml pointing at your COCO export and the same base weights.",
      "Run `yolo detect val` and record mAP50, mAP50-95 and per-class AP.",
      "Slice results by object size and by confidence thresholds 0.25, 0.5 and 0.75.",
      "Change exactly one variable, augmentation or lr, rerun, and note the delta."
    ],
    evidence: "A metrics table per class, size bucket and threshold with one controlled improvement."
  },
  "m39.t4": {
    steps: [
      "Install segment-anything or timm and load the weights for your chosen model.",
      "Produce masks for 20 images with automatic mask generation or your trained U-Net.",
      "Hand-label the same 20 masks and report mean and worst-case mask IoU.",
      "Inspect the five lowest-IoU masks and name each boundary failure: thin part, occlusion, blur."
    ],
    evidence: "Mean and worst-case mask IoU with five named boundary failures documented."
  },
  "m39.t5": {
    steps: [
      "Run `pip install ultralytics supervision` and put a 30-second clip in ~/lab/detect/video/.",
      "Run `yolo track model=yolo11n.pt source=clip.mp4 tracker=botsort.yaml save=True`.",
      "Review the saved video frame by frame and count ID switches and track fragmentation.",
      "Log the switch count per track and the longest gap before a track is re-identified."
    ],
    evidence: "A tracked video plus a table of ID switches and fragmentation per track."
  },
  "m39.t6": {
    steps: [
      "Create ~/lab/detect/failures.md with buckets: small objects, occlusion, domain shift, label noise, class confusion.",
      "Sample 100 validation errors and assign each to a bucket with a screenshot reference.",
      "Compute the share per bucket and sort the buckets by fix cost.",
      "Name the top two fixes with the expected mAP or product gain for each."
    ],
    evidence: "failures.md quantifies each bucket over 100 sampled errors and ranks two fixes."
  },

  /* ---------------- m40: Multimodal & VLMs ---------------- */
  "m40.t1": {
    steps: [
      "Open https://github.com/openai/CLIP and read the zero-shot example in the README.",
      "Read https://huggingface.co/learn/computer-vision-course and finish the multimodal chapter.",
      "Write in ~/lab/vlm/notes.md what CLIP is good at, what it cannot do, and how captioning differs.",
      "List three tasks from your own work that are CLIP-shaped and three that need a generative VLM."
    ],
    evidence: "notes.md separates contrastive retrieval, captioning, VQA and document models by use."
  },
  "m40.t2": {
    steps: [
      "Run `uv pip install open-clip-torch faiss-cpu pillow` and put 1000 images in ~/lab/vlm/images/.",
      "Write embed.py to compute normalized CLIP image embeddings and save them to embeddings.npy.",
      "Build a FAISS IndexFlatIP and add a metadata filter on at least one field.",
      "Write search.py: embed a text query and return the top 10 paths with query latency.",
      "Run 20 queries, score precision at 10 by hand, and record p50 latency."
    ],
    evidence: "search.py returns top-10 results for 20 queries with measured precision and p50 latency."
  },
  "m40.t3": {
    steps: [
      "Write a prompt that returns strict JSON: answer, confidence, region [x1,y1,x2,y2] or null.",
      "Validate the JSON with a pydantic model and retry once on a parse failure.",
      "Add a refusal path that triggers when the answer is not visible inside the cited region.",
      "Test on 20 images, 10 answerable and 10 not, and record accuracy and refusal rate."
    ],
    evidence: "A 20-image test where schema validation passes and unanswerable cases refuse."
  },
  "m40.t4": {
    steps: [
      "Download 30 document scans with rotation, blur and multi-page into ~/lab/vlm/docs/.",
      "Write extract.py returning each field plus a bounding box and a confidence score.",
      "Deskew with cv2.minAreaRect before sending and compare field accuracy with and without.",
      "Validate fields against a schema and flag low-confidence ones for human review.",
      "Report field accuracy for both variants and the bounding-box citation hit rate."
    ],
    evidence: "A field accuracy table before and after deskew with bounding-box citations on each field."
  },
  "m40.t5": {
    steps: [
      "Create ~/lab/vlm/golden.jsonl with 50 cases: image path, question, expected answer or expected refusal.",
      "Write eval.py to run all 50 and compute field accuracy and refusal correctness.",
      "Mark each answer grounded or not: is every claim supported by the cited region?",
      "Compute hallucination rate and cost per image, then record all four numbers in one table."
    ],
    evidence: "A four-metric table over 50 cases: field accuracy, refusals, hallucination rate, cost."
  },
  "m40.t6": {
    steps: [
      "Run one image task at three resolutions, 512, 1024 and original, and record the cost each time.",
      "Run the same task with one image and with four images in a single request.",
      "Score quality and token cost for all six combinations in a table.",
      "Add a cropping strategy for large images and measure quality and cost again.",
      "Write the operating point you would ship and its cost per image."
    ],
    evidence: "A cost versus quality table over resolutions and image counts with one shipped choice."
  },

  /* ---------------- m41: Vision in Production ---------------- */
  "m41.t1": {
    steps: [
      "Open https://madewithml.com/ and read the lessons on data flywheel, drift and model serving.",
      "Write in ~/lab/prod/notes.md what input drift means for pixels versus tabular features.",
      "List the privacy obligations if your images contain faces or documents.",
      "Name the three signals you would monitor for your own model."
    ],
    evidence: "notes.md covers flywheel, drift, serving and privacy with your own three signals."
  },
  "m41.t2": {
    steps: [
      "Export your model with torch.onnx.export and check the graph loads in onnxruntime.",
      "Write a FastAPI /predict endpoint with batch size 8, warm start on boot and a /health check.",
      "Measure p95 over 200 requests at batch 1 and batch 8 and record both.",
      "Compute cost per image as instance price per hour divided by measured throughput."
    ],
    evidence: "A running service with measured p95 at two batch sizes and a cost per image."
  },
  "m41.t3": {
    steps: [
      "Log per request: image hash, size, mean brightness, confidence, latency and outcome.",
      "Plot a daily confidence histogram and alert when the mean drops more than 10 percent.",
      "Add a drift check comparing today's mean pixel stats to the training set baseline.",
      "Create one alert per signal with a threshold, an owner and a first action."
    ],
    evidence: "A dashboard with confidence histogram and drift panel plus one staged alert that fired."
  },
  "m41.t4": {
    steps: [
      "Quantize with onnxruntime.quantization.quantize_dynamic and save model_int8.onnx.",
      "Benchmark FP32 and INT8 over 200 runs: p50, p95, memory and file size.",
      "Evaluate both on your eval set and record the accuracy delta.",
      "Plot accuracy against latency and mark the point where the product still passes."
    ],
    evidence: "A benchmark table plus an accuracy-versus-latency plot with a chosen operating point."
  },
  "m41.t5": {
    steps: [
      "Version the dataset with DVC or with snapshots plus a manifest hash in object storage.",
      "Write eval.py that loads a pinned dataset version and prints the metric JSON.",
      "Add a CI job running eval on every PR that fails below the recorded baseline.",
      "Regress the model on purpose, confirm CI blocks the merge, then revert."
    ],
    evidence: "CI blocks a deliberate regression and passes on main with a pinned dataset hash."
  },
  "m41.t6": {
    steps: [
      "Create ~/lab/prod/model-card.md with intended use, out-of-scope use, data and metrics by slice.",
      "Add limitations, failure modes, privacy and consent handling, and known biases.",
      "Add the monitoring plan, rollback procedure and on-call action for each alert.",
      "Get a reviewer to sign off and log their objections with your responses."
    ],
    evidence: "A model card with per-slice metrics, failure modes and rollback, reviewed and signed off."
  },

  /* ---------------- m42: Vision Capstone & Frontier ---------------- */
  "m42.t1": {
    steps: [
      "Create ~/lab/sightline/spec.md and pick the domain: documents, retail, health, robotics or accessibility.",
      "Write users, the job to be done, the success metric and the cost of a wrong prediction.",
      "Add non-goals and the smallest demo that proves the job is done.",
      "Name the domain expert who will review it and how you will reach them."
    ],
    evidence: "spec.md names a domain, a measurable success metric and a failure cost."
  },
  "m42.t2": {
    steps: [
      "Create ~/lab/sightline/dataset/ with raw, processed and a splits.json listing image ids.",
      "Write the labeling guide, then label 300 images with class definitions and edge cases.",
      "Write dataset-card.md: source, license, collection method, known gaps and biases.",
      "Freeze v1 by hashing the manifest and committing it so every result is reproducible."
    ],
    evidence: "A frozen v1 dataset with a manifest hash and a dataset card listing gaps and license."
  },
  "m42.t3": {
    steps: [
      "Build the weakest baseline first: classical features or a pretrained zero-shot model, and score it.",
      "Fix the eval slice and seed so every later run compares on identical data.",
      "Change only the data (more labels or better crops), rerun, and log the delta.",
      "Then change only augmentation, then only architecture, logging each delta.",
      "Keep a results table and stop when an improvement sits within noise."
    ],
    evidence: "A results table where each row changes one variable and the best row reproduces twice."
  },
  "m42.t4": {
    steps: [
      "Compute slice metrics per class, per lighting condition and per image source.",
      "Build a failure gallery of the 30 worst errors with predicted and true labels.",
      "Set up a review queue where a human marks low-confidence predictions right or wrong.",
      "Measure review-queue precision and pick the confidence cutoff you are willing to ship."
    ],
    evidence: "Slice metrics, a 30-error gallery and a review-queue precision that sets the cutoff."
  },
  "m42.t5": {
    steps: [
      "Deploy the demo to a public URL with a visible latency and cost readout per request.",
      "Add request logging with an interaction id and a feedback button on each result.",
      "Send it to five domain users and record what they did in their first session.",
      "Track p95 latency, cost per image and feedback counts for one week."
    ],
    evidence: "A public demo with a week of latency, cost and feedback data."
  },
  "m42.t6": {
    steps: [
      "Read three recent papers from https://huggingface.co/papers in your capstone domain and summarize each in ten lines.",
      "Write where your approach sits relative to them and what you would borrow next.",
      "Add Sightline to ~/lab/portfolio/README.md with the metric, demo link and dataset card.",
      "Write two interview stories about it: one on evaluation, one on a failure you found."
    ],
    evidence: "Three paper summaries, a portfolio entry and two interview stories about Sightline."
  }
});
