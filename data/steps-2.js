/* Concise task steps for m07–m12, loaded as a classic script.
   Full briefs with detail, checks, reads and time estimates live in data/briefs-2.js. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  /* ---------------- m07 ---------------- */

  "m07.t1": {
    steps: [
      "Read the OpenCV image basics, color conversion, thresholding, blur, morphology and edge tutorials, and run each operation on one photo.",
      "Write `vision_basics.py` with CLI input and output paths; convert BGR to HSV, mask one color and clean the mask with morphology.",
      "Apply Canny and draw contours on the original; record the effect of two kernel sizes.",
      "Create a three-image gallery (original, mask, edges) and commit it with the script."
    ],
    evidence: "A parameterized OpenCV script, a three-image gallery and a filter note explaining one kernel tradeoff."
  },
  "m07.t2": {
    steps: [
      "Write `camera.py` with `cv2.VideoCapture(0)`, a frame loop, `imshow` and a clean `q` to quit and release.",
      "Add an FPS meter with a rolling window and per-stage timers for capture, process and display.",
      "Run for five minutes, log memory every ten seconds, and verify there is no unbounded growth; wrap release in `finally`.",
      "Record p50/p95 FPS and stage latency in `bench/baseline.md` with hardware and resolution."
    ],
    evidence: "An instrumented camera loop, a five-minute memory log and a baseline table with p50/p95 FPS and per-stage latency."
  },
  "m07.t3": {
    steps: [
      "Find contours on a thresholded frame, filter by area and shape, and draw bounding boxes and centroids.",
      "Build motion detection with MOG2 background subtraction, thresholding and morphological cleanup.",
      "Add a trigger when motion area exceeds a threshold for three consecutive frames; log each event with timestamp and area.",
      "Test under two lighting conditions and record false positives and misses in `notes/motion.md`."
    ],
    evidence: "A contour and motion script with a debounced trigger, an event log and a note listing real failure cases."
  },
  "m07.t4": {
    steps: [
      "Implement a producer thread that reads frames into `queue.Queue(maxsize=1)` and drops the oldest frame when full.",
      "Measure dropped frames and end-to-end latency from capture timestamp to display.",
      "Compare the threaded loop with the naive loop on the same recorded clip; table p50/p95 FPS and latency.",
      "Write `notes/threading.md` with the queue policy and one race you avoided."
    ],
    evidence: "A threaded capture pipeline with frame dropping, a naive-versus-threaded benchmark table and a threading note."
  },
  "m07.t5": {
    steps: [
      "Run the app on three clips (bright, dim, motion) and record p50/p95 FPS and latency for each.",
      "Capture ten failure frames or clips: blur, glare, occlusion, wrong color, low light and camera shake.",
      "For each failure write cause, impact, and a fix or accepted limit.",
      "Publish `bench/report.md` with the tables and a `failures/` folder, linked from the README."
    ],
    evidence: "A three-clip benchmark report and a ten-item failure gallery with causes, impacts and fixes or accepted limits."
  },

  /* ---------------- m08 ---------------- */

  "m08.t1": {
    steps: [
      "Build a tiny MLP in PyTorch for a two-class synthetic dataset and write the manual training loop.",
      "Log loss and accuracy per epoch, plot them, and explain what `backward()` and `optimizer.step()` each change.",
      "Overfit 20 samples to prove the loop can learn, then add weight decay or dropout and compare.",
      "Write `notes/autograd.md` with one bug you hit and the tensor shape that revealed it."
    ],
    evidence: "A from-scratch training loop, train/val curves, an overfit sanity check and an autograd note with a real shape bug."
  },
  "m08.t2": {
    steps: [
      "Choose a small real dataset (flowers, trash, defects); write a custom Dataset with a stable label mapping.",
      "Split train/val/test before augmentation, then audit class counts and duplicate images.",
      "Add transforms for training only; use a DataLoader with `num_workers` and `pin_memory`, and visualize one batch.",
      "Write `data-card.md` with source, license, splits, class balance and known gaps."
    ],
    evidence: "A custom Dataset, leakage-free splits with a duplicate audit, a visualized batch and a data card."
  },
  "m08.t3": {
    steps: [
      "Load a pretrained ResNet or EfficientNet, replace the head and freeze the backbone.",
      "Train the head, then unfreeze the last block with a lower learning rate; add early stopping and checkpointing.",
      "Log train/val loss and accuracy; save the best checkpoint by validation metric.",
      "Evaluate on test, report per-class metrics, and record the seed and environment."
    ],
    evidence: "A two-phase transfer-learning run with early stopping, best-checkpoint saving and a per-class test report."
  },
  "m08.t4": {
    steps: [
      "Seed three failures: learning rate 10x too high, shuffled labels and validation leakage; train short runs and save the curves.",
      "Diagnose each from curves and data checks, and write the evidence that identifies it.",
      "Use `torch.profiler` or a memory profiler to find peak memory and the slowest operation.",
      "Fix one bottleneck (batch size, workers or AMP) and measure the delta."
    ],
    evidence: "Three failure curves with confirmed diagnoses and a before/after profile of one memory or throughput fix."
  },
  "m08.t5": {
    steps: [
      "Complete c04 and note two things the course changed in your code or evaluation.",
      "Write a model card: intended use, data, overall and per-class metrics, slices and limits.",
      "Add a failure gallery of nine misclassified images with confidences and labels.",
      "Publish the model card and certificate link in the README."
    ],
    evidence: "The c04 credential, a six-section model card with per-class metrics and a nine-image failure gallery."
  },

  /* ---------------- m09 ---------------- */

  "m09.t1": {
    steps: [
      "Run pretrained YOLO on ten images, inspect boxes, classes and confidences, and save annotated outputs.",
      "Compute IoU by hand for two boxes and verify the result with a short function.",
      "Read the mAP definition and compute precision and recall at one confidence threshold on 20 labeled images.",
      "Write `notes/detection-metrics.md` with formulas and one case where a high-confidence box was wrong."
    ],
    evidence: "Ten annotated detections, a verified IoU calculation and a metrics note with a concrete high-confidence failure."
  },
  "m09.t2": {
    steps: [
      "Build `detect_track.py` with YOLO plus ByteTrack; filter classes and a minimum confidence.",
      "Draw stable ids and short trails; log every id switch with frame numbers.",
      "Measure per-stage latency and FPS; tune image size and confidence within the budget.",
      "Test on a 60-second clip with occlusion and record id stability."
    ],
    evidence: "A detection-plus-tracking pipeline, an annotated clip, an id-switch log and a measured latency breakdown."
  },
  "m09.t3": {
    steps: [
      "Run MediaPipe Hands or FaceMesh on the camera and draw landmarks plus normalized coordinates.",
      "Build a gesture rule such as pinch distance or open palm, with thresholds in a config file.",
      "Add debounce and a cooldown, plus an on-screen state indicator.",
      "Test 20 repetitions and record false positives and false negatives."
    ],
    evidence: "A landmark app with a normalized gesture rule, debounce/cooldown and a 20-repetition accuracy table."
  },
  "m09.t4": {
    steps: [
      "Profile capture, inference, tracking, draw and display separately on the target machine.",
      "Set a frame budget (for example 33 ms p95) and identify the largest stage against it.",
      "Add hysteresis (N consecutive frames) and cooldown; measure false triggers per minute over five minutes.",
      "Document the budget table and policy in `latency.md`."
    ],
    evidence: "A per-stage profile, a frame-budget pass/fail table and a five-minute false-trigger measurement."
  },
  "m09.t5": {
    steps: [
      "Label 50 frames or ten clips for the target class or gesture; define positive and negative examples.",
      "Run the pipeline, compute precision and recall, and collect confusion examples.",
      "Record five failure modes with clips and root causes.",
      "Cut a 60-second demo and write `eval.md` linking metrics, clips and limitations."
    ],
    evidence: "A 50-frame labeled set, precision/recall with counts, five documented failure modes and a 60-second demo."
  },

  /* ---------------- m10 ---------------- */

  "m10.t1": {
    steps: [
      "Install OpenCLIP or transformers and embed 100 images plus 20 text queries.",
      "Build a cosine similarity index with NumPy or FAISS and return the top five images per query.",
      "Inspect ten failures: abstract queries, similar objects and text inside images.",
      "Write `notes/visual-search.md` with the normalization math and three failure causes."
    ],
    evidence: "A working image-text search over 100 images, top-five results for ten queries and a failure note with causes."
  },
  "m10.t2": {
    steps: [
      "Choose 30 images and a JSON schema with four fields; write a prompt with the schema, examples and a refusal rule.",
      "Call a VLM, parse the JSON, validate it with Pydantic; on failure send the validation error back once for repair.",
      "Log raw output, repaired output, tokens, latency and validity per case.",
      "Compute valid-output rate and field accuracy on all 30 cases."
    ],
    evidence: "A schema-validated VLM extractor with one repair attempt, per-case logs and a validity-versus-field-accuracy report."
  },
  "m10.t3": {
    steps: [
      "Define a trigger policy: detector confidence below 0.6, unknown class, or an explicit user request.",
      "Implement the cascade: cheap detector first, VLM only on trigger, cache by image hash.",
      "Add a per-minute budget and a fallback response when the budget is exhausted.",
      "Run 30 cases and record trigger rate, VLM calls, cost and latency."
    ],
    evidence: "A configurable detector-to-VLM cascade with caching, a budget and a 30-case run report."
  },
  "m10.t4": {
    steps: [
      "Run always-VLM and the cascade on the same 30 labeled cases.",
      "Compare field accuracy, p50/p95 latency, cost per case and failure types.",
      "Write the decision rule: when the cascade wins and when always-VLM is worth the cost.",
      "Save results to CSV, make one chart, and include a case where the cascade loses."
    ],
    evidence: "An A/B table across 30 cases, one chart and a decision rule that includes a case where the cascade loses."
  },
  "m10.t5": {
    steps: [
      "Complete c05 and map two course units to your cascade design.",
      "Write a one-page architecture: detector, trigger, VLM, schema, cache and budget.",
      "Publish the results table and a 60-second demo.",
      "Link the certificate and code in the README."
    ],
    evidence: "The c05 credential, a one-page cascade architecture, a results table and a 60-second demo."
  },

  /* ---------------- m11 ---------------- */

  "m11.t1": {
    steps: [
      "Export a trained classifier or detector to ONNX with a fixed input and dynamic batch if needed; note NCNN as the mobile fallback if ONNX Runtime is too heavy.",
      "Run onnxruntime and compare 20 outputs to PyTorch, reporting maximum absolute difference.",
      "Inspect the graph with Netron and note any unsupported or custom nodes.",
      "Write `export.md` with commands, shapes, tolerance and parity result."
    ],
    evidence: "An ONNX model, a 20-sample parity check, a Netron inspection note and reproducible export instructions."
  },
  "m11.t2": {
    steps: [
      "Quantize dynamic INT8 and static FP16 where supported, then validate outputs on a sample batch.",
      "Evaluate both variants on the test set and compare accuracy or mAP, including per-class deltas.",
      "Measure model size, peak memory and latency for each variant.",
      "Document what broke, the accepted tradeoff and the fallback path."
    ],
    evidence: "FP16 and INT8 variants with per-class accuracy deltas, a size/memory/latency table and a documented fallback."
  },
  "m11.t3": {
    steps: [
      "Write a benchmark harness with warmup, 100+ runs, batch one, fixed thread count and fixed input.",
      "Run on two devices (laptop CPU and a Pi, old PC or Jetson); record latency, memory and power if available.",
      "Repeat with the ONNX variants and build a table plus one chart.",
      "Write the methodology so someone can reproduce the numbers."
    ],
    evidence: "A reproducible benchmark harness, a two-device table with p50/p95/p99 and a methodology note."
  },
  "m11.t4": {
    steps: [
      "Build a small FastAPI service with `/healthz`, `/predict`, request validation and a model loaded at startup.",
      "Add structured logs, a request id, a latency histogram and a concurrency limit.",
      "Add a timeout, graceful shutdown and a clear error shape; test with 20 concurrent requests.",
      "Containerize or provide a one-command run, and document resource use."
    ],
    evidence: "A local inference service with health, validation, metrics, concurrency limits and a clean shutdown test."
  },
  "m11.t5": {
    steps: [
      "Collect the numbers: latency, memory, power, cost and accuracy for each device and model variant.",
      "Write a one-page memo with a recommendation, risks and the condition that would change it.",
      "Include a build-versus-buy and privacy note.",
      "Get AI to argue the opposite recommendation and verify one counterpoint with data."
    ],
    evidence: "A one-page hardware memo with a recommendation, TCO/privacy note, reversal condition and a tested counterpoint."
  },

  /* ---------------- m12 ---------------- */

  "m12.t1": {
    steps: [
      "Write one user story with a trigger, feedback and a success metric.",
      "Build a frame budget table: capture, inference, decision, draw and display with target milliseconds.",
      "Define a failure policy: what the app does on low FPS, no camera or model error.",
      "Get AI to critique the budget for unrealistic assumptions, then test the weakest one with a short run."
    ],
    evidence: "A one-page interaction spec with user story, frame budget, failure policy and one tested assumption."
  },
  "m12.t2": {
    steps: [
      "Implement capture to detector or landmark to decision to visible feedback, with thresholds in a config file.",
      "Keep the UI responsive with the frame-dropping pipeline; no blocking calls in the draw or decision path.",
      "Add a debug overlay for FPS, state and confidence, toggled by a key.",
      "Test five scenarios: normal, no camera, dark room, fast motion and a second person."
    ],
    evidence: "A polished end-to-end interaction with config-driven thresholds, a debug overlay and five scenario results."
  },
  "m12.t3": {
    steps: [
      "Benchmark p50/p95 FPS and latency in three modes: idle, active and debug overlay.",
      "Capture ten failure clips: lighting, occlusion, background, similar object and camera shake.",
      "For each failure write cause, impact and a fix or accepted limit with evidence.",
      "Publish `bench/report.md` and a `failures/` folder linked from the README."
    ],
    evidence: "A three-mode benchmark table and a ten-item failure gallery with causes, impacts, fixes or accepted limits."
  },
  "m12.t4": {
    steps: [
      "Write a README with setup in five commands, hardware, model versions and known limits.",
      "Record a three-minute demo: problem, interaction, latency and one failure handled.",
      "Add an architecture diagram and a troubleshooting section.",
      "Have someone follow it from scratch and fix the top three confusions."
    ],
    evidence: "A five-command README, a three-minute demo, an architecture diagram and fresh-user notes with three fixes."
  },
  "m12.t5": {
    steps: [
      "Provide a one-command launch (script or container), a health check and logs.",
      "Pin model and runtime versions and verify on a clean machine or container.",
      "Add graceful shutdown and a clear error when the camera or model is missing.",
      "Tag v1.0.0 and publish the release with the demo and benchmark."
    ],
    evidence: "A one-command local launch, pinned versions verified in a clean container, a hardware-failure message and a v1.0.0 release."
  }
});
