export const profile = {
  name: "Benson Wilfred Madila",
  initials: "BM",
  roleIds: [
    "fullStackDeveloper",
    "systemAdministrator",
    "aiDeveloper",
    "cloudEngineer",
    "cyberSecurityEnthusiast",
    "mobileAppDeveloper",
    "dataAnalyst",
  ] as const,
  location: "Dar es Salaam, Tanzania",
  photoUrl: "/profile.jpg" as string | undefined,
  email: "madilabenson@gmail.com",
  github: "https://github.com/maddison-7",
  whatsapp: "https://wa.me/255692181463",
  resumeUrl: "/resume.pdf",
};

export const education = {
  institution: "University of Dodoma",
};

export const experience = [
  {
    id: "tfra",
    org: "Tanzania Fertilizer Regulatory Authority (TFRA)",
    period: "Jul 2025 — Oct 2025",
  },
];

export type Project = {
  slug: string;
  title: string;
  tech: string[];
  repoUrl?: string;
  demoUrl?: string;
  status: "live" | "inProgress" | "completed";
};

// NOTE: Only real, verifiable projects belong here. Repo/tech details for
// "Cafeteria Management System" and "Human Resource Information System" are
// placeholders — update once available (no public repos yet).
export const projects: Project[] = [
  {
    slug: "ai-resume-screening-system",
    title: "AI-Powered Resume Screening System",
    tech: ["PHP", "Laravel", "Blade"],
    repoUrl: "https://github.com/maddison-7/monitoring",
    status: "inProgress",
  },
  {
    slug: "cafeteria-management-system",
    title: "Cafeteria Management System",
    // TODO(Benson): add repoUrl and tech[] once available.
    tech: [],
    status: "completed",
  },
  {
    slug: "human-resource-information-system",
    title: "Human Resource Information System",
    // TODO(Benson): add repoUrl and tech[] once available.
    tech: [],
    status: "completed",
  },
];

export const skillGroups = [
  { categoryId: "frontend", items: ["React", "Next.js", "Vue", "Angular", "HTML", "CSS", "Tailwind", "JavaScript", "TypeScript"] },
  { categoryId: "backend", items: ["Node.js", "Laravel", "Express", "PHP", "Python", "Java", "C#"] },
  { categoryId: "databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "SQLite"] },
  { categoryId: "cloudDevops", items: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Git", "CI/CD", "Nginx"] },
  { categoryId: "networking", items: ["Cisco", "MikroTik", "Windows Server", "Active Directory", "Linux"] },
  { categoryId: "cyberSecurity", items: ["Kali Linux", "Metasploit", "Wireshark", "Burp Suite", "OWASP"] },
  { categoryId: "ai", items: ["OpenAI API", "Gemini API", "Machine Learning", "Prompt Engineering", "LLMs"] },
  { categoryId: "mobile", items: ["Flutter", "React Native", "Android"] },
  { categoryId: "dataAnalysis", items: ["Excel", "Microsoft Office", "SQL", "MySQL", "PostgreSQL", "Power BI", "Python"] },
];

export const navLinks = [
  { id: "about", href: "#about" },
  { id: "skills", href: "#skills" },
  { id: "experience", href: "#experience" },
  { id: "projects", href: "#projects" },
  { id: "contact", href: "#contact" },
];
