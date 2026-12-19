export interface ExperienceEntry {
  period: string;
  organization: string;
  role: string;
  highlights: string[];
}

export type ProjectStatus = "Completed" | "In Progress" | "Experimental";

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  coverImage?: string;
  coverAlt?: string;
  highlights?: string[];
  visualTheme?: "buddy" | "healthsphere" | "money-mentor" | "stackit" | "default";
}

export interface AchievementEntry {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  category: "Hackathon" | "Recognition" | "Certification" | "Open Source";
  detail: string;
  certificateImage?: string;
  verificationUrl?: string;
}

export interface LeadershipEntry {
  role: string;
  organization: string;
  period: string;
  focus: string;
  description: string;
}

export interface TechItem {
  name: string;
  context?: string;
}

export interface CapabilityGroup {
  id: string;
  label: string;
  items: TechItem[];
}

export interface SocialLink {
  id: "linkedin" | "github" | "leetcode" | "x";
  label: string;
  href: string;
}

export interface PortfolioData {
  name: {
    first: string;
    last: string;
    full: string;
  };
  seo: {
    title: string;
    description: string;
  };
  hero: {
    intro: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    portraitSrc: string;
    portraitAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    portraitSrc: string;
    portraitAlt: string;
    education: {
      institution: string;
      degree: string;
      period: string;
      location: string;
    };
    capabilities: CapabilityGroup[];
  };
  experience: {
    eyebrow: string;
    heading: string;
    items: ExperienceEntry[];
  };
  projects: {
    eyebrow: string;
    heading: string;
    items: ProjectEntry[];
  };
  achievements: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: AchievementEntry[];
  };
  leadership: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    items: LeadershipEntry[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    email: string;
    location: string;
    links: SocialLink[];
  };
}

export const portfolioData: PortfolioData = {
  name: {
    first: "Ashmita",
    last: "Goyal",
    full: "Ashmita Goyal",
  },
  seo: {
    title: "Ashmita Goyal",
    description:
      "Portfolio of Ashmita Goyal — third-year B.Tech Data Science undergraduate exploring software development, AI applications, research, and product analytics.",
  },
  hero: {
    intro:
      "I’m a third-year B.Tech Data Science undergraduate who has explored software development, AI applications, research, and product analytics.",
    primaryCtaLabel: "Selected Projects",
    secondaryCtaLabel: "Get in touch",
    portraitSrc: "/images/ashmita-hero-cutout.png",
    portraitAlt: "Ashmita Goyal",
  },
  about: {
    eyebrow: "About",
    heading: "Curiosity across systems, data, and design.",
    paragraphs: [
      "I enjoy building practical software and AI-driven projects — from speech-processing and LLM pipelines to full-stack web applications and product analytics funnels. Working across engineering, machine learning, and data-oriented problem solving lets me turn open-ended ideas into grounded tools people can genuinely use.",
      "Beyond coursework and internships, I actively participate in national and international hackathons across developer communities, collaborating under tight timelines to prototype ideas from scratch. I also contribute on the organizing and leadership side — coordinating hackathons, mentoring peers, and supporting open-source communities.",
    ],
    portraitSrc: "/images/ashmita-about.jpg",
    portraitAlt: "Ashmita Goyal standing portrait",
    education: {
      institution: "Delhi Skill and Entrepreneurship University",
      degree: "B.Tech in Data Science",
      period: "Expected Aug 2028",
      location: "Delhi, India",
    },
    capabilities: [
      {
        id: "ai-ml",
        label: "AI, ML & LLMs",
        items: [
          { name: "Python", context: "Core language for AI pipelines, APIs, and data analysis" },
          { name: "Machine Learning", context: "Supervised modeling, evaluation & adversarial robustness" },
          { name: "Deep Learning", context: "Neural model experimentation and security benchmarks" },
          { name: "Generative AI", context: "Conversational assistants and document synthesis" },
          { name: "LLMs", context: "Local inference & prompt orchestration" },
          { name: "Qwen", context: "Local LLM pipelines at C-DOT and in Buddy" },
          { name: "Llama", context: "Open-weights LLM experimentation" },
          { name: "Whisper", context: "Speech transcription pipelines" },
          { name: "Faster-Whisper", context: "Low-latency streaming ASR at C-DOT and Buddy" },
          { name: "Hugging Face", context: "Pretrained transformers and speech/embedding models" },
          { name: "LangChain", context: "Composable LLM & retrieval chains" },
          { name: "LangGraph", context: "Stateful agentic workflows (Paytm-Raah & RAG)" },
          { name: "RAG", context: "Grounded retrieval over local and clinical documents" },
          { name: "Sentence Transformers", context: "Dense semantic embeddings for retrieval" },
          { name: "Scikit-learn", context: "Preprocessing, classification & tabular ML" },
          { name: "TensorFlow", context: "Model evaluation & adversarial ML research" },
        ],
      },
      {
        id: "web-backend",
        label: "Web & Backend",
        items: [
          { name: "React", context: "Interactive UI applications (StackIt, HealthSphere, SaathiAi)" },
          { name: "Next.js", context: "Full-stack App Router apps (HealthSphere, VoltGuard)" },
          { name: "Node.js", context: "REST backends and real-time services" },
          { name: "TypeScript", context: "Type-safe frontend and full-stack development" },
          { name: "JavaScript", context: "Interactive web applications & scripting" },
          { name: "Flask", context: "Python backend APIs (Buddy, Money Mentor, FundGuard)" },
          { name: "FastAPI", context: "Async Python APIs (Paytm-Raah, SaathiAi)" },
          { name: "Angular", context: "Task management application built at C-DOT" },
          { name: "REST APIs", context: "Service design & client-server integration" },
          { name: "Tailwind CSS", context: "Responsive design systems and UI styling" },
          { name: "Vite", context: "Fast React/TypeScript frontend tooling" },
          { name: "HTML", context: "Semantic web markup" },
          { name: "CSS", context: "Responsive layouts & styling" },
          { name: "Prisma", context: "Type-safe ORM & PostgreSQL schema modeling" },
        ],
      },
      {
        id: "databases-vectors",
        label: "Databases & Vectors",
        items: [
          { name: "PostgreSQL", context: "Relational application storage (HealthSphere)" },
          { name: "MySQL", context: "Relational database querying & schemas" },
          { name: "MongoDB", context: "Document storage for full-stack apps (StackIt)" },
          { name: "SQLite", context: "Embedded relational storage (Paytm-Raah, Buddy)" },
          { name: "SQL", context: "Queries, views, triggers & database design" },
          { name: "ChromaDB", context: "Local vector persistence for Buddy RAG" },
          { name: "FAISS", context: "Dense similarity indexing & vector search" },
          { name: "Vector Databases", context: "Semantic indexing and retrieval pipelines" },
        ],
      },
      {
        id: "data-analytics",
        label: "Data & Analytics",
        items: [
          { name: "Data Analytics", context: "Product funnel & cohort analysis at Race AI" },
          { name: "Data Visualization", context: "Trend storytelling and KPI dashboards" },
          { name: "Mixpanel", context: "Event tracking & conversion funnels at Race AI" },
          { name: "Metabase", context: "Business & product reporting queries at Race AI" },
          { name: "Microsoft Clarity", context: "User behavior & drop-off inspection at Race AI" },
          { name: "Tableau", context: "Exploratory visual dashboards" },
          { name: "Power BI", context: "Structured analytics reporting" },
        ],
      },
      {
        id: "languages-devops",
        label: "Languages & DevOps",
        items: [
          { name: "C", context: "Foundational systems & problem solving" },
          { name: "C++", context: "Data structures, algorithms & competitive coding" },
          { name: "Git", context: "Version control & open-source collaboration" },
          { name: "GitHub", context: "Repositories, pull requests & project maintenance" },
          { name: "Linux", context: "Automation, shell workflows & C-DOT log rotation" },
          { name: "Docker", context: "Containerized full-stack & API setups" },
          { name: "AWS", context: "Cloud deployment & infrastructure familiarity" },
        ],
      },
    ],
  },
  experience: {
    eyebrow: "Experience",
    heading: "Where I’ve contributed",
    items: [
      {
        period: "Oct 2026 – Nov 2026",
        organization: "Race AI",
        role: "Data Analyst Intern",
        highlights: [
          "Analyzed product performance using Mixpanel, Metabase, and Microsoft Clarity, tracking signups, GPU launches, purchases, and revenue.",
          "Evaluated user conversion funnels, marketing campaigns, and payment drop-offs to identify product and growth opportunities.",
        ],
      },
      {
        period: "Jun 2026 – Aug 2026",
        organization: "Centre for Development of Telematics (C-DOT)",
        role: "AI/ML Intern",
        highlights: [
          "Developed modular speech-processing and LLM inference pipelines using Qwen and Whisper/Faster-Whisper for an intelligent voice assistant.",
          "Implemented Linux log rotation automation and developed an Angular-based task management application.",
        ],
      },
      {
        period: "Jun 2025 – Aug 2025",
        organization: "Netaji Subhas University of Technology (NSUT)",
        role: "AI/ML Research Intern",
        highlights: [
          "Conducted research at the Centre of Excellence in AI, focusing on AI security, adversarial robustness, and secure machine learning systems.",
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Selected Projects",
    heading: "Things I’ve built",
    // Add, remove, or reorder entries here — the carousel adapts automatically.
    items: [
      {
        id: "buddy",
        title: "Buddy – Intelligent Voice Assistant",
        status: "Completed",
        description:
          "Python-based voice assistant integrating speech recognition, contextual document retrieval, and desktop and browser automation using Qwen and Faster-Whisper.",
        technologies: [
          "Python",
          "Flask",
          "Faster-Whisper",
          "Qwen",
          "Sentence Transformers",
          "ChromaDB",
          "Linux",
        ],
        githubUrl: "https://github.com/Ashmita1206/AI-VOICE-ASSISTANT",
        highlights: [
          "Converts spoken commands into structured actions using Faster-Whisper speech recognition and local Qwen inference.",
          "Indexes local documents with Sentence Transformers and ChromaDB for grounded contextual Q&A.",
          "Supports desktop and browser automation workflows orchestrated behind a Python/Flask service layer.",
        ],
        visualTheme: "buddy",
      },
      {
        id: "healthsphere",
        title: "HealthSphere – Personal Healthcare Companion",
        status: "Completed",
        description:
          "Full-stack application for health tracking, conversational assistance, document understanding, and personalized insights.",
        technologies: ["Next.js", "Node.js", "PostgreSQL", "Prisma"],
        githubUrl: "https://github.com/Ashmita1206/HealthSphere",
        demoUrl: "https://health-sphere-2lo5.vercel.app/",
        highlights: [
          "Unites personal health metric tracking and longitudinal medical history in a Next.js full-stack experience.",
          "Persists structured records reliably in PostgreSQL via Prisma schemas and Node.js APIs.",
          "Provides conversational assistance and report comprehension tailored to user health documents.",
        ],
        visualTheme: "healthsphere",
      },
      {
        id: "money-mentor",
        title: "Money Mentor – AI Financial Assistant",
        status: "In Progress",
        description:
          "Flask-based financial assistant combining expense tracking with AI-powered conversational guidance using the OpenAI API.",
        technologies: ["Python", "Flask", "OpenAI API"],
        githubUrl: "https://github.com/Ashmita1206/money-mentor",
        highlights: [
          "Pairs everyday expense recording and categorization with conversational budgeting prompts.",
          "Connects a lightweight Python/Flask backend to OpenAI API reasoning for contextual financial explanations.",
        ],
        visualTheme: "money-mentor",
      },
      {
        id: "stackit",
        title: "StackIt – Collaborative Q&A Platform",
        status: "Completed",
        description:
          "Full-stack Q&A platform built for asking questions, sharing technical knowledge, and collaborative learning.",
        technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
        githubUrl: "https://github.com/Ashmita1206/StackIt",
        demoUrl: "https://stack-it-v6rz.vercel.app/",
        highlights: [
          "Enables developers and students to post technical questions, answers, and structured community threads.",
          "Built with React, Tailwind CSS, Node.js, and MongoDB for responsive navigation and persistent threads.",
          "Maintained as an active open-source community project with verified live deployment on Vercel.",
        ],
        visualTheme: "stackit",
      },
    ],
  },
  achievements: {
    eyebrow: "Achievements & Recognition",
    heading: "Competitions, Awards & Certificates",
    subtitle:
      "Verified hackathon podiums, finalist recognitions, and open-source honors — structured to showcase certificate images as they are added.",
    items: [
      {
        id: "cognizance-25",
        title: "3rd Place — Cognizance ’25",
        issuer: "IIT Roorkee",
        date: "2025",
        category: "Hackathon",
        detail: "National podium finish at IIT Roorkee’s annual technical festival.",
      },
      {
        id: "dev-delight-hack",
        title: "5th Place — Dev-Delight Hack",
        issuer: "Dev-Delight (1,000+ Participants)",
        category: "Hackathon",
        detail: "Ranked top 5 across a competitive nationwide hackathon field.",
      },
      {
        id: "hackathon-finalist",
        title: "10× Hackathon Finalist",
        issuer: "Odoo Hackathon, HackSmart, Ascendant Agents & others",
        category: "Recognition",
        detail: "Selected as a finalist across ten national and campus hackathon editions.",
      },
      {
        id: "open-source-honors",
        title: "Open-Source Contributor & Project Admin",
        issuer: "GSSoC, SSoC & StackIt",
        date: "2025 – 2026",
        category: "Open Source",
        detail: "Selected contributor at GSSoC & SSoC (2025) and Project Admin for StackIt (2026).",
      },
    ],
  },
  leadership: {
    eyebrow: "Leadership & Responsibilities",
    heading: "Communities & Campus Roles",
    subtitle:
      "Leading technical societies, organizing hackathons, mentoring open-source contributors, and supporting university placement initiatives.",
    items: [
      {
        role: "Vice President",
        organization: "Geek Room, DSEU",
        period: "2025 – Present",
        focus: "Society Leadership & Technical Events",
        description:
          "Co-led technical events, hackathons, society operations, and member coordination across student developer cohorts.",
      },
      {
        role: "Marketing & Outreach Team",
        organization: "Geek Room",
        period: "2026 – Present",
        focus: "Hackathon Organizing & Community Outreach",
        description:
          "Contributed to community outreach and hackathon organisation, including Code Cubicle 6.0, Global AI Hackathon, Infer-a-Thon, and Vibe-a-thon.",
      },
      {
        role: "Project Admin — StackIt",
        organization: "Open-Source Community",
        period: "2026",
        focus: "Open-Source Maintainer & Mentorship",
        description:
          "Directed issue triage, code reviews, and feature coordination for community contributors building on StackIt.",
      },
      {
        role: "Placement Cell Member",
        organization: "Delhi Skill and Entrepreneurship University (DSEU)",
        period: "2024 – Present",
        focus: "Industry Outreach & Student Readiness",
        description:
          "Supported placement drives, recruiter outreach, and career-focused workshops.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let’s start a conversation.",
    email: "ashmitagoyal1206@gmail.com",
    location: "Delhi, India",
    links: [
      { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ashmita-goyal" },
      { id: "github", label: "GitHub", href: "https://github.com/Ashmita1206" },
      { id: "leetcode", label: "LeetCode", href: "https://leetcode.com/u/Ashmita1206/" },
      { id: "x", label: "X", href: "https://x.com/ashmita_120906" },
    ],
  },
};
