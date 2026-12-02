/* Deep task briefs for m07–m12. Loaded after the matching steps file.
   Each brief replaces its concise entry with per-step detail/check/read/min,
   plus evidence, an AI-use tip, pitfalls and key terms. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  /* ---------------- m07 ---------------- */

  "m07.t1": {
    steps: [
      {
        do: "Read the OpenCV image basics, color conversion, thresholding, blur, morphology and edge tutorials, and run each operation on one photo.",
        detail: "Classical CV is a vocabulary of pixel operations. Running each one once builds intuition that deep models will not replace.",
        check: "You can explain what blur, threshold and morphology each do to a pixel neighborhood.",
        read: [
          { t: "OpenCV Python tutorials", u: "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html" }
        ],
        min: 60
      },
      {
        do: "Write `vision_basics.py` with CLI input and output paths; convert BGR to HSV, mask one color and clean the mask with morphology.",
        detail: "HSV separates hue from brightness, which makes color thresholds survive lighting changes better than BGR.",
        check: "The script writes a mask and a masked color image for any input photo.",
        min: 60
      },
      {
        do: "Apply Canny and draw contours on the original; record the effect of two kernel sizes.",
        detail: "Kernel size is a resolution decision: too large erases small objects, too small keeps noise.",
        check: "`notes/filters.md` states the kernel sizes and what changed visually.",
        min: 60
      },
      {
        do: "Create a three-image gallery (original, mask, edges) and commit it with the script.",
        detail: "A gallery is evidence and a comparison tool when you tune parameters later.",
        check: "The gallery files exist and the README explains how to regenerate them.",
        min: 60
      }
    ],
    evidence: "A parameterized OpenCV script, a three-image gallery and a filter note explaining one kernel tradeoff.",
    aiTip: "Ask AI to explain what each operation does to pixel values, then verify by printing a 5x5 patch before and after. Do not tune thresholds by randomly prompting for new numbers.",
    pitfalls: [
      "Displaying a BGR image with matplotlib, which expects RGB, and blaming the threshold.",
      "Thresholding in BGR instead of HSV and getting lighting-dependent masks.",
      "Using a huge kernel and losing the small object you actually care about."
    ],
    terms: [
      { t: "color space", d: "A coordinate system for color, such as BGR, RGB or HSV." },
      { t: "morphology", d: "Erosion and dilation used to remove noise or close holes in a mask." },
      { t: "Canny", d: "An edge detector that thresholds gradient magnitude and thins edges." }
    ]
  },
  "m07.t2": {
    steps: [
      {
        do: "Write `camera.py` with `cv2.VideoCapture(0)`, a frame loop, `imshow` and a clean `q` to quit and release.",
        detail: "The capture loop is the heartbeat of every vision app. Make startup, read failure and shutdown explicit.",
        check: "The window opens, shows live video and exits cleanly with the camera released.",
        read: [
          { t: "OpenCV video capture", u: "https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html" }
        ],
        min: 75
      },
      {
        do: "Add an FPS meter with a rolling window and per-stage timers for capture, process and display.",
        detail: "One aggregate FPS hides where the time goes. Separate timers tell you what to optimize.",
        check: "The overlay shows FPS plus three stage times.",
        min: 75
      },
      {
        do: "Run for five minutes, log memory every ten seconds, and verify there is no unbounded growth; wrap release in `finally`.",
        detail: "A camera app that leaks dies quietly after twenty minutes, usually during a demo.",
        check: "Memory is flat within a small margin and Ctrl-C releases the camera.",
        min: 75
      },
      {
        do: "Record p50/p95 FPS and stage latency in `bench/baseline.md` with hardware and resolution.",
        detail: "A number without resolution and hardware is not a benchmark, it is trivia.",
        check: "The table names the machine, camera, resolution and sample size.",
        min: 75
      }
    ],
    evidence: "An instrumented camera loop, a five-minute memory log and a baseline table with p50/p95 FPS and per-stage latency.",
    aiTip: "Ask AI to review for resource leaks and blocking calls; measure with timers you wrote. An FPS number without a defined window and resolution is marketing, not engineering.",
    pitfalls: [
      "No `cap.release()` or window destroy, leaving the camera locked.",
      "Measuring only display FPS and missing a slow processing stage.",
      "Growing a frame list for the FPS window forever."
    ],
    terms: [
      { t: "VideoCapture", d: "OpenCV's camera or file frame source." },
      { t: "p95", d: "The value below which 95% of measurements fall; exposes tail lag." },
      { t: "resource leak", d: "A handle or memory allocation that is never released." }
    ]
  },
  "m07.t3": {
    steps: [
      {
        do: "Find contours on a thresholded frame, filter by area and shape, and draw bounding boxes and centroids.",
        detail: "Contours turn pixels into objects with geometry you can reason about and trigger on.",
        check: "The script draws only contours above a configured area and prints centroid coordinates.",
        read: [
          { t: "OpenCV contours", u: "https://docs.opencv.org/4.x/d3/d05/tutorial_py_table_of_contents_contours.html" }
        ],
        min: 60
      },
      {
        do: "Build motion detection with MOG2 background subtraction, thresholding and morphological cleanup.",
        detail: "Background subtraction is cheap and fast; it is often enough for a presence or gesture trigger.",
        check: "A moving hand produces a clean mask and a stationary background does not.",
        min: 60
      },
      {
        do: "Add a trigger when motion area exceeds a threshold for three consecutive frames; log each event with timestamp and area.",
        detail: "Consecutive-frame confirmation is the simplest debounce and removes most single-frame noise.",
        check: "The event log shows one event per deliberate motion, not dozens.",
        min: 60
      },
      {
        do: "Test under two lighting conditions and record false positives and misses in `notes/motion.md`.",
        detail: "Shadows and auto-exposure are the classic failure modes. Naming them now saves an afternoon later.",
        check: "The note lists at least three failure cases with a frame or timestamp.",
        min: 60
      }
    ],
    evidence: "A contour and motion script with a debounced trigger, an event log and a note listing real failure cases.",
    aiTip: "Ask AI for failure modes such as shadows, auto-exposure and camera shake, then test one. Keep thresholds in config so you can defend them with evidence.",
    pitfalls: [
      "Finding contours on grayscale without a threshold and getting noise.",
      "Hard-coding an area threshold that only works on your desk.",
      "Triggering on a single noisy frame with no cooldown."
    ],
    terms: [
      { t: "contour", d: "A curve joining boundary pixels of a connected region." },
      { t: "centroid", d: "The geometric center of a contour or blob." },
      { t: "background subtraction", d: "Modeling the static scene and flagging pixels that differ." }
    ]
  },
  "m07.t4": {
    steps: [
      {
        do: "Implement a producer thread that reads frames into `queue.Queue(maxsize=1)` and drops the oldest frame when full.",
        detail: "A one-frame queue means the main loop always processes the newest frame instead of a stale backlog.",
        check: "A slow consumer drops frames but the displayed frame is always recent.",
        min: 60
      },
      {
        do: "Measure dropped frames and end-to-end latency from capture timestamp to display.",
        detail: "Dropped frames are not automatically bad; unbounded latency is. Measure both.",
        check: "The overlay reports dropped-frame count and capture-to-display latency.",
        min: 60
      },
      {
        do: "Compare the threaded loop with the naive loop on the same recorded clip; table p50/p95 FPS and latency.",
        detail: "The comparison is the proof that threading helped rather than just added complexity.",
        check: "The table has both modes and the same three clips.",
        min: 60
      },
      {
        do: "Write `notes/threading.md` with the queue policy and one race you avoided.",
        detail: "Naming the race proves you designed the handoff, not just copied a snippet.",
        check: "The note explains why maxsize=1 is intentional and how shutdown works.",
        min: 60
      }
    ],
    evidence: "A threaded capture pipeline with frame dropping, a naive-versus-threaded benchmark table and a threading note.",
    aiTip: "Ask AI to review the queue policy for races and shutdown deadlocks, then test Ctrl-C. The app must exit cleanly even when the camera blocks.",
    pitfalls: [
      "An unbounded queue that accumulates seconds of stale frames.",
      "A blocking `put` that stalls the capture thread.",
      "A non-daemon thread that keeps the process alive after quit."
    ],
    terms: [
      { t: "producer-consumer", d: "One worker creates frames while another processes them." },
      { t: "frame dropping", d: "Skipping stale frames to keep latency low." },
      { t: "end-to-end latency", d: "Time from photon capture to visible feedback." }
    ]
  },
  "m07.t5": {
    steps: [
      {
        do: "Run the app on three clips (bright, dim, motion) and record p50/p95 FPS and latency for each.",
        detail: "One clip is a demo; three clips are a benchmark. Lighting changes the pipeline's real cost.",
        check: "The table has three rows and the same hardware/resolution note.",
        min: 45
      },
      {
        do: "Capture ten failure frames or clips: blur, glare, occlusion, wrong color, low light and camera shake.",
        detail: "The failure gallery is the most honest part of a vision README.",
        check: "Each failure has an image or clip and a one-line observation.",
        min: 45
      },
      {
        do: "For each failure write cause, impact, and a fix or accepted limit.",
        detail: "Accepted limits are legitimate if stated. Hidden failures are not.",
        check: "Every gallery entry has all four fields.",
        min: 45
      },
      {
        do: "Publish `bench/report.md` with the tables and a `failures/` folder, linked from the README.",
        detail: "A report a stranger can read is worth more than a notebook nobody opens.",
        check: "The README links the report and the gallery.",
        min: 45
      }
    ],
    evidence: "A three-clip benchmark report and a ten-item failure gallery with causes, impacts and fixes or accepted limits.",
    aiTip: "Ask AI to critique the benchmark methodology: warmup, same clip, same hardware. Do not average away the tail; the p95 is where the app feels broken.",
    pitfalls: [
      "One run per configuration and calling it a benchmark.",
      "Hiding failures because the demo looked good.",
      "Reporting FPS with no resolution, hardware or sample size."
    ],
    terms: [
      { t: "benchmark", d: "A repeatable measurement with stated conditions and sample size." },
      { t: "failure gallery", d: "A curated set of real failure cases used for diagnosis." },
      { t: "tail latency", d: "The slowest few percent of requests that users actually notice." }
    ]
  },

  /* ---------------- m08 ---------------- */

  "m08.t1": {
    steps: [
      {
        do: "Build a tiny MLP in PyTorch for a two-class synthetic dataset and write the manual training loop.",
        detail: "A small problem makes every line visible: forward, loss, backward, step, zero grad.",
        check: "The loop runs for 50 epochs and prints a decreasing loss.",
        read: [
          { t: "PyTorch 60-minute blitz", u: "https://pytorch.org/tutorials/beginner/deep_learning_60min_blitz.html" }
        ],
        min: 60
      },
      {
        do: "Log loss and accuracy per epoch, plot them, and explain what `backward()` and `optimizer.step()` each change.",
        detail: "Autograd computes gradients; the optimizer applies them. Confusing the two leads to mysterious non-learning.",
        check: "`notes/autograd.md` names one parameter and shows its gradient after backward.",
        min: 60
      },
      {
        do: "Overfit 20 samples to prove the loop can learn, then add weight decay or dropout and compare.",
        detail: "If the model cannot overfit a tiny set, the bug is in the loop or the data, not the architecture.",
        check: "Training accuracy reaches near 100% on 20 samples before regularization.",
        min: 60
      },
      {
        do: "Write `notes/autograd.md` with one bug you hit and the tensor shape that revealed it.",
        detail: "Shape bugs are the most common PyTorch error; writing one down makes the next one faster.",
        check: "The note includes the failing shape and the corrected shape.",
        min: 60
      }
    ],
    evidence: "A from-scratch training loop, train/val curves, an overfit sanity check and an autograd note with a real shape bug.",
    aiTip: "Ask AI to explain the gradient flow for one parameter, then verify with `.grad`. Do not accept a training loop you cannot trace line by line.",
    pitfalls: [
      "Forgetting `optimizer.zero_grad()` so gradients accumulate.",
      "Leaving the model in train mode during evaluation.",
      "Treating logits as probabilities and computing the wrong loss."
    ],
    terms: [
      { t: "tensor", d: "A typed multidimensional array with autograd support." },
      { t: "autograd", d: "PyTorch's automatic differentiation engine." },
      { t: "optimizer step", d: "The update that applies computed gradients to parameters." }
    ]
  },
  "m08.t2": {
    steps: [
      {
        do: "Choose a small real dataset (flowers, trash, defects); write a custom Dataset with a stable label mapping.",
        detail: "A real dataset exposes messy filenames, class imbalance and duplicates that toy data hides.",
        check: "The Dataset returns image, label and path for 100 sampled items.",
        read: [
          { t: "PyTorch Datasets and DataLoaders", u: "https://pytorch.org/tutorials/beginner/basics/data_tutorial.html" }
        ],
        min: 60
      },
      {
        do: "Split train/val/test before augmentation, then audit class counts and duplicate images.",
        detail: "Splitting after augmentation leaks near-identical images into validation and inflates your score.",
        check: "The split report shows counts per class and zero duplicate hashes across splits.",
        min: 60
      },
      {
        do: "Add transforms for training only; use a DataLoader with `num_workers` and `pin_memory`, and visualize one batch.",
        detail: "Augmentation belongs to training. Validation and test must see the same preprocessing as production.",
        check: "A batch grid shows images and labels, and val transforms are deterministic.",
        min: 60
      },
      {
        do: "Write `data-card.md` with source, license, splits, class balance and known gaps.",
        detail: "The data card is the first thing a reviewer reads and the first place bias hides.",
        check: "The card names the license and at least two known gaps.",
        min: 60
      }
    ],
    evidence: "A custom Dataset, leakage-free splits with a duplicate audit, a visualized batch and a data card.",
    aiTip: "Ask AI to find leakage paths: duplicates, augment-before-split, wrong label mapping. Verify with hashes and counts rather than trusting the explanation.",
    pitfalls: [
      "Augmenting before splitting and leaking the validation set.",
      "Duplicate images across train and test.",
      "Ignoring class imbalance until the per-class report looks terrible."
    ],
    terms: [
      { t: "Dataset", d: "A PyTorch object that maps an index to one sample." },
      { t: "DataLoader", d: "A batching, shuffling and worker-loading wrapper around a Dataset." },
      { t: "leakage", d: "Information from evaluation data influencing training." }
    ]
  },
  "m08.t3": {
    steps: [
      {
        do: "Load a pretrained ResNet or EfficientNet, replace the head and freeze the backbone.",
        detail: "Transfer learning starts from features learned on millions of images; your small dataset only trains the decision layer.",
        check: "Only the new head's parameters have `requires_grad=True` in the first phase.",
        min: 75
      },
      {
        do: "Train the head, then unfreeze the last block with a lower learning rate; add early stopping and checkpointing.",
        detail: "Fine-tuning too early destroys pretrained features. A lower LR protects them.",
        check: "The second phase lowers validation loss or stops without degrading.",
        min: 75
      },
      {
        do: "Log train/val loss and accuracy; save the best checkpoint by validation metric.",
        detail: "Saving the last epoch is a classic mistake; the last model is often worse than the best one.",
        check: "The checkpoint filename includes the epoch and validation score.",
        min: 75
      },
      {
        do: "Evaluate on test, report per-class metrics, and record the seed and environment.",
        detail: "A single accuracy number hides the class that matters. Per-class metrics expose it.",
        check: "The test report has per-class precision/recall and the exact command to reproduce.",
        min: 75
      }
    ],
    evidence: "A two-phase transfer-learning run with early stopping, best-checkpoint saving and a per-class test report.",
    aiTip: "Ask AI to review the schedule and metric choice, then run a one-epoch smoke test before the long run. Never debug a three-hour training job with guesses.",
    pitfalls: [
      "No smoke test, so a shape bug appears after an hour.",
      "Choosing the checkpoint on the test set instead of validation.",
      "Unfreezing everything at the base learning rate and destroying pretrained features."
    ],
    terms: [
      { t: "transfer learning", d: "Reusing a model trained on a large dataset for a new task." },
      { t: "fine-tuning", d: "Updating some pretrained weights with a small learning rate." },
      { t: "early stopping", d: "Ending training when validation performance stops improving." }
    ]
  },
  "m08.t4": {
    steps: [
      {
        do: "Seed three failures: learning rate 10x too high, shuffled labels and validation leakage; train short runs and save the curves.",
        detail: "You need to recognize the shapes before you can diagnose them in a real project.",
        check: "Three curve pairs exist, each with a distinct signature.",
        min: 60
      },
      {
        do: "Diagnose each from curves and data checks, and write the evidence that identifies it.",
        detail: "The curve suggests; the data check confirms. A diagnosis without evidence is a story.",
        check: "The note names the signature and the check that proved it.",
        min: 60
      },
      {
        do: "Use `torch.profiler` or a memory profiler to find peak memory and the slowest operation.",
        detail: "Profiling answers where the time and memory actually go, not where you assume.",
        check: "The profile names the top operation and peak allocated memory.",
        min: 60
      },
      {
        do: "Fix one bottleneck (batch size, workers or AMP) and measure the delta.",
        detail: "One change at a time keeps the result attributable.",
        check: "The before/after table shows the change and the measured effect.",
        min: 60
      }
    ],
    evidence: "Three failure curves with confirmed diagnoses and a before/after profile of one memory or throughput fix.",
    aiTip: "Describe the curve shape and ask for hypotheses, then test them one at a time. A diagnosis without a controlled change is just another guess with better vocabulary.",
    pitfalls: [
      "Changing three hyperparameters at once and learning nothing.",
      "Judging from one epoch instead of the trend.",
      "Blaming the GPU when the DataLoader is the bottleneck."
    ],
    terms: [
      { t: "overfit", d: "Training improves while validation degrades." },
      { t: "underfit", d: "Both training and validation remain poor." },
      { t: "AMP", d: "Automatic mixed precision, using lower-precision math where safe." }
    ]
  },
  "m08.t5": {
    steps: [
      {
        do: "Complete c04 and note two things the course changed in your code or evaluation.",
        detail: "A course is useful when it changes a decision, not when it adds a badge.",
        check: "The note names the lesson and the code change.",
        read: [
          { t: "Kaggle CV course", u: "https://www.kaggle.com/learn/computer-vision" }
        ],
        min: 45
      },
      {
        do: "Write a model card: intended use, data, overall and per-class metrics, slices and limits.",
        detail: "The model card is how a stranger decides whether to trust the model.",
        check: "The card has all six sections and a per-class table.",
        min: 45
      },
      {
        do: "Add a failure gallery of nine misclassified images with confidences and labels.",
        detail: "Nine concrete failures teach more than a paragraph of caveats.",
        check: "The gallery is linked from the model card.",
        min: 45
      },
      {
        do: "Publish the model card and certificate link in the README.",
        detail: "The credential is proof of study; the card is proof of judgment.",
        check: "Both links work from a fresh clone.",
        min: 45
      }
    ],
    evidence: "The c04 credential, a six-section model card with per-class metrics and a nine-image failure gallery.",
    aiTip: "Ask AI to critique the model card for missing limitations, then verify each claim against your eval. Do not let it write an intended use you cannot defend.",
    pitfalls: [
      "Reporting accuracy only and hiding a weak class.",
      "An intended use so broad it promises everything.",
      "A failure gallery with no confidences or labels."
    ],
    terms: [
      { t: "model card", d: "A short document describing a model's purpose, data, metrics and limits." },
      { t: "slice metric", d: "Performance measured on a subgroup rather than the whole dataset." },
      { t: "intended use", d: "The specific context where the model is claimed to be appropriate." }
    ]
  },

  /* ---------------- m09 ---------------- */

  "m09.t1": {
    steps: [
      {
        do: "Run pretrained YOLO on ten images, inspect boxes, classes and confidences, and save annotated outputs.",
        detail: "Confidence is not correctness. Look at the boxes before trusting the metric.",
        check: "The annotated images show labels and scores for every detection.",
        read: [
          { t: "Ultralytics YOLO", u: "https://docs.ultralytics.com/" }
        ],
        min: 60
      },
      {
        do: "Compute IoU by hand for two boxes and verify the result with a short function.",
        detail: "IoU is intersection over union; doing it by hand once makes every detection metric legible.",
        check: "Your hand calculation matches the function within rounding.",
        min: 60
      },
      {
        do: "Read the mAP definition and compute precision and recall at one confidence threshold on 20 labeled images.",
        detail: "mAP summarizes a curve; a single-threshold precision/recall pair is easier to reason about first.",
        check: "The note shows the confusion counts behind each number.",
        read: [
          { t: "COCO detection evaluation", u: "https://cocodataset.org/#detection-eval" }
        ],
        min: 60
      },
      {
        do: "Write `notes/detection-metrics.md` with formulas and one case where a high-confidence box was wrong.",
        detail: "A concrete wrong box is the best argument against trusting confidence alone.",
        check: "The note has the formulas, counts and one image example.",
        min: 60
      }
    ],
    evidence: "Ten annotated detections, a verified IoU calculation and a metrics note with a concrete high-confidence failure.",
    aiTip: "Ask AI to quiz you on IoU and mAP, then check the formulas against your hand calculation. Metrics you cannot compute are metrics you cannot trust.",
    pitfalls: [
      "Confusing confidence with accuracy.",
      "Computing mAP at the wrong IoU threshold.",
      "Comparing metrics across different class sets or image sizes."
    ],
    terms: [
      { t: "IoU", d: "Intersection over union, the overlap between predicted and true boxes." },
      { t: "mAP", d: "Mean average precision across classes and confidence thresholds." },
      { t: "confidence", d: "The model's score for a detection, not a calibrated probability." }
    ]
  },
  "m09.t2": {
    steps: [
      {
        do: "Build `detect_track.py` with YOLO plus ByteTrack; filter classes and a minimum confidence.",
        detail: "Detection is per frame; tracking is across frames. The tracker is what gives an object an identity.",
        check: "Boxes have stable ids and the configured class filter is visible in the output.",
        read: [
          { t: "Ultralytics tracking", u: "https://docs.ultralytics.com/modes/track/" }
        ],
        min: 75
      },
      {
        do: "Draw stable ids and short trails; log every id switch with frame numbers.",
        detail: "Id switches are the main failure of tracking and the easiest thing to hide in a demo.",
        check: "The log records at least one switch or states that none occurred.",
        min: 75
      },
      {
        do: "Measure per-stage latency and FPS; tune image size and confidence within the budget.",
        detail: "The detector often dominates; changing input size is the biggest lever and a real accuracy tradeoff.",
        check: "The overlay shows detector, tracker and draw time separately.",
        min: 75
      },
      {
        do: "Test on a 60-second clip with occlusion and record id stability.",
        detail: "Occlusion is where trackers earn their keep or fail loudly.",
        check: "The report states how many ids survived the occlusion.",
        min: 75
      }
    ],
    evidence: "A detection-plus-tracking pipeline, an annotated clip, an id-switch log and a measured latency breakdown.",
    aiTip: "Ask AI for tracker failure modes such as occlusion, similar objects and camera motion, then test one clip per mode. Keep thresholds configurable so the tradeoff is visible.",
    pitfalls: [
      "Recreating the tracker every frame so ids never persist.",
      "Including drawing time in inference time and misattributing the bottleneck.",
      "Filtering classes after tracking and leaving ghost ids."
    ],
    terms: [
      { t: "tracking", d: "Associating detections across frames to keep object identity." },
      { t: "id switch", d: "A tracker assigning a new id to the same physical object." },
      { t: "occlusion", d: "An object being partially or fully hidden from the camera." }
    ]
  },
  "m09.t3": {
    steps: [
      {
        do: "Run MediaPipe Hands or FaceMesh on the camera and draw landmarks plus normalized coordinates.",
        detail: "Landmarks turn a hand into a small set of geometry you can test and trigger on.",
        check: "The overlay labels at least three landmarks with coordinates.",
        read: [
          { t: "MediaPipe solutions", u: "https://ai.google.dev/edge/mediapipe/solutions/guide" }
        ],
        min: 75
      },
      {
        do: "Build a gesture rule such as pinch distance or open palm, with thresholds in a config file.",
        detail: "A rule expressed in normalized coordinates survives camera distance changes better than pixels.",
        check: "The rule fires for the intended gesture and not for a fist or rest pose.",
        min: 75
      },
      {
        do: "Add debounce and a cooldown, plus an on-screen state indicator.",
        detail: "Without a cooldown, one gesture fires dozens of events and the app feels broken.",
        check: "One deliberate gesture produces exactly one event.",
        min: 75
      },
      {
        do: "Test 20 repetitions and record false positives and false negatives.",
        detail: "Twenty reps is enough to see whether the rule is usable or merely demoable.",
        check: "The table has counts for both error types and the test conditions.",
        min: 75
      }
    ],
    evidence: "A landmark app with a normalized gesture rule, debounce/cooldown and a 20-repetition accuracy table.",
    aiTip: "Ask AI to review the rule for lighting and hand-size sensitivity, then normalize by hand span. Test with two different people; one hand is not a dataset.",
    pitfalls: [
      "Using pixel thresholds that break when the hand moves closer.",
      "No cooldown, so a held gesture fires repeatedly.",
      "Forgetting the mirrored preview and making the gesture feel inverted."
    ],
    terms: [
      { t: "landmark", d: "A named point on a face or hand detected by a model." },
      { t: "normalization", d: "Scaling coordinates so distance and resolution do not change the rule." },
      { t: "debounce", d: "Requiring stability before accepting an event." }
    ]
  },
  "m09.t4": {
    steps: [
      {
        do: "Profile capture, inference, tracking, draw and display separately on the target machine.",
        detail: "The stage you think is slow is often not the stage that is slow.",
        check: "A stage table shows the p50 and p95 for every stage.",
        min: 45
      },
      {
        do: "Set a frame budget (for example 33 ms p95) and identify the largest stage against it.",
        detail: "A budget turns optimization into arithmetic instead of anxiety.",
        check: "The budget table marks pass or fail per stage and overall.",
        min: 45
      },
      {
        do: "Add hysteresis (N consecutive frames) and cooldown; measure false triggers per minute over five minutes.",
        detail: "Hysteresis trades latency for stability. Measure both so the tradeoff is explicit.",
        check: "False triggers per minute drop and the trigger still feels responsive.",
        min: 45
      },
      {
        do: "Document the budget table and policy in `latency.md`.",
        detail: "The policy is what you will reuse in the next app and defend in the capstone review.",
        check: "The doc names the hardware, budget, policy and measured result.",
        min: 45
      }
    ],
    evidence: "A per-stage profile, a frame-budget pass/fail table and a five-minute false-trigger measurement.",
    aiTip: "Ask AI to suggest optimizations ranked by expected impact, then measure one at a time. Do not optimize the stage you enjoy most; optimize the one the table names.",
    pitfalls: [
      "Reporting average latency and hiding the p95 hitch.",
      "No warmup, so the first slow frames dominate the result.",
      "Triggering on a single frame and calling the jitter a UX problem."
    ],
    terms: [
      { t: "frame budget", d: "The maximum time one frame may take to hit the target FPS." },
      { t: "hysteresis", d: "Requiring several consistent frames before changing state." },
      { t: "false trigger", d: "An event fired when the user did not intend it." }
    ]
  },
  "m09.t5": {
    steps: [
      {
        do: "Label 50 frames or ten clips for the target class or gesture; define positive and negative examples.",
        detail: "A small labeled set is enough to expose whether the demo generalizes beyond your desk.",
        check: "The label file has a rule, counts and at least ten negatives.",
        min: 45
      },
      {
        do: "Run the pipeline, compute precision and recall, and collect confusion examples.",
        detail: "Precision and recall answer different questions: how many fired were right, and how many right ones were missed.",
        check: "The report shows both metrics with the counts behind them.",
        min: 45
      },
      {
        do: "Record five failure modes with clips and root causes.",
        detail: "The failure modes become the backlog for the capstone and the honesty section of the demo.",
        check: "Each failure has a clip, a cause and a fix or accepted limit.",
        min: 45
      },
      {
        do: "Cut a 60-second demo and write `eval.md` linking metrics, clips and limitations.",
        detail: "The demo should show the real behavior, including one failure, not only the highlight.",
        check: "The demo is under 60 seconds and the report links every claim.",
        min: 45
      }
    ],
    evidence: "A 50-frame labeled set, precision/recall with counts, five documented failure modes and a 60-second demo.",
    aiTip: "Ask AI to challenge your labeling rules and metric choice, but keep labels human-owned. Report the false positives you wish were zero; they are the useful part.",
    pitfalls: [
      "Testing on the same clips used to tune thresholds.",
      "No negative examples, so recall looks perfect.",
      "A demo that hides every failure and teaches the viewer nothing."
    ],
    terms: [
      { t: "ground truth", d: "Human-labeled data used as the reference for evaluation." },
      { t: "precision", d: "Of the events fired, the fraction that were correct." },
      { t: "recall", d: "Of the real events, the fraction the system found." }
    ]
  },

  /* ---------------- m10 ---------------- */

  "m10.t1": {
    steps: [
      {
        do: "Install OpenCLIP or transformers and embed 100 images plus 20 text queries.",
        detail: "Image-text embeddings put both modalities in one vector space, which makes search a geometry problem.",
        check: "The script writes a normalized embedding matrix and a query vector file.",
        read: [
          { t: "OpenCLIP", u: "https://github.com/mlfoundations/open_clip" }
        ],
        min: 60
      },
      {
        do: "Build a cosine similarity index with NumPy or FAISS and return the top five images per query.",
        detail: "Normalize once, then dot products are cosine similarity. Forgetting normalization silently changes ranking.",
        check: "Ten queries return plausible top-five results with scores.",
        min: 60
      },
      {
        do: "Inspect ten failures: abstract queries, similar objects and text inside images.",
        detail: "CLIP is good at semantics and bad at counting, fine detail and reading text. Prove it on your data.",
        check: "The failure note names the query, the expected result and what came back.",
        min: 60
      },
      {
        do: "Write `notes/visual-search.md` with the normalization math and three failure causes.",
        detail: "The math is short; writing it prevents the classic unnormalized-embedding bug.",
        check: "The note includes a worked cosine example and a fix per failure.",
        min: 60
      }
    ],
    evidence: "A working image-text search over 100 images, top-five results for ten queries and a failure note with causes.",
    aiTip: "Ask AI to explain normalization and the contrastive loss that trained the model, then verify cosine math on a tiny example. Do not tune by vibes.",
    pitfalls: [
      "Comparing unnormalized embeddings and getting length-biased results.",
      "Using the wrong image preprocessing or color order.",
      "Evaluating on the same images used to choose the queries."
    ],
    terms: [
      { t: "embedding", d: "A vector representation that places similar content nearby." },
      { t: "cosine similarity", d: "The dot product of normalized vectors; measures angle, not length." },
      { t: "zero-shot", d: "Classifying without task-specific training labels." }
    ]
  },
  "m10.t2": {
    steps: [
      {
        do: "Choose 30 images and a JSON schema with four fields; write a prompt with the schema, examples and a refusal rule.",
        detail: "A refusal rule is part of the contract. Without it, the model invents fields to satisfy the schema.",
        check: "The prompt includes the schema, one positive and one negative example, and a refusal format.",
        read: [
          { t: "Pydantic v2", u: "https://docs.pydantic.dev/latest/" }
        ],
        min: 75
      },
      {
        do: "Call a VLM, parse the JSON, validate it with Pydantic; on failure send the validation error back once for repair.",
        detail: "Repair is a bounded retry, not an infinite loop. One retry catches most formatting errors.",
        check: "The extractor returns a typed object or a typed failure for every image.",
        min: 75
      },
      {
        do: "Log raw output, repaired output, tokens, latency and validity per case.",
        detail: "You need to see whether failures are formatting or understanding. Raw output separates them.",
        check: "A CSV or JSONL log has one row per image with all five fields.",
        min: 75
      },
      {
        do: "Compute valid-output rate and field accuracy on all 30 cases.",
        detail: "Valid JSON is not correct JSON. Field accuracy is the metric that matters.",
        check: "The report separates validity from correctness and names the weakest field.",
        min: 75
      }
    ],
    evidence: "A schema-validated VLM extractor with one repair attempt, per-case logs and a validity-versus-field-accuracy report.",
    aiTip: "Ask AI to critique the schema for ambiguity and generate adversarial images and cases. Keep the parser strict; never regex your way to trust in a model's output.",
    pitfalls: [
      "Accepting markdown-wrapped JSON and calling the parser strict.",
      "No refusal path, so the model guesses when the image is unreadable.",
      "Scoring only valid JSON instead of field-level correctness."
    ],
    terms: [
      { t: "structured output", d: "Model output constrained to a machine-readable schema." },
      { t: "repair loop", d: "A bounded retry that feeds a validation error back to the model." },
      { t: "field accuracy", d: "The fraction of individual extracted fields that are correct." }
    ]
  },
  "m10.t3": {
    steps: [
      {
        do: "Define a trigger policy: detector confidence below 0.6, unknown class, or an explicit user request.",
        detail: "The trigger is the economic decision. Write it in config, not deep inside an if statement.",
        check: "The policy has three named triggers and a default action.",
        min: 60
      },
      {
        do: "Implement the cascade: cheap detector first, VLM only on trigger, cache by image hash.",
        detail: "The cache is what makes repeated frames affordable. Hashing identical frames is free accuracy.",
        check: "A repeated image does not call the VLM twice.",
        min: 60
      },
      {
        do: "Add a per-minute budget and a fallback response when the budget is exhausted.",
        detail: "A cascade without a budget is just a slower way to spend money.",
        check: "The budget stops VLM calls and the app still returns a detector-based answer.",
        min: 60
      },
      {
        do: "Run 30 cases and record trigger rate, VLM calls, cost and latency.",
        detail: "The trigger rate is the headline number: how often did the expensive path actually run?",
        check: "The report has all four metrics and the exact policy used.",
        min: 60
      }
    ],
    evidence: "A configurable detector-to-VLM cascade with caching, a budget and a 30-case run report.",
    aiTip: "Ask AI to find cases where the trigger policy misses important objects, then test them. The cascade is a product decision about when to pay, not just a code path.",
    pitfalls: [
      "Triggering on every frame and calling it a cascade.",
      "No cache, so a static scene burns the budget.",
      "A budget that logs a warning but keeps calling the VLM."
    ],
    terms: [
      { t: "cascade", d: "A cheap model handles most cases and a costly model handles the rest." },
      { t: "trigger policy", d: "The condition that decides when to escalate to the expensive model." },
      { t: "cache", d: "Reusing a previous result for an identical input." }
    ]
  },
  "m10.t4": {
    steps: [
      {
        do: "Run always-VLM and the cascade on the same 30 labeled cases.",
        detail: "Same inputs, same labels, one variable. Anything else is a comparison of two different experiments.",
        check: "Both runs use the same case file and labels.",
        min: 60
      },
      {
        do: "Compare field accuracy, p50/p95 latency, cost per case and failure types.",
        detail: "The interesting result is usually a tradeoff, not a clean win.",
        check: "The table has all four metrics for both modes.",
        min: 60
      },
      {
        do: "Write the decision rule: when the cascade wins and when always-VLM is worth the cost.",
        detail: "A rule with a condition is reusable; a conclusion without one is an anecdote.",
        check: "The rule names the workload, budget and accuracy requirement.",
        min: 60
      },
      {
        do: "Save results to CSV, make one chart, and include a case where the cascade loses.",
        detail: "The losing case is the most credible part of the report.",
        check: "The chart is readable and the losing case has a cause.",
        min: 60
      }
    ],
    evidence: "An A/B table across 30 cases, one chart and a decision rule that includes a case where the cascade loses.",
    aiTip: "Ask AI to check the comparison for confounders such as different prompts, cache hits and warmup. Report the losing case; it is the most useful data you have.",
    pitfalls: [
      "Comparing on different test sets.",
      "Ignoring cache hits when computing cost.",
      "Leaving retries out of the cost math."
    ],
    terms: [
      { t: "A/B test", d: "Two variants compared under the same conditions." },
      { t: "cost per case", d: "Total spend divided by the number of processed cases." },
      { t: "confounder", d: "A hidden difference that explains the result instead of the variable under test." }
    ]
  },
  "m10.t5": {
    steps: [
      {
        do: "Complete c05 and map two course units to your cascade design.",
        detail: "The course should explain a choice you already made or reveal one you missed.",
        check: "Two units are named with the code or decision they influenced.",
        read: [
          { t: "Hugging Face CV course", u: "https://huggingface.co/learn/computer-vision-course" }
        ],
        min: 45
      },
      {
        do: "Write a one-page architecture: detector, trigger, VLM, schema, cache and budget.",
        detail: "The diagram is the system's argument for why it is affordable and safe.",
        check: "Every box has an input, output and failure behavior.",
        min: 45
      },
      {
        do: "Publish the results table and a 60-second demo.",
        detail: "A demo shows the experience; the table shows it is not a fluke.",
        check: "The demo link and table are in the README.",
        min: 45
      },
      {
        do: "Link the certificate and code in the README.",
        detail: "The credential plus the working code is the complete proof.",
        check: "Both links work from a fresh clone.",
        min: 45
      }
    ],
    evidence: "The c05 credential, a one-page cascade architecture, a results table and a 60-second demo.",
    aiTip: "Ask AI to review the write-up for claims not supported by the table, then cut them. A smaller true result beats a bigger impressive one.",
    pitfalls: [
      "Completing the certificate without connecting it to your code.",
      "Publishing a table with no baseline.",
      "An architecture diagram with no failure path or budget."
    ],
    terms: [
      { t: "multimodal", d: "A model or system that handles more than one input type, such as image and text." },
      { t: "architecture", d: "The components, dataflow and boundaries of a system." },
      { t: "baseline", d: "The comparison point that gives a result meaning." }
    ]
  },

  /* ---------------- m11 ---------------- */

  "m11.t1": {
    steps: [
      {
        do: "Export a trained classifier or detector to ONNX with a fixed input and dynamic batch if needed; note NCNN as the mobile fallback if ONNX Runtime is too heavy.",
        detail: "ONNX moves the model out of the training framework and into a runtime you can deploy anywhere. NCNN is a lighter mobile option worth comparing when binary size or startup time dominates.",
        check: "The `.onnx` file loads in onnxruntime and reports its input and output shapes.",
        read: [
          { t: "PyTorch ONNX export", u: "https://pytorch.org/docs/stable/onnx.html" }
        ],
        min: 60
      },
      {
        do: "Run onnxruntime and compare 20 outputs to PyTorch, reporting maximum absolute difference.",
        detail: "An export that runs is not an export that is correct. Parity is the test.",
        check: "Max absolute difference is within your stated tolerance for all 20 samples.",
        min: 60
      },
      {
        do: "Inspect the graph with Netron and note any unsupported or custom nodes.",
        detail: "The graph view explains why an op behaves differently outside PyTorch.",
        check: "The note lists the opset, input layout and any custom node.",
        read: [
          { t: "Netron", u: "https://netron.app/" }
        ],
        min: 60
      },
      {
        do: "Write `export.md` with commands, shapes, tolerance and parity result.",
        detail: "Reproducible export instructions are the difference between a demo and a deployable model.",
        check: "A teammate can rerun the export from the note alone.",
        min: 60
      }
    ],
    evidence: "An ONNX model, a 20-sample parity check, a Netron inspection note and reproducible export instructions.",
    aiTip: "Ask AI to explain the export error and operator support, then verify with a parity test. Never ship an export you have not compared numerically.",
    pitfalls: [
      "Wrong input layout or missing normalization, producing plausible but wrong outputs.",
      "Dynamic axes that do not match the runtime input.",
      "Trusting a successful export without a numerical parity check."
    ],
    terms: [
      { t: "ONNX", d: "An open model format supported by multiple runtimes." },
      { t: "opset", d: "The operator set version that defines which ops and semantics are valid." },
      { t: "parity", d: "Numerical agreement between the original and exported model." }
    ]
  },
  "m11.t2": {
    steps: [
      {
        do: "Quantize dynamic INT8 and static FP16 where supported, then validate outputs on a sample batch.",
        detail: "Quantization trades precision for speed and size. The trade must be measured, not assumed.",
        check: "Both variants load and produce finite outputs with the expected shapes.",
        read: [
          { t: "ONNX Runtime quantization", u: "https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html" }
        ],
        min: 75
      },
      {
        do: "Evaluate both variants on the test set and compare accuracy or mAP, including per-class deltas.",
        detail: "A small average drop can hide a large drop on the class that matters.",
        check: "The table shows overall and per-class deltas for FP32, FP16 and INT8.",
        min: 75
      },
      {
        do: "Measure model size, peak memory and latency for each variant.",
        detail: "The deployment decision needs all three; a fast model that does not fit is not fast.",
        check: "The table has size, memory and p95 latency for each variant.",
        min: 75
      },
      {
        do: "Document what broke, the accepted tradeoff and the fallback path.",
        detail: "A fallback to FP32 for low-confidence cases is often the right engineering answer.",
        check: "The note names the failing classes and the fallback trigger.",
        min: 75
      }
    ],
    evidence: "FP16 and INT8 variants with per-class accuracy deltas, a size/memory/latency table and a documented fallback.",
    aiTip: "Ask AI which layers are quantization-sensitive, then test. A one-percent average drop can hide a twenty-percent drop on one important class.",
    pitfalls: [
      "Calibrating on the test set and leaking evaluation data.",
      "Reporting only average accuracy.",
      "No fallback when a class collapses."
    ],
    terms: [
      { t: "quantization", d: "Reducing numeric precision to shrink and speed up a model." },
      { t: "calibration", d: "Choosing quantization ranges from representative data." },
      { t: "accuracy delta", d: "The change in a metric caused by an optimization." }
    ]
  },
  "m11.t3": {
    steps: [
      {
        do: "Write a benchmark harness with warmup, 100+ runs, batch one, fixed thread count and fixed input.",
        detail: "Warmup excludes cold-start effects; fixed threads make runs comparable.",
        check: "The harness prints p50, p95, p99, throughput and peak memory.",
        min: 60
      },
      {
        do: "Run on two devices (laptop CPU and a Pi, old PC or Jetson); record latency, memory and power if available.",
        detail: "Two devices turn an opinion about hardware into a decision.",
        check: "The table names both devices, runtimes and model variants.",
        min: 60
      },
      {
        do: "Repeat with the ONNX variants and build a table plus one chart.",
        detail: "The chart should answer one question, not decorate the README.",
        check: "The chart has labeled axes, units and a caption stating the takeaway.",
        min: 60
      },
      {
        do: "Write the methodology so someone can reproduce the numbers.",
        detail: "A benchmark without methodology is a claim, not evidence.",
        check: "The methodology covers warmup, sample size, threads, input and thermal conditions.",
        min: 60
      }
    ],
    evidence: "A reproducible benchmark harness, a two-device table with p50/p95/p99 and a methodology note.",
    aiTip: "Ask AI to review the benchmark for warmup, thermal throttling and thread count. Measure the tail, not the mean; the p95 is what users feel.",
    pitfalls: [
      "Including cold start in the p95.",
      "Comparing devices with different preprocessing or input sizes.",
      "Ignoring thermal throttling on a long run."
    ],
    terms: [
      { t: "warmup", d: "Preliminary runs excluded from measurement to reach steady state." },
      { t: "p99", d: "The value below which 99% of measurements fall." },
      { t: "thermal throttling", d: "A device slowing down when it gets hot." }
    ]
  },
  "m11.t4": {
    steps: [
      {
        do: "Build a small FastAPI service with `/healthz`, `/predict`, request validation and a model loaded at startup.",
        detail: "Loading the model once at startup is the difference between a service and a script per request.",
        check: "Both endpoints return valid JSON and an invalid payload returns 422.",
        read: [
          { t: "FastAPI tutorial", u: "https://fastapi.tiangolo.com/tutorial/" }
        ],
        min: 60
      },
      {
        do: "Add structured logs, a request id, a latency histogram and a concurrency limit.",
        detail: "A local service still needs observability; you will debug it at 11pm like any other.",
        check: "Logs are JSON and a load test shows the concurrency limit holding.",
        min: 60
      },
      {
        do: "Add a timeout, graceful shutdown and a clear error shape; test with 20 concurrent requests.",
        detail: "Failure behavior is part of the API contract.",
        check: "Shutdown drains in-flight requests and every error has the same JSON shape.",
        min: 60
      },
      {
        do: "Containerize or provide a one-command run, and document resource use.",
        detail: "The run command is the product's front door.",
        check: "A fresh container serves a prediction and `/healthz` returns 200.",
        min: 60
      }
    ],
    evidence: "A local inference service with health, validation, metrics, concurrency limits and a clean shutdown test.",
    aiTip: "Ask AI to review failure behavior under load and bad input, then test it. A local service that dies on one malformed image is not shipped.",
    pitfalls: [
      "Reloading the model on every request.",
      "No timeout, so one slow inference blocks the worker.",
      "Unbounded concurrency that exhausts memory."
    ],
    terms: [
      { t: "inference server", d: "A long-running process that exposes model predictions over HTTP." },
      { t: "health check", d: "An endpoint that proves the service and its dependencies are ready." },
      { t: "backpressure", d: "Limiting or queueing work when capacity is exceeded." }
    ]
  },
  "m11.t5": {
    steps: [
      {
        do: "Collect the numbers: latency, memory, power, cost and accuracy for each device and model variant.",
        detail: "The memo is only as good as the table behind it.",
        check: "The table has one row per device-variant pair and no missing cells without a reason.",
        min: 45
      },
      {
        do: "Write a one-page memo with a recommendation, risks and the condition that would change it.",
        detail: "A recommendation with a reversal condition is a decision; one without is a preference.",
        check: "The memo names the workload, the constraint and the recommended device.",
        min: 45
      },
      {
        do: "Include a build-versus-buy and privacy note.",
        detail: "Hardware choices also decide where data lives and who operates it.",
        check: "The note covers data residency, update path and total cost.",
        min: 45
      },
      {
        do: "Get AI to argue the opposite recommendation and verify one counterpoint with data.",
        detail: "Steelmanning your own decision is how you find the assumption you missed.",
        check: "The memo records the strongest counterpoint and the measured response.",
        min: 45
      }
    ],
    evidence: "A one-page hardware memo with a recommendation, TCO/privacy note, reversal condition and a tested counterpoint.",
    aiTip: "Ask AI to argue the opposite recommendation. If you cannot answer its best point with data, the memo is not done yet.",
    pitfalls: [
      "Recommending the device you already own.",
      "Ignoring power, heat and maintenance in the total cost.",
      "A recommendation with no condition under which it changes."
    ],
    terms: [
      { t: "TCO", d: "Total cost of ownership: hardware, power, maintenance and operations." },
      { t: "edge device", d: "Local hardware that runs inference near the data source." },
      { t: "reversal condition", d: "The evidence that would make you change the decision." }
    ]
  },

  /* ---------------- m12 ---------------- */

  "m12.t1": {
    steps: [
      {
        do: "Write one user story with a trigger, feedback and a success metric.",
        detail: "One interaction done well beats four half-built demos. The metric makes polish measurable.",
        check: "The story fits in three sentences and names a measurable success condition.",
        min: 45
      },
      {
        do: "Build a frame budget table: capture, inference, decision, draw and display with target milliseconds.",
        detail: "The budget is the design constraint. If the numbers do not add up, the feature is not feasible yet.",
        check: "The table sums to the target frame time and names the hardware.",
        min: 45
      },
      {
        do: "Define a failure policy: what the app does on low FPS, no camera or model error.",
        detail: "A vision app that crashes when the camera is unplugged is not a product.",
        check: "Each failure has a visible state and a recovery action.",
        min: 45
      },
      {
        do: "Get AI to critique the budget for unrealistic assumptions, then test the weakest one with a short run.",
        detail: "The weakest assumption is usually capture or display, not inference.",
        check: "The spec records the measured result and any budget adjustment.",
        min: 45
      }
    ],
    evidence: "A one-page interaction spec with user story, frame budget, failure policy and one tested assumption.",
    aiTip: "Ask AI to find the weakest assumption in the budget, then test it with a five-minute run before building the feature. A budget without measurement is a wish.",
    pitfalls: [
      "Building three features at once and polishing none.",
      "No failure policy for camera or model errors.",
      "A frame budget with no hardware or measurement."
    ],
    terms: [
      { t: "user story", d: "A short statement of who wants what and why." },
      { t: "frame budget", d: "The time allocation per pipeline stage to hit target FPS." },
      { t: "failure policy", d: "The defined behavior when a dependency or input fails." }
    ]
  },
  "m12.t2": {
    steps: [
      {
        do: "Implement capture to detector or landmark to decision to visible feedback, with thresholds in a config file.",
        detail: "The config makes the tuning visible and reviewable instead of buried in code.",
        check: "The full path runs end to end and the config is documented.",
        min: 90
      },
      {
        do: "Keep the UI responsive with the frame-dropping pipeline; no blocking calls in the draw or decision path.",
        detail: "A single blocking call turns a 30 FPS app into a slideshow and makes every metric meaningless.",
        check: "The debug overlay stays responsive under load and no stage blocks capture.",
        min: 90
      },
      {
        do: "Add a debug overlay for FPS, state and confidence, toggled by a key.",
        detail: "The overlay is your instrument and your demo's credibility.",
        check: "The overlay toggles and shows the three values.",
        min: 90
      },
      {
        do: "Test five scenarios: normal, no camera, dark room, fast motion and a second person.",
        detail: "Five scenarios expose the assumptions a single happy-path recording hides.",
        check: "Each scenario has a result and a note in `tests/scenarios.md`.",
        min: 90
      }
    ],
    evidence: "A polished end-to-end interaction with config-driven thresholds, a debug overlay and five scenario results.",
    aiTip: "Ask AI to review the state machine for impossible states, then test them. Build the smallest interaction that feels good, not the biggest demo that fits in a video.",
    pitfalls: [
      "Feature creep that prevents any one interaction from feeling finished.",
      "Blocking draw or inference on the capture thread.",
      "Hard-coded thresholds that cannot be tuned without editing code."
    ],
    terms: [
      { t: "state machine", d: "A finite set of states and allowed transitions." },
      { t: "feedback loop", d: "The visible response that tells the user the system saw them." },
      { t: "debug overlay", d: "On-screen diagnostics for FPS, state and confidence." }
    ]
  },
  "m12.t3": {
    steps: [
      {
        do: "Benchmark p50/p95 FPS and latency in three modes: idle, active and debug overlay.",
        detail: "The overlay costs frames; measuring it separately prevents a demo-only regression.",
        check: "The table has three modes and the same hardware/resolution note.",
        min: 75
      },
      {
        do: "Capture ten failure clips: lighting, occlusion, background, similar object and camera shake.",
        detail: "The clips are the evidence behind the failure gallery and the next iteration.",
        check: "Each clip has a short description and the observed failure.",
        min: 75
      },
      {
        do: "For each failure write cause, impact and a fix or accepted limit with evidence.",
        detail: "Accepted limits are honest engineering; undocumented failures are not.",
        check: "All ten entries have the four fields and a link.",
        min: 75
      },
      {
        do: "Publish `bench/report.md` and a `failures/` folder linked from the README.",
        detail: "A reviewer should be able to see the app's limits without running it.",
        check: "The README links both and the report includes the methodology.",
        min: 75
      }
    ],
    evidence: "A three-mode benchmark table and a ten-item failure gallery with causes, impacts, fixes or accepted limits.",
    aiTip: "Ask AI to challenge whether each failure is a data, model or UX problem. Fix the cheapest one that matters and document the rest with evidence.",
    pitfalls: [
      "Benchmarking only the happy path with the overlay off.",
      "Hiding failures that would embarrass the demo.",
      "Calling every failure a model problem when the UX is at fault."
    ],
    terms: [
      { t: "failure gallery", d: "A curated set of real failures with causes and dispositions." },
      { t: "accepted limit", d: "A documented failure the product deliberately tolerates." },
      { t: "root cause", d: "The mechanism behind a failure, as opposed to its symptom." }
    ]
  },
  "m12.t4": {
    steps: [
      {
        do: "Write a README with setup in five commands, hardware, model versions and known limits.",
        detail: "The README is the first demo. If setup fails, the video does not matter.",
        check: "A reader can copy five commands and reach a running app.",
        min: 45
      },
      {
        do: "Record a three-minute demo: problem, interaction, latency and one failure handled.",
        detail: "Showing a handled failure proves engineering maturity more than a perfect highlight reel.",
        check: "The demo is under three minutes and covers all four beats.",
        min: 45
      },
      {
        do: "Add an architecture diagram and a troubleshooting section.",
        detail: "Most support questions are answered by one good diagram and five known errors.",
        check: "The diagram matches the code and the troubleshooting list has five entries.",
        min: 45
      },
      {
        do: "Have someone follow it from scratch and fix the top three confusions.",
        detail: "Fresh eyes find the prerequisites you forgot you installed.",
        check: "The notes list the confusions and the README diff addresses three.",
        min: 45
      }
    ],
    evidence: "A five-command README, a three-minute demo, an architecture diagram and fresh-user notes with three fixes.",
    aiTip: "Ask AI to role-play a stranger following the README, then fix the document. Do not narrate features the demo does not actually show.",
    pitfalls: [
      "A demo longer than three minutes that never shows the failure path.",
      "A README missing model download or hardware prerequisites.",
      "Troubleshooting that says 'check your setup' instead of naming the error."
    ],
    terms: [
      { t: "runbook", d: "A step-by-step guide to start and operate a system." },
      { t: "prerequisite", d: "Something that must exist before setup can succeed." },
      { t: "demo", d: "A short recorded proof of the product's real behavior." }
    ]
  },
  "m12.t5": {
    steps: [
      {
        do: "Provide a one-command launch (script or container), a health check and logs.",
        detail: "The launch path is part of the product; a README with ten manual steps is not shipped.",
        check: "One command starts the app and `/healthz` or an equivalent check passes.",
        min: 60
      },
      {
        do: "Pin model and runtime versions and verify on a clean machine or container.",
        detail: "Version drift is the most common reason a vision demo works today and fails next week.",
        check: "The clean run uses the pinned versions and produces the same output shape.",
        min: 60
      },
      {
        do: "Add graceful shutdown and a clear error when the camera or model is missing.",
        detail: "Hardware disappears; the app should explain it, not dump a traceback.",
        check: "Unplugging the camera shows a readable message and the process exits cleanly.",
        min: 60
      },
      {
        do: "Tag v1.0.0 and publish the release with the demo and benchmark.",
        detail: "The release is the artifact a reviewer and a client can point to.",
        check: "The release page links the demo, report and install command.",
        min: 60
      }
    ],
    evidence: "A one-command local launch, pinned versions verified in a clean container, a hardware-failure message and a v1.0.0 release.",
    aiTip: "Ask AI to review the launch path for hidden dependencies, then run it in a clean container. If it needs your shell history, it is not shipped.",
    pitfalls: [
      "Relying on globally installed Python packages.",
      "Camera permissions that differ between your user and a fresh container.",
      "No model checksum, so a partial download fails at runtime."
    ],
    terms: [
      { t: "pinned runtime", d: "An exact interpreter, library and model version recorded for reproducibility." },
      { t: "graceful shutdown", d: "Releasing camera, model and network resources cleanly on exit." },
      { t: "release artifact", d: "The tagged, downloadable version of the product and its docs." }
    ]
  }
});
