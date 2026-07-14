export type Lang = "en" | "sw";

export const languageLabels: Record<Lang, string> = {
  en: "EN",
  sw: "SW",
};

const en = {
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    hireMe: "Hire Me",
  },
  hero: {
    summary:
      "Final-year BSc Information Systems student at the University of Dodoma, focused on building enterprise-grade software, exploring AI-driven tools, and working across cloud and systems infrastructure.",
    hireMe: "Hire Me",
    viewProjects: "View Projects",
    downloadCv: "Download CV",
    roles: {
      fullStackDeveloper: "Full Stack Developer",
      systemAdministrator: "System Administrator",
      aiDeveloper: "AI Developer",
      cloudEngineer: "Cloud Engineer",
      cyberSecurityEnthusiast: "Cyber Security Enthusiast",
      mobileAppDeveloper: "Mobile App Developer",
      dataAnalyst: "Data Analyst",
    },
  },
  about: {
    eyebrow: "About Me",
    title: "Turning Information Systems theory into real software",
    description: "A snapshot of how I think about problems and what I care about.",
    paragraph1:
      "I'm Benson Wilfred Madila, a final year student pursuing a Bachelor of Science in Information Systems at University of Dodoma (Expected 2026). I'm drawn to the full stack of modern computing — from writing the application code users interact with, to the cloud infrastructure and servers that keep it running, to the security posture that keeps it safe.",
    paragraph2:
      "My approach is grounded in problem-solving first: understanding the system, the constraints, and the people who'll use it, then choosing the simplest technology that gets the job done well. I'm a continuous learner — currently deepening my skills in cloud platforms, DevOps practices, and applied AI.",
    focusAreas: {
      softwareEngineering: { label: "Software Engineering", description: "Building enterprise-grade, maintainable systems." },
      cloudDevops: { label: "Cloud & DevOps", description: "Deploying and scaling infrastructure reliably." },
      networking: { label: "Networking & Systems", description: "Configuring and administering enterprise systems." },
      ai: { label: "AI & Automation", description: "Applying LLMs and ML to real-world problems." },
      cyberSecurity: { label: "Cyber Security", description: "Thinking like an attacker to build safer systems." },
      teamwork: { label: "Teamwork & Leadership", description: "Collaborating across teams to ship outcomes." },
    },
  },
  skills: {
    eyebrow: "Technical Skills",
    title: "Tools I build with",
    description: "A working toolbox spanning frontend, backend, cloud, security, and AI.",
    categories: {
      frontend: "Frontend",
      backend: "Backend",
      databases: "Databases",
      cloudDevops: "Cloud & DevOps",
      networking: "Networking & Systems",
      cyberSecurity: "Cyber Security",
      ai: "AI",
      mobile: "Mobile",
      dataAnalysis: "Data Analysis",
    },
  },
  education: {
    degree: "Bachelor of Science in Information Systems",
    status: "Final Year Student",
    graduation: "Expected 2026",
    description: "Final Year Student — building a foundation in enterprise systems, databases, and software engineering.",
  },
  experience: {
    eyebrow: "Experience & Education",
    title: "Where I've learned and worked",
    items: {
      tfra: {
        role: "IT Officer — Field Study",
        description:
          "Field study placement in the ICT unit — technical support, software installation, hardware troubleshooting, network support, user account assistance, ICT equipment maintenance, backups, and Microsoft Office support.",
      },
    },
  },
  projects: {
    eyebrow: "Projects",
    title: "Things I've built",
    description: "Real systems, not tutorials — more case studies are on the way.",
    code: "Code",
    liveDemo: "Live Demo",
    repoComingSoon: "Repo link coming soon",
    statuses: {
      live: "Live",
      inProgress: "In Progress",
      completed: "Completed",
    },
    items: {
      "ai-resume-screening-system": {
        description:
          "A Laravel-based web application that automates screening and shortlisting of candidate resumes to help match applicants against job requirements.",
      },
      "cafeteria-management-system": {
        description: "A system for managing university cafeteria operations — orders, inventory, and daily transactions.",
      },
      "human-resource-information-system": {
        description: "A system for managing employee records and core HR operations.",
      },
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's build something together",
    description: "Open to internships, freelance work, and collaboration opportunities.",
    namePlaceholder: "Your name",
    emailPlaceholder: "Your email",
    messagePlaceholder: "Your message",
    send: "Send Message",
    sending: "Sending...",
    success: "Message sent — I'll get back to you soon.",
    error: "Something went wrong. Please email me directly at",
    validation: {
      name: "Please enter your name",
      email: "Please enter a valid email",
      message: "Message should be at least 10 characters",
    },
  },
  footer: {
    builtWith: "Built with Next.js & Tailwind CSS.",
  },
};

const sw: typeof en = {
  nav: {
    about: "Kuhusu",
    skills: "Ujuzi",
    experience: "Uzoefu",
    projects: "Miradi",
    contact: "Wasiliana",
    hireMe: "Niajiri",
  },
  hero: {
    summary:
      "Mwanafunzi wa mwaka wa mwisho wa Shahada ya Sayansi katika Mifumo ya Taarifa katika Chuo Kikuu cha Dodoma, ninayejikita katika kujenga programu za kiwango cha kibiashara, kuchunguza zana za AI, na kufanya kazi katika miundombinu ya wingu (cloud) na mifumo.",
    hireMe: "Niajiri",
    viewProjects: "Ona Miradi",
    downloadCv: "Pakua CV",
    roles: {
      fullStackDeveloper: "Msanidi Programu Kamili",
      systemAdministrator: "Msimamizi wa Mifumo",
      aiDeveloper: "Msanidi wa AI",
      cloudEngineer: "Mhandisi wa Wingu",
      cyberSecurityEnthusiast: "Mpenzi wa Usalama wa Mtandao",
      mobileAppDeveloper: "Msanidi wa Programu za Simu",
      dataAnalyst: "Mchambuzi wa Takwimu",
    },
  },
  about: {
    eyebrow: "Kunihusu",
    title: "Kubadilisha Nadharia za Mifumo ya Taarifa kuwa Programu Halisi",
    description: "Muhtasari wa jinsi ninavyofikiri kuhusu matatizo na ninachokithamini.",
    paragraph1:
      "Mimi ni Benson Wilfred Madila, mwanafunzi wa mwaka wa mwisho ninayesomea Shahada ya Sayansi katika Mifumo ya Taarifa katika Chuo Kikuu cha Dodoma (Natarajia kuhitimu 2026). Ninavutiwa na teknolojia ya kompyuta kwa ujumla — kuanzia kuandika msimbo wa programu ambao watumiaji hutumia moja kwa moja, hadi miundombinu ya wingu na seva zinazoiwezesha kufanya kazi, hadi hatua za usalama zinazoilinda.",
    paragraph2:
      "Mtazamo wangu unaanzia katika kutatua matatizo kwanza: kuelewa mfumo, vikwazo vyake, na watu watakaotumia, kisha kuchagua teknolojia rahisi zaidi inayotimiza kazi vizuri. Mimi ni mtu anayeendelea kujifunza — kwa sasa ninaongeza ujuzi wangu katika majukwaa ya wingu, mbinu za DevOps, na matumizi ya AI.",
    focusAreas: {
      softwareEngineering: { label: "Uhandisi wa Programu", description: "Kujenga mifumo ya kiwango cha kibiashara inayodumu." },
      cloudDevops: { label: "Wingu na DevOps", description: "Kupeleka na kupanua miundombinu kwa uhakika." },
      networking: { label: "Mitandao na Mifumo", description: "Kusanidi na kusimamia mifumo ya kibiashara." },
      ai: { label: "AI na Otomatiki", description: "Kutumia LLMs na ML kutatua matatizo halisi." },
      cyberSecurity: { label: "Usalama wa Mtandao", description: "Kufikiri kama mvamizi ili kujenga mifumo salama zaidi." },
      teamwork: { label: "Ushirikiano na Uongozi", description: "Kushirikiana na timu mbalimbali kufikia matokeo." },
    },
  },
  skills: {
    eyebrow: "Ujuzi wa Kiufundi",
    title: "Zana Ninazotumia Kujenga",
    description: "Zana ninazotumia kazini zinazojumuisha frontend, backend, wingu, usalama, na AI.",
    categories: {
      frontend: "Frontend",
      backend: "Backend",
      databases: "Hifadhidata",
      cloudDevops: "Wingu na DevOps",
      networking: "Mitandao na Mifumo",
      cyberSecurity: "Usalama wa Mtandao",
      ai: "AI",
      mobile: "Simu",
      dataAnalysis: "Uchambuzi wa Takwimu",
    },
  },
  education: {
    degree: "Shahada ya Sayansi katika Mifumo ya Taarifa",
    status: "Mwanafunzi wa Mwaka wa Mwisho",
    graduation: "Inatarajiwa 2026",
    description: "Mwanafunzi wa Mwaka wa Mwisho — ninajenga msingi katika mifumo ya kibiashara, hifadhidata, na uhandisi wa programu.",
  },
  experience: {
    eyebrow: "Uzoefu na Elimu",
    title: "Nilipojifunza na Kufanya Kazi",
    items: {
      tfra: {
        role: "Afisa TEHAMA — Mafunzo kwa Vitendo",
        description:
          "Mafunzo kwa vitendo katika kitengo cha TEHAMA — msaada wa kiufundi, usakinishaji wa programu, utatuzi wa matatizo ya vifaa, msaada wa mtandao, usaidizi wa akaunti za watumiaji, matengenezo ya vifaa vya TEHAMA, uhifadhi nakala, na msaada wa Microsoft Office.",
      },
    },
  },
  projects: {
    eyebrow: "Miradi",
    title: "Vitu Nilivyojenga",
    description: "Mifumo halisi, si mafunzo tu — mifano zaidi inakuja hivi karibuni.",
    code: "Msimbo",
    liveDemo: "Onyesho la Moja kwa Moja",
    repoComingSoon: "Kiungo cha hazina kinakuja hivi karibuni",
    statuses: {
      live: "Hai",
      inProgress: "Inaendelea",
      completed: "Imekamilika",
    },
    items: {
      "ai-resume-screening-system": {
        description:
          "Programu ya wavuti inayotumia Laravel inayofanya uchunguzi na uteuzi wa awali wa wasifu za waombaji kazi ili kulinganisha waombaji na mahitaji ya kazi kiotomatiki.",
      },
      "cafeteria-management-system": {
        description: "Mfumo wa kusimamia shughuli za mkahawa wa chuo — maagizo, bidhaa ghalani, na miamala ya kila siku.",
      },
      "human-resource-information-system": {
        description: "Mfumo wa kusimamia kumbukumbu za wafanyakazi na shughuli kuu za rasilimali watu.",
      },
    },
  },
  contact: {
    eyebrow: "Wasiliana Nami",
    title: "Hebu Tujenge Kitu Pamoja",
    description: "Niko tayari kwa mafunzo kazini, kazi za kujitegemea, na fursa za ushirikiano.",
    namePlaceholder: "Jina lako",
    emailPlaceholder: "Barua pepe yako",
    messagePlaceholder: "Ujumbe wako",
    send: "Tuma Ujumbe",
    sending: "Inatuma...",
    success: "Ujumbe umetumwa — nitakujibu hivi karibuni.",
    error: "Kuna hitilafu imetokea. Tafadhali nitumie barua pepe moja kwa moja kwa",
    validation: {
      name: "Tafadhali weka jina lako",
      email: "Tafadhali weka barua pepe sahihi",
      message: "Ujumbe unapaswa kuwa na angalau herufi 10",
    },
  },
  footer: {
    builtWith: "Imejengwa kwa Next.js na Tailwind CSS.",
  },
};

export const translations = { en, sw };
export type Translations = typeof en;
