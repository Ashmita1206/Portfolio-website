export type ProjectCategory =
  | "AI / ML"
  | "Web Development"
  | "Backend"
  | "Data Science"
  | "Generative AI / LLMs"
  | "Developer Tools"
  | "Other";

export type ProjectStatus =
  | "Completed"
  | "In Progress"
  | "Experimental"
  | "Archived";

export type ProjectVisualTheme =
  | "buddy"
  | "healthsphere"
  | "money-mentor"
  | "stackit"
  | "ai-ml"
  | "web"
  | "data"
  | "tools"
  | "default";

export interface GitHubRepoItem {
  name: string;
  displayTitle?: string;
  url: string;
  description: string;
  language: string;
  technologies: string[];
  topics: string[];
  categories: ProjectCategory[];
  status: ProjectStatus;
  fork: boolean;
  archived: boolean;
  stars: number;
  updatedAt: string;
  demoUrl?: string;
  coverImage?: string;
  coverAlt?: string;
  visualTheme?: ProjectVisualTheme;
  featuredRank?: number;
  overview?: string;
  problemStatement?: string;
  features?: string[];
  architecture?: string;
}

export interface RepoCatalogMeta {
  displayTitle?: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  summary: string;
  technologies?: string[];
  demoUrl?: string;
  coverImage?: string;
  coverAlt?: string;
  visualTheme?: ProjectVisualTheme;
  featuredRank?: number;
  overview?: string;
  problemStatement?: string;
  features?: string[];
  architecture?: string;
}

/**
 * Curated metadata layer keyed by GitHub repository name.
 * Add screenshots (coverImage), verified live deployment links (demoUrl), categories,
 * statuses, or architectural notes here without editing UI components.
 */
export const REPO_OVERRIDES: Record<string, RepoCatalogMeta> = {
  "AI-VOICE-ASSISTANT": {
    displayTitle: "Buddy – Intelligent Voice Assistant",
    categories: ["AI / ML", "Generative AI / LLMs", "Backend", "Developer Tools"],
    status: "Completed",
    featuredRank: 1,
    visualTheme: "buddy",
    summary:
      "Python-based voice assistant integrating speech recognition, contextual document retrieval, and desktop/browser automation with Qwen and Faster-Whisper.",
    technologies: [
      "Python",
      "Flask",
      "Faster-Whisper",
      "Qwen",
      "Sentence Transformers",
      "ChromaDB",
      "Playwright",
      "SQLite",
      "Linux",
    ],
    overview:
      "Modular intelligent voice assistant combining low-latency speech transcription, local LLM reasoning, vector document retrieval, and desktop/browser automation.",
    problemStatement:
      "Everyday workflows across local files, commands, and browser tasks require stitching speech recognition, private context retrieval, and automation into a single responsive interface.",
    features: [
      "Translates spoken voice commands via Faster-Whisper into Qwen LLM actions.",
      "Retrieves grounded context across user documents using Sentence Transformers and ChromaDB.",
      "Executes desktop commands and browser automation tasks orchestrated behind Flask APIs and Playwright.",
    ],
    architecture:
      "Python & Flask core service decoupling streaming audio capture (Faster-Whisper), semantic retrieval (ChromaDB + SQLite), and local Qwen inference from the web client.",
  },
  HealthSphere: {
    displayTitle: "HealthSphere – Personal Healthcare Companion",
    categories: ["Web Development", "Backend", "Generative AI / LLMs"],
    status: "Completed",
    featuredRank: 2,
    visualTheme: "healthsphere",
    demoUrl: "https://health-sphere-2lo5.vercel.app/",
    summary:
      "Full-stack personal healthcare platform integrating health tracking, longitudinal timelines, report storage, SOS support, and conversational AI guidance.",
    technologies: [
      "React",
      "TypeScript",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Gemini API",
    ],
    overview:
      "Longitudinal healthcare companion uniting personal health records, clinical timelines, prescription tracking, and conversational medical document understanding.",
    problemStatement:
      "Patients accumulate fragmented prescriptions, vitals, and lab documents across clinics without a coherent timeline or plain-language interpretation tool.",
    features: [
      "Personal health tracking and interactive chronological care timelines.",
      "Medical report storage, prescription organization, and emergency SOS locator.",
      "Server-side AI medical Q&A and personalized insights grounded in tracked user context.",
    ],
    architecture:
      "Component-based frontend paired with Node/Express & database persistence layers and server-side Gemini API integration deployed on Vercel.",
  },
  StackIt: {
    displayTitle: "StackIt – Collaborative Q&A Platform",
    categories: ["Web Development", "Backend"],
    status: "Completed",
    featuredRank: 3,
    visualTheme: "stackit",
    demoUrl: "https://stack-it-v6rz.vercel.app/",
    summary:
      "Full-stack collaborative Q&A platform built for asking questions, sharing technical knowledge, and structured community discussions.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    overview:
      "Full-stack technical Q&A workspace enabling developers and students to post questions, collaborate on answers, and build structured topic discussions.",
    problemStatement:
      "Peer developer communities benefit from a focused, lightweight question-and-answer environment with persistent threads and authentication.",
    features: [
      "JWT-based authentication and role-safe user sessions.",
      "Rich question and answer authoring flows with searchable topics.",
      "Active open-source community project with verified live Vercel deployment.",
    ],
    architecture:
      "React and Tailwind CSS client communicating with Node.js/Express REST endpoints backed by MongoDB collections.",
  },
  "money-mentor": {
    displayTitle: "Money Mentor – AI Financial Assistant",
    categories: ["AI / ML", "Generative AI / LLMs", "Backend", "Web Development"],
    status: "In Progress",
    featuredRank: 4,
    visualTheme: "money-mentor",
    summary:
      "Flask-based AI financial assistant combining everyday expense tracking with conversational budgeting guidance via the OpenAI API.",
    technologies: ["Python", "Flask", "TypeScript", "OpenAI API"],
    overview:
      "Personal expense companion combining structured spending logs with conversational financial assistance powered by the OpenAI API.",
    features: [
      "Expense categorization and straightforward spending summaries.",
      "Conversational guidance on financial habits driven by Python/Flask backend prompts.",
    ],
  },
  "Paytm-Raah": {
    displayTitle: "RAAH – Autonomous Payment Intelligence",
    categories: ["AI / ML", "Generative AI / LLMs", "Backend"],
    status: "Completed",
    featuredRank: 5,
    visualTheme: "ai-ml",
    summary:
      "Autonomous UPI payment intelligence and recovery layer built for the Paytm Build for India AI Hackathon using FastAPI, LangGraph, MCP, and SQLite.",
    technologies: ["Python", "FastAPI", "LangGraph", "MCP", "SQLite"],
    overview:
      "Autonomous payment resolution system designed for Paytm Build for India AI Hackathon (Track 3: Autonomous AI Teammates).",
    problemStatement:
      "When bank debits clear without merchant confirmation during QR payments, customers lack visibility and face uncertainty over double-debits and manual support waits.",
    features: [
      "Stateful LangGraph recovery agent correlating transaction telemetry.",
      "Model Context Protocol (MCP) tool layer on FastAPI and SQLite state tracking.",
    ],
    architecture:
      "FastAPI backend hosting LangGraph agent orchestration and MCP tool integrations over lightweight SQLite persistence.",
  },
  VoltGuard: {
    displayTitle: "VoltGuard – EV Auto-QA Platform",
    categories: ["AI / ML", "Generative AI / LLMs", "Web Development", "Data Science"],
    status: "Completed",
    featuredRank: 6,
    visualTheme: "ai-ml",
    summary:
      "AI-assisted quality assurance platform for EV battery swapping networks cross-referencing agent calls against live station telemetry.",
    technologies: ["TypeScript", "React", "Python", "Speech Recognition"],
    overview:
      "Quality assurance and driver-call verification platform built for EV battery swapping operations.",
    problemStatement:
      "Manual QA cannot audit every support call or detect mismatch between agent resolution claims and physical battery station telemetry.",
    features: [
      "Cross-references support agent resolutions against station telemetry state.",
      "Hinglish-aware speech processing and live risk/sentiment monitoring.",
    ],
  },
  SaathiAi: {
    displayTitle: "SaathiAi – Bilingual Voice Community Assistant",
    categories: ["AI / ML", "Generative AI / LLMs", "Web Development", "Backend"],
    status: "Completed",
    featuredRank: 7,
    visualTheme: "ai-ml",
    summary:
      "Voice-first bilingual Hindi and English community access PWA built with FastAPI, React, TypeScript, and Docker.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "Docker", "Speech Recognition"],
    overview:
      "Voice-first bilingual assistant helping underserved users discover government schemes, educational links, and job resources under low-bandwidth conditions.",
    features: [
      "Hindi and English voice interaction with text-to-speech and speech-to-text workflows.",
      "Offline-friendly Progressive Web App structure containerized with Docker.",
    ],
  },
  CleanData: {
    displayTitle: "CleanData (DataForge) – Leak-Free ML Prep",
    categories: ["Data Science", "AI / ML", "Developer Tools"],
    status: "Experimental",
    featuredRank: 8,
    visualTheme: "data",
    summary:
      "Modular, leak-free tabular dataset profiling and preprocessing toolkit built with Python, Pandas, Scikit-learn, and Streamlit.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Streamlit", "Machine Learning"],
    overview:
      "Automated tabular CSV analysis and preprocessing workflow emphasizing strict separation of fit/transform state to prevent data leakage.",
    problemStatement:
      "Data scientists spend 70–80% of project time on repetitive CSV cleaning where accidental fit-on-full-dataset steps cause silent data leakage.",
    features: [
      "Interactive dataset profiling, missing-value diagnostics, and encoding pipelines.",
      "Explainable preprocessing steps built on Scikit-learn transformers.",
    ],
  },
  "Speech-Recognition": {
    displayTitle: "Speech Recognition – Whisper & Classifier",
    categories: ["AI / ML", "Backend", "Developer Tools"],
    status: "Experimental",
    featuredRank: 9,
    visualTheme: "buddy",
    summary:
      "Linux speech recognition system pairing Whisper / Faster-Whisper transcription with a TensorFlow intent classifier and Flask web interface.",
    technologies: ["Python", "Whisper", "Faster-Whisper", "TensorFlow", "Flask", "Librosa", "JavaScript", "Linux"],
    overview:
      "End-to-end speech recognition and classification system developed alongside C-DOT / Linux audio experimentation.",
    features: [
      "Speech-to-text transcription pipeline via Whisper and Faster-Whisper.",
      "Audio preprocessing with Librosa and Yes/No TensorFlow classifier served over Flask.",
    ],
  },
  CityPulse: {
    displayTitle: "CityPulse – Urban Intelligence Dashboard",
    categories: ["Web Development", "Data Science", "Generative AI / LLMs"],
    status: "Completed",
    featuredRank: 10,
    demoUrl: "https://city-pulse-eight.vercel.app",
    visualTheme: "web",
    summary:
      "Real-time urban insights dashboard built for Google Agentic Hackathon 2025 tracking AQI, weather, population data, and city alerts.",
    technologies: ["JavaScript", "HTML", "CSS", "REST APIs", "Vercel"],
    overview:
      "Geolocation-aware city monitoring application unifying air quality index, weather metrics, population telemetry, and civic alerts.",
    features: [
      "Automatic city detection with live WAQI AQI and OpenWeatherMap feeds.",
      "Verified live deployment on Vercel.",
    ],
  },
  "Smart-India-Hackathon-": {
    displayTitle: "EduTrack (Smart India Hackathon)",
    categories: ["Web Development", "Backend"],
    status: "Completed",
    featuredRank: 11,
    demoUrl: "https://smart-india-hackathon-gules.vercel.app",
    visualTheme: "web",
    summary:
      "Student activity tracking and faculty validation platform with certificate uploads and portfolio generation built for Smart India Hackathon.",
    technologies: ["JavaScript", "React", "Node.js", "Vercel"],
    overview:
      "Smart Student Hub empowering students to log verified academic and co-curricular milestones reviewed by faculty.",
  },
  Appnova: {
    displayTitle: "FinLearn (Appnova)",
    categories: ["Web Development", "Data Science"],
    status: "Completed",
    featuredRank: 12,
    demoUrl: "https://appnova-rose.vercel.app",
    visualTheme: "web",
    summary:
      "Interactive beginner stock market and financial literacy learning web interface built with TypeScript.",
    technologies: ["TypeScript", "React", "Tailwind CSS", "Vercel"],
  },
  ProfileSync: {
    categories: ["Web Development", "Backend"],
    status: "Completed",
    visualTheme: "web",
    summary:
      "Centralized student professional profile and achievement tracker built with JavaScript, Node.js, Express, and MongoDB.",
    technologies: ["JavaScript", "HTML", "CSS", "Node.js", "Express.js", "MongoDB"],
  },
  EcoGuard: {
    displayTitle: "EchoGuard – Call Center Auto-QA",
    categories: ["AI / ML", "Web Development", "Backend"],
    status: "Completed",
    visualTheme: "ai-ml",
    summary:
      "AI-powered Auto-QA and coaching dashboard built with TypeScript for call monitoring, scoring, and agent feedback.",
    technologies: ["TypeScript", "React", "REST APIs"],
  },
  "Amazon-ML-Challenge-": {
    categories: ["Data Science", "AI / ML"],
    status: "Experimental",
    visualTheme: "data",
    summary: "Entity resolution and multi-source matching experiments exploring tabular ML pipelines.",
    technologies: ["Python", "Machine Learning", "Pandas", "Scikit-learn"],
  },
  "Machine-Learning-Data-Analysis": {
    categories: ["Data Science", "AI / ML"],
    status: "In Progress",
    visualTheme: "data",
    summary: "Exploratory Jupyter notebooks covering supervised modeling, cleaning, and data analysis.",
    technologies: ["Python", "Jupyter Notebook", "Pandas", "NumPy", "Scikit-learn"],
  },
  "Stock-market-analysis": {
    categories: ["Data Science"],
    status: "Experimental",
    visualTheme: "data",
    summary: "Stock performance exploration for Bajaj Finance Ltd. using Python, Pandas, NumPy, and Jupyter.",
    technologies: ["Python", "Jupyter Notebook", "Pandas", "NumPy"],
  },
  "inventory-database-sql": {
    categories: ["Backend", "Data Science"],
    status: "Completed",
    visualTheme: "tools",
    summary:
      "SQL inventory database implementing normalized tables, views, triggers, stored procedures, and analytical reporting queries.",
    technologies: ["SQL", "TSQL"],
  },
  pglife: {
    categories: ["Web Development"],
    status: "Completed",
    visualTheme: "web",
    summary: "Responsive PG accommodation listing web app built with HTML, CSS, Bootstrap, and JavaScript.",
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
  },
  "summer-analytics-training-": {
    categories: ["Data Science"],
    status: "In Progress",
    visualTheme: "data",
    summary: "Coursework notebooks covering foundational Python analytics and statistical problem sets.",
    technologies: ["Python", "Jupyter Notebook", "Pandas"],
  },
  "netflix-clone": {
    categories: ["Web Development"],
    status: "In Progress",
    visualTheme: "web",
    summary: "Frontend streaming interface layout practice built with semantic HTML and CSS.",
    technologies: ["HTML", "CSS"],
  },
  "Goyal-Trading-Company": {
    categories: ["Web Development", "Other"],
    status: "Experimental",
    visualTheme: "web",
    summary: "Discovery and repository setup for a B2B wholesale apparel web experience.",
    technologies: ["TypeScript"],
  },
  EnterpriseFlow: {
    categories: ["Web Development"],
    status: "Completed",
    visualTheme: "web",
    summary: "Workflow automation dashboard interface built with Next.js, TypeScript, and Tailwind CSS.",
    technologies: ["TypeScript", "Next.js", "Tailwind CSS"],
  },
  PulseOs: {
    categories: ["Web Development", "Backend", "Developer Tools"],
    status: "Completed",
    visualTheme: "tools",
    summary:
      "Full-stack productivity workspace built with React, Node.js, Express, MongoDB — featuring Ashmita's log rotation contribution.",
    technologies: ["JavaScript", "React", "Node.js", "Express.js", "MongoDB", "Linux"],
  },
  kiwiq: {
    categories: ["AI / ML", "Generative AI / LLMs"],
    status: "Experimental",
    visualTheme: "ai-ml",
    summary: "Forked multi-agent LLM orchestration workspace repository.",
    technologies: ["Python", "LLMs"],
  },
  "partner-matchmaker": {
    categories: ["AI / ML", "Developer Tools", "Backend"],
    status: "Experimental",
    visualTheme: "tools",
    summary: "Forked repository exploring typed agent tools over Qdrant hybrid vector search and MCP.",
    technologies: ["TypeScript", "Qdrant", "MCP"],
  },
  "Shadow-trace": {
    categories: ["AI / ML", "Web Development"],
    status: "Experimental",
    visualTheme: "ai-ml",
    summary: "Real-time deepfake and anomaly monitoring web application built with React, FastAPI, and Python.",
    technologies: ["Python", "FastAPI", "React", "PostgreSQL"],
  },
  "Euphoric-2025": {
    categories: ["Web Development"],
    status: "In Progress",
    visualTheme: "web",
    summary: "Event web portal repository built with PHP and web templates.",
    technologies: ["PHP", "HTML", "CSS"],
  },
  "CITY-PULSE-GSSOC": {
    categories: ["Data Science", "Web Development"],
    status: "Completed",
    visualTheme: "data",
    summary: "GSSoC Streamlit city insights dashboard displaying live weather and air quality feeds.",
    technologies: ["Python", "Streamlit"],
  },
  CodeClip: {
    categories: ["Developer Tools", "Web Development"],
    status: "Completed",
    visualTheme: "tools",
    summary: "Open-source client-side coding challenge vault built with HTML, CSS, and JavaScript under GSSoC.",
    technologies: ["HTML", "CSS", "JavaScript"],
  },
  "Quiz-App-": {
    categories: ["Web Development"],
    status: "In Progress",
    visualTheme: "web",
    summary: "Interactive browser-based quiz application in JavaScript.",
    technologies: ["JavaScript", "HTML", "CSS"],
  },
  LearnHub: {
    categories: ["Web Development"],
    status: "Completed",
    visualTheme: "web",
    summary: "Open-source learning platform structuring web development, AI, and DSA resources in TypeScript.",
    technologies: ["TypeScript", "React", "Tailwind CSS"],
  },
  "ISRO-Air-Quality-Monitoring-Project": {
    categories: ["Data Science"],
    status: "Experimental",
    visualTheme: "data",
    summary: "Streamlit web application monitoring air quality trends across Indian cities.",
    technologies: ["Python", "Streamlit", "Pandas"],
  },
  "FundGuard-Project": {
    categories: ["Backend", "Data Science", "AI / ML"],
    status: "Completed",
    visualTheme: "data",
    summary: "Government tender anomaly explorer backed by Python data analysis and a Flask dashboard.",
    technologies: ["Python", "Flask", "HTML", "CSS"],
  },
  "FuelOnGo-app": {
    categories: ["Web Development"],
    status: "In Progress",
    visualTheme: "web",
    summary: "On-demand emergency fuel delivery prototype built with JavaScript.",
    technologies: ["JavaScript"],
  },
};

function buildSnapshotEntry(
  raw: {
    name: string;
    language: string;
    fork: boolean;
    updatedAt: string;
    demoUrl?: string;
    archived?: boolean;
  }
): GitHubRepoItem {
  const meta = REPO_OVERRIDES[raw.name];
  return {
    name: raw.name,
    displayTitle: meta?.displayTitle,
    url: `https://github.com/Ashmita1206/${raw.name}`,
    description: meta?.summary || "Source repository on GitHub.",
    language: raw.language,
    technologies: meta?.technologies ?? [raw.language],
    topics: [],
    categories: meta?.categories ?? ["Other"],
    status: meta?.status ?? "Completed",
    fork: raw.fork,
    archived: raw.archived ?? false,
    stars: 0,
    updatedAt: raw.updatedAt,
    demoUrl: raw.demoUrl ?? meta?.demoUrl,
    coverImage: meta?.coverImage,
    coverAlt: meta?.coverAlt,
    visualTheme: meta?.visualTheme,
    featuredRank: meta?.featuredRank,
    overview: meta?.overview,
    problemStatement: meta?.problemStatement,
    features: meta?.features,
    architecture: meta?.architecture,
  };
}

// Verified snapshot from github.com/Ashmita1206 used gracefully when live GitHub API is unavailable.
export const VERIFIED_GITHUB_FALLBACK: GitHubRepoItem[] = [
  buildSnapshotEntry({ name: "AI-VOICE-ASSISTANT", language: "Python", fork: false, updatedAt: "2026-08-21T17:48:59Z" }),
  buildSnapshotEntry({ name: "HealthSphere", language: "TypeScript", fork: false, updatedAt: "2026-10-23T21:35:04Z", demoUrl: "https://health-sphere-2lo5.vercel.app/" }),
  buildSnapshotEntry({ name: "StackIt", language: "JavaScript", fork: false, updatedAt: "2026-05-29T17:05:30Z", demoUrl: "https://stack-it-v6rz.vercel.app/" }),
  buildSnapshotEntry({ name: "money-mentor", language: "TypeScript", fork: true, updatedAt: "2026-04-11T17:56:11Z" }),
  buildSnapshotEntry({ name: "Paytm-Raah", language: "Python", fork: false, updatedAt: "2026-10-26T18:03:15Z" }),
  buildSnapshotEntry({ name: "VoltGuard", language: "TypeScript", fork: false, updatedAt: "2026-02-01T04:47:40Z" }),
  buildSnapshotEntry({ name: "SaathiAi", language: "Python", fork: false, updatedAt: "2026-02-15T18:15:13Z" }),
  buildSnapshotEntry({ name: "CleanData", language: "Python", fork: false, updatedAt: "2026-09-25T19:38:25Z" }),
  buildSnapshotEntry({ name: "Speech-Recognition", language: "Python", fork: false, updatedAt: "2026-10-10T17:12:21Z" }),
  buildSnapshotEntry({ name: "CityPulse", language: "JavaScript", fork: false, updatedAt: "2025-07-10T16:14:19Z", demoUrl: "https://city-pulse-eight.vercel.app" }),
  buildSnapshotEntry({ name: "Smart-India-Hackathon-", language: "JavaScript", fork: false, updatedAt: "2025-09-14T06:44:58Z", demoUrl: "https://smart-india-hackathon-gules.vercel.app" }),
  buildSnapshotEntry({ name: "Appnova", language: "TypeScript", fork: false, updatedAt: "2026-03-11T15:04:56Z", demoUrl: "https://appnova-rose.vercel.app" }),
  buildSnapshotEntry({ name: "ProfileSync", language: "JavaScript", fork: false, updatedAt: "2026-11-14T16:52:26Z" }),
  buildSnapshotEntry({ name: "Goyal-Trading-Company", language: "TypeScript", fork: true, updatedAt: "2026-12-18T09:07:40Z" }),
  buildSnapshotEntry({ name: "partner-matchmaker", language: "TypeScript", fork: true, updatedAt: "2026-12-02T19:24:55Z" }),
  buildSnapshotEntry({ name: "Amazon-ML-Challenge-", language: "Python", fork: false, updatedAt: "2026-09-27T19:29:22Z" }),
  buildSnapshotEntry({ name: "Machine-Learning-Data-Analysis", language: "Jupyter Notebook", fork: false, updatedAt: "2026-08-04T17:32:54Z" }),
  buildSnapshotEntry({ name: "EnterpriseFlow", language: "TypeScript", fork: true, updatedAt: "2026-06-15T17:55:00Z" }),
  buildSnapshotEntry({ name: "PulseOs", language: "JavaScript", fork: true, updatedAt: "2026-06-11T18:32:16Z" }),
  buildSnapshotEntry({ name: "kiwiq", language: "Python", fork: true, updatedAt: "2026-04-13T18:33:03Z" }),
  buildSnapshotEntry({ name: "EcoGuard", language: "TypeScript", fork: false, updatedAt: "2026-01-31T06:42:43Z" }),
  buildSnapshotEntry({ name: "Shadow-trace", language: "Python", fork: true, updatedAt: "2025-09-20T18:59:36Z" }),
  buildSnapshotEntry({ name: "Euphoric-2025", language: "PHP", fork: true, updatedAt: "2025-08-02T16:26:15Z" }),
  buildSnapshotEntry({ name: "netflix-clone", language: "HTML", fork: false, updatedAt: "2025-07-26T19:15:02Z" }),
  buildSnapshotEntry({ name: "CITY-PULSE-GSSOC", language: "Python", fork: true, updatedAt: "2025-07-24T17:23:59Z" }),
  buildSnapshotEntry({ name: "CodeClip", language: "HTML", fork: true, updatedAt: "2025-07-23T17:39:48Z" }),
  buildSnapshotEntry({ name: "Quiz-App-", language: "JavaScript", fork: true, updatedAt: "2025-07-22T18:41:34Z" }),
  buildSnapshotEntry({ name: "LearnHub", language: "TypeScript", fork: true, updatedAt: "2025-07-15T12:26:19Z" }),
  buildSnapshotEntry({ name: "ISRO-Air-Quality-Monitoring-Project", language: "Python", fork: true, updatedAt: "2025-07-09T13:41:34Z" }),
  buildSnapshotEntry({ name: "FundGuard-Project", language: "HTML", fork: true, updatedAt: "2025-06-30T14:42:36Z" }),
  buildSnapshotEntry({ name: "FuelOnGo-app", language: "JavaScript", fork: true, updatedAt: "2025-06-20T07:57:22Z" }),
  buildSnapshotEntry({ name: "summer-analytics-training-", language: "Jupyter Notebook", fork: false, updatedAt: "2025-05-31T11:39:22Z" }),
  buildSnapshotEntry({ name: "pglife", language: "HTML", fork: false, updatedAt: "2025-05-15T19:14:42Z" }),
  buildSnapshotEntry({ name: "Stock-market-analysis", language: "Jupyter Notebook", fork: false, updatedAt: "2025-05-15T18:48:10Z" }),
  buildSnapshotEntry({ name: "inventory-database-sql", language: "TSQL", fork: false, updatedAt: "2025-05-15T18:27:24Z" }),
];
