// Content source of truth: public/documents/Anas_Resume.pdf (Dec 2026)

export const profile = {
  name: "Anas Yar Khan",
  role: "Full Stack Developer",
  location: "Doha, Qatar",
  focus: "AI agents & RAG · Integrations · Full-stack web",
  since: 2022,
  email: "yarkhananas25@gmail.com",
  resume: "documents/Anas_Resume.pdf",
  github: "https://github.com/anas7310",
  linkedin: "https://linkedin.com/in/anas-khan-0594471b7",
  // Profile card. Set photo to an image in public/images (e.g. "images/profile.webp");
  // until then the card shows a monogram.
  photo: "images/profile.webp",
  experience: "3+ years",
  summary:
    "Full stack developer building web apps, microservices and AI-powered tools: LLM agents, RAG and OCR pipelines in production, plus integrations and workflow automation on GCP.",
  keySkills: [
    { icon: "ai", label: "AI agents & RAG", detail: "LangGraph · Qdrant · OCR" },
    { icon: "stack", label: "Full-stack web", detail: "React · Node.js · FastAPI" },
    { icon: "plug", label: "APIs & integrations", detail: "REST · GraphQL · Webhooks" },
    { icon: "flow", label: "Workflow automation", detail: "Apps Script · GCP" },
  ],
};

export const navLinks = [
  { name: "Work", link: "#work" },
  { name: "Experience", link: "#experience" },
  { name: "Stack", link: "#stack" },
  { name: "Credentials", link: "#credentials" },
];

export const heroFacts = [
  ["3+ yrs", "shipping production software"],
  ["8+", "internal apps & services built"],
  ["~60%", "faster API responses"],
];

export const marqueeItems = [
  "React",
  "Node.js",
  "TypeScript",
  "FastAPI",
  "Spring Boot",
  "LangGraph",
  "RAG",
  "Qdrant",
  "PaddleOCR",
  "PostgreSQL",
  "GraphQL",
  "WebRTC",
  "Docker",
  "GCP",
];

// slides: what the project carousel shows.
//   { type: "browser", src, alt, url } screenshot in a browser frame
//   { type: "phone", src, alt }        screenshot in a phone frame
//   { type: "image", src, alt }        plain image
//   { type: "mock", mock, alt }        animated illustration (rag | approval | ocr | call), labelled as such
// stage: background of the carousel stage (paper | ink | accent)
export const projects = [
  {
    id: "01",
    title: "Zawja Stores",
    kind: "E-commerce platform",
    status: "Live",
    href: "https://zawjastores.vercel.app",
    stage: "paper",
    summary:
      "A live full-stack store for a Qatar fashion brand serving 1,000+ users, with JWT auth, secure HTTP headers and cash-on-delivery order management across Qatar.",
    tags: ["React", "Node.js", "TypeScript", "MongoDB"],
    slides: [
      { type: "browser", src: "images/projects/zawja-hero.webp", alt: "Zawja Stores home page", url: "zawjastores.vercel.app" },
      { type: "browser", src: "images/projects/zawja-featured.webp", alt: "Featured collections carousel", url: "zawjastores.vercel.app" },
      { type: "phone", src: "images/projects/zawja-mobile.webp", alt: "Zawja Stores on a phone" },
      { type: "browser", src: "images/projects/zawja-collections.webp", alt: "Curated collections grid", url: "zawjastores.vercel.app" },
    ],
  },
  {
    id: "02",
    title: "Knowledge & Support Agents",
    kind: "AI agents · RAG",
    status: "In production",
    stage: "ink",
    summary:
      "An on-premise WhatsApp knowledge assistant and a support-ticket agent that drafts replies for human approval, cutting drafting time by about 40%.",
    tags: ["LangGraph", "Qdrant", "Kafka", "Python"],
    slides: [
      { type: "mock", mock: "rag", alt: "Illustration: the knowledge assistant answering with a cited source" },
      { type: "mock", mock: "approval", alt: "Illustration: a support reply drafted by the agent, waiting for approval" },
    ],
  },
  {
    id: "03",
    title: "Document Intelligence Pipeline",
    kind: "OCR · Vision LLM",
    status: "In production",
    stage: "accent",
    summary:
      "Routes scanned files to text extraction, email analysis and multilingual translation across internal portals.",
    tags: ["PaddleOCR", "Qwen2.5-VL", "FastAPI"],
    slides: [{ type: "mock", mock: "ocr", alt: "Illustration: a scanned document read and routed by the pipeline" }],
  },
  {
    id: "04",
    title: "Real-time Messenger",
    kind: "Chat · Audio & video calls",
    status: "In production",
    stage: "paper",
    summary: "An on-premise messenger with audio and video calling for 50+ users.",
    tags: ["React Native", "Socket.IO", "WebRTC"],
    slides: [
      { type: "image", src: "images/projects/messenger.webp", alt: "Messenger app chat screen and its stack" },
      { type: "mock", mock: "call", alt: "Illustration: a group video call in the messenger" },
    ],
  },
];

export const metrics = [
  { value: 60, prefix: "~", suffix: "%", label: "Faster API responses after SQL, stored-procedure and N+1 fixes" },
  { value: 40, prefix: "~", suffix: "%", label: "Less time drafting support replies with an AI agent" },
  { value: 15, prefix: "~", suffix: " hrs", label: "Of manual work saved every week with Apps Script automation" },
  { value: 1000, suffix: "+", label: "Users on Zawja Stores, live in Qatar" },
];

export const experience = [
  {
    period: "Nov 2023 — Present",
    company: "GlobalTech Technologies",
    place: "Doha, Qatar",
    role: "Full Stack Developer",
    logo: "images/logos/globaltech.webp",
    tech: ["React", "Node.js", "FastAPI", "Spring Boot", "LangGraph", "Qdrant", "PostgreSQL", "GCP", "Docker"],
    highlights: [
      "Designed, built and maintain 8+ internal web apps and microservices in React, Node.js, FastAPI and Spring Boot, turning business process maps into software.",
      "Built AI agents and RAG apps with LangGraph, Qdrant and Kafka, including a WhatsApp knowledge assistant and a support agent that cut drafting time by ~40%.",
      "Engineered an OCR document-intelligence pipeline (PaddleOCR, Qwen2.5-VL, FastAPI) for extraction, email analysis and translation.",
      "Automated 10+ workflows with Google Apps Script across Workspace and GCP, saving ~15 hours a week.",
      "Connected 5+ platforms with REST, GraphQL and webhook integrations, and shipped a real-time messenger with calling for 50+ users.",
      "Cut API response times by ~60% with optimized SQL, stored procedures and N+1 fixes on FastAPI and PostgreSQL.",
      "Own Level-2 support, resolving 20+ production issues a month, with GitHub Actions and Docker CI/CD.",
      "Speed up delivery with Claude Code, custom skills, MCP connectors and plugins.",
    ],
  },
  {
    period: "Mar 2023 — Aug 2023",
    company: "LTIMindtree",
    place: "Pune, India",
    role: "Graduate Engineer Trainee",
    logo: "images/logos/ltimindtree.webp",
    award: "Star Performer, IGNITE 2023",
    tech: ["Angular", "HTML", "CSS", "Jest"],
    highlights: [
      "Built responsive Angular interfaces for enterprise web apps in an Agile/Scrum team.",
      "Introduced automated front-end testing with Jest: 100+ unit tests and fewer regressions across releases.",
    ],
  },
  {
    period: "Aug 2022 — Feb 2023",
    company: "Bharti Airtel",
    place: "Gurgaon, India",
    role: "Associate Software Developer Intern",
    logo: "images/logos/airtel.webp",
    tech: ["Java", "Spring Boot", "Hibernate", "Spring Security"],
    highlights: [
      "Developed 15+ REST APIs in Java, Spring Boot and Hibernate for ATOM, the Order Manager for Mobility.",
      "Secured microservices with Spring Security and built a third-party vendor assessment framework.",
    ],
  },
];

export const stack = [
  { group: "Languages", items: ["Python", "JavaScript", "TypeScript", "Java", "SQL"] },
  { group: "Frameworks", items: ["React", "Node.js", "Express", "FastAPI", "Spring Boot"] },
  { group: "AI & automation", items: ["LangGraph agents", "RAG", "Qdrant · ChromaDB", "PaddleOCR", "Ollama", "Claude Code · MCP"] },
  { group: "Integration & data", items: ["REST · GraphQL", "Webhooks · WebSockets", "PostgreSQL", "MySQL · MongoDB", "Redis"] },
  { group: "Cloud & ops", items: ["Google Apps Script", "GCP · AWS", "Docker", "GitHub Actions", "JWT · OAuth2"] },
];

export const education = {
  school: "Galgotias University",
  degree: "B.Tech, Computer Science (IoT & Intelligent Systems)",
  years: "2019 — 2023",
};

// verify: public credential page; file: PDF in public/documents
export const documents = [
  { title: "IGNITE 2023 Certificate", issuer: "LTIMindtree", file: "documents/Mindtree_certificate.pdf" },
  { title: "Cloud Architecting", issuer: "AWS Academy", file: "documents/AWS_Cloud_Architect.pdf", verify: "https://www.credly.com/go/KRej7PBF" },
  { title: "Cloud Foundations", issuer: "AWS Academy", file: "documents/AWS_Cloud_Foundation.pdf", verify: "https://www.credly.com/go/HR2MdAiO" },
  { title: "Data Analytics", issuer: "AWS Academy", file: "documents/AWS_Data_Analytics.pdf", verify: "https://www.credly.com/go/7ZksFjin" },
  { title: "CCNA", issuer: "Cisco Networking Academy", file: "documents/CCNA.pdf" },
  { title: "Cybersecurity Essentials", issuer: "Cisco Networking Academy", file: "documents/Cybersecurity.pdf" },
  { title: "Experience Letter", issuer: "Bharti Airtel", file: "documents/airtel_internship.pdf" },
];

export const socials = [
  { name: "GitHub", url: "https://github.com/anas7310" },
  { name: "LinkedIn", url: "https://linkedin.com/in/anas-khan-0594471b7" },
  { name: "X", url: "https://www.x.com/anas10051" },
  { name: "Instagram", url: "https://www.instagram.com/anasyar_khan" },
];
