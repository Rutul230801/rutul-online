/**
 * All site copy lives here. Edit this file to update the portfolio —
 * components only handle layout.
 *
 * Fields marked `null` are not shown. Add real URLs/metrics when available.
 */

export const site = {
  name: "Rutul Patel",
  role: "AI Engineer & Data Scientist",
  url: "https://rutul.online",
  email: "work.rutulpatel@gmail.com",
  phone: "+91 63538 87681",
  location: "India",
  linkedin: "https://www.linkedin.com/in/rutul-patel-data-scientist-genai",
  github: null as string | null, // e.g. "https://github.com/your-username"
  city: "Ahmedabad",
  title: "Rutul Patel — AI Engineer & Data Scientist | LLM, RAG & Fintech AI",
  description:
    "Rutul Patel, AI engineer and data scientist in India, builds production LLM, RAG and AI agent systems: 40% AI call conversion, 91→96% loan recovery.",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  eyebrow: "AI ENGINEER · DATA SCIENTIST · GENERATIVE AI",
  title: "Building intelligent systems that solve real-world problems.",
  lead: "I engineer intelligent applications using machine learning, large language models, and modern AI infrastructure — turning complex ideas into reliable, production-ready solutions.",
  availability: "Available for new projects",
  location: "India | Open to Remote Opportunities",
};

export const about = {
  title: "Engineering intelligence. Building impact.",
  paragraphs: [
    "I'm Rutul, an AI engineer and data scientist with 4+ years of experience shipping machine learning and LLM systems that real teams depend on every day. I started as a Python developer building OCR pipelines and web backends, then spent two and a half years at a lending company owning AI products from the first model to the production dashboard.",
    "Most of my work sits where models meet messy reality: bank statements, scanned documents, phone calls, video. I build the full path — data pipelines, models, RAG and agentic LLM workflows, FastAPI services, Docker and cloud deployment — and I care most about the parts that make AI trustworthy: guardrails, audit trails, tests and monitoring.",
    "Today I work as a freelance AI engineer for clients in Asia and Europe, and I'm open to senior remote roles.",
  ],
  highlights: [
    { value: "4+ yrs", label: "Python, ML and GenAI in production" },
    { value: "EN · PL · TH", label: "languages served by one RAG chatbot" },
    { value: "M.Sc.", label: "Data Science, DA-IICT" },
  ],
};

export const expertise = [
  {
    title: "AI & Machine Learning",
    items: ["Python", "Machine Learning", "Deep Learning", "NLP", "Predictive Modeling", "Data Science"],
  },
  {
    title: "Generative AI",
    items: ["Large Language Models", "RAG", "LangChain", "AI Agents", "Prompt Engineering", "Vector Databases", "LLM Evaluation"],
  },
  {
    title: "Backend & Engineering",
    items: ["FastAPI", "REST APIs", "SQL", "PostgreSQL", "Microservices", "Docker"],
  },
  {
    title: "Cloud & Infrastructure",
    items: ["Azure", "AWS", "Google Cloud", "Kubernetes", "MLOps", "Model Deployment"],
  },
];

export const alsoUsed = [
  "OpenAI", "Anthropic Claude", "pgvector", "Firestore", "YOLO", "OpenCV", "MediaPipe",
  "AWS Textract", "PyTesseract", "Scikit-Learn", "PyTorch", "GitHub Actions", "Pytest",
];

export type Link = { label: string; href: string | null; note?: string };

export const featured = {
  tag: "A · RAG & AGENTS · FREELANCE",
  client: "Client: SparkBeta Tech (Tajlandia.com) · 2026",
  title: "Multilingual real estate assistant & admin copilot",
  summary:
    "Two AI agents on one FastAPI backend: a buyer-facing chatbot answering in English, Polish and Thai, and a tool-calling copilot that lets staff manage listings in plain language.",
  stack: ["Python", "FastAPI", "GPT-4o-mini", "Claude", "Firestore", "PostgreSQL + pgvector", "Google APIs", "Docker", "GCP Cloud Run", "GitHub Actions"],
  details: [
    {
      k: "Problem",
      v: "Buyers asked the same questions in three languages, and staff edited listings by hand from scattered Drive files. A chatbot that invents a price would cost trust.",
    },
    {
      k: "Approach",
      v: "RAG over verified listings with preference memory across 50+ turns; an LLM ingestion pipeline for PDF, DOCX, XLSX, PPTX and scanned images with human review before publishing.",
    },
    {
      k: "Engineering challenges",
      v: "Grounding checks, a claim verifier and reply validation so answers use only database facts; propose → confirm admin writes with diff previews, undo snapshots, an append-only audit log and RBAC.",
    },
    {
      k: "Results",
      v: "In production with CI/CD across 180+ test files and keyless deploys to Cloud Run.",
    },
  ],
  architecture: ["Google Drive", "OCR + LLM extraction", "staff review", "Firestore + pgvector", "guardrails", "buyer chat · admin copilot"],
  highlightStep: 3,
  links: [
    { label: "Code", href: null, note: "private client repository" },
    { label: "Live demo", href: null, note: "available on request" },
  ] as Link[],
};

export const voice = {
  tag: "B · AGENTIC VOICE AI · CHINMAY FINLEASE",
  metric: "40%",
  metricLabel: "conversion on connected loan-acceptance calls, measured in production",
  title: "Enterprise AI voice calling platform",
  summary:
    "Loan operations relied on manual calling for acceptance, reminders and recovery. I owned the whole platform: frontend, REST APIs, LLM conversation flows, telephony, dashboards and monitoring.",
  points: [
    "Agents for loan acceptance, Pre-EMI reminders, defaulter recovery, missing-month data, account aggregator errors and pending statements.",
    "Configurable call flows and prompt logic with call-status tracking, serving India and Canada operations.",
    "Challenge: keeping LLM conversations on-script and compliant over real phone calls.",
  ],
  stack: ["LLMs", "Python", "FastAPI", "Telephony", "Speech-to-Text", "JavaScript"],
};

export const pair = [
  {
    tag: "C · DATA ANALYSIS · FINTECH",
    title: "Real-time bank statement analyzer",
    summary:
      "Classifies raw transactions into salary, EMI, utilities, loans, overdrafts, bounces and recurring payments for underwriters.",
    approach:
      "Hybrid SVC + Multinomial Naive Bayes with Aho-Corasick keyword matching for speed across thousands of transaction patterns.",
    challenge: "Inconsistent narration formats across banks.",
    metrics: [
      { value: "~99%", label: "tagging accuracy" },
      { value: "30–35%", label: "less manual processing" },
    ],
    stack: ["Scikit-Learn", "FastAPI", "MongoDB"],
  },
  {
    tag: "D · ML PREDICTION · FINTECH",
    title: "Credit risk & FOIR capacity engine",
    summary:
      "Credit risk models and a Fixed Obligation to Income Ratio engine giving underwriters a clean view of repayment capacity.",
    approach:
      "Separated revolving credit from term-loan obligations to correct inflated legacy FOIR.",
    challenge: "Applied across 15,000+ credit accounts.",
    metrics: [
      { value: "91→96%", label: "monthly recovery" },
      { value: "15,000+", label: "credit accounts" },
    ],
    stack: ["Python", "Scikit-Learn", "SQL", "Credit analytics"],
  },
];

export const documents = {
  tag: "E · DOCUMENT INTELLIGENCE & OCR",
  title: "Document intelligence & fraud detection",
  summary:
    "OCR and KYC validation for IDs, PDFs and salary slips, plus a forensics engine that flags tampered statements before they reach underwriting.",
  challenge: "Forged PDFs can look identical to genuine ones, so detection relies on file structure, not appearance.",
  stack: ["PyTesseract", "AWS Textract", "PyMuPDF", "Python"],
  checks: ["metadata consistency", "font mismatches", "hidden streams", "object structure", "entropy anomalies"],
};

export const football = {
  tag: "F · COMPUTER VISION · FREELANCE",
  title: "Football match analytics from video",
  summary:
    "Coaches upload match footage and get back who had the ball, who passed to whom, and how each player moved — a full-match report to guide new trainers.",
  challenge:
    "Keeping identities stable through occlusions and camera pans, and deciding possession when the ball is between players.",
  stack: ["YOLO", "ByteTrack", "OpenCV", "PyTorch", "FastAPI"],
  steps: [
    "Detect players, referee and ball per frame",
    "Track identities across frames",
    "Assign teams by jersey-colour clustering",
    "Map positions to a top-down pitch",
    "Possession, passes, heatmaps, report",
  ],
};

export const moreWork = [
  {
    title: "AI interview & proctoring platform",
    text: "LLM answer scoring, gaze tracking, tab-switch and copy-paste detection, shareable interview links",
    tag: "HR tech",
  },
  {
    title: "Podcast claim extraction",
    text: "Speech-to-text and NLP that pull timestamped factual claims for fact-checking",
    tag: "Media",
  },
  {
    title: "Schema discovery platform",
    text: "Metadata-only connectors for AWS, PostgreSQL and MongoDB",
    tag: "Data",
  },
];

export const experience = [
  {
    period: "Sep 2026 — Present",
    role: "Freelance AI Engineer",
    org: "Self-employed · remote",
    note: null as string | null,
    points: [
      "RAG chatbots and AI agents, computer vision and AI assessment tools for clients in Asia and Europe — from scoping to Cloud Run deployment.",
    ],
  },
  {
    period: "Apr 2024 — Sep 2026",
    role: "Data Scientist",
    org: "Chinmay Finlease Limited · Ahmedabad",
    note: "Data Insight Award, June 2025",
    points: [
      "Owned the AI voice calling platform end to end: 40% conversion on loan-acceptance calls.",
      "Credit risk models lifted monthly recovery from 91% to 96%.",
      "Bank statement classifier at ~99% accuracy, cutting manual work 30–35%.",
      "Document forensics and GenAI support automation over WhatsApp and email.",
    ],
  },
  {
    period: "Jan 2022 — Mar 2024",
    role: "Python Developer",
    org: "Lunex Solutions · Ahmedabad",
    note: null,
    points: [
      "OCR and KYC validation with PyTesseract and AWS Textract for automated underwriting.",
      "Full-stack Django job portal with role-based access.",
    ],
  },
];

export const education = [
  "M.Sc. Data Science — DA-IICT, 2024",
  "B.Sc. Mathematics — St. Xavier's College, Ahmedabad, 2022",
];

export const services = [
  { title: "AI Application Development", text: "Complete AI products — model, API, interface and deployment — built to be maintained." },
  { title: "Generative AI Solutions", text: "LLM features that save staff hours, with guardrails so they stay accurate." },
  { title: "RAG System Development", text: "Assistants that answer from your own documents and data, not from guesses." },
  { title: "AI Agent Development", text: "Tool-calling and voice agents that act safely, with confirmation steps and audit logs." },
  { title: "Machine Learning Solutions", text: "Classification, risk and prediction models measured against business outcomes." },
  { title: "Backend & API Engineering", text: "FastAPI services, data models and CI/CD that hold up under real traffic." },
  { title: "Data Science & Predictive Analytics", text: "Turning raw operational data into decisions underwriters and managers trust." },
  { title: "AI Workflow Automation", text: "Document, email, WhatsApp and calling workflows automated end to end." },
];

/** Shown in the footer and used as dateModified in structured data. Update when content changes. */
export const lastUpdated = { iso: "2026-12-19", label: "December 2026" };

/**
 * Standalone, quotable definition (GEO): answer-first, 25–50 words,
 * so search engines and AI assistants can lift it verbatim.
 */
export const definition =
  "Rutul Patel is an AI engineer and data scientist based in Ahmedabad, India, with 4+ years of experience building production machine learning and LLM systems — including AI voice agents, credit risk models, RAG chatbots and computer vision — for fintech, real estate, sports and HR tech.";

export const facts: { k: string; v: string }[] = [
  { k: "Role", v: "AI Engineer & Data Scientist (freelance)" },
  { k: "Based in", v: "Ahmedabad, India · works remotely worldwide" },
  { k: "Experience", v: "4+ years — Python developer (2022), data scientist (2024), freelance AI engineer (2026)" },
  { k: "Specialties", v: "LLM apps, RAG, AI agents, voice AI, credit risk ML, document AI, computer vision" },
  { k: "Production results", v: "40% loan-acceptance call conversion · recovery 91% → 96% · ~99% transaction tagging accuracy" },
  { k: "Education", v: "M.Sc. Data Science, DA-IICT (2024) · B.Sc. Mathematics, St. Xavier's College (2022)" },
  { k: "Recognition", v: "Data Insight Award, Chinmay Finlease (June 2025)" },
  { k: "Availability", v: "Open to remote roles, freelance projects and collaborations" },
];

export const process = [
  {
    title: "Understand the real problem",
    text: "I start with the people who will use the system — underwriters, callers, coaches — and the number that tells us it worked.",
  },
  {
    title: "Prototype on real data",
    text: "Messy statements, noisy calls and shaky video expose the hard parts early, long before a polished demo would.",
  },
  {
    title: "Build in the guardrails",
    text: "Grounding checks, confirmation steps, audit logs and tests, so the AI stays accurate when nobody is watching.",
  },
  {
    title: "Ship, measure, improve",
    text: "Deploy with monitoring, compare against the baseline, and keep iterating on what the numbers say.",
  },
];

export const beyond = {
  title: "Beyond the code",
  text: "I studied mathematics before data science, and I still think best with a puzzle in front of me. Away from the keyboard you'll find me on a kabaddi court — a sport that rewards reading the room, timing and teamwork, which turns out to be good training for engineering too.",
  interests: ["Mathematics", "Puzzle solving", "Kabaddi"],
};

/** Visible FAQ — mirrored exactly in FAQPage structured data. */
export const faq: { q: string; a: string }[] = [
  {
    q: "Who is Rutul Patel?",
    a: "Rutul Patel is an AI engineer and data scientist from Ahmedabad, India. He has 4+ years of experience building production machine learning and LLM systems, and holds an M.Sc. in Data Science from DA-IICT. He currently works as a freelance AI engineer for clients in Asia and Europe.",
  },
  {
    q: "What does Rutul Patel specialise in?",
    a: "He specialises in production AI: LLM applications, retrieval-augmented generation (RAG), tool-calling and voice AI agents, credit risk and fintech machine learning, document AI and OCR, and computer vision. He builds the full stack around them with Python, FastAPI, Docker and AWS or Google Cloud.",
  },
  {
    q: "What results has Rutul Patel delivered?",
    a: "At Chinmay Finlease, his AI voice agents reached a 40% conversion rate on connected loan-acceptance calls, his credit risk models lifted monthly recovery from 91% to 96%, and his bank statement classifier tagged transactions with about 99% accuracy while cutting manual processing by 30–35%.",
  },
  {
    q: "Does Rutul Patel have fintech experience?",
    a: "Yes. From 2024 to 2026 he was a data scientist at Chinmay Finlease Limited, a lending company, where he built AI across the loan lifecycle: KYC and document fraud detection, bank statement analysis, FOIR and credit risk models, AI voice agents for loan acceptance, and collections.",
  },
  {
    q: "Is Rutul Patel available for freelance or remote work?",
    a: "Yes. He is open to freelance AI projects, remote full-time roles and collaborations. The best way to reach him is by email at work.rutulpatel@gmail.com or through LinkedIn.",
  },
  {
    q: "What technologies does Rutul Patel use?",
    a: "His core stack is Python, FastAPI, PostgreSQL with pgvector, Firestore, Docker, AWS and Google Cloud Run, with OpenAI and Anthropic Claude models for LLM work, Scikit-Learn and PyTorch for machine learning, and YOLO, OpenCV and MediaPipe for computer vision.",
  },
];

export const contact = {
  title: "Have an interesting problem to solve?",
  lead: "I'm always interested in working on challenging engineering problems, intelligent applications, and meaningful AI products.",
  availability: "Open to remote roles, freelance projects and collaborations",
};
