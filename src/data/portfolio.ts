export type ContactLink = {
  label: string;
  href: string;
  icon?: "linkedin" | "github" | "mail" | "phone" | "map";
  description?: string;
};

export type SkillGroup = {
  title: string;
  description: string;
  icon: "cpu" | "shield" | "sparkles" | "code" | "workflow" | "users";
  skills: string[];
};

export type Project = {
  title: string;
  description: string;
  highlights: string[];
  technologies: string[];
  github?: string;
  demo?: string;
  category: "AI Automation" | "Machine Learning" | "Web" | "Mobile";
};

export type TimelineItem = {
  title: string;
  subtitle: string;
  date: string;
  location?: string;
  details: string[];
  type: "education" | "experience" | "hackathon" | "certification";
};

export type Achievement = {
  title: string;
  issuer: string;
};

export const siteConfig = {
  name: "Sourour Jaouadi",
  title: "Cybersecurity & AI Automation Engineer",
  summary:
    "ICT Engineering student at Sup'Com Tunis building AI automation systems, ML pipelines, and cybersecurity tools with production focus.",
  location: "Tunis, Tunisia",
  availability: "Seeking internship opportunities",
  email: "sourour.jaouadi@supcom.tn",
  phone: "+216 25 409 931",
  links: [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/sourourjaouadi",
      icon: "linkedin",
      description: "linkedin.com/in/sourourjaouadi",
    },
    {
      label: "GitHub",
      href: "https://github.com/sourourjaouadi",
      icon: "github",
      description: "github.com/sourourjaouadi",
    },
  ] as ContactLink[],
  cv: "/Sourour_Jaouadi_CV.pdf",
};

export const hero = {
  eyebrow: "CYBERSECURITY • AI AUTOMATION",
  headline: "Building secure, automated systems that ship.",
  subhead:
    "I design and deliver AI automation workflows, ML pipelines, and cybersecurity tooling that keep operations resilient and measurable.",
  ctas: [
    { label: "View Projects", href: "#projects", variant: "default" },
    { label: "Contact", href: "#contact", variant: "outline" },
    { label: "Download CV", href: "/Sourour_Jaouadi_CV.pdf", variant: "secondary" },
  ],
  stats: [
    { label: "AI automation systems", value: "n8n + Groq" },
    { label: "ML focus", value: "NIDS + explainability" },
    { label: "Mindset", value: "Security-first delivery" },
  ],
};

export const about = {
  title: "About",
  headline: "Engineering with a security-first, automation-driven mindset.",
  paragraphs: [
    "I’m an ICT Engineering student at Sup'Com Tunis focused on building AI automation systems, ML pipelines, and cybersecurity tools that deliver real operational value.",
    "My work blends defensive security practice with practical automation engineering — from n8n workflows powered by Groq LLMs to interpretable ML models for network security.",
    "I’m a fast learner with strong prompt engineering skills, seeking an internship where real systems get built and measured.",
  ],
  highlights: [
    "AI automation workflows with n8n, Groq LLMs, and API integrations",
    "Security tooling and SOC-aligned network monitoring practices",
    "End-to-end product delivery across frontend, backend, and deployment",
  ],
  focusAreas: [
    "AI Automation",
    "Cybersecurity",
    "Data Engineering",
    "ML Interpretability",
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Automation",
    description: "Workflow orchestration, LLM tools, and agentic automation.",
    icon: "workflow",
    skills: [
      "n8n",
      "Groq",
      "AI Agents",
      "Prompt Engineering",
      "Make",
      "LLM APIs",
      "RAG Systems",
      "Cursor AI",
    ],
  },
  {
    title: "Machine Learning",
    description: "Production-minded ML with interpretability and evaluation rigor.",
    icon: "sparkles",
    skills: ["Python", "scikit-learn", "Random Forest", "SHAP", "pandas", "XGBoost", "numpy"],
  },
  {
    title: "Cybersecurity",
    description: "Defensive security and network monitoring fundamentals.",
    icon: "shield",
    skills: [
      "Defensive Security",
      "SOC Operations",
      "NIDS",
      "Threat Analysis",
      "Network Monitoring",
      "nmap",
    ],
  },
  {
    title: "Development",
    description: "Full-stack engineering for web and mobile products.",
    icon: "code",
    skills: ["Angular", "Node.js", "Flutter", "Django REST", "MongoDB", "REST APIs", "Docker", "GitHub"],
  },
  {
    title: "Professional Skills",
    description: "Collaboration and leadership for complex initiatives.",
    icon: "users",
    skills: [
      "Problem Solving",
      "Analytical Thinking",
      "Fast Learner",
      "Leadership",
      "Team Coordination",
      "Strategic Partnerships",
      "Negotiation",
      "Event Planning & Execution",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Network Intrusion Detection System",
    description:
      "ML pipeline for real-time network attack detection with accuracy and interpretability on UNSW-NB15.",
    highlights: [
      "Built binary and multi-class classifiers using Random Forest (n=50, max_depth=20, balanced classes).",
      "Integrated SHAP explainability with beeswarm, waterfall, and dependence plots.",
      "Applied full data pipeline: deduplication, leakage removal, stratified 70/15/15 split, and label encoding.",
    ],
    technologies: ["Python", "scikit-learn", "SHAP", "UNSW-NB15"],
    github: "https://github.com/sourourjaouadi/network-intrusion-detection",
    category: "Machine Learning",
  },
  {
    title: "Discord AI Bot",
    description:
      "Automated Discord assistant powered by Groq LLaMA 3.3 70B and n8n workflows with zero paid infrastructure.",
    highlights: [
      "Engineered a fully automated Discord bot using 6 n8n nodes.",
      "Polls the Discord API every 10 seconds, detects !ask commands, and returns AI responses.",
      "Deployed on n8n.cloud with 24/7 uptime and end-to-end automation.",
    ],
    technologies: ["n8n", "Groq LLaMA 3.3 70B", "Discord API", "JavaScript"],
    github: "https://github.com/sourourjaouadi/discord-ai-bot",
    category: "AI Automation",
  },
  {
    title: "Sweet Bites — Bakery Web Application",
    description:
      "Full-stack bakery storefront with authentication, product management, and admin dashboard.",
    highlights: [
      "Developed a full-stack web app with secure authentication and product CRUD workflows.",
      "Built a RESTful API with Node.js and MongoDB for scalable product management.",
    ],
    technologies: ["Angular", "Node.js", "MongoDB", "REST APIs"],
    github: "https://github.com/sourourjaouadi/sweet-bites",
    category: "Web",
  },
  {
    title: "GymFlow — Cross-Platform Fitness App",
    description:
      "Cross-platform mobile fitness app with Flutter UI and Django REST backend.",
    highlights: [
      "Built iOS/Android client with Flutter and a Django REST backend.",
      "Containerized the full stack with Docker for consistent deployment environments.",
    ],
    technologies: ["Flutter", "Django REST", "Docker"],
    github: "https://github.com/sourourjaouadi/gymflow",
    category: "Mobile",
  },
];

export const timeline: TimelineItem[] = [
  {
    title: "Vice Chairwoman — SUP'COM Cybersecurity Club (SC²)",
    subtitle: "Sup'Com Tunis",
    date: "Jun 2025 — Present",
    details: [
      "Co-organized cybersecurity workshops, talks, and awareness events for the student community.",
      "Led cross-functional teams to plan hands-on security labs and capture-the-flag sessions.",
    ],
    type: "experience",
  },
  {
    title: "Partnerships Manager — Club Ambassadeur SOS SUP'COM",
    subtitle: "Sup'Com Tunis",
    date: "Jun 2025 — Present",
    details: [
      "Built strategic partnerships and managed sponsor relationships for campus initiatives.",
      "Coordinated event logistics and outreach to student organizations.",
    ],
    type: "experience",
  },
  {
    title: "Engineer’s Degree — Telecommunications & ICT",
    subtitle: "École Supérieure des Communications de Tunis (Sup'Com)",
    date: "2024 — 2027 · 2nd Year",
    details: [
      "Focus on AI systems, embedded networks, and cybersecurity engineering.",
      "Active member of cybersecurity and tech innovation communities.",
    ],
    type: "education",
  },
  {
    title: "Diplôme d'Entrée aux Écoles d'Ingénieurs",
    subtitle: "Institut Préparatoire aux Études d'Ingénieur de Monastir (IPEIM)",
    date: "Sep 2022 — Jun 2024",
    details: [
      "Completed preparatory engineering curriculum with emphasis on math, physics, and computing.",
    ],
    type: "education",
  },
  {
    title: "Baccalauréat — Technical Sciences",
    subtitle: "Lycée Technique Médenine",
    date: "Jun 2022",
    details: ["Graduated with a focus on computer science and technical systems."],
    type: "education",
  },
];

export const achievements: Achievement[] = [
  { title: "Introduction to Cybersecurity", issuer: "Cisco Networking Academy" },
  { title: "Networking Basics", issuer: "Cisco Networking Academy" },
  { title: "Introduction to GitHub Concepts", issuer: "GitHub" },
  { title: "nmap — Network Scanning", issuer: "Security Tool Certification" },
];

export const languages = [
  { language: "Arabic", level: "Native" },
  { language: "French", level: "Fluent" },
  { language: "English", level: "Professional" },
  { language: "Spanish", level: "Elementary" },
];

export const contact = {
  title: "Let’s build something secure and measurable.",
  description:
    "Open to internships and collaborations in AI automation, cybersecurity, or ML engineering. Reach out for project feedback or partnerships.",
};
