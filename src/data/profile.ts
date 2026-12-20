export const profile = {
  name: "Prakhar Garg",
  role: "AI · Product · Engineering",
  headline: "I build AI products that take manual work off people's plates.",
  summary:
    "Mathematics & Computing graduate from Delhi Technological University. I start from the workflow people are stuck doing by hand, then ship the agents, retrieval systems and guardrails that make the AI version dependable enough to use every day — at Bain Capability Network, Vir Softech, Indian Oil, and in my own products.",
  location: "Delhi, India",
  email: "prak.works@gmail.com",
  phone: "+91-8527593031",
  linkedin: "https://www.linkedin.com/in/prakhar-garg31/",
  github: "https://github.com/Prakhar3108",
  resumeUrl: "/Prakhar_Garg_Resume.pdf",
  education: {
    degree: "B.Tech, Mathematics & Computing",
    school: "Delhi Technological University (DTU)",
    cgpa: "8.8",
    years: "2022 – 2026",
    school12: "Class XII (CBSE) 94.4% · Class X (CBSE) 97%",
  },
}

export type Stat = { value: string; label: string }

export const stats: Stat[] = [
  { value: "20%", label: "team efficiency gain from a benchmarking agent at Bain" },
  { value: "~35%", label: "lower inference cost through prompt tuning and model routing" },
  { value: "1,000+", label: "consulting decks made searchable with a RAG assistant" },
  { value: "95%+", label: "end-to-end accuracy on InvoiceFlow, upload to decision" },
]

export const principles = [
  {
    title: "Start from the workflow",
    body: "Every project I've shipped began as a task someone did by hand — benchmarking, slide updates, form filling, invoice matching. Knowing where the time goes decides what's worth automating.",
  },
  {
    title: "Keep decisions explainable",
    body: "Models extract and draft; rules decide. Structured outputs, verification guardrails and deterministic logic keep results consistent and auditable for the people who rely on them.",
  },
  {
    title: "Measure what ships",
    body: "Evaluation hooks for groundedness and relevance, latency and cost tracking, and clear metrics make it possible to tell whether an AI feature is actually working.",
  },
]

export type Experience = {
  company: string
  role: string
  period: string
  context: string
  bullets: string[]
  tags: string[]
}

export const experience: Experience[] = [
  {
    company: "Vir Softech",
    role: "Software Engineering",
    period: "Oct 2026 – Present",
    context: "AI-assisted metadata extraction for a document management platform.",
    bullets: [
      "Building an AI metadata-extraction feature that auto-fills a document's metadata form from the uploaded file, so users review and correct values instead of typing them in by hand.",
      "Combining OCR engines (PaddleOCR, RapidOCR) with vision models served through Ollama, using per-section prompts and JSON-schema structured outputs, integrated into a Spring Boot and React/TypeScript application with server-side validation.",
      "Replaced hand-written prompt files with a self-service configuration screen: admins define field descriptions and value rules in the UI while the backend generates the prompt and schema, removing engineering effort for every new section.",
    ],
    tags: ["OCR & Vision LLMs", "Structured outputs", "Spring Boot", "React / TypeScript"],
  },
  {
    company: "Bain Capability Network",
    role: "Intern",
    period: "Jan 2026 – Jul 2026",
    context: "AI agents and automation for consulting teams' recurring analysis work.",
    bullets: [
      "Built an autonomous benchmarking agent that selects KPIs, computes sample sizes and returns structured outputs — replacing a manual analyst workflow and improving team efficiency on recurring benchmarking requests by 20%.",
      "Built multi-step AI agents and automated workflows with LangChain, LangGraph and LLM APIs, handling tool selection, API orchestration and graceful fallbacks without human intervention.",
      "Automated survey-update workflows (the X-Ray agent) that previously needed manual slide edits, generating client-ready ThinkCell presentations directly from structured data.",
      "Built a slides-to-answers RAG assistant over 1,000+ consulting decks — chunking, embeddings, hybrid retrieval, metadata filters and re-ranking — so teams can query past work with source-backed answers and far fewer hallucinations.",
      "Made AI workflows dependable for production and client-facing use with evaluation hooks (groundedness, relevance), latency and cost tracking, caching and retries; tuned prompts and model routing to cut inference costs by about 35%.",
    ],
    tags: ["AI agents", "LangChain / LangGraph", "RAG", "Evaluation", "Cost optimisation"],
  },
  {
    company: "Indian Oil Corporation Limited (IOCL)",
    role: "Gen AI Intern",
    period: "Jun 2025 – Jul 2025",
    context: "Document intelligence for internal teams.",
    bullets: [
      "Built a document-summarization RAG system with a FastAPI backend and vector-based retrieval, helping teams across departments query internal documents and pull key insights out of large, unstructured data faster.",
      "Built preprocessing and chunking pipelines for long-form text, and used prompt engineering with output evaluation to improve the coherence, relevance and factual consistency of the summaries.",
      "Added structured logging and guardrails to the backend services.",
    ],
    tags: ["RAG", "FastAPI", "Vector search", "Prompt engineering"],
  },
  {
    company: "PowerGrid",
    role: "SDE Intern",
    period: "May 2024 – Jul 2024",
    context: "Internal tooling.",
    bullets: [
      "Built a full-stack file-sharing web application with React, Node.js, Express and MongoDB on an MVC architecture, using Multer for file handling and Mongoose for data modelling.",
    ],
    tags: ["React", "Node.js", "MongoDB"],
  },
]

export type Project = {
  name: string
  kind: string
  summary: string
  bullets?: string[]
  tags: string[]
  links: { label: string; href: string }[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    name: "InvoiceFlow",
    kind: "AI-powered invoice automation",
    featured: true,
    summary:
      "A product that automates a manual finance workflow end to end — invoice data extraction, purchase-order matching, and exception handling for the cases that need a person's review. 95%+ accuracy from upload to final decision.",
    bullets: [
      "A three-way verification guardrail cross-checks model output before it is accepted, so hallucinated values never flow into matching or downstream steps.",
      "Decisions live in plain Python rules rather than the model, so every match, approval and exception is consistent for the same input and easy to explain, test and audit.",
    ],
    tags: ["LLM extraction", "Guardrails", "Python", "Workflow automation"],
    links: [
      { label: "Live app", href: "https://invoiceflow-case-study.onrender.com/" },
      { label: "Demo video", href: "https://www.loom.com/share/d96696bebb744273a0e43dc202fa57b1" },
    ],
  },
  {
    name: "Streamify",
    kind: "Real-time chat & video calling",
    summary:
      "A deployed chat and video-calling app on the MERN stack, using the Stream SDK for scalable messaging and video, JWT authentication and friend requests. React Query and Zustand manage server state, with 32 switchable UI themes on a modular MVC backend.",
    tags: ["React", "Node.js", "MongoDB", "Stream SDK", "Tailwind"],
    links: [
      { label: "Live app", href: "https://video-chat-app-8ffr.onrender.com/login" },
      { label: "Code", href: "https://github.com/Prakhar3108/video-chat-app" },
    ],
  },
  {
    name: "Wallet",
    kind: "Mobile expense tracker",
    summary:
      "A React Native and Expo expense tracker with an Express and PostgreSQL backend, Clerk for authentication and Redis-based rate limiting.",
    tags: ["React Native", "Expo", "PostgreSQL", "Clerk", "Redis"],
    links: [{ label: "Code", href: "https://github.com/Prakhar3108/wallet-api" }],
  },
]

export type SkillGroup = { category: string; skills: string[] }

export const skills: SkillGroup[] = [
  {
    category: "AI & GenAI",
    skills: [
      "LLMs & RAG (hybrid retrieval, re-ranking)",
      "AI agents — LangChain, LangGraph",
      "Prompt engineering",
      "Structured outputs / JSON schema",
      "Evaluation & guardrails",
      "OCR & vision models",
      "Function / tool calling, MCP",
    ],
  },
  {
    category: "Product & Analysis",
    skills: [
      "Workflow automation",
      "KPI analysis",
      "A/B & hypothesis testing",
      "Cohort analysis",
      "SQL",
      "Tableau, Power BI",
    ],
  },
  {
    category: "Engineering",
    skills: [
      "Python, FastAPI",
      "TypeScript, React",
      "Java, Spring Boot",
      "Node.js, Express",
      "PostgreSQL, MongoDB",
      "Docker, Git",
    ],
  },
  {
    category: "AI Tools",
    skills: ["OpenAI & Anthropic APIs", "LangSmith", "Claude", "ChatGPT", "Cursor", "GitHub Copilot"],
  },
]

export const leadership = [
  {
    title: "Engifest — Publicity",
    body: "Planned and ran promotional campaigns that contributed to a footfall of 1.5 lakh at DTU's annual festival.",
  },
  {
    title: "Cosmology Club — Media Head",
    body: "Led a team of 12 across content, design and web for the club's events and media.",
  },
  {
    title: "Chess Club — Captain",
    body: "Led the university team in inter-college tournaments and team selections; 1900-rated player.",
  },
]

export const achievements = [
  "CBSE All-India Mathematics Topper (Class 10 & 12) and All-India Chemistry Topper (Class 12)",
  "Knight on LeetCode (rating 2011) and Expert on Codeforces; 500+ DSA problems solved",
  "2nd place at the Hackster 2025 hackathon",
]
