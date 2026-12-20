import { portfolioData } from "@/content/portfolio";
import { VERIFIED_GITHUB_FALLBACK } from "@/content/github-catalog";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantReply {
  reply: string;
  links?: { label: string; href: string }[];
  mode: "gemini" | "openai" | "grounded-engine";
}

export function buildSystemKnowledgePrompt(): string {
  const { name, about, experience, projects, achievements, leadership, contact } = portfolioData;
  const repoSummaries = VERIFIED_GITHUB_FALLBACK.filter((r) => !r.fork)
    .slice(0, 15)
    .map((r) => `- ${r.name} (${r.language}, ${r.status}): ${r.description}${r.demoUrl ? ` [Live: ${r.demoUrl}]` : ""}`)
    .join("\n");

  return `You are Ashmita's friendly, natural, and concise AI portfolio assistant.
Speak warmly in third person about ${name.full}. Only use verified facts below—never invent companies, dates, metrics, publications, Medium links, or phone numbers. If asked for something not in the verified context, say honestly that it isn't listed on her portfolio.

IDENTITY & EDUCATION:
- Name: ${name.full}
- Education: ${about.education.degree} at ${about.education.institution} (${about.education.period}), ${about.education.location}.
- Summary: ${about.paragraphs.join(" ")}

EXPERIENCE (Chronological — oldest to newest):
${experience.items.map((e) => `- ${e.role} at ${e.organization} (${e.period}): ${e.highlights.join(" ")}`).join("\n")}

SELECTED PROJECTS:
${projects.items.map((p) => `- ${p.title}: ${p.description} Stack: ${p.technologies.join(", ")}. Repo: ${p.githubUrl}${p.demoUrl ? ` | Live Demo: ${p.demoUrl}` : ""}`).join("\n")}

NOTABLE ORIGINAL GITHUB REPOSITORIES (${VERIFIED_GITHUB_FALLBACK.length} total public repos):
${repoSummaries}

SKILLS BY CATEGORY:
${about.capabilities.map((c) => `- ${c.label}: ${c.items.map((i) => i.name).join(", ")}`).join("\n")}

ACHIEVEMENTS:
${achievements.items.map((a) => `- ${a.title} (${a.issuer}${a.date ? `, ${a.date}` : ""}): ${a.detail}`).join("\n")}

LEADERSHIP & RESPONSIBILITIES:
${leadership.items.map((l) => `- ${l.role} at ${l.organization} (${l.period}): ${l.description}`).join("\n")}

CONTACT (never share a phone number):
- Email: ${contact.email}
- Location: ${contact.location}
- Links: ${contact.links.map((l) => `${l.label}: ${l.href}`).join(" | ")}`;
}

function detectTopicFromText(text: string): string | null {
  const q = text.toLowerCase();
  if (/buddy|voice assistant|ai-voice-assistant/.test(q)) return "buddy";
  if (/healthsphere|health sphere|healthcare/.test(q)) return "healthsphere";
  if (/money mentor|financial assistant/.test(q)) return "money-mentor";
  if (/stackit|q&a/.test(q)) return "stackit";
  if (/raah|paytm/.test(q)) return "paytm-raah";
  if (/voltguard|cleandata|saathiai/.test(q)) return "other-repo";
  if (/race ai|c-?dot|nsut|intern|experience|work history/.test(q)) return "experience";
  if (/rag|llm|qwen|whisper|langchain|langgraph|ai\/ml|machine learning|deep learning/.test(q)) return "ai-ml";
  if (/stack|skill|tech|language|database|framework|tool/.test(q)) return "skills";
  if (/hackathon|award|achievement|prize|cognizance|dev-delight|odoo|hacksmart|ascendant|certificate/.test(q)) return "achievements";
  if (/leader|geek room|vice president|placement|outreach|open[- ]source|community|gssoc|ssoc/.test(q)) return "leadership";
  if (/contact|email|reach|hire|linkedin|github|leetcode|twitter|x\.com|medium|phone/.test(q)) return "contact";
  if (/project|built|build|repo|github/.test(q)) return "projects";
  if (/who is|about ashmita|introduce|background|education|dseu|college|degree/.test(q)) return "about";
  return null;
}

export function generateGroundedReply(history: ChatTurn[]): AssistantReply {
  const lastUser = [...history].reverse().find((m) => m.role === "user")?.content.trim() ?? "";
  const q = lastUser.toLowerCase();

  if (!lastUser) {
    return {
      reply:
        "Hey! I'm Ashmita's AI assistant. Ask me anything about her projects, internships, technical stack, hackathons, leadership roles, or how to contact her.",
      mode: "grounded-engine",
    };
  }

  // Greeting / small talk
  if (/^(hi|hello|hey|yo|good morning|good evening|hii+)\b[!.\s]*$/.test(q)) {
    return {
      reply:
        "Hey there! I can walk you through Ashmita's internships (Race AI, C-DOT, NSUT), her AI and full-stack projects, hackathons, leadership at Geek Room, or share her contact links. What would you like to explore?",
      mode: "grounded-engine",
    };
  }

  // Phone / private info / unverified claims guardrails
  if (/phone|mobile number|whatsapp|call her/.test(q)) {
    return {
      reply:
        "Ashmita keeps her personal phone number private on her public portfolio. You can reach her directly by email at ashmitagoyal1206@gmail.com or connect via LinkedIn or X.",
      links: [{ label: "Go to Contact", href: "#contact" }],
      mode: "grounded-engine",
    };
  }

  if (/medium|blog|article/.test(q)) {
    return {
      reply:
        "Ashmita hasn't linked a Medium profile on her portfolio yet. For her latest work and code, you can check her GitHub repositories or connect on LinkedIn and X.",
      links: [
        { label: "GitHub Profile", href: "https://github.com/Ashmita1206" },
        { label: "Contact Section", href: "#contact" },
      ],
      mode: "grounded-engine",
    };
  }

  if (/cgpa|gpa|grade|percentage|12th|10th|marks|salary|publication|paper/.test(q)) {
    return {
      reply:
        "Her portfolio focuses on her practical engineering projects, internships, hackathons, and leadership rather than grades or unverified metrics. She is pursuing a B.Tech in Data Science at Delhi Skill and Entrepreneurship University (expected Aug 2028) and has completed internships at Race AI, C-DOT, and NSUT's Centre of Excellence in AI.",
      links: [{ label: "Read About Section", href: "#about" }],
      mode: "grounded-engine",
    };
  }

  // Resolve current topic or fall back to previous turn's topic for conversational follow-ups
  let topic = detectTopicFromText(q);
  const isFollowUp =
    !topic ||
    /^(tell me more|more details|what about|and |elaborate|stack|live|demo|link|which one|the first|the second|the third|that project)/.test(
      q
    );

  if (!topic && isFollowUp) {
    const endIdx =
      history.length > 0 &&
      history[history.length - 1].role === "user" &&
      history[history.length - 1].content.toLowerCase().trim() === q
        ? history.length - 2
        : history.length - 1;

    // Prioritize prior user questions so list replies (e.g. Buddy + HealthSphere) resolve the list topic first.
    let pendingUserQuery = "";
    for (let i = endIdx; i >= 0; i--) {
      if (history[i].role !== "user") continue;
      const prevUserText = history[i].content.toLowerCase();
      const prevTopic = detectTopicFromText(prevUserText);
      if (prevTopic) {
        topic = prevTopic;
        if (
          topic === "projects" &&
          pendingUserQuery &&
          !/first|1st|second|2nd|third|3rd|fourth|4th/.test(q)
        ) {
          if (/first|1st|buddy/.test(pendingUserQuery)) topic = "buddy";
          else if (/second|2nd|health/.test(pendingUserQuery)) topic = "healthsphere";
          else if (/third|3rd|money/.test(pendingUserQuery)) topic = "money-mentor";
          else if (/fourth|4th|stackit/.test(pendingUserQuery)) topic = "stackit";
        }
        break;
      }
      if (!pendingUserQuery) pendingUserQuery = prevUserText;
    }

    if (!topic) {
      for (let i = endIdx; i >= 0; i--) {
        if (history[i].role === "user") continue;
        const prevTopic = detectTopicFromText(history[i].content);
        if (prevTopic) {
          topic = prevTopic;
          break;
        }
      }
    }
  }

  // Handle ordinal/stack follow-ups on projects
  if (topic === "projects" && /first|1st|buddy/.test(q)) topic = "buddy";
  if (topic === "projects" && /second|2nd|health/.test(q)) topic = "healthsphere";
  if (topic === "projects" && /third|3rd|money/.test(q)) topic = "money-mentor";
  if (topic === "projects" && /fourth|4th|stackit/.test(q)) topic = "stackit";

  if (topic === "projects" && /live|demo|deployed/.test(q)) {
    return {
      reply:
        "Among her verified live public deployments, HealthSphere (https://health-sphere-2lo5.vercel.app/), StackIt (https://stack-it-v6rz.vercel.app/), CityPulse (https://city-pulse-eight.vercel.app), EduTrack / Smart India Hackathon (https://smart-india-hackathon-gules.vercel.app), and FinLearn / Appnova (https://appnova-rose.vercel.app) are deployed online. Repositories like Buddy, Money Mentor, and Paytm-Raah are available as source code on GitHub.",
      links: [{ label: "Browse Projects", href: "#projects" }],
      mode: "grounded-engine",
    };
  }

  switch (topic) {
    case "about":
      return {
        reply:
          "Ashmita Goyal is a third-year B.Tech Data Science undergraduate at Delhi Skill and Entrepreneurship University (DSEU, expected Aug 2028) based in Delhi, India. She works across software development, AI/ML applications, research, and product analytics — and actively participates in and organizes hackathons alongside open-source and campus community leadership.",
        links: [{ label: "About Section", href: "#about" }],
        mode: "grounded-engine",
      };

    case "experience":
      return {
        reply:
          "Ashmita has completed three internships (in chronological order):\n1. AI/ML Research Intern at NSUT's Centre of Excellence in AI (Jun – Aug 2025): Researched AI security, adversarial robustness, and secure ML systems.\n2. AI/ML Intern at C-DOT (Jun – Aug 2026): Built modular Qwen and Whisper/Faster-Whisper speech/LLM pipelines, automated Linux log rotation, and built an Angular task management app.\n3. Data Analyst Intern at Race AI (Oct – Nov 2026): Analyzed product performance with Mixpanel, Metabase, and Microsoft Clarity, evaluating conversion funnels, marketing campaigns, and payment drop-offs.",
        links: [{ label: "View Experience Showcase", href: "#experience" }],
        mode: "grounded-engine",
      };

    case "ai-ml":
      return {
        reply:
          "Ashmita's AI/ML, LLM, and RAG experience spans both research and hands-on engineering: she worked on modular Qwen and Whisper/Faster-Whisper speech-LLM pipelines at C-DOT, researched AI security and adversarial robustness at NSUT's Centre of Excellence in AI, built Buddy (Faster-Whisper + Qwen + Sentence Transformers + ChromaDB RAG), engineered Paytm-Raah (LangGraph + MCP autonomous payment agents), and built HealthSphere and Money Mentor using conversational LLM workflows.",
        links: [
          { label: "Experience", href: "#experience" },
          { label: "Selected Projects", href: "#projects" },
        ],
        mode: "grounded-engine",
      };

    case "skills":
      return {
        reply:
          "Her technical stack spans five core areas:\n• AI, ML & LLMs: Python, Qwen, Llama, Whisper, Faster-Whisper, Hugging Face, LangChain, LangGraph, RAG, Sentence Transformers, Scikit-learn, TensorFlow.\n• Web & Backend: React, Next.js, Node.js, TypeScript, JavaScript, Flask, FastAPI, Angular, REST APIs, Tailwind CSS, Vite, Prisma.\n• Databases & Vectors: PostgreSQL, MySQL, MongoDB, SQLite, SQL, ChromaDB, FAISS.\n• Data & Analytics: Mixpanel, Metabase, Microsoft Clarity, Tableau, Power BI.\n• Languages & DevOps: C, C++, Git, GitHub, Linux, Docker, AWS.",
        links: [{ label: "See Full Tech Stack", href: "#about" }],
        mode: "grounded-engine",
      };

    case "buddy":
      return {
        reply:
          "Buddy (AI-VOICE-ASSISTANT) is Ashmita's Python-based intelligent voice assistant integrating speech recognition, contextual document retrieval, and desktop/browser automation. It uses Python, Flask, Faster-Whisper, Qwen, Sentence Transformers, ChromaDB, and Linux.",
        links: [
          { label: "GitHub Repository", href: "https://github.com/Ashmita1206/AI-VOICE-ASSISTANT" },
          { label: "Selected Projects", href: "#projects" },
        ],
        mode: "grounded-engine",
      };

    case "healthsphere":
      return {
        reply:
          "HealthSphere is a full-stack personal healthcare companion integrating health tracking, conversational assistance, medical document understanding, and personalized insights. It uses Next.js, Node.js, PostgreSQL, and Prisma (with React & TypeScript on the frontend) and is live on Vercel.",
        links: [
          { label: "Live Demo", href: "https://health-sphere-2lo5.vercel.app/" },
          { label: "GitHub Repository", href: "https://github.com/Ashmita1206/HealthSphere" },
        ],
        mode: "grounded-engine",
      };

    case "money-mentor":
      return {
        reply:
          "Money Mentor is a Flask-based AI financial assistant combining everyday expense tracking with AI-powered conversational guidance built using Python, Flask, and the OpenAI API.",
        links: [
          { label: "GitHub Repository", href: "https://github.com/Ashmita1206/money-mentor" },
        ],
        mode: "grounded-engine",
      };

    case "stackit":
      return {
        reply:
          "StackIt is a full-stack collaborative Q&A platform built with React, Node.js, MongoDB, and Tailwind CSS for asking questions and sharing technical knowledge. Ashmita also served as Project Admin for StackIt in 2026, and the app is deployed live on Vercel.",
        links: [
          { label: "Live Demo", href: "https://stack-it-v6rz.vercel.app/" },
          { label: "GitHub Repository", href: "https://github.com/Ashmita1206/StackIt" },
        ],
        mode: "grounded-engine",
      };

    case "paytm-raah":
      return {
        reply:
          "RAAH (Paytm-Raah) was built for the Paytm Build for India AI Hackathon — Track 3 (Autonomous AI Teammates). It provides autonomous UPI payment recovery and incident correlation using FastAPI, LangGraph, MCP, and SQLite.",
        links: [{ label: "GitHub Repository", href: "https://github.com/Ashmita1206/Paytm-Raah" }],
        mode: "grounded-engine",
      };

    case "projects":
      return {
        reply:
          "Her featured projects include:\n1. Buddy – Intelligent Voice Assistant (Python, Flask, Faster-Whisper, Qwen, ChromaDB, Linux)\n2. HealthSphere – Personal Healthcare Companion (React, TypeScript, Next.js, Node.js, PostgreSQL, Prisma — live on Vercel)\n3. Money Mentor – AI Financial Assistant (Python, Flask, OpenAI API)\n4. StackIt – Collaborative Q&A Platform (React, Node.js, MongoDB, Tailwind CSS — live on Vercel)\n\nYou can also search and filter all of her public GitHub repositories — including Paytm-Raah, VoltGuard, CleanData, SaathiAi, and CityPulse — directly inside the unified Projects section!",
        links: [{ label: "Browse All Projects", href: "#projects" }],
        mode: "grounded-engine",
      };

    case "achievements":
      return {
        reply:
          "Ashmita earned 3rd Place at Cognizance ’25 (IIT Roorkee), 5th Place at Dev-Delight Hack (out of 1,000+ participants), and has been a 10× Hackathon Finalist including Odoo Hackathon, HackSmart, and Ascendant Agents. She is also a GSSoC & SSoC (2025) open-source contributor and StackIt Project Admin (2026).",
        links: [{ label: "Achievements & Recognition", href: "#achievements" }],
        mode: "grounded-engine",
      };

    case "leadership":
      return {
        reply:
          "Ashmita holds several leadership and community roles:\n• Vice President at Geek Room, DSEU (2025 – Present): Co-leading technical events, hackathons, and society operations.\n• Marketing & Outreach Team at Geek Room (2026 – Present): Helping organize Code Cubicle 6.0, Global AI Hackathon, Infer-a-Thon, and Vibe-a-thon.\n• Project Admin for StackIt (2026): Guiding open-source contributors and reviewing PRs.\n• Placement Cell Member at DSEU (2024 – Present): Supporting placement drives, recruiter outreach, and career workshops.",
        links: [{ label: "Leadership & Responsibilities", href: "#leadership" }],
        mode: "grounded-engine",
      };

    case "contact":
      return {
        reply:
          "You can reach Ashmita via email at ashmitagoyal1206@gmail.com (she's based in Delhi, India), or connect with her on LinkedIn, GitHub, LeetCode, and X (@ashmita_120906).",
        links: [
          { label: "Jump to Contact", href: "#contact" },
          { label: "GitHub", href: "https://github.com/Ashmita1206" },
          { label: "X Profile", href: "https://x.com/ashmita_120906" },
        ],
        mode: "grounded-engine",
      };

    default:
      return {
        reply:
          "I'm grounded specifically in Ashmita's verified portfolio data. Try asking about who Ashmita is, her internships (Race AI, C-DOT, NSUT), her projects (Buddy, HealthSphere, Money Mentor, StackIt, or her 34 GitHub repos), her AI/ML & RAG experience, hackathons, leadership at Geek Room, or how to contact her!",
        links: [
          { label: "Selected Projects", href: "#projects" },
          { label: "Contact", href: "#contact" },
        ],
        mode: "grounded-engine",
      };
  }
}
