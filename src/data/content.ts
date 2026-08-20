export const site = {
  name: "Syed Zain-ul-Wahaj",
  role: "AI Engineer",
  url: "https://zainulwahaj.com",
  description:
    "AI Engineer building production LLM systems, agentic pipelines, and the AWS infrastructure underneath them.",
  email: "zainulwhaj4@gmail.com",
  github: "https://github.com/zainulwahaj",
  linkedin: "https://linkedin.com/in/zain-ul-wahaj",
  location: "Islamabad, PK",
};

export const about = {
  statement:
    "I like owning a project end to end — building the agent or model itself, then the AWS infrastructure that runs it, and shipping it to real users.",
  facts: [
    { k: "Education", v: "BS Artificial Intelligence, COMSATS University" },
    { k: "Currently", v: "Jr. AI Engineer @ GenMediTech" },
    { k: "Status", v: "Open to opportunities", accent: true },
  ],
};

export const experience = {
  company: "GenMediTech",
  role: "AI Intern → Jr. AI Engineer",
  period: "Jul 2025 — Present · Healthcare SaaS",
  intro:
    "The AI side of a healthcare SaaS — agents, EHR integrations, and the AWS that holds it together:",
  bullets: [
    "AWS CDK across Lambda, API Gateway, RDS, S3, CloudFront, Cognito — least-privilege IAM, VPC isolation",
    "CI/CD with CodeBuild + CodePipeline — no more hand deploys",
    "Two-way EHR integrations: eClinicalWorks, CareCloud, Cerner",
    "Shipped SmartNotes AI — live transcription, LLM-written SOAP notes, near-autonomous billing (LangGraph + OpenAI Agents)",
    "Shipped MedCodifier — agentic ICD/CPT extraction with conflict detection and reimbursement estimates",
  ],
  links: [
    { label: "SmartNotes AI ↗", href: "https://smartnotesai.com" },
    { label: "MedCodifier ↗", href: "https://medcodifier.com" },
  ],
};

export type Project = {
  name: string;
  tag: string;
  desc: string;
  stack: string;
  links?: { label: string; href: string }[];
  metric?: number;
  suffix?: string;
};

export const projects: Project[] = [
  {
    name: "SECUREVAULT",
    tag: "ZERO-KNOWLEDGE VAULT",
    desc: "All encryption in the browser — the server can't read a thing. XChaCha20-Poly1305 · X25519 ECDH · 100K PBKDF2 · one-command CDK deploy.",
    stack: "Next.js 14 · FastAPI · libsodium · AWS CDK · PostgreSQL",
    links: [{ label: "github ↗", href: "https://github.com/zainulwahaj" }],
  },
  {
    name: "RECIPEHUB",
    tag: "AI RECIPES · WEB + MOBILE",
    desc: "What's in your fridge → a real recipe. GPT-4o-mini with dietary filters; one serverless backend ships web and mobile via Docker + Mangum on Lambda.",
    stack: "FastAPI · React 19 · GPT-4o-mini · AWS Lambda · Flutter",
    links: [
      { label: "backend ↗", href: "https://github.com/zainulwahaj/recipehub-be" },
      { label: "frontend ↗", href: "https://github.com/zainulwahaj/recipehub-fe" },
    ],
  },
  {
    name: "IDEATION DETECTION",
    tag: "CLASSIFIER",
    metric: 96.9,
    suffix: "% ACC · 99.5% ROC-AUC",
    desc: "DistilBERT fine-tuned on 232K Reddit posts to flag at-risk language; benchmarked against LR/SVM baselines with error analysis on sarcasm and metaphor.",
    stack: "DistilBERT · PyTorch · Scikit-Learn · Hugging Face · Next.js",
  },
  {
    name: "PHONEWATCH",
    tag: "REAL-TIME CV",
    metric: 83.8,
    suffix: "% PRECISION · REAL-TIME",
    desc: "YOLOv8n spotting phones in real time behind a live OpenCV pipeline — class imbalance handled with mosaic/MixUp augmentation.",
    stack: "YOLOv8n · PyTorch · OpenCV · FastAPI",
  },
  {
    name: "TASKMGR",
    tag: "WIN + MACOS · ONE CODEBASE",
    desc: "Native task manager clone in C# — P/Invoke on Windows, shell parsing on macOS. Self-contained single-file executables, no runtime.",
    stack: ".NET 8 · Avalonia UI · C# · MVVM",
  },
];

export const lab = [
  {
    id: "EXP-01",
    name: "termview",
    href: "https://github.com/zainulwahaj/termview",
    desc: "images, GIFs and video in your terminal — audio, keyboard controls, auto-detects kitty/iTerm2/sixel",
    tag: "Python",
  },
  {
    id: "EXP-02",
    name: "termview-web",
    href: "https://github.com/zainulwahaj/termview-web",
    desc: "browser port — drop an image, get ASCII/block/pixel art out, four export formats, all client-side",
    tag: "React · Canvas",
  },
  {
    id: "EXP-03",
    name: "voice-emr-agent",
    desc: "real-time conversational voice agent built on ElevenLabs with two-way EMR integration — speak the intent, it acts on the record",
    tag: "ElevenLabs · EMR",
  },
];

export const certs = [
  {
    name: "AWS Cloud Solutions Architect — Professional Certificate",
    issuer: "Amazon Web Services · Coursera",
    seal: "AWS",
  },
  {
    name: "Generative AI with Large Language Models",
    issuer: "DeepLearning.AI · Coursera",
    seal: "GenAI",
  },
];
