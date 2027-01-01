/**
 * Portfolio Configuration — Muhammad Hammad
 * -------------------------------------
 * Edit this single file to update your personal details, projects, skills,
 * timeline, metrics, and social links across the entire portfolio website.
 */
window.PORTFOLIO_CONFIG = {
  profile: {
    name: "Muhammad Hammad",
    firstName: "MUHAMMAD",
    lastName: "HAMMAD",
    initials: "MH",
    handle: "HammadKhan2007",
    githubUsername: "HammadKhan2007",
    location: "Pakistan",
    timezone: "Asia/Karachi",
    availability: "Open to AI/ML Roles & Collaborations",
    email: "muhammadhammad@example.com", // Replace with your real email
    resumeUrl: "assets/resume.pdf",  // Drop your resume PDF into /assets/resume.pdf
    photoUrl: "",                    // Optional: "assets/profile.jpg" (blank uses animated neural avatar)
    formspreeEndpoint: "",           // Optional: "https://formspree.io/f/your_id"
    roles: [
      "AI ENGINEER",
      "DATA SCIENTIST",
      "LLM ARCHITECT",
      "MLOPS BUILDER",
      "COMPUTER VISION"
    ],
    tagline:
      "Designing production-grade neural networks, autonomous LLM agents, and high-throughput data systems that turn raw complexity into measurable intelligence.",
    bio: [
      "I'm Muhammad Hammad — an AI Engineer & Data Scientist obsessed with pushing the boundary between research papers and deployed, low-latency products.",
      "From fine-tuning transformer architectures and engineering hybrid RAG pipelines to crafting predictive analytics engines and real-time computer vision systems, I build end-to-end intelligence with mathematical rigor and clean software engineering."
    ]
  },

  socials: [
    { name: "GitHub", url: "https://github.com/HammadKhan2007", icon: "github" },
    { name: "LinkedIn", url: "https://linkedin.com/in/HammadKhan2007", icon: "linkedin" },
    { name: "Kaggle", url: "https://kaggle.com/HammadKhan2007", icon: "kaggle" },
    { name: "Hugging Face", url: "https://huggingface.co/HammadKhan2007", icon: "hf" },
    { name: "X / Twitter", url: "https://x.com/HammadKhan2007", icon: "x" }
  ],

  metrics: [
    { value: 24, suffix: "+", label: "AI / ML Systems Built" },
    { value: 98.4, suffix: "%", decimals: 1, label: "Peak Validation F1" },
    { value: 12, suffix: "ms", label: "Target Inference P50" },
    { value: 1.5, suffix: "M+", decimals: 1, label: "Data Records Processed" }
  ],

  pipeline: [
    {
      step: "01",
      title: "Data Ingestion",
      desc: "Streaming ETL, schema validation, deduplication, and vector indexing at scale.",
      tags: ["SQL", "Polars", "Kafka"]
    },
    {
      step: "02",
      title: "Feature Engineering",
      desc: "Statistical transforms, embeddings, dimensionality reduction, and leakage-free splits.",
      tags: ["Pandas", "UMAP", "Optuna"]
    },
    {
      step: "03",
      title: "Model Architecture",
      desc: "PyTorch transformers, gradient-boosted ensembles, LoRA fine-tuning, and custom losses.",
      tags: ["PyTorch", "XGBoost", "CUDA"]
    },
    {
      step: "04",
      title: "Eval & Alignment",
      desc: "Cross-validation, SHAP explainability, red-teaming, and automated RAG eval harnesses.",
      tags: ["SHAP", "Ragas", "MLflow"]
    },
    {
      step: "05",
      title: "Production MLOps",
      desc: "ONNX/TensorRT quantization, FastAPI serving, Docker containers, and drift monitoring.",
      tags: ["FastAPI", "Docker", "ONNX"]
    }
  ],

  projects: [
    {
      id: "neurorag-engine",
      title: "NeuroRAG Enterprise Engine",
      category: "LLMs & GenAI",
      visual: "attention",
      featured: true,
      year: "2026",
      badge: "FLAGSHIP",
      summary:
        "Hybrid dense + BM25 retrieval-augmented generation platform with cross-encoder reranking, citation grounding, and sub-400ms streaming responses.",
      description:
        "Engineered a modular RAG orchestration backend that combines semantic vector search (FAISS/Qdrant) with lexical BM25 scoring via reciprocal rank fusion. Added hallucination checks, semantic caching, and automated faithfulness evaluation using Ragas metrics.",
      metrics: [
        { label: "Recall@5", value: "94.2%" },
        { label: "Latency", value: "380ms" },
        { label: "Cost Cut", value: "-42%" }
      ],
      stack: ["Python", "PyTorch", "LangGraph", "Qdrant", "FastAPI", "Redis"],
      highlights: [
        "Implemented reciprocal rank fusion (RRF) with bge-reranker-large for 19% precision gain.",
        "Built semantic Redis cache cutting repeat LLM API token spend by 42%.",
        "Real-time SSE token streaming with inline source chunk attribution."
      ],
      githubUrl: "https://github.com/HammadKhan2007",
      demoUrl: "#lab"
    },
    {
      id: "visionguard-rt",
      title: "VisionGuard Real-Time Detector",
      category: "Computer Vision",
      visual: "vision",
      featured: true,
      year: "2026",
      badge: "EDGE AI",
      summary:
        "Quantized object detection and multi-object tracking pipeline running at 60+ FPS with ONNX Runtime and TensorRT acceleration.",
      description:
        "Designed an end-to-end computer vision pipeline featuring custom dataset augmentation, YOLOv8/RT-DETR training, INT8 post-training quantization, and ByteTrack identity persistence for multi-camera streams.",
      metrics: [
        { label: "Throughput", value: "64 FPS" },
        { label: "mAP@50", value: "96.1%" },
        { label: "Size", value: "14 MB" }
      ],
      stack: ["PyTorch", "OpenCV", "ONNX", "TensorRT", "Docker"],
      highlights: [
        "Reduced model footprint by 68% with INT8 quantization while preserving <0.8% mAP drop.",
        "Multi-threaded RTSP ingestion queue with zero-frame-drop ring buffer.",
        "Automated anomaly heatmap export and edge alert webhook dispatcher."
      ],
      githubUrl: "https://github.com/HammadKhan2007",
      demoUrl: "#lab"
    },
    {
      id: "chronos-forecast",
      title: "Chronos Demand & Risk Forecaster",
      category: "Data Science",
      visual: "timeseries",
      featured: true,
      year: "2025",
      badge: "ANALYTICS",
      summary:
        "Probabilistic multi-horizon time-series forecasting engine combining LightGBM, temporal convolutions, and SHAP explainability.",
      description:
        "Constructed an automated forecasting and anomaly detection workflow handling irregular seasonality, holidays, and macro covariates. Outputs calibrated P10/P50/P90 prediction intervals with interactive executive drift diagnostics.",
      metrics: [
        { label: "MAPE", value: "4.1%" },
        { label: "Horizon", value: "90 Days" },
        { label: "Features", value: "140+" }
      ],
      stack: ["Python", "LightGBM", "XGBoost", "Optuna", "SHAP", "DuckDB"],
      highlights: [
        "Rolling walk-forward validation preventing subtle look-ahead data leakage.",
        "Hyperparameter optimization via Optuna pruning bad trials 3.4x faster.",
        "Instance-level SHAP waterfall explanations for business stakeholder trust."
      ],
      githubUrl: "https://github.com/HammadKhan2007",
      demoUrl: "#lab"
    },
    {
      id: "latent-lens",
      title: "LatentLens Embedding Explorer",
      category: "Data Science",
      visual: "clusters",
      featured: false,
      year: "2025",
      badge: "VISUAL ML",
      summary:
        "High-dimensional embedding projection and clustering workbench using UMAP, HDBSCAN, and interactive drift diagnostics.",
      description:
        "Interactive analytics framework for inspecting text and image embedding spaces at 100k+ points. Detects outlier clusters, semantic drift between training and production slices, and mislabeled samples automatically.",
      metrics: [
        { label: "Vectors", value: "250K" },
        { label: "Clusters", value: "Auto" },
        { label: "Render", value: "WebGL" }
      ],
      stack: ["Scikit-learn", "UMAP", "HDBSCAN", "NumPy", "Plotly"],
      highlights: [
        "Identified noisy training labels boosting downstream classifier F1 by +3.7%.",
        "Computes PSI & Wasserstein drift scores across time-windowed production batches.",
        "One-click export of curated hard-negative samples for active learning loops."
      ],
      githubUrl: "https://github.com/HammadKhan2007",
      demoUrl: "#lab"
    },
    {
      id: "agentops-mesh",
      title: "AgentOps Multi-Agent Orchestrator",
      category: "LLMs & GenAI",
      visual: "wave",
      featured: true,
      year: "2026",
      badge: "AGENTS",
      summary:
        "Tool-using autonomous agent graph with structured JSON validation, human-in-the-loop checkpoints, and full OpenTelemetry tracing.",
      description:
        "Built a deterministic state-machine framework coordinating planner, researcher, coder, and critic agents. Uses Pydantic-enforced outputs, automatic retry backoff, and token-budget guardrails for reliable production runs.",
      metrics: [
        { label: "Task Pass", value: "91.8%" },
        { label: "Guardrails", value: "Strict" },
        { label: "Traces", value: "100%" }
      ],
      stack: ["Python", "LangGraph", "Pydantic", "FastAPI", "PostgreSQL"],
      highlights: [
        "Sandboxed code-execution tool with deterministic resource and timeout caps.",
        "Full span-level latency and cost observability dashboard per agent node.",
        "Replayable checkpoint store enabling step-by-step failure debugging."
      ],
      githubUrl: "https://github.com/HammadKhan2007",
      demoUrl: "#lab"
    },
    {
      id: "mlpulse-platform",
      title: "MLPulse Serving & Drift Monitor",
      category: "MLOps",
      visual: "matrix",
      featured: false,
      year: "2025",
      badge: "MLOPS",
      summary:
        "Containerized model registry, shadow-deployment router, and Prometheus/Grafana observability stack with auto-retraining triggers.",
      description:
        "Production MLOps template automating CI/CD model evaluation gates, A/B canary traffic splitting, feature-distribution drift alerts, and zero-downtime blue/green container rollouts.",
      metrics: [
        { label: "Uptime", value: "99.95%" },
        { label: "Cold Start", value: "1.2s" },
        { label: "Rollouts", value: "Zero-DT" }
      ],
      stack: ["Docker", "GitHub Actions", "MLflow", "FastAPI", "Prometheus"],
      highlights: [
        "Automated GitHub Actions gate comparing challenger vs champion metrics on holdout sets.",
        "Dynamic batching inference worker achieving 4.8x throughput under burst load.",
        "Webhook alerts to Slack/Discord on data drift or latency SLA breach."
      ],
      githubUrl: "https://github.com/HammadKhan2007",
      demoUrl: "#lab"
    }
  ],

  skillCategories: [
    {
      id: "ai",
      label: "AI & Deep Learning",
      skills: [
        { name: "PyTorch", level: 95, desc: "Custom modules, DDP, AMP, TorchScript" },
        { name: "Transformers", level: 92, desc: "Attention, LoRA/QLoRA, fine-tuning" },
        { name: "Computer Vision", level: 88, desc: "YOLO, OpenCV, segmentation, tracking" },
        { name: "TensorFlow / Keras", level: 84, desc: "Seq models, TFLite, deployment" },
        { name: "CUDA & Quantization", level: 80, desc: "FP16/INT8, ONNX, TensorRT" },
        { name: "Neural Math", level: 91, desc: "Linear algebra, calculus, optimization" }
      ]
    },
    {
      id: "ds",
      label: "Data Science & Analytics",
      skills: [
        { name: "Python", level: 97, desc: "Vectorized compute, async APIs, OOP" },
        { name: "Pandas & Polars", level: 94, desc: "Large-scale transforms & feature stores" },
        { name: "Scikit-Learn", level: 93, desc: "Pipelines, ensembles, model calibration" },
        { name: "XGBoost / LightGBM", level: 92, desc: "Tabular SOTA, tuning with Optuna" },
        { name: "SQL & DuckDB", level: 90, desc: "Window functions, CTEs, OLAP analytics" },
        { name: "Statistics & SHAP", level: 89, desc: "A/B testing, Bayesian inference, XAI" }
      ]
    },
    {
      id: "llm",
      label: "LLMs & GenAI",
      skills: [
        { name: "RAG Architecture", level: 95, desc: "Hybrid search, reranking, grounding" },
        { name: "LangGraph & Agents", level: 90, desc: "Multi-agent workflows, tool calling" },
        { name: "Vector Databases", level: 89, desc: "Qdrant, FAISS, Chroma, pgvector" },
        { name: "Prompt & Eval Eng", level: 93, desc: "Ragas, structured JSON, benchmarks" },
        { name: "Hugging Face", level: 92, desc: "Datasets, PEFT, Accelerate, Hub" },
        { name: "Voice & Multimodal", level: 82, desc: "Whisper, VLMs, embeddings fusion" }
      ]
    },
    {
      id: "mlops",
      label: "Engineering & MLOps",
      skills: [
        { name: "FastAPI", level: 93, desc: "Async inference APIs, SSE streaming" },
        { name: "Docker", level: 88, desc: "Multi-stage GPU builds, Compose" },
        { name: "MLflow & W&B", level: 86, desc: "Experiment tracking, model registry" },
        { name: "Git & GitHub Actions", level: 92, desc: "CI/CD pipelines, automated evals" },
        { name: "Linux & Bash", level: 87, desc: "Servers, cron, profiling, SSH" },
        { name: "Redis & PostgreSQL", level: 85, desc: "Semantic caching, state persistence" }
      ]
    }
  ],

  timeline: [
    {
      period: "2026 — PRESENT",
      role: "Independent AI Engineer & LLM Architect",
      org: "Research & Applied Systems",
      desc: "Building autonomous multi-agent platforms, high-precision RAG engines, and real-time edge computer vision solutions with strict evaluation and observability.",
      tags: ["LLMs", "PyTorch", "MLOps"]
    },
    {
      period: "2025 — 2026",
      role: "Data Scientist & ML Systems Builder",
      org: "End-to-End Analytics & Forecasting",
      desc: "Engineered probabilistic forecasting pipelines, automated feature stores, and explainable ML models driving measurable accuracy gains on noisy real-world datasets.",
      tags: ["XGBoost", "SHAP", "DuckDB"]
    },
    {
      period: "2024 — 2025",
      role: "Deep Learning & Computer Vision Developer",
      org: "Open-Source & Prototyping",
      desc: "Trained custom neural architectures, implemented attention mechanisms from scratch in PyTorch, and deployed quantized ONNX inference services.",
      tags: ["OpenCV", "ONNX", "FastAPI"]
    },
    {
      period: "2023 — 2024",
      role: "Python, Statistics & ML Foundations",
      org: "Core Engineering Track",
      desc: "Mastered probability, linear algebra, multivariate calculus, SQL, algorithmic problem solving, and classic machine learning theory.",
      tags: ["Python", "SQL", "Math"]
    }
  ],

  marqueeTop: [
    "PYTORCH", "TRANSFORMERS", "DATA SCIENCE", "LLM AGENTS", "HYBRID RAG",
    "FASTAPI", "COMPUTER VISION", "XGBOOST", "ONNX RUNTIME", "MLOPS"
  ],
  marqueeBottom: [
    "CUDA", "LANGGRAPH", "SCIKIT-LEARN", "POLARS", "QDRANT",
    "SHAP XAI", "TENSORRT", "OPTUNA", "DOCKER", "DEEP LEARNING"
  ]
};
