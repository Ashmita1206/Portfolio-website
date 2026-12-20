import React from "react";
import {
  siPython,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siNodedotjs,
  siFlask,
  siFastapi,
  siAngular,
  siHtml5,
  siCss,
  siTailwindcss,
  siVite,
  siPrisma,
  siMongodb,
  siPostgresql,
  siMysql,
  siSqlite,
  siExpress,
  siBootstrap,
  siStreamlit,
  siGnubash,
  siJupyter,
  siPhp,
  siPytorch,
  siVercel,
  siFirebase,
  siGooglegemini,
  siLangchain,
  siLanggraph,
  siHuggingface,
  siScikitlearn,
  siTensorflow,
  siPandas,
  siNumpy,
  siGit,
  siGithub,
  siLinux,
  siDocker,
  siMixpanel,
  siMetabase,
  siC,
  siCplusplus,
  siMeta,
  siAlibabacloud,
  siX,
  siLeetcode,
  type SimpleIcon,
} from "simple-icons";
import {
  AudioLines,
  BarChart3,
  Bot,
  Brain,
  Cloud,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Layers,
  Network,
  PieChart,
  Search,
  Shield,
  Sparkles,
  Terminal,
  Waypoints,
} from "lucide-react";

const SIMPLE_ICON_MAP: Record<string, { icon: SimpleIcon; color?: string }> = {
  Python: { icon: siPython },
  JavaScript: { icon: siJavascript, color: "#C9A500" },
  TypeScript: { icon: siTypescript },
  React: { icon: siReact, color: "#0891B2" },
  "Next.js": { icon: siNextdotjs },
  "Node.js": { icon: siNodedotjs },
  Flask: { icon: siFlask },
  FastAPI: { icon: siFastapi },
  Angular: { icon: siAngular, color: "#DD0031" },
  HTML: { icon: siHtml5 },
  CSS: { icon: siCss },
  "Tailwind CSS": { icon: siTailwindcss, color: "#0284C7" },
  Vite: { icon: siVite },
  Prisma: { icon: siPrisma },
  MongoDB: { icon: siMongodb },
  PostgreSQL: { icon: siPostgresql },
  MySQL: { icon: siMysql },
  SQLite: { icon: siSqlite },
  Express: { icon: siExpress },
  "Express.js": { icon: siExpress },
  Bootstrap: { icon: siBootstrap },
  Streamlit: { icon: siStreamlit },
  Shell: { icon: siGnubash },
  "Jupyter Notebook": { icon: siJupyter },
  PHP: { icon: siPhp },
  PyTorch: { icon: siPytorch },
  Vercel: { icon: siVercel },
  Firebase: { icon: siFirebase },
  Gemini: { icon: siGooglegemini },
  "Gemini API": { icon: siGooglegemini },
  LangChain: { icon: siLangchain, color: "#1C3C3C" },
  LangGraph: { icon: siLanggraph, color: "#1C3C3C" },
  "Hugging Face": { icon: siHuggingface, color: "#C98A00" },
  "Scikit-learn": { icon: siScikitlearn },
  TensorFlow: { icon: siTensorflow },
  Pandas: { icon: siPandas },
  NumPy: { icon: siNumpy },
  Git: { icon: siGit },
  GitHub: { icon: siGithub },
  Linux: { icon: siLinux, color: "#333333" },
  Docker: { icon: siDocker, color: "#2496ED" },
  Mixpanel: { icon: siMixpanel },
  Metabase: { icon: siMetabase },
  C: { icon: siC, color: "#4A6FA5" },
  "C++": { icon: siCplusplus },
  Llama: { icon: siMeta },
  Qwen: { icon: siAlibabacloud, color: "#6D3DF2" },
  X: { icon: siX },
  LeetCode: { icon: siLeetcode },
};

export function TechIcon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
  const brand = SIMPLE_ICON_MAP[name];
  if (brand) {
    const fill = brand.color || `#${brand.icon.hex}`;
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={className}
        style={{ color: fill }}
        fill="currentColor"
      >
        <path d={brand.icon.path} />
      </svg>
    );
  }

  switch (name) {
    case "Whisper":
    case "Faster-Whisper":
    case "Speech Recognition":
    case "Librosa":
      return <AudioLines aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "RAG":
      return <Search aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "Sentence Transformers":
      return <Waypoints aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "Machine Learning":
      return <Brain aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "Deep Learning":
      return <Network aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "AI Security":
    case "Adversarial Robustness":
      return <Shield aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "Generative AI":
      return <Sparkles aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "LLMs":
    case "AI/LLMs":
    case "OpenAI API":
    case "MCP":
      return <Bot aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "ChromaDB":
    case "FAISS":
    case "Qdrant":
    case "Vector Databases":
    case "SQL":
    case "TSQL":
      return <Database aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "REST APIs":
      return <GitBranch aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "Playwright":
    case "Linux Log Rotation":
      return <Terminal aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "GPU Telemetry":
      return <Cpu aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "AWS":
      return <Cloud aria-hidden="true" className={`${className} text-[#D97706]`} />;
    case "Tableau":
      return <BarChart3 aria-hidden="true" className={`${className} text-[#E97627]`} />;
    case "Power BI":
      return <PieChart aria-hidden="true" className={`${className} text-[#C99700]`} />;
    case "Microsoft Clarity":
      return <Eye aria-hidden="true" className={`${className} text-[#0078D4]`} />;
    case "Data Analytics":
      return <BarChart3 aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    case "Data Visualization":
      return <Layers aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
    default:
      return <Sparkles aria-hidden="true" className={`${className} text-[#8A4E57]`} />;
  }
}

export function BrandSocialIcon({
  id,
  className = "h-3.5 w-3.5",
}: {
  id: "linkedin" | "github" | "leetcode" | "x";
  className?: string;
}) {
  if (id === "x") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d={siX.path} />
      </svg>
    );
  }
  if (id === "github") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d={siGithub.path} />
      </svg>
    );
  }
  if (id === "leetcode") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d={siLeetcode.path} />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
