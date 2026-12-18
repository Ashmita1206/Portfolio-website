export interface ExperienceEntry {
  period: string;
  organization: string;
  role: string;
  highlights: string[];
}

export interface ProjectEntry {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  demoUrl?: string;
  visualTheme: "buddy" | "healthsphere" | "money-mentor" | "stackit";
}

export interface AchievementEntry {
  title: string;
  detail: string;
}

export interface LeadershipEntry {
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface CapabilityGroup {
  id: string;
  label: string;
  items: string[];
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
  achievementsAndLeadership: {
    eyebrow: string;
    heading: string;
    achievements: AchievementEntry[];
    leadership: LeadershipEntry[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    email: string;
    location: string;
    links: {
      label: string;
      href: string;
    }[];
  };
}

export const portfolioData: PortfolioData = {
  name: {
    first: "ASHMITA",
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
      "Whether I am structuring speech-to-action pipelines, investigating adversarial robustness in machine learning models, or mapping user conversion funnels, I enjoy work where clear thinking turns into something people can genuinely use.",
      "Alongside internships and building software projects, I spend time mentoring peers through student developer communities and contributing to open-source engineering.",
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
        id: "ai-speech",
        label: "AI & Speech",
        items: [
          "Qwen",
          "Whisper / Faster-Whisper",
          "RAG",
          "LangChain",
          "LangGraph",
          "Sentence Transformers",
          "Scikit-learn",
          "TensorFlow",
        ],
      },
      {
        id: "web-backend",
        label: "Web & Backend",
        items: ["React", "Next.js", "Node.js", "Flask", "FastAPI", "Angular", "HTML", "CSS"],
      },
      {
        id: "languages-data",
        label: "Languages & Databases",
        items: ["Python", "C++", "C", "SQL", "PostgreSQL", "MySQL", "MongoDB", "ChromaDB"],
      },
      {
        id: "analytics-tools",
        label: "Analytics & Tools",
        items: ["Mixpanel", "Metabase", "Microsoft Clarity", "Git", "GitHub", "Linux"],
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
    items: [
      {
        id: "buddy",
        title: "Buddy – Intelligent Voice Assistant",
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
        visualTheme: "buddy",
      },
      {
        id: "healthsphere",
        title: "HealthSphere – Personal Healthcare Companion",
        description:
          "Full-stack application for health tracking, conversational assistance, document understanding, and personalized insights.",
        technologies: ["Next.js", "Node.js", "PostgreSQL", "Prisma"],
        githubUrl: "https://github.com/Ashmita1206/HealthSphere",
        demoUrl: "https://health-sphere-2lo5.vercel.app/",
        visualTheme: "healthsphere",
      },
      {
        id: "money-mentor",
        title: "Money Mentor – AI Financial Assistant",
        description:
          "Flask-based financial assistant combining expense tracking with AI-powered conversational guidance using the OpenAI API.",
        technologies: ["Python", "Flask", "OpenAI API"],
        githubUrl: "https://github.com/Ashmita1206/money-mentor",
        visualTheme: "money-mentor",
      },
      {
        id: "stackit",
        title: "StackIt – Collaborative Q&A Platform",
        description:
          "Full-stack Q&A platform built for asking questions, sharing technical knowledge, and collaborative learning.",
        technologies: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
        githubUrl: "https://github.com/Ashmita1206/StackIt",
        demoUrl: "https://stack-it-v6rz.vercel.app/",
        visualTheme: "stackit",
      },
    ],
  },
  achievementsAndLeadership: {
    eyebrow: "Recognition & Community",
    heading: "Achievements & Leadership",
    achievements: [
      {
        title: "3rd Place — Cognizance ’25, IIT Roorkee",
        detail: "National podium finish at IIT Roorkee’s annual technical festival.",
      },
      {
        title: "5th Place — Dev-Delight Hack",
        detail: "Placed top 5 among 1,000+ participants.",
      },
      {
        title: "10× Hackathon Finalist",
        detail: "Finalist across Odoo Hackathon, HackSmart, Ascendant Agents, and others.",
      },
      {
        title: "Open-Source Contributor & Project Admin",
        detail: "Contributor at GSSoC & SSoC (2025); StackIt Project Admin (2026).",
      },
    ],
    leadership: [
      {
        role: "Vice President",
        organization: "Geek Room, DSEU",
        period: "2025 – Present",
        description:
          "Co-led technical events, hackathons, society operations, and member coordination.",
      },
      {
        role: "Marketing & Outreach Team",
        organization: "Geek Room",
        period: "2026 – Present",
        description:
          "Contributed to community outreach and hackathon organisation, including Code Cubicle 6.0, Global AI Hackathon, Infer-a-Thon, and Vibe-a-thon.",
      },
      {
        role: "Placement Cell Member",
        organization: "DSEU",
        period: "2024 – Present",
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
      { label: "LinkedIn", href: "https://www.linkedin.com/in/ashmita-goyal" },
      { label: "GitHub", href: "https://github.com/Ashmita1206" },
      { label: "LeetCode", href: "https://leetcode.com/u/Ashmita1206/" },
    ],
  },
};
