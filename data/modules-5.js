/* Modules 37–42 — Phase 6 (Vision), the computer vision specialization */
window.CURRICULUM.modules.push(
  {
    id: "m37", week: 37, phase: "p6",
    title: "Vision Foundations",
    focus: "Pixels are data. Learn the classical pipeline before a network hides it.",
    why: "Every vision bug is eventually a data-layout, color-space or coordinate bug. The fundamentals save weeks of confusion later.",
    outcomes: [
      "Load, transform and display images without silent corruption",
      "Implement convolution, blur, edges and morphology from scratch",
      "Reason about boxes, masks, letterboxing and IoU",
      "Build a classical pipeline that solves a real task"
    ],
    skills: ["vision", "python"],
    tasks: [
      { id: "t1", type: "study", title: "CS231n: the image classification pipeline", est: 150, detail: "Images as tensors, linear filters, the data-driven approach. Do the notes, not just the videos." },
      { id: "t2", type: "drill", title: "OpenCV and PIL fundamentals", est: 120, detail: "BGR versus RGB, HWC versus CHW, uint8 versus float, interpolation, EXIF rotation. Make each bug on purpose." },
      { id: "t3", type: "build", title: "Convolution from scratch in NumPy", est: 180, detail: "Gaussian blur, Sobel edges, thresholding, morphology. Compare against OpenCV and explain the differences." },
      { id: "t4", type: "build", title: "A classical pipeline", est: 180, detail: "Document scanner with perspective transform, or a lane/edge detector. Handle real, ugly photos." },
      { id: "t5", type: "drill", title: "Geometry drills", est: 120, detail: "Bounding boxes, IoU, NMS, letterboxing, augmentation transforms. Verify a box maps back to the original image." },
      { id: "t6", type: "write", title: "The image data pitfalls checklist", est: 60, detail: "Channels, ranges, color order, orientation, resizing. The list you will use before every dataset." }
    ],
    deliverable: "A vision-kata repo and a classical pipeline with a demo.",
    gate: "You can trace a pixel from disk to model input and back to a box on the original image.",
    resources: [
      { t: "CS231n", u: "https://cs231n.github.io/" },
      { t: "OpenCV Python tutorials", u: "https://docs.opencv.org/4.x/d6/d00/tutorial_py_root.html" }
    ]
  },
  {
    id: "m38", week: 38, phase: "p6",
    title: "Deep Learning for Vision",
    focus: "Train, fine-tune and evaluate an image model you can defend.",
    why: "Most CV work is not inventing architectures. It is data quality, training discipline and honest evaluation.",
    outcomes: [
      "Train a CNN and read its curves",
      "Use transfer learning deliberately",
      "Build a leak-free data pipeline",
      "Evaluate beyond top-1 accuracy"
    ],
    skills: ["vision", "ai", "python"],
    tasks: [
      { id: "t1", type: "study", title: "CS231n CNNs plus the PyTorch blitz", est: 150, detail: "Convolution arithmetic, receptive fields, batch norm, augmentation, overfitting." },
      { id: "t2", type: "build", title: "Train a CNN from scratch", est: 240, detail: "A small, real dataset. Log curves, learning rate, augmentations. Run at least three experiments." },
      { id: "t3", type: "build", title: "Transfer learning, frozen versus fine-tuned", est: 180, detail: "Compare accuracy, time and overfitting. Pick a default for small datasets." },
      { id: "t4", type: "drill", title: "A data pipeline that cannot leak", est: 150, detail: "Dataset/DataLoader, class imbalance, duplicate detection, split hygiene, augmentation only on train." },
      { id: "t5", type: "build", title: "Evaluation beyond accuracy", est: 150, detail: "Confusion matrix, per-class F1, calibration, an error gallery sorted by confidence." },
      { id: "t6", type: "write", title: "Training run report", est: 90, detail: "What worked, what overfit, what you would change with another GPU-hour." }
    ],
    deliverable: "A reproducible training repo with config, metrics and error analysis.",
    gate: "You can explain a training curve and prove your validation split has no leakage.",
    resources: [
      { t: "PyTorch tutorials", u: "https://pytorch.org/tutorials/" },
      { t: "Karpathy — Recipe for training NNs", u: "http://karpathy.github.io/2019/04/25/recipe/" },
      { t: "timm", u: "https://huggingface.co/docs/timm/index" }
    ]
  },
  {
    id: "m39", week: 39, phase: "p6",
    title: "Detection, Segmentation & Tracking",
    focus: "Find things, outline them, and follow them through time.",
    why: "Detection and segmentation are the workhorse tasks of industrial CV. Metrics and failure analysis are the job.",
    outcomes: [
      "Label and version a detection dataset",
      "Fine-tune and evaluate a detector with COCO metrics",
      "Produce and evaluate masks",
      "Track objects through video and measure identity switches"
    ],
    skills: ["vision", "systems", "ai"],
    tasks: [
      { id: "t1", type: "study", title: "mAP, IoU and the COCO evaluation protocol", est: 150, detail: "Thresholds, size buckets, per-class metrics. Read the official eval page before training." },
      { id: "t2", type: "build", title: "Annotate 200 images with a real label guide", est: 180, detail: "Version the dataset, document ambiguous cases, measure inter-annotator disagreement on 20." },
      { id: "t3", type: "build", title: "Fine-tune a detector", est: 240, detail: "Evaluate per class, per object size and at multiple confidence thresholds. Tune one variable at a time." },
      { id: "t4", type: "build", title: "Segmentation with SAM or a small U-Net", est: 180, detail: "Promptable or trained. Measure mask IoU and inspect boundary failures." },
      { id: "t5", type: "drill", title: "Tracking on video", est: 150, detail: "ByteTrack or SORT. Measure ID switches, fragmentation and MOTA on a short clip." },
      { id: "t6", type: "write", title: "Failure taxonomy", est: 90, detail: "Small objects, occlusion, domain shift, label noise, class confusion. Quantify each category." }
    ],
    deliverable: "A detection service, an eval report and a failure gallery.",
    gate: "You can predict where your detector fails and show the evidence.",
    resources: [
      { t: "Ultralytics YOLO", u: "https://docs.ultralytics.com/" },
      { t: "COCO detection eval", u: "https://cocodataset.org/#detection-eval" },
      { t: "Segment Anything", u: "https://github.com/facebookresearch/segment-anything" }
    ]
  },
  {
    id: "m40", week: 40, phase: "p6",
    title: "Multimodal & VLMs",
    focus: "Images plus language, with evaluation that catches confident nonsense.",
    why: "Vision-language models collapse the distance between pixels and products: search, extraction, accessibility and agents that can see.",
    outcomes: [
      "Build visual search with embeddings",
      "Constrain VLM output to schemas",
      "Extract structured data from documents with grounding",
      "Evaluate multimodal outputs for hallucination"
    ],
    skills: ["vision", "ai", "typescript"],
    tasks: [
      { id: "t1", type: "study", title: "CLIP and the vision-language landscape", est: 150, detail: "Contrastive embeddings, ViT, captioning, VQA, document models. Know what each is good at." },
      { id: "t2", type: "build", title: "Visual search over 1,000 images", est: 180, detail: "CLIP embeddings, a vector index, filters, and a query interface with latency measured." },
      { id: "t3", type: "build", title: "Image question answering with schemas", est: 180, detail: "Constrain output, cite the region, refuse when the image does not contain the answer." },
      { id: "t4", type: "build", title: "Document intelligence", est: 240, detail: "Extract fields from scans with bounding-box citations. Handle rotation, blur and multi-page." },
      { id: "t5", type: "drill", title: "Multimodal evaluation", est: 150, detail: "Field accuracy, grounded claims, hallucination rate, cost per image. Build a 50-case golden set." },
      { id: "t6", type: "build", title: "Context design for images", est: 120, detail: "Resolution, cropping, multiple images, token cost. Measure quality against cost." }
    ],
    deliverable: "A multimodal app with an eval suite and a documented cost model.",
    gate: "You can prove an image claim with a region citation, or the system refuses.",
    resources: [
      { t: "CLIP", u: "https://github.com/openai/CLIP" },
      { t: "Hugging Face Vision course", u: "https://huggingface.co/learn/computer-vision-course" },
      { t: "Hamel — Evals", u: "https://hamel.dev/blog/posts/evals/" }
    ]
  },
  {
    id: "m41", week: 41, phase: "p6",
    title: "Vision in Production",
    focus: "Data flywheels, latency, drift and the cost of a prediction.",
    why: "A model in a notebook is a demo. A vision product needs versioned data, monitored inputs and a budget per image.",
    outcomes: [
      "Serve a model with a latency and cost budget",
      "Monitor input drift and confidence distributions",
      "Export and quantize for the target hardware",
      "Ship a dataset card and model card"
    ],
    skills: ["vision", "systems", "shipping"],
    tasks: [
      { id: "t1", type: "study", title: "ML systems: data flywheel, drift, serving, privacy", est: 120 },
      { id: "t2", type: "build", title: "Inference service", est: 180, detail: "Batching, warm start, CPU or GPU, ONNX export. State p95 latency and cost per image." },
      { id: "t3", type: "build", title: "Monitoring for pixels", est: 150, detail: "Input drift, confidence distribution, error rate, throughput. Alert on the signal that matters." },
      { id: "t4", type: "drill", title: "Quantize and benchmark", est: 150, detail: "FP32 to INT8 or ONNX. Plot accuracy versus latency. Decide what the product can tolerate." },
      { id: "t5", type: "build", title: "Dataset versioning and eval in CI", est: 120, detail: "Immutable dataset versions, reproducible eval, a regression gate on the metric you care about." },
      { id: "t6", type: "write", title: "Model card and production-readiness review", est: 90, detail: "Intended use, limitations, privacy, consent, failure modes, monitoring, rollback." }
    ],
    deliverable: "A deployed vision service with monitoring and model cards.",
    gate: "You can state p95 latency, cost per image, and the drift signal that would wake you.",
    resources: [
      { t: "Made With ML", u: "https://madewithml.com/" },
      { t: "ONNX Runtime", u: "https://onnxruntime.ai/docs/" },
      { t: "OpenTelemetry", u: "https://opentelemetry.io/docs/" }
    ]
  },
  {
    id: "m42", week: 42, phase: "p6",
    title: "Vision Capstone & Frontier",
    focus: "One vision product, one honest evaluation, one point of view.",
    why: "The specialization only counts if it ships. Pick a domain, build the smallest real thing, and measure it.",
    outcomes: [
      "Spec a vision product with a measurable job",
      "Build a documented dataset and reproducible baseline",
      "Evaluate with slices, failures and human review",
      "Position the work in the literature and in your career"
    ],
    skills: ["vision", "ai", "shipping", "judgment"],
    tasks: [
      { id: "t1", type: "write", title: "Capstone spec", est: 120, detail: "Users, job, success metric, failure cost, non-goals. Choose a domain: documents, retail, health, robotics, accessibility." },
      { id: "t2", type: "build", title: "Dataset and dataset card", est: 240, detail: "Collection, labeling guide, splits, license, known gaps and biases." },
      { id: "t3", type: "build", title: "Baseline, then one variable at a time", est: 240, detail: "Classical or pretrained baseline first. Improve data, augmentation or architecture — never all at once." },
      { id: "t4", type: "build", title: "Eval, failure analysis and human review", est: 180, detail: "Slice metrics, failure gallery, a review queue, and a decision about what is safe to ship." },
      { id: "t5", type: "ship", title: "Deploy and observe real usage", est: 150, detail: "Public demo, latency and cost tracked, feedback loop with real users." },
      { id: "t6", type: "write", title: "Paper club plus portfolio update", est: 150, detail: "Three recent papers and a thesis. Add Sightline to your portfolio and interview stories." }
    ],
    deliverable: "Sightline: a deployed vision product with a dataset card, eval report and case study.",
    gate: "A domain expert can use the demo, and the evaluation supports the claim you make about it.",
    resources: [
      { t: "CS231n", u: "https://cs231n.github.io/" },
      { t: "Hugging Face Papers — Vision", u: "https://huggingface.co/papers" },
      { t: "Hugging Face Vision course", u: "https://huggingface.co/learn/computer-vision-course" }
    ]
  }
);
