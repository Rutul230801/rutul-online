/**
 * All site copy lives here. Components only handle layout.
 *
 * Source of truth: Rutul's résumé (resume_ats.tex / resume_freelancer.tex).
 * Nothing here is invented. Where a fact is not documented yet the value is
 * `null`, and the UI either hides it or shows a clearly-marked placeholder.
 */

export const site = {
  name: "Rutul Patel",
  role: "AI Engineer & Data Scientist",
  url: "https://rutul.online",
  email: "work.rutulpatel@gmail.com",
  phone: "+91 63538 87681",
  location: "India",
  city: "Ahmedabad",
  linkedin: "https://www.linkedin.com/in/rutul-patel-data-scientist-genai",
  /** Add your GitHub profile URL to show it in the hero, contact and footer. */
  github: null as string | null,
  /** Add a Calendly / Cal.com link to show a "Book a call" option. */
  booking: null as string | null,
  /** Put a real photo at public/portrait.jpg and set this to "/portrait.jpg". */
  portrait: null as string | null,
  resume: "/Rutul-Patel-Resume.pdf",
  title: "Rutul Patel — AI Engineer & Data Scientist | GenAI, RAG, ML",
  description:
    "Portfolio of Rutul Patel, AI engineer and data scientist building production GenAI, RAG, agentic AI and machine learning systems. Case studies and results.",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const hero = {
  status: "Available for freelance projects and remote roles",
  title: "I build production-ready AI systems that solve real business problems.",
  lead: "AI Engineer & Data Scientist specialising in Generative AI, RAG, agentic AI, machine learning and intelligent automation.",
  body: "From AI voice agents and credit risk models at a lending company to multilingual RAG assistants for international clients, I design, build and run the whole system — and measure whether it worked.",
  highlights: ["Nearly 5 years in production AI", "GenAI & LLM applications", "RAG & agentic AI", "ML engineering"],
};

/**
 * Verified results only. `context` says where the number comes from so a
 * reader never mistakes a company metric for a solo one.
 */
export const impact: { value: string; label: string; context: string }[] = [
  { value: "40%", label: "conversion on connected loan-acceptance calls", context: "AI voice platform I owned end to end" },
  { value: "91→96%", label: "monthly loan recovery after my credit risk models went live", context: "Chinmay Finlease · 15,000+ accounts analysed" },
  { value: "~99%", label: "transaction-tagging accuracy", context: "Bank statement analyzer · 30–35% less manual work" },
  { value: "3", label: "languages served by one grounded RAG assistant", context: "English · Polish · Thai · in production" },
];

export const about = {
  title: "An engineer who owns the whole path — data, model, API, deployment.",
  paragraphs: [
    "I'm Rutul, an AI engineer and data scientist. I started as a Python developer building OCR pipelines, then spent two and a half years at a lending company owning AI products from the first model to the production dashboard. Today I build RAG assistants, AI agents and computer vision systems for clients in Asia and Europe.",
    "Most of my work sits where models meet messy reality — bank statements, scanned documents, phone calls, match video. I care most about the parts that make AI trustworthy: grounding, guardrails, audit trails, tests and monitoring.",
  ],
  beyond:
    "I studied mathematics before data science, and I still think best with a puzzle in front of me. Away from the keyboard you'll find me on a kabaddi court.",
};

/**
 * Standalone, quotable definition (GEO): answer-first, 25–50 words.
 */
export const definition =
  "Rutul Patel is an AI engineer and data scientist based in Ahmedabad, India, with nearly 5 years of experience building production machine learning and LLM systems — including AI voice agents, credit risk models, RAG assistants and computer vision — for fintech, real estate, sports and HR tech.";

export const facts: { k: string; v: string }[] = [
  { k: "Role", v: "AI Engineer & Data Scientist (freelance)" },
  { k: "Based in", v: "Ahmedabad, India · works remotely" },
  { k: "Experience", v: "Since January 2022 — Python developer, data scientist, freelance AI engineer" },
  { k: "Education", v: "M.Sc. Data Science, DA-IICT (2024) · B.Sc. Mathematics, St. Xavier's College (2022)" },
  { k: "Recognition", v: "Data Insight Award, Chinmay Finlease (June 2025)" },
];

/* ------------------------------------------------------------------ */
/* Case studies                                                         */
/* ------------------------------------------------------------------ */

export type Link = { label: string; href: string | null; note?: string };
export type ArchNode = { id: string; label: string; sub?: string; detail: string };
export type ArchLayer = { name: string; nodes: ArchNode[] };

export type Project = {
  slug: string;
  title: string;
  category: string;
  domain: string;
  status: string;
  org: string;
  period: string;
  role: string;
  summary: string;
  /** Optional shorter title / description for search results (≤60 / ≤160 chars). */
  seoTitle?: string;
  seoDescription?: string;
  stack: string[];
  metric: { value: string; label: string } | null;
  problem: string;
  solution: string[];
  architecture: { layers: ArchLayer[]; focus: string };
  /** `null` = not documented yet; shown as a placeholder, never invented. */
  implementation: { k: string; v: string | null }[];
  challenges: { title: string; text: string }[];
  results: { value: string; label: string }[];
  contribution: string[];
  resources: Link[];
};

export const projects: Project[] = [
  {
    slug: "multilingual-real-estate-ai-assistant",
    title: "Multilingual real estate AI assistant & admin copilot",
    seoTitle: "Multilingual Real Estate AI Assistant (RAG)",
    seoDescription: "Case study: a RAG buyer chatbot in English, Polish and Thai plus a tool-calling admin copilot, with hallucination guardrails, on FastAPI and Cloud Run.",
    category: "RAG & AI agents",
    domain: "Real estate",
    status: "In production",
    org: "SparkBeta Tech (Tajlandia.com) — Thailand & Poland",
    period: "Oct 2026 — present",
    role: "Freelance AI engineer",
    summary:
      "Two AI agents on one FastAPI backend: a buyer chatbot in English, Polish and Thai that answers only from verified listings, and a tool-calling copilot staff use to manage listings in plain language.",
    stack: ["Python", "FastAPI", "GPT-4o-mini", "Claude", "Firestore", "PostgreSQL + pgvector", "Google APIs", "Docker", "GCP Cloud Run", "GitHub Actions"],
    metric: { value: "EN · PL · TH", label: "one grounded assistant, three languages" },
    problem:
      "Buyers asked the same questions in three languages, and staff updated listings by hand from files scattered across Google Drive. A chatbot that invents a price, an ID or an amenity would cost the agency trust immediately.",
    solution: [
      "Buyer chatbot (GPT-4o-mini) with multilingual search by location, price, bedrooms and amenities, preference memory and 50+ turn context.",
      "Admin copilot (Claude) with tool calling, so staff can create and edit listings in plain language.",
      "Bulk ingestion from Google Drive — PDF, DOCX, XLSX, PPTX and scanned images — with LLM extraction and staff review before anything is published.",
      "Google Maps, Calendar and Gmail integrations for landmark distances, viewing bookings and sending listings; lead capture with intent scoring; brochure generation in PDF, Excel and Word with Thai fonts.",
    ],
    architecture: {
      focus: "firestore",
      layers: [
        {
          name: "Ingest",
          nodes: [
            { id: "drive", label: "Google Drive", sub: "bulk source files", detail: "Agency files live in Google Drive. The pipeline pulls them in bulk instead of staff re-typing listings." },
            { id: "extract", label: "OCR + LLM extraction", sub: "PDF · DOCX · XLSX · PPTX · scans", detail: "Scanned images go through OCR; an LLM then extracts structured property data from every document type." },
            { id: "review", label: "Staff review", sub: "human in the loop", detail: "Extracted listings wait in a review step. Nothing reaches buyers until a person has checked it." },
          ],
        },
        {
          name: "Store",
          nodes: [
            { id: "firestore", label: "Firestore — listings", sub: "source of truth", detail: "Verified listings live here. The chatbot may only state facts that exist in this store." },
            { id: "pgvector", label: "PostgreSQL + pgvector", sub: "semantic retrieval", detail: "Embeddings for retrieval-augmented search across listings and descriptions." },
          ],
        },
        {
          name: "Reason",
          nodes: [
            { id: "api", label: "FastAPI backend", sub: "two agents, one service", detail: "One FastAPI service hosts both agents, the tools they call and the integrations." },
            { id: "llms", label: "GPT-4o-mini · Claude", sub: "buyer chat · admin tools", detail: "GPT-4o-mini runs the public buyer chat; Claude runs the tool-calling admin copilot." },
            { id: "guard", label: "Guardrails", sub: "grounding · claim verifier", detail: "Grounding checks, a claim verifier, reply validation and off-topic refusal stop invented prices, IDs or specs." },
          ],
        },
        {
          name: "Serve",
          nodes: [
            { id: "buyer", label: "Buyer chat", sub: "English · Polish · Thai", detail: "Multilingual search with preference memory and 50+ turn context, plus Maps distances and viewing bookings." },
            { id: "admin", label: "Admin copilot", sub: "propose → confirm → audit", detail: "Every change is proposed with a diff preview, confirmed by staff, snapshotted for undo and written to an append-only audit log." },
          ],
        },
      ],
    },
    implementation: [
      { k: "Backend", v: "A single FastAPI service hosting both agents, their tools and the Google integrations." },
      { k: "AI models", v: "GPT-4o-mini for the buyer chat, Claude for the tool-calling admin copilot, LLM extraction for documents, OCR for scans." },
      { k: "Data processing", v: "Bulk Google Drive ingestion of PDF, DOCX, XLSX, PPTX and images, routed to staff review before publishing." },
      { k: "APIs & integrations", v: "Google Maps (landmark distances), Calendar (viewings), Gmail (sending listings); lead capture with intent scoring." },
      { k: "Database", v: "Google Cloud Firestore for listings; PostgreSQL with pgvector for retrieval." },
      { k: "Deployment", v: "Docker builds, GitHub Actions CI/CD with 180+ test files, keyless deploys to GCP Cloud Run." },
      { k: "Security", v: "Role-based access control, two-step propose → confirm writes, undo snapshots and an append-only audit log." },
      { k: "Monitoring", v: null },
    ],
    challenges: [
      { title: "Stopping invented facts", text: "Grounding checks, a claim verifier, reply validation and off-topic refusal, so answers use only verified database facts." },
      { title: "Letting an AI change real data safely", text: "Admin writes are proposed, previewed as a diff, confirmed by a person, snapshotted for undo and audit-logged." },
      { title: "Messy source documents", text: "Five file types plus scans, normalised by OCR and LLM extraction, with a human review gate before publishing." },
    ],
    results: [
      { value: "Live", label: "in production for buyers and staff" },
      { value: "3", label: "languages: English, Polish, Thai" },
      { value: "50+", label: "conversation turns of context" },
      { value: "180+", label: "test files in CI/CD" },
    ],
    contribution: [
      "Built the FastAPI backend and both AI agents.",
      "Built the Drive ingestion pipeline and the staff review flow.",
      "Designed and implemented the hallucination guardrails and the propose → confirm admin flow.",
      "Integrated Google Maps, Calendar and Gmail; set up CI/CD and Cloud Run deployment.",
    ],
    resources: [
      { label: "Source code", href: null, note: "Private client repository" },
      { label: "Live demo", href: null, note: "Available on request" },
      { label: "Screenshots", href: null, note: "To be added with client approval" },
    ],
  },
  {
    slug: "enterprise-ai-voice-calling-platform",
    title: "Enterprise AI voice calling platform",
    category: "Agentic voice AI",
    domain: "Fintech · lending",
    status: "Production",
    org: "Chinmay Finlease Limited",
    period: "2024 — 2026",
    role: "Data Scientist — owned the platform end to end",
    summary:
      "LLM voice agents that call borrowers for loan acceptance, EMI reminders and recovery, serving India and Canada operations.",
    stack: ["Python", "LLMs", "REST APIs", "Telephony", "Speech-to-Text", "JavaScript"],
    metric: { value: "40%", label: "conversion on connected loan-acceptance calls" },
    problem:
      "Loan operations depended on manual calling for acceptance, reminders and recovery. That slowed disbursement and tied staff to repetitive calls.",
    solution: [
      "Voice agents for six workflows: loan acceptance, Pre-EMI reminders, defaulter recovery, missing-month data collection, account aggregator errors and pending bank statement follow-ups.",
      "Configurable call flows and prompt logic, so operations could adjust a campaign without new code.",
      "Call-status tracking, dashboards and production monitoring for the operations team.",
    ],
    architecture: {
      focus: "llm",
      layers: [
        {
          name: "Trigger",
          nodes: [
            { id: "queue", label: "Loan operations queue", sub: "6 call workflows", detail: "Acceptance, Pre-EMI reminders, recovery, missing-month data, account aggregator errors and pending statements." },
          ],
        },
        {
          name: "Call",
          nodes: [
            { id: "tel", label: "Telephony integration", sub: "outbound calls", detail: "Places the calls and streams audio between the borrower and the conversation engine." },
            { id: "stt", label: "Speech-to-text", sub: "borrower speech", detail: "Turns what the borrower says into text the conversation flow can act on." },
          ],
        },
        {
          name: "Converse",
          nodes: [
            { id: "llm", label: "LLM conversation flow", sub: "configurable prompts", detail: "Each workflow has its own configurable call flow and prompt logic, so the agent stays on its task." },
          ],
        },
        {
          name: "Operate",
          nodes: [
            { id: "api", label: "REST APIs", sub: "call-status tracking", detail: "Backend APIs record every call's status and outcome." },
            { id: "dash", label: "Dashboards & monitoring", sub: "operations view", detail: "Frontend dashboards and production monitoring for the operations team." },
          ],
        },
      ],
    },
    implementation: [
      { k: "Backend", v: "REST backend APIs for call orchestration and call-status tracking." },
      { k: "AI models", v: "LLM conversation workflows with configurable call flows and prompt logic per use case." },
      { k: "Data processing", v: "Speech-to-text for borrower responses; call outcomes recorded per workflow." },
      { k: "APIs & integrations", v: "Telephony integration for outbound calling." },
      { k: "Database", v: null },
      { k: "Deployment", v: "Designed, deployed and maintained in production for India and Canada operations." },
      { k: "Security", v: null },
      { k: "Monitoring", v: "Operations dashboards and production monitoring." },
    ],
    challenges: [
      { title: "Six different conversations", text: "Each workflow needed its own flow and prompt logic, so call flows were made configurable rather than hard-coded." },
      { title: "Real phone calls, not chat", text: "Speech-to-text, telephony and the LLM flow had to work together reliably on live calls." },
    ],
    results: [
      { value: "40%", label: "conversion on connected loan-acceptance calls" },
      { value: "2", label: "countries served: India and Canada" },
      { value: "6", label: "call workflows automated" },
    ],
    contribution: [
      "Owned the platform end to end: designed, developed, deployed and maintained it.",
      "Built the frontend interfaces, REST APIs, LLM conversation workflows and telephony integration.",
      "Built the dashboards and production monitoring.",
      "Part of the work recognised with the Data Insight Award (June 2025).",
    ],
    resources: [
      { label: "Source code", href: null, note: "Proprietary — Chinmay Finlease" },
      { label: "Demo", href: null, note: "Not public" },
    ],
  },
  {
    slug: "real-time-bank-statement-analyzer",
    title: "Real-time bank statement analyzer",
    seoDescription: "Case study: an SVC + Naive Bayes + Aho-Corasick service that tags bank transactions for underwriters with ~99% accuracy and 30–35% less manual work.",
    category: "ML classification",
    domain: "Fintech · underwriting",
    status: "Production",
    org: "Chinmay Finlease Limited",
    period: "2024 — 2026",
    role: "Data Scientist",
    summary:
      "A high-throughput service that cleans raw bank transactions and tags them — salary, EMI, utilities, loans, overdrafts, bounces, recurring payments — for underwriters.",
    stack: ["Python", "Scikit-Learn", "FastAPI", "MongoDB"],
    metric: { value: "~99%", label: "transaction-tagging accuracy" },
    problem:
      "Underwriters read bank statements line by line to find income, obligations and red flags. Narrations differ from bank to bank, so simple rules break.",
    solution: [
      "Extract, clean and normalise raw transactions from statements.",
      "Classify each transaction into salary, EMI, utilities, loans, overdrafts, bounces and recurring payments.",
      "Serve results through an API so underwriting tools get tags in real time.",
    ],
    architecture: {
      focus: "model",
      layers: [
        { name: "Input", nodes: [{ id: "stmt", label: "Bank statements", sub: "raw transactions", detail: "Statements arrive with bank-specific narration formats." }] },
        { name: "Prepare", nodes: [{ id: "clean", label: "Extract & clean", sub: "normalise narrations", detail: "Transactions are extracted and cleaned into a consistent shape before classification." }] },
        {
          name: "Classify",
          nodes: [
            { id: "aho", label: "Aho-Corasick matcher", sub: "fast keyword pass", detail: "Matches thousands of known transaction patterns in a single pass." },
            { id: "model", label: "SVC + Multinomial NB", sub: "hybrid classifier", detail: "Two models combined with the keyword pass give ~99% tagging accuracy." },
          ],
        },
        {
          name: "Serve",
          nodes: [
            { id: "api", label: "FastAPI service", sub: "real-time tags", detail: "Returns tagged transactions to underwriting tools." },
            { id: "db", label: "MongoDB", sub: "results store", detail: "Stores processed statements and tags." },
          ],
        },
      ],
    },
    implementation: [
      { k: "Backend", v: "High-throughput FastAPI service." },
      { k: "AI models", v: "Hybrid Support Vector Classifier + Multinomial Naive Bayes, with Aho-Corasick keyword matching." },
      { k: "Data processing", v: "Extraction, cleaning and normalisation of raw transaction narrations." },
      { k: "APIs & integrations", v: "API consumed by underwriting workflows." },
      { k: "Database", v: "MongoDB." },
      { k: "Deployment", v: null },
      { k: "Security", v: null },
      { k: "Monitoring", v: null },
    ],
    challenges: [
      { title: "Every bank writes narrations differently", text: "A fast keyword pass handles known patterns; the hybrid classifier handles everything else." },
      { title: "Speed at volume", text: "Aho-Corasick matching keeps parsing fast across thousands of patterns." },
    ],
    results: [
      { value: "~99%", label: "tagging accuracy" },
      { value: "30–35%", label: "less manual statement processing" },
    ],
    contribution: ["Engineered the service, the classification engine and the keyword-matching layer."],
    resources: [{ label: "Source code", href: null, note: "Proprietary — Chinmay Finlease" }],
  },
  {
    slug: "credit-risk-foir-capacity-engine",
    title: "Credit risk & FOIR capacity engine",
    category: "Credit risk ML",
    domain: "Fintech · lending",
    status: "Production",
    org: "Chinmay Finlease Limited",
    period: "2024 — 2026",
    role: "Data Scientist",
    summary:
      "Credit risk models and a Fixed Obligation to Income Ratio engine that give underwriters a correct view of a borrower's repayment capacity.",
    stack: ["Python", "Scikit-Learn", "SQL", "Credit analytics"],
    metric: { value: "91→96%", label: "monthly recovery after the models went live" },
    problem:
      "The legacy FOIR calculation counted revolving credit like term-loan obligations, which inflated borrowers' FOIR and distorted repayment-capacity decisions.",
    solution: [
      "A FOIR engine that separates revolving credit from term-loan obligations.",
      "Credit risk models, including CIBIL prediction, used in lending and recovery decisions.",
    ],
    architecture: {
      focus: "foir",
      layers: [
        { name: "Input", nodes: [{ id: "accounts", label: "Credit accounts", sub: "15,000+", detail: "Borrower credit accounts analysed by the engine." }] },
        { name: "Separate", nodes: [{ id: "split", label: "Revolving vs term-loan", sub: "obligation types", detail: "Revolving credit is separated from fixed term-loan obligations — the fix for legacy FOIR inflation." }] },
        {
          name: "Score",
          nodes: [
            { id: "foir", label: "FOIR engine", sub: "repayment capacity", detail: "Calculates Fixed Obligation to Income Ratio from the corrected obligations." },
            { id: "risk", label: "Credit risk models", sub: "incl. CIBIL prediction", detail: "Risk models used alongside FOIR in lending and recovery decisions." },
          ],
        },
        { name: "Decide", nodes: [{ id: "uw", label: "Underwriting & recovery", sub: "decisions", detail: "Underwriters and the recovery team act on the corrected view." }] },
      ],
    },
    implementation: [
      { k: "Backend", v: null },
      { k: "AI models", v: "Credit risk models including CIBIL prediction (Scikit-Learn)." },
      { k: "Data processing", v: "Obligation classification separating revolving credit from term loans; SQL-based credit analytics." },
      { k: "APIs & integrations", v: null },
      { k: "Database", v: null },
      { k: "Deployment", v: null },
      { k: "Security", v: null },
      { k: "Monitoring", v: null },
    ],
    challenges: [
      { title: "A metric everyone trusted was wrong", text: "Legacy FOIR treated revolving credit as fixed obligations; separating the two corrected the inflation." },
    ],
    results: [
      { value: "91→96%", label: "monthly recovery after the models went live" },
      { value: "15,000+", label: "credit accounts analysed" },
    ],
    contribution: [
      "Designed the FOIR engine and built the credit risk models.",
      "Part of the work recognised with the Data Insight Award (June 2025).",
    ],
    resources: [{ label: "Source code", href: null, note: "Proprietary — Chinmay Finlease" }],
  },
  {
    slug: "document-intelligence-fraud-detection",
    title: "Document intelligence & fraud detection",
    category: "Document AI & OCR",
    domain: "Fintech · KYC",
    status: "Production",
    org: "Lunex Solutions → Chinmay Finlease",
    period: "2022 — 2026",
    role: "Python Developer, then Data Scientist",
    summary:
      "OCR and KYC validation for IDs, PDFs and salary slips, plus a forensics engine that flags tampered statements before they reach underwriting.",
    stack: ["Python", "PyTesseract", "AWS Textract", "PyMuPDF", "LLMs"],
    metric: null,
    problem:
      "Underwriting needs data from IDs, PDFs and salary slips — and a forged PDF can look identical to a genuine one.",
    solution: [
      "OCR pipeline extracting structured data from PDFs, ID images and salary slips.",
      "KYC validation scripts that cross-check identity and income data against compliance rules.",
      "A forensics engine that inspects file structure, not appearance, to flag tampering.",
      "LLM-driven support flows for KYC issues, PAN/Aadhaar correction and document errors over WhatsApp and email.",
    ],
    architecture: {
      focus: "forensics",
      layers: [
        { name: "Input", nodes: [{ id: "docs", label: "IDs · PDFs · salary slips", sub: "uploaded documents", detail: "Documents submitted for underwriting." }] },
        {
          name: "Extract",
          nodes: [
            { id: "ocr", label: "OCR", sub: "PyTesseract · AWS Textract", detail: "Extracts structured fields from scans and PDFs." },
            { id: "forensics", label: "PDF forensics", sub: "PyMuPDF", detail: "Checks metadata consistency, font mismatches, hidden streams, object structure and entropy anomalies." },
          ],
        },
        { name: "Validate", nodes: [{ id: "kyc", label: "KYC rules", sub: "identity & income", detail: "Cross-checks extracted data against compliance rules." }] },
        { name: "Act", nodes: [{ id: "flag", label: "Underwriting / support", sub: "flags & follow-ups", detail: "Clean files continue; suspicious ones are flagged; LLM flows chase missing or wrong documents over WhatsApp and email." }] },
      ],
    },
    implementation: [
      { k: "Backend", v: "Python pipelines and validation scripts." },
      { k: "AI models", v: "OCR (PyTesseract, AWS Textract); LLMs for query classification and support flows." },
      { k: "Data processing", v: "Field extraction from PDFs, ID images and salary slips; PDF structure analysis with PyMuPDF." },
      { k: "APIs & integrations", v: "WhatsApp and email for automated customer follow-ups." },
      { k: "Database", v: null },
      { k: "Deployment", v: null },
      { k: "Security", v: "Fraud signals: metadata consistency, font mismatches, hidden streams, object structure, entropy anomalies." },
      { k: "Monitoring", v: null },
    ],
    challenges: [
      { title: "Forgeries that look genuine", text: "Detection relies on the file's internal structure — metadata, fonts, streams, entropy — not on how it looks." },
    ],
    results: [
      { value: "5", label: "independent tamper signals per PDF" },
      { value: "3", label: "document types: IDs, PDFs, salary slips" },
    ],
    contribution: [
      "Architected the OCR pipeline and KYC validation at Lunex Solutions.",
      "Built the document forensics engine and GenAI support automation at Chinmay Finlease.",
    ],
    resources: [{ label: "Source code", href: null, note: "Proprietary" }],
  },
  {
    slug: "football-match-analytics",
    title: "Football match analytics from video",
    category: "Computer vision",
    domain: "Sports analytics",
    status: "Client project",
    org: "Freelance client",
    period: "2026",
    role: "Freelance AI engineer",
    summary:
      "Coaches upload match footage and get back who had the ball, who passed to whom and how each player moved — a full-match report for training new coaches.",
    stack: ["Python", "YOLO", "ByteTrack", "OpenCV", "PyTorch", "FastAPI"],
    metric: null,
    problem:
      "Reviewing a full match by hand takes hours, and new trainers need concrete evidence — possession, passing, positioning — to learn from.",
    solution: [
      "Detect and track every player, the referee and the ball, frame by frame.",
      "Assign players to teams by jersey-colour clustering and map positions to a top-down pitch.",
      "Work out who has the ball and who passes to whom: possession timelines, pass networks, team possession percentages.",
      "Generate a full-match report with player heatmaps and team statistics.",
    ],
    architecture: {
      focus: "track",
      layers: [
        { name: "Upload", nodes: [{ id: "video", label: "Match video", sub: "FastAPI upload", detail: "Coaches upload full-match footage." }] },
        {
          name: "Perceive",
          nodes: [
            { id: "detect", label: "YOLO detection", sub: "players · referee · ball", detail: "Object detection on every frame." },
            { id: "track", label: "ByteTrack", sub: "stable identities", detail: "Multi-object tracking keeps each player's identity across frames." },
          ],
        },
        {
          name: "Understand",
          nodes: [
            { id: "teams", label: "Team assignment", sub: "jersey-colour clustering", detail: "Clusters jersey colours to assign each player to a team." },
            { id: "pitch", label: "Pitch mapping", sub: "top-down view", detail: "Maps positions to a top-down pitch for heatmaps and formations." },
            { id: "poss", label: "Possession & passes", sub: "who has the ball", detail: "Detects the ball carrier and passes between players." },
          ],
        },
        { name: "Report", nodes: [{ id: "report", label: "Match report", sub: "heatmaps · pass networks", detail: "Player and team statistics for coaches and new trainers." }] },
      ],
    },
    implementation: [
      { k: "Backend", v: "FastAPI service for uploads and report generation." },
      { k: "AI models", v: "YOLO object detection with ByteTrack multi-object tracking (PyTorch)." },
      { k: "Data processing", v: "OpenCV frame processing, jersey-colour clustering, top-down pitch projection." },
      { k: "APIs & integrations", v: null },
      { k: "Database", v: null },
      { k: "Deployment", v: null },
      { k: "Security", v: null },
      { k: "Monitoring", v: null },
    ],
    challenges: [
      { title: "Keeping identities stable", text: "Players overlap and the camera pans; tracking has to hold each identity through occlusions." },
      { title: "Deciding possession", text: "When the ball is between players, the system has to decide who actually has it." },
    ],
    results: [
      { value: "Full match", label: "analysed from a single upload" },
      { value: "4", label: "outputs: possession, passes, heatmaps, team stats" },
    ],
    contribution: ["Built the video analytics pipeline end to end, from detection to the match report."],
    resources: [
      { label: "Source code", href: null, note: "Private client project" },
      { label: "Sample report", href: null, note: "To be added with client approval" },
    ],
  },
];

export const moreWork = [
  { title: "AI interview & proctoring platform", text: "Chat interviews scored by an LLM, with gaze tracking, tab-switch and copy-paste detection, and shareable interview links.", tag: "HR tech" },
  { title: "Podcast claim extraction", text: "Speech-to-text and NLP that pull timestamped factual claims for fact-checking.", tag: "Media" },
  { title: "Schema discovery platform", text: "Dockerized, metadata-only connectors for AWS, PostgreSQL and MongoDB.", tag: "Data" },
];

/* ------------------------------------------------------------------ */

/** Only technologies listed on the résumé. */
export const expertise = [
  {
    title: "Generative AI",
    text: "RAG over verified data, tool-calling and voice agents, guardrails that block invented facts.",
    items: ["OpenAI GPT-4o-mini", "Anthropic Claude", "RAG", "pgvector", "AI agents & tool calling", "Prompt engineering", "Hallucination guardrails", "Speech-to-text"],
  },
  {
    title: "Machine learning",
    text: "Credit risk, classification and prediction models, judged by business outcomes.",
    items: ["Scikit-Learn", "PyTorch", "TensorFlow", "SVM", "Naive Bayes", "Random Forest", "Logistic regression", "Credit risk modelling"],
  },
  {
    title: "Computer vision & documents",
    text: "Player tracking from match video, gaze tracking, OCR and PDF forensics.",
    items: ["YOLO", "ByteTrack", "OpenCV", "MediaPipe", "AWS Textract", "PyTesseract", "PyMuPDF"],
  },
  {
    title: "Backend & APIs",
    text: "FastAPI services that put models behind reliable, tested interfaces.",
    items: ["Python", "FastAPI", "Django", "REST APIs", "Microservices", "WebSockets", "Google APIs"],
  },
  {
    title: "Data & cloud",
    text: "ETL pipelines, databases and CI/CD that keep models running in production.",
    items: ["SQL", "PostgreSQL", "MongoDB", "Firestore", "ClickHouse", "Pandas", "NumPy", "ETL", "AWS", "GCP Cloud Run", "Docker", "GitHub Actions", "Pytest"],
  },
];

export const experience = [
  {
    period: "Sep 2026 — Present",
    role: "Freelance AI Engineer",
    org: "Self-employed · remote, international clients",
    note: null as string | null,
    points: [
      "Multilingual RAG assistant and admin copilot for a real estate agency in Thailand and Poland — in production on Cloud Run.",
      "Football match analytics from video, an AI interview and proctoring platform, podcast claim extraction and a schema discovery platform.",
    ],
    stack: "FastAPI · GPT-4o-mini · Claude · pgvector · YOLO · MediaPipe · Cloud Run",
  },
  {
    period: "Apr 2024 — Sep 2026",
    role: "Data Scientist",
    org: "Chinmay Finlease Limited · Ahmedabad",
    note: "Data Insight Award, June 2025",
    points: [
      "Owned the AI voice calling platform end to end: 40% conversion on connected loan-acceptance calls.",
      "Monthly recovery rose from 91% to 96% after my credit risk models went live; FOIR engine across 15,000+ accounts.",
      "Bank statement classifier at ~99% accuracy, cutting manual processing 30–35%.",
      "Document forensics and GenAI support automation over WhatsApp and email.",
    ],
    stack: "Python · LLMs · Scikit-Learn · FastAPI · MongoDB · PyMuPDF",
  },
  {
    period: "Jan 2022 — Mar 2024",
    role: "Python Developer",
    org: "Lunex Solutions · Ahmedabad",
    note: null,
    points: [
      "OCR pipeline with PyTesseract and AWS Textract for automated underwriting checks, plus KYC validation scripts.",
      "Full-stack Django job portal with role-based authentication.",
    ],
    stack: "Python · PyTesseract · AWS Textract · Django",
  },
];

export const education = [
  "M.Sc. Data Science — DA-IICT, 2024",
  "B.Sc. Mathematics — St. Xavier's College, Ahmedabad, 2022",
];

export const process = [
  { title: "Discovery", text: "Understand the business problem, the people who will use the system and the number that proves it worked." },
  { title: "Architecture", text: "Design the data flow, components and failure modes before writing the model." },
  { title: "Development", text: "Build the backend, models, APIs and integrations — on real, messy data from day one." },
  { title: "Evaluation", text: "Test accuracy, reliability and safety: grounding checks, confirmation steps, test suites." },
  { title: "Deployment", text: "Ship with Docker and CI/CD to the cloud, with audit trails in place." },
  { title: "Optimisation", text: "Monitor in production, compare against the baseline and keep improving." },
];

/** Real repositories and articles only. The section is hidden while this is empty. */
export const writing: { title: string; text: string; href: string; kind: "Repository" | "Article" | "Notes" }[] = [];

/** Genuine, permitted feedback only. The section is hidden while this is empty. */
export const testimonials: { quote: string; name: string; title: string }[] = [];

/** Visible FAQ — mirrored exactly in FAQPage structured data. */
export const faq: { q: string; a: string }[] = [
  {
    q: "Who is Rutul Patel?",
    a: "Rutul Patel is an AI engineer and data scientist from Ahmedabad, India. He has nearly 5 years of experience building production machine learning and LLM systems, and holds an M.Sc. in Data Science from DA-IICT. He currently works as a freelance AI engineer for clients in Asia and Europe.",
  },
  {
    q: "What does Rutul Patel specialise in?",
    a: "Production AI: LLM applications, retrieval-augmented generation (RAG), tool-calling and voice AI agents, credit risk and fintech machine learning, document AI and OCR, and computer vision — with the Python, FastAPI, Docker and cloud stack around them.",
  },
  {
    q: "What results has Rutul Patel delivered?",
    a: "At Chinmay Finlease, his AI voice agents reached 40% conversion on connected loan-acceptance calls, monthly recovery rose from 91% to 96% after his credit risk models went live, and his bank statement classifier tagged transactions with about 99% accuracy while cutting manual processing by 30–35%.",
  },
  {
    q: "Is Rutul Patel available for freelance or remote work?",
    a: "Yes. He is open to freelance AI projects, remote full-time roles and collaborations. The best way to reach him is by email at work.rutulpatel@gmail.com or through LinkedIn.",
  },
];

export const contact = {
  title: "Have an interesting AI problem to solve?",
  lead: "Whether you're building an intelligent application, automating a complex workflow or bringing an AI product into production, let's talk about how I can help.",
  projectTypes: [
    "RAG / LLM application",
    "AI agent or voice agent",
    "Machine learning model",
    "Computer vision",
    "Document AI / OCR",
    "Full-time or contract role",
    "Something else",
  ],
};

/** Shown in the footer and used as dateModified. Update when content changes. */
export const lastUpdated = { iso: "2026-12-19", label: "December 2026" };
