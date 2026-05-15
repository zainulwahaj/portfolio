export const site = {
  name: "Syed Zain-ul-Wahaj",
  shortName: "Zain",
  role: "AI Engineer",
  location: "Islamabad, Pakistan",
  email: "zainulwhaj4@gmail.com",
  github: "https://github.com/zainulwahaj",
  linkedin: "https://linkedin.com/in/zain-ul-wahaj",
  cv: "/Zain_ul_Wahaj_Resume.pdf",
  url: "https://zain.dev",
  tagline:
    "I build AI products people actually use — from the agents at the front to the cloud running underneath.",
  description:
    "AI engineer working on production LLM systems, agentic pipelines, and the AWS that holds them together.",
};

export type Project = {
  slug: string;
  title: string;
  kicker: string;
  blurb: string;
  long: string;
  stack: string[];
  metrics?: { label: string; value: string }[];
  links?: { label: string; href: string }[];
  demo: string;
  accent: "violet" | "cyan" | "rose" | "amber" | "emerald";
};

export const experience = {
  company: "GenMediTech",
  role: "AI Intern → Jr. AI Engineer",
  period: "Jul 2025 – Present",
  location: "Hybrid",
  summary:
    "I work on the AI side of a healthcare SaaS — building agents, wiring up EHR integrations, and owning the AWS that holds it all together.",
  highlights: [
    "Built out the AWS CDK setup across several stacks — Lambda, API Gateway, RDS, S3, CloudFront, Cognito, ECR, Secrets Manager — with least-privilege IAM and proper VPC isolation.",
    "Wired up CI/CD with CodeBuild and CodePipeline so nobody has to deploy our Python services by hand anymore.",
    "Wrote two-way integrations against eClinicalWorks, CareCloud and Cerner so notes and codes flow both ways without manual cleanup.",
  ],
  products: [
    {
      slug: "smartnotes",
      title: "SmartNotes AI",
      kicker: "Medical scribing SaaS",
      blurb:
        "Live transcription, SOAP notes written by an LLM, televisit video, and billing that mostly runs itself — coordinated by a LangGraph + OpenAI Agents pipeline.",
      stack: ["LangGraph", "OpenAI Agents SDK", "Whisper", "FastAPI", "AWS Lambda"],
      demo: "smartnotes",
      links: [{ label: "Visit", href: "https://smartnotesai.com" }],
    },
    {
      slug: "medcodifier",
      title: "MedCodifier",
      kicker: "Agentic medical coding",
      blurb:
        "Agentic pipelines that pull ICD/CPT codes from clinical notes, catch conflicts before they ship, and estimate what payers will actually reimburse — backed by vector search and direct payer APIs.",
      stack: ["LangChain", "LangGraph", "Pinecone", "Next.js", "AWS CDK"],
      demo: "medcodifier",
      links: [{ label: "Visit", href: "https://medcodifier.com" }],
    },
  ],
};

export const projects: Project[] = [
  {
    slug: "securevault",
    title: "SecureVault",
    kicker: "Zero-Knowledge File Vault",
    blurb:
      "A file vault the server can't read. All encryption happens in your browser — plaintext and keys never leave the device.",
    long:
      "XChaCha20-Poly1305 on the file content, X25519 ECDH for key exchange, PBKDF2-SHA256 (100K iterations) for key derivation. Sharing is done with envelope encryption — the FileKey is re-encrypted with the recipient's X25519 public key. TOTP MFA secrets are encrypted client-side. The whole thing deploys to AWS with a one-command CDK script.",
    stack: ["Next.js 14", "FastAPI", "libsodium", "AWS CDK", "PostgreSQL", "Docker"],
    metrics: [
      { label: "Encryption", value: "XChaCha20-Poly1305" },
      { label: "KDF iterations", value: "100K PBKDF2" },
      { label: "Server knowledge", value: "Zero" },
    ],
    links: [{ label: "GitHub", href: "https://github.com/zainulwahaj" }],
    demo: "securevault",
    accent: "violet",
  },
  {
    slug: "recipehub",
    title: "RecipeHub",
    kicker: "AI Recipe Platform — Web + Mobile",
    blurb:
      "Type in what's in your fridge, get a real recipe back. GPT-4o-mini handles the generation with dietary filters; the whole thing ships on web and mobile from one backend.",
    long:
      "Structured JSON recipes with per-user token tracking, JWT auth + RBAC (Regular/Chef), 5-star ratings, and version-controlled Alembic migrations. The backend runs serverless on AWS Lambda via Docker + Mangum.",
    stack: ["FastAPI", "React 19", "GPT-4o-mini", "PostgreSQL", "AWS Lambda", "Flutter"],
    metrics: [
      { label: "Surfaces", value: "Web + Mobile" },
      { label: "Deploy", value: "Lambda (Docker)" },
      { label: "Auth", value: "JWT + RBAC" },
    ],
    links: [
      { label: "Backend", href: "https://github.com/zainulwahaj/recipehub-be" },
      { label: "Frontend", href: "https://github.com/zainulwahaj/recipehub-fe" },
    ],
    demo: "recipehub",
    accent: "rose",
  },
  {
    slug: "suicide-ideation",
    title: "Suicide Ideation Detection",
    kicker: "Mental Health NLP",
    blurb:
      "Fine-tuned DistilBERT on 232K Reddit posts to flag at-risk language — 96.9% accuracy, 99.5% ROC-AUC. Beats classical baselines by ~2.5% on the harder, more contextual cases.",
    long:
      "Side-by-side benchmark of DistilBERT, Logistic Regression, and SVM with TF-IDF features, GridSearchCV tuning, and a proper error analysis on sarcasm and metaphor. Inference is served live through a small Next.js frontend.",
    stack: ["DistilBERT", "PyTorch", "Scikit-Learn", "Hugging Face", "Next.js"],
    metrics: [
      { label: "Accuracy", value: "96.9%" },
      { label: "ROC-AUC", value: "99.5%" },
      { label: "Dataset", value: "232K posts" },
    ],
    demo: "suicide",
    accent: "cyan",
  },
  {
    slug: "phonewatch",
    title: "PhoneWatch",
    kicker: "Real-Time Phone Usage Detection",
    blurb:
      "YOLOv8n trained on a hand-labelled 810-image set to spot phones in real time — 83.8% precision, 72.4% mAP@50, behind a live OpenCV pipeline.",
    long:
      "Dealt with a ~2.7:1 class imbalance using targeted augmentation (mosaic, MixUp, copy-paste). AdamW with a cosine annealing LR schedule over 50 epochs. A small 7.css dashboard handles monitoring and live detection.",
    stack: ["YOLOv8n", "PyTorch", "OpenCV", "Python", "FastAPI"],
    metrics: [
      { label: "Precision", value: "83.8%" },
      { label: "mAP@50", value: "72.4%" },
      { label: "Dataset", value: "810 images" },
    ],
    demo: "phonewatch",
    accent: "emerald",
  },
  {
    slug: "taskmgr",
    title: "TaskMGR",
    kicker: "Cross-Platform System Monitor",
    blurb:
      "A native Task Manager clone for Windows and macOS — both from one C# codebase. P/Invoke on Windows, shell parsing on macOS, hidden behind a single interface.",
    long:
      "Strategy + Factory pattern keeps the OS-specific bits behind IPlatformService. Real-time CPU%, memory, PID and status with a 2s auto-refresh. Ships as self-contained single-file executables for Windows x64/ARM64 and macOS Intel/Apple Silicon — no runtime required.",
    stack: [".NET 8", "Avalonia UI", "C#", "MVVM", "P/Invoke"],
    metrics: [
      { label: "Platforms", value: "Win + macOS" },
      { label: "Refresh", value: "2s real-time" },
      { label: "Runtime", value: "Self-contained" },
    ],
    demo: "taskmgr",
    accent: "amber",
  },
];

export const lab = [
  {
    slug: "termview",
    title: "termview",
    blurb:
      "Watch images, GIFs and videos straight from your terminal — with audio and keyboard controls. Auto-detects kitty, iTerm2, sixel and plain-block renderers.",
    stack: ["Python", "Pillow", "ffmpeg"],
    href: "https://github.com/zainulwahaj/termview",
    demo: "termview",
  },
  {
    slug: "termview-web",
    title: "termview-web",
    blurb:
      "Browser port of termview. Drop an image in, get ASCII, block or pixel art out. Four export formats. Everything runs client-side.",
    stack: ["Vite", "React", "TypeScript", "Canvas API"],
    href: "https://github.com/zainulwahaj/termview-web",
    demo: null,
  },
  {
    slug: "voice-agent",
    title: "voice-agent",
    blurb:
      "A voice-driven scheduling agent wired through Google Calendar MCP. You speak the intent, it makes the tool calls, you get a confirmed booking.",
    stack: ["MCP", "OpenAI", "Whisper", "TTS"],
    href: null,
    demo: null,
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C#", "C++", "Java", "Dart", "Bash"],
  },
  {
    group: "AI / ML",
    items: [
      "LangChain",
      "LangGraph",
      "OpenAI Agents SDK",
      "DistilBERT",
      "YOLOv8",
      "Hugging Face",
      "PyTorch",
      "Scikit-Learn",
      "Pinecone",
      "OpenCV",
    ],
  },
  {
    group: "Web & Mobile",
    items: [
      "Next.js",
      "React",
      "FastAPI",
      "Node.js",
      "Flutter",
      "Firebase",
      "Tailwind",
      "Framer Motion",
      "ShadCN",
    ],
  },
  {
    group: "Cloud & Infra",
    items: [
      "AWS CDK",
      "Lambda",
      "API Gateway",
      "RDS",
      "S3",
      "CloudFront",
      "Cognito",
      "CodePipeline",
      "Terraform",
      "Vercel",
    ],
  },
  {
    group: "DevOps",
    items: [
      "Docker",
      "Kubernetes",
      "GitHub Actions",
      "Jenkins",
      "CI/CD",
      "Prometheus",
      "Grafana",
      "Sentry",
      "Linux",
    ],
  },
  {
    group: "Databases",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "DynamoDB",
      "Firestore",
      "Supabase",
      "Pinecone",
    ],
  },
];

export const education = {
  school: "COMSATS University, Islamabad",
  degree: "BS in Artificial Intelligence",
  period: "Sept 2023 – Present",
};
