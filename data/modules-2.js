/* Modules 07–12 — Arc 02 (p1) Vision & Edge */
window.CURRICULUM.modules.push(
  {
    id: "m07", week: 7, phase: "p1",
    title: "Pixels, Video Streams & Classical CV (OpenCV)",
    focus: "Color spaces, filtering, contours, geometry, real-time camera/video loops, frame dropping and threading, plus measuring real FPS and latency.",
    why: "Before deep learning, you need to see the frame. Most slow vision apps fail on capture, buffering and measurement, not model accuracy.",
    outcomes: [
      "Convert and filter frames deliberately in the right color space",
      "Build a camera loop that drops frames instead of lagging",
      "Measure capture, processing and display latency separately",
      "Use contours and geometry for a real interaction"
    ],
    skills: ["vision", "python"],
    sideProjectBridge: "Add an instrumented camera overlay to your side project that shows FPS and per-stage latency while you interact with it.",
    tasks: [
      { id: "t1", type: "study", title: "Pixels, color spaces and filtering", est: 240, detail: "Read/write frames, BGR versus RGB versus HSV, blur, threshold, morphology and edges; explain one kernel." },
      { id: "t2", type: "build", title: "Instrumented camera loop", est: 300, detail: "OpenCV capture plus FPS meter plus per-stage latency; run five minutes without unbounded memory." },
      { id: "t3", type: "drill", title: "Contours, geometry and motion", est: 240, detail: "Find contours, filter by area, compute bounding boxes and centroids, and build a simple motion trigger." },
      { id: "t4", type: "build", title: "Threaded capture with frame dropping", est: 240, detail: "A producer thread keeps the latest frame; the main loop processes the newest; queue size one; measure dropped frames." },
      { id: "t5", type: "write", title: "Benchmark report and failure gallery", est: 180, detail: "p50/p95 FPS, a latency table, lighting and motion failures, and one fix per failure." }
    ],
    deliverable: "A real-time OpenCV app with an instrumented pipeline, threaded capture and a measured benchmark report.",
    gate: "The app runs for five minutes without memory growth, reports p50/p95 FPS, and you can explain where every millisecond goes.",
    resources: [
      { t: "OpenCV Python tutorials", u: "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html" },
      { t: "OpenCV — VideoCapture", u: "https://docs.opencv.org/4.x/dd/d43/tutorial_py_video_display.html" },
      { t: "PyImageSearch — FPS", u: "https://pyimagesearch.com/2015/12/28/increasing-raspberry-pi-fps-with-python-and-opencv/" },
      { t: "NumPy quickstart", u: "https://numpy.org/doc/stable/user/quickstart.html" }
    ]
  },

  {
    id: "m08", week: 8, phase: "p1",
    title: "PyTorch & Deep Vision Mechanics",
    focus: "Tensors, autograd, Datasets/DataLoaders, training and validation loops, transfer learning, debugging loss curves and memory profiling.",
    why: "You cannot trust a vision model you cannot train, evaluate or debug. This week makes the mechanics visible instead of notebook magic.",
    outcomes: [
      "Write a training and validation loop without a framework",
      "Use transfer learning on a small real dataset",
      "Diagnose overfit, underfit and data leakage from curves",
      "Profile memory and fix one training bottleneck"
    ],
    skills: ["vision", "python"],
    cert: "c04",
    sideProjectBridge: "Replace a hand-written heuristic in your side project with a small fine-tuned classifier and compare accuracy and latency.",
    tasks: [
      { id: "t1", type: "study", title: "Tensors, autograd and the training loop", est: 240, detail: "Build a tiny classifier from scratch; log loss and accuracy; explain backward and the optimizer step." },
      { id: "t2", type: "build", title: "Dataset, transforms and honest splits", est: 240, detail: "Custom Dataset/DataLoader, augmentation, train/val/test split, no leakage and a class-balance audit." },
      { id: "t3", type: "build", title: "Transfer learning on a real dataset", est: 300, detail: "Pretrained backbone, freeze/unfreeze, LR schedule, early stopping, checkpointing and a reproducible seed." },
      { id: "t4", type: "drill", title: "Debug curves and profile memory", est: 240, detail: "Seed three failure modes (LR too high, label bug, leakage), find them from curves, and profile peak memory." },
      { id: "t5", type: "cert", title: "Kaggle CV course and model card", est: 180, detail: "Complete c04; write a model card with data, metrics, slices, limits and intended use." }
    ],
    deliverable: "A reproducible transfer-learning project with an honest split, debugging notebook and model card.",
    gate: "You can read a loss-curve pair and name the likely cause before touching hyperparameters; the model card states where the model fails.",
    resources: [
      { t: "Kaggle — Intro to Deep Learning & Computer Vision", u: "https://www.kaggle.com/learn/computer-vision" },
      { t: "PyTorch tutorials", u: "https://pytorch.org/tutorials/" },
      { t: "PyTorch — Transfer learning", u: "https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html" },
      { t: "Karpathy — Training recipe", u: "http://karpathy.github.io/2019/04/25/recipe/" }
    ]
  },

  {
    id: "m09", week: 9, phase: "p1",
    title: "Real-Time Detection, Tracking & Face/Gesture Pipelines",
    focus: "YOLO detection, MediaPipe landmarks/pose/gestures, object tracking, mAP/IoU evaluation and low-latency event triggers for interactive apps.",
    why: "Interactive vision apps live or die on the event loop: detect, track, debounce and trigger without blocking the next frame.",
    outcomes: [
      "Run YOLO detection and explain mAP and IoU",
      "Track objects across frames with stable ids",
      "Build a face or hand landmark pipeline with gesture triggers",
      "Hit a stated latency budget using debounce and hysteresis"
    ],
    skills: ["vision", "python", "production"],
    sideProjectBridge: "Turn one gesture or tracked object into a real control in your side project (next slide, toggle, sound, overlay) with a cooldown.",
    tasks: [
      { id: "t1", type: "study", title: "Detection metrics and YOLO inference", est: 240, detail: "Run pretrained YOLO, inspect boxes and confidences, compute IoU by hand, and read the mAP definition." },
      { id: "t2", type: "build", title: "Detection plus tracking pipeline", est: 300, detail: "YOLO plus a tracker, id stability, class filtering, annotated output and FPS measurement." },
      { id: "t3", type: "build", title: "MediaPipe face/hand landmarks and gestures", est: 300, detail: "Landmarks, normalization, a gesture rule with debounce, and a visual debug overlay." },
      { id: "t4", type: "drill", title: "Latency budget and event debouncing", est: 180, detail: "Profile pipeline stages, set a budget, add hysteresis and cooldown; measure false triggers per minute." },
      { id: "t5", type: "write", title: "Evaluation report and demo clip", est: 180, detail: "Precision/recall on 50 labeled frames or clips, failure modes and a 60-second demo." }
    ],
    deliverable: "A real-time detection/landmark app with tracking, a debounced trigger, a latency budget and an evaluation report.",
    gate: "The trigger fires reliably at the stated cooldown, the p95 frame time stays inside budget, and the evaluation reports false positives honestly.",
    resources: [
      { t: "Ultralytics YOLO docs", u: "https://docs.ultralytics.com/" },
      { t: "MediaPipe solutions guide", u: "https://ai.google.dev/edge/mediapipe/solutions/guide" },
      { t: "COCO detection evaluation", u: "https://cocodataset.org/#detection-eval" },
      { t: "OpenCV — Object tracking", u: "https://docs.opencv.org/4.x/d9/d0e/tutorial_introduction_to_tracker.html" }
    ]
  },

  {
    id: "m10", week: 10, phase: "p1",
    title: "Vision-Language Models (VLMs) & Multimodal Cascades",
    focus: "CLIP/SigLIP2 visual search, VLM structured JSON extraction, and hybrid cascades where a fast local detector triggers the VLM only when needed.",
    why: "VLMs are powerful and expensive. The engineering win is knowing when not to call one and how to make its output machine-checkable.",
    outcomes: [
      "Build image-text embeddings and a visual search index",
      "Extract schema-valid JSON from a VLM with a repair loop",
      "Design a cascade with an explicit trigger policy",
      "Measure accuracy, cost and latency saved against always-VLM"
    ],
    skills: ["vision", "agents", "production"],
    cert: "c05",
    sideProjectBridge: "Add a natural-language search box or a VLM explanation layer to your vision side project, but only trigger it when the cheap detector is unsure.",
    tasks: [
      { id: "t1", type: "study", title: "CLIP/SigLIP2 embeddings and visual search", est: 240, detail: "Embed 100 images and 20 text queries, rank by cosine similarity, and inspect the failure cases." },
      { id: "t2", type: "build", title: "VLM JSON extraction with schema validation", est: 300, detail: "Prompt, JSON schema, parse and repair loop, reject invalid output, and log token cost." },
      { id: "t3", type: "build", title: "Fast detector to VLM cascade", est: 240, detail: "Call the VLM only when detector confidence is low or the object is novel; cache results and enforce a per-minute budget." },
      { id: "t4", type: "drill", title: "A/B always-VLM versus cascade", est: 240, detail: "Run the same 30 cases, compare accuracy, latency and cost, and write the decision rule." },
      { id: "t5", type: "cert", title: "Hugging Face CV course and cascade write-up", est: 180, detail: "Complete c05; publish a one-page architecture and results table." }
    ],
    deliverable: "A visual search or cascade demo with schema-valid VLM output, a trigger policy and an A/B cost/latency table.",
    gate: "The cascade matches or beats always-VLM accuracy on 30 cases while cutting cost or p95 latency, and every VLM output is schema-valid.",
    resources: [
      { t: "Hugging Face — Computer Vision Course", u: "https://huggingface.co/learn/computer-vision-course" },
      { t: "OpenCLIP", u: "https://github.com/mlfoundations/open_clip" },
      { t: "Hugging Face — SigLIP2", u: "https://huggingface.co/docs/transformers/model_doc/siglip2" },
      { t: "Pydantic v2", u: "https://docs.pydantic.dev/latest/" }
    ]
  },

  {
    id: "m11", week: 11, phase: "p1",
    title: "Edge Optimization, ONNX/NCNN & Local Hardware AI",
    focus: "PyTorch to ONNX/NCNN export, FP16/INT8 quantization, benchmarking p50/p95 FPS on CPU/old PC/Pi/Jetson and local inference servers.",
    why: "A model that only runs in a notebook is not a product. Edge constraints teach you which accuracy and latency tradeoffs actually matter.",
    outcomes: [
      "Export PyTorch to ONNX and validate output parity",
      "Quantize a model and quantify the accuracy delta",
      "Benchmark p50/p95 across at least two devices",
      "Serve a local model with health, metrics and a stable API"
    ],
    skills: ["vision", "production"],
    sideProjectBridge: "Export your side project's model to ONNX, serve it locally and replace the PyTorch call path; record the latency and memory delta.",
    tasks: [
      { id: "t1", type: "study", title: "ONNX export and runtime basics", est: 240, detail: "torch.onnx.export, dynamic axes, onnxruntime session and a parity check within tolerance." },
      { id: "t2", type: "build", title: "FP16/INT8 quantization and accuracy delta", est: 300, detail: "Quantize static or dynamic, compare mAP or accuracy, and document what broke." },
      { id: "t3", type: "build", title: "Benchmark p50/p95 on two devices", est: 240, detail: "Warmup, 100+ runs, batch one, CPU threads and memory; a table per device and model variant." },
      { id: "t4", type: "build", title: "Local inference service", est: 240, detail: "FastAPI or minimal HTTP server, /healthz, /predict, metrics, timeout and graceful shutdown." },
      { id: "t5", type: "write", title: "Hardware decision memo", est: 180, detail: "One page: device, model, latency, cost, privacy, recommendation and what would change it." }
    ],
    deliverable: "An ONNX/quantized local inference service plus a two-device benchmark table and hardware memo.",
    gate: "The exported model passes a parity check, the service reports p95 latency on named hardware, and the memo defends one device choice with numbers.",
    resources: [
      { t: "ONNX Runtime docs", u: "https://onnxruntime.ai/docs/" },
      { t: "PyTorch — ONNX export", u: "https://pytorch.org/docs/stable/onnx.html" },
      { t: "ONNX Runtime — Quantization", u: "https://onnxruntime.ai/docs/performance/model-optimizations/quantization.html" },
      { t: "FastAPI tutorial", u: "https://fastapi.tiangolo.com/tutorial/" }
    ]
  },

  {
    id: "m12", week: 12, phase: "p1",
    title: "Arc 2 Build Week: Ship Your Live Vision App",
    focus: "Ship and benchmark a real-time local vision app (Waink, SmartPotato v2 or any vision side project) with a measured FPS/latency budget and a failure gallery.",
    why: "This is the proof that the vision arc produced a product, not a pile of notebooks. Constraints make the design real.",
    outcomes: [
      "Define and enforce an end-to-end latency budget",
      "Ship one polished interaction instead of ten demos",
      "Document failures with evidence and fixes",
      "Publish a demo a stranger can run in five commands"
    ],
    skills: ["vision", "production", "python"],
    sideProjectBridge: "Use your own live vision side project if it has a camera loop; the gate is the same latency budget, failure gallery and one polished interaction.",
    tasks: [
      { id: "t1", type: "build", title: "Lock the interaction spec and latency budget", est: 180, detail: "One user story, one trigger, one success metric, a frame-budget table and a failure policy." },
      { id: "t2", type: "build", title: "Build the interactive feature end to end", est: 360, detail: "Capture to detect/landmark to decision to visible feedback; config file; no blocking calls." },
      { id: "t3", type: "build", title: "Benchmark and build the failure gallery", est: 300, detail: "p50/p95 FPS and latency, ten failure clips, root cause and a fix or accepted limit." },
      { id: "t4", type: "write", title: "Record the demo and write the README", est: 180, detail: "A 3-minute demo, setup in five commands, an architecture diagram and limitations." },
      { id: "t5", type: "ship", title: "Package and run the local service", est: 240, detail: "One-command launch, health check, logs, model/runtime versions and a fresh-machine test." }
    ],
    deliverable: "Sightline/Waink Lab: a polished local vision app, benchmark table, failure gallery, demo video and runnable README.",
    gate: "A stranger can run the app from the README, the p95 frame time meets the stated budget, and ten failure cases are documented with evidence.",
    resources: [
      { t: "OpenCV Python tutorials", u: "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html" },
      { t: "Ultralytics YOLO docs", u: "https://docs.ultralytics.com/" },
      { t: "MediaPipe solutions guide", u: "https://ai.google.dev/edge/mediapipe/solutions/guide" },
      { t: "ONNX Runtime docs", u: "https://onnxruntime.ai/docs/" }
    ]
  }
);
