export const profile = {
  name: "Benson Wilfred Madila",
  initials: "BM",
  roles: [
    "Full Stack Developer",
    "System Administrator",
    "AI Developer",
    "Cloud Engineer",
    "Cyber Security Enthusiast",
    "Mobile App Developer",
    "Data Analyst",
  ],
  location: "Dar es Salaam, Tanzania",
  summary:
    "Final-year BSc Information Systems student at the University of Dodoma, focused on building enterprise-grade software, exploring AI-driven tools, and working across cloud and systems infrastructure.",
  email: "madilabenson@gmail.com",
  github: "https://github.com/maddison-7",
  whatsapp: "https://wa.me/255692181463",
  resumeUrl: "/resume.pdf",
};

export const education = {
  institution: "University of Dodoma",
  degree: "Bachelor of Science in Information Systems",
  status: "Final Year Student",
  graduation: "Expected 2026",
};

export const experience = [
  {
    role: "IT Officer — Field Study",
    org: "Tanzania Fertilizer Regulatory Authority (TFRA)",
    period: "Jul 2025 — Oct 2025",
    description:
      "Field study placement in the ICT unit — technical support, software installation, hardware troubleshooting, network support, user account assistance, ICT equipment maintenance, backups, and Microsoft Office support.",
  },
];

export type Project = {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  repoUrl?: string;
  demoUrl?: string;
  status: "Live" | "In Progress" | "Completed";
};

// NOTE: Only real, verifiable projects belong here. Repo/tech details for
// "Cafeteria Management System" and "Human Resource Information System" are
// placeholders — update once available (no public repos yet).
export const projects: Project[] = [
  {
    slug: "ai-resume-screening-system",
    title: "AI-Powered Resume Screening System",
    description:
      "A Laravel-based web application that automates screening and shortlisting of candidate resumes to help match applicants against job requirements.",
    tech: ["PHP", "Laravel", "Blade"],
    repoUrl: "https://github.com/maddison-7/monitoring",
    status: "In Progress",
  },
  {
    slug: "cafeteria-management-system",
    title: "Cafeteria Management System",
    description:
      "A system for managing university cafeteria operations — orders, inventory, and daily transactions.",
    // TODO(Benson): add repoUrl and tech[] once available.
    tech: [],
    status: "Completed",
  },
  {
    slug: "human-resource-information-system",
    title: "Human Resource Information System",
    description:
      "A system for managing employee records and core HR operations.",
    // TODO(Benson): add repoUrl and tech[] once available.
    tech: [],
    status: "Completed",
  },
];

export const skillGroups = [
  { category: "Frontend", items: ["React", "Next.js", "Vue", "Angular", "HTML", "CSS", "Tailwind", "JavaScript", "TypeScript"] },
  { category: "Backend", items: ["Node.js", "Laravel", "Express", "PHP", "Python", "Java", "C#"] },
  { category: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "SQLite"] },
  { category: "Cloud & DevOps", items: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Git", "CI/CD", "Nginx"] },
  { category: "Networking & Systems", items: ["Cisco", "MikroTik", "Windows Server", "Active Directory", "Linux"] },
  { category: "Cyber Security", items: ["Kali Linux", "Metasploit", "Wireshark", "Burp Suite", "OWASP"] },
  { category: "AI", items: ["OpenAI API", "Gemini API", "Machine Learning", "Prompt Engineering", "LLMs"] },
  { category: "Mobile", items: ["Flutter", "React Native", "Android"] },
  { category: "Data Analysis", items: ["Excel", "Microsoft Office", "SQL", "MySQL", "PostgreSQL", "Power BI", "Python"] },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
