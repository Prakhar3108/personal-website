export const profile = {
  name: "Prakhar Garg",
  summary:
    "Mathematics & Computing graduate from Delhi Technological University, with experience at Bain Capability Network, Vir Softech and Indian Oil across software engineering, analytics and AI.",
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
  { value: "20%", label: "team efficiency gain on recurring benchmarking work at Bain" },
  { value: "~35%", label: "lower running costs on automated workflows at Bain" },
  { value: "1,000+", label: "consulting decks made searchable for Bain teams" },
  { value: "95%+", label: "end-to-end accuracy on InvoiceFlow, my invoice automation app" },
]

export type Experience = {
  company: string
  role: string
  period: string
  summary: string
}

export const experience: Experience[] = [
  {
    company: "Vir Softech",
    role: "Software Engineering",
    period: "Oct 2026 – Present",
    summary:
      "Building a feature that auto-fills document metadata forms from uploaded files using OCR and vision models, inside a Spring Boot and React/TypeScript application. Also built a self-service configuration screen so admins can set up new document sections without engineering help.",
  },
  {
    company: "Bain Capability Network",
    role: "Intern",
    period: "Jan 2026 – Jul 2026",
    summary:
      "Automated recurring analysis work for consulting teams: a benchmarking tool that selects KPIs and computes sample sizes (20% efficiency gain), a workflow that turns survey data into client-ready slides, and a search assistant over 1,000+ past decks. Made these workflows reliable for client use and cut their running costs by about 35%.",
  },
  {
    company: "Indian Oil Corporation Limited (IOCL)",
    role: "Gen AI Intern",
    period: "Jun 2025 – Jul 2025",
    summary:
      "Built a document-summarization system with a FastAPI backend that lets teams across departments query internal documents and pull out key insights faster, and evaluated the summaries for relevance and factual consistency.",
  },
  {
    company: "PowerGrid",
    role: "SDE Intern",
    period: "May 2024 – Jul 2024",
    summary: "Built a full-stack file-sharing web application with React, Node.js, Express and MongoDB.",
  },
]

export type Project = {
  name: string
  kind: string
  summary: string
  tags: string[]
  links: { label: string; href: string }[]
}

export const projects: Project[] = [
  {
    name: "InvoiceFlow",
    kind: "Invoice automation",
    summary:
      "Automates a manual finance workflow end to end, from invoice data extraction to purchase-order matching and exception handling, with 95%+ accuracy. Decisions stay in plain rules with a verification step, so results are consistent and easy to audit.",
    tags: ["Python", "LLMs", "Workflow automation"],
    links: [
      { label: "Live app", href: "https://invoiceflow-case-study.onrender.com/" },
      { label: "Demo video", href: "https://www.loom.com/share/d96696bebb744273a0e43dc202fa57b1" },
    ],
  },
  {
    name: "Streamify",
    kind: "Chat & video calling",
    summary:
      "A deployed real-time chat and video-calling app on the MERN stack, with JWT authentication, friend requests and 32 switchable themes.",
    tags: ["React", "Node.js", "MongoDB", "Stream SDK"],
    links: [
      { label: "Live app", href: "https://video-chat-app-8ffr.onrender.com/login" },
      { label: "Code", href: "https://github.com/Prakhar3108/video-chat-app" },
    ],
  },
  {
    name: "Wallet",
    kind: "Mobile expense tracker",
    summary:
      "A React Native expense tracker with an Express and PostgreSQL backend, Clerk authentication and rate limiting.",
    tags: ["React Native", "Express", "PostgreSQL"],
    links: [{ label: "Code", href: "https://github.com/Prakhar3108/wallet-api" }],
  },
]

export type SkillGroup = { category: string; skills: string[] }

export const skills: SkillGroup[] = [
  {
    category: "Analysis",
    skills: [
      "SQL",
      "Python (Pandas, NumPy)",
      "A/B & hypothesis testing",
      "KPI & cohort analysis",
      "Tableau, Power BI",
      "Advanced Excel",
    ],
  },
  {
    category: "Engineering",
    skills: [
      "Python, FastAPI",
      "Java, Spring Boot",
      "TypeScript, React",
      "Node.js, Express",
      "PostgreSQL, MongoDB",
      "Git, Docker",
    ],
  },
  {
    category: "AI",
    skills: [
      "LLMs & RAG",
      "AI agents (LangChain, LangGraph)",
      "Prompt engineering",
      "Evaluation & guardrails",
      "OCR & vision models",
    ],
  },
  {
    category: "Tools",
    skills: ["OpenAI & Anthropic APIs", "Claude, ChatGPT", "Cursor, GitHub Copilot", "Postman"],
  },
]

export const leadership = [
  {
    title: "Engifest · Publicity",
    body: "Planned and ran promotional campaigns that contributed to a footfall of 1.5 lakh at DTU's annual festival.",
  },
  {
    title: "Cosmology Club · Media Head",
    body: "Led a team of 12 across content, design and web for the club's events and media.",
  },
  {
    title: "Chess Club · Captain",
    body: "Led the university team in inter-college tournaments and team selections; 1900-rated player.",
  },
]

export const achievements = [
  "CBSE All-India Mathematics Topper (Class 10 & 12) and All-India Chemistry Topper (Class 12)",
  "Knight on LeetCode (rating 2011) and Expert on Codeforces; 500+ DSA problems solved",
  "2nd place at the Hackster 2025 hackathon",
]
