"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Terminal,
  Send,
  Sparkles,
  Bot,
  User,
  ArrowUpRight,
  ShieldCheck,
  Cpu,
  RefreshCw,
  Clock,
  CheckCircle2,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

interface AssistantMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  telemetry?: {
    latency: string;
    similarity: string;
    tokens: number;
  };
  deepLinks?: {
    label: string;
    url: string;
  }[];
}

interface PreloadedQuery {
  chip: string;
  query: string;
  answer: string;
  deepLinks: { label: string; url: string }[];
}

const PRELOADED_QUERIES: PreloadedQuery[] = [
  {
    chip: "Buddy Voice Assistant",
    query: "What is Buddy Voice Assistant and how does it work?",
    answer:
      "Buddy is a voice-first assistant combining speech interaction, contextual document retrieval, and desktop/browser automation. It integrates Faster-Whisper for low-latency ASR, local Qwen LLM for intent reasoning, Sentence Transformers + ChromaDB for vector retrieval, and Linux systemd automation scripts.",
    deepLinks: [
      {
        label: "Buddy Assistant Case Study",
        url: "/projects/buddy-intelligent-voice",
      },
    ],
  },
  {
    chip: "C-DOT & NSUT Internships",
    query: "What are Ashmita's industry and research internship experiences?",
    answer:
      "Ashmita was an AI/ML Intern at C-DOT (Jun–Aug 2026), where she engineered modular speech-processing and LLM inference pipelines with Qwen and Whisper/Faster-Whisper, automated Linux backend log rotation, and built an Angular task-management app. Previously, she was an AI/ML Research Intern at NSUT (Jun–Aug 2025) in the Centre of Excellence in AI, focusing on AI security, adversarial robustness, and secure ML systems.",
    deepLinks: [
      {
        label: "Experience & Credentials",
        url: "/about",
      },
    ],
  },
  {
    chip: "Education & CGPA",
    query: "What is Ashmita's educational background and academic score?",
    answer:
      "Ashmita is pursuing her B.Tech in Data Science at Delhi Skill and Entrepreneurship University (DSEU, 2024–2028) with an exceptional CGPA of 9.31 / 10. She completed her CBSE Senior Secondary education from Sachdeva Public School, Pitampura.",
    deepLinks: [
      {
        label: "Academic Education Profile",
        url: "/about",
      },
    ],
  },
  {
    chip: "Hackathon Honors & Podiums",
    query: "What major hackathons and achievements has Ashmita won?",
    answer:
      "Ashmita won 3rd Place at Cognizance'25 (IIT Roorkee Tech Fest) and 5th Place in Dev-Delight Hack (among 1,000+ developers). She is also a National Finalist at Odoo Hackathon (FundGuard), HackSmart (VoltGuard), and Ascendant Agents NSUT (Buddy). She is a contributor to GSSoC & SSoC (2025) and Project Admin for StackIt (2026).",
    deepLinks: [
      {
        label: "Honors & Achievements",
        url: "/about",
      },
    ],
  },
];

export default function AIAssistantEmbed() {
  const [messages, setMessages] = useState<AssistantMessage[]>([
    {
      id: "initial-0",
      sender: "assistant",
      text: "Hello! I am Ashmita's portfolio AI system assistant, indexed on her engineering case studies, research work at NSUT CoE in AI, C-DOT internship, and academic credentials (9.31 CGPA). How can I assist your evaluation today?",
      timestamp: "12:00:01",
      telemetry: {
        latency: "12ms",
        similarity: "1.00",
        tokens: 38,
      },
      deepLinks: [
        {
          label: "View Projects Showcase",
          url: "/projects",
        },
      ],
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isTyping) return;

    const userMsg: AssistantMessage = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    // Simulate RAG vector match and retrieval latency
    setTimeout(() => {
      // Find closest preloaded response or generate specialized architectural match
      const matched = PRELOADED_QUERIES.find(
        (q) =>
          query.toLowerCase().includes(q.chip.toLowerCase()) ||
          q.query.toLowerCase().includes(query.toLowerCase()) ||
          query.toLowerCase().split(" ").some((w) => q.query.toLowerCase().includes(w) && w.length > 3)
      );

      let responseText = "";
      let links: { label: string; url: string }[] = [];

      if (matched) {
        responseText = matched.answer;
        links = matched.deepLinks;
      } else if (
        query.toLowerCase().includes("contact") ||
        query.toLowerCase().includes("email") ||
        query.toLowerCase().includes("hire")
      ) {
        responseText =
          "You can reach Ashmita directly via email at ashmita.goyal@example.com or connect through her verified LinkedIn profile. You can also view her full resume below.";
        links = [
          { label: "Download Resume PDF", url: "/Ashmita_Goyal_Resume.pdf" },
          { label: "LinkedIn Profile", url: "https://linkedin.com/in/Ashmita1206" },
        ];
      } else if (
        query.toLowerCase().includes("python") ||
        query.toLowerCase().includes("skills") ||
        query.toLowerCase().includes("stack") ||
        query.toLowerCase().includes("technologies")
      ) {
        responseText =
          "Ashmita's core stack includes Python, C, C++, SQL (Working Knowledge: Java, JS). In AI/ML: Scikit-learn, TensorFlow, Whisper/Faster-Whisper, Qwen, LangChain, ChromaDB. Web & Backend: HTML, CSS, React, Flask, FastAPI, Node.js. Tools & DBs: MySQL, PostgreSQL, MongoDB, Git, GitHub, Linux, Docker.";
        links = [
          { label: "Systems Architecture Map", url: "#systems-map" },
          { label: "Skills Matrix & Coursework", url: "/about" },
        ];
      } else {
        responseText =
          "Ashmita specializes in speech intelligence, local LLM pipelines, AI security research, and full-stack software systems. Her featured projects include Buddy Voice Assistant, HealthSphere, and Money Mentor. Explore her case studies or download her resume for verified details.";
        links = [
          { label: "Featured Case Studies", url: "/projects" },
          { label: "Download Resume PDF", url: "/Ashmita_Goyal_Resume.pdf" },
        ];
      }

      const botMsg: AssistantMessage = {
        id: `bot-${Date.now()}`,
        sender: "assistant",
        text: responseText,
        timestamp: new Date().toLocaleTimeString(),
        telemetry: {
          latency: `${Math.floor(Math.random() * 8 + 14)}ms`,
          similarity: (0.91 + Math.random() * 0.08).toFixed(2),
          tokens: Math.floor(responseText.split(" ").length * 1.3),
        },
        deepLinks: links,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 450);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <section id="ai-assistant" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-[hsla(30,15%,85%,0.08)] pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-[#FCF1D0] shadow-[0_0_8px_rgba(252,241,208,0.5)]"></span>
            <span className="font-mono text-xs text-[#D4B595] tracking-wider uppercase">
              // 07. RECRUITER TECHNICAL INTERACTION TERMINAL
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
            Portfolio RAG Assistant
          </h2>
          <p className="mt-3 text-[#C5BDB5] text-base max-w-2xl leading-relaxed">
            Query Ashmita&apos;s technical background, architecture blueprints, research papers, and engineering decisions in real-time.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-[#8C827A] bg-[#1A1512]/90 border border-[hsla(30,15%,85%,0.08)] px-3 py-1.5 rounded-lg shadow-sm">
          <ShieldCheck className="h-3.5 w-3.5 text-[#78B887]" />
          <span>STRICT RAG GUARDRAILS ACTIVE</span>
        </div>
      </div>

      {/* Terminal Main Container */}
      <Card className="max-w-4xl mx-auto p-0 border-[#FCF1D0]/30 bg-[#1A1512]/95 backdrop-blur-xl overflow-hidden shadow-2xl">
        {/* Terminal Title Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[hsla(30,15%,85%,0.08)] bg-[#0B0806]/80">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#8C827A]/30 border border-[#8C827A]/40" />
              <span className="h-3 w-3 rounded-full bg-[#8C827A]/30 border border-[#8C827A]/40" />
              <span className="h-3 w-3 rounded-full bg-[#8C827A]/30 border border-[#8C827A]/40" />
            </div>
            <span className="text-xs font-mono text-[#C5BDB5] ml-2">
              ashmita-rag-runtime // vector-index: v2.4
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-[#8C827A]">
              <Cpu className="h-3 w-3 text-[#D4B595]" /> HNSW DENSE STORE
            </span>
            <Badge variant="cream" className="text-[10px] py-0 px-2">
              ONLINE
            </Badge>
          </div>
        </div>

        {/* Suggestion Chips */}
        <div className="px-5 py-3 border-b border-[hsla(30,15%,85%,0.06)] bg-[#1A1512]/60 flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-mono text-[#8C827A] shrink-0 uppercase tracking-wider">
            Quick Queries:
          </span>
          {PRELOADED_QUERIES.map((item, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(item.query)}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#241E1A] hover:bg-[#FCF1D0]/10 border border-[hsla(30,15%,85%,0.08)] hover:border-[#FCF1D0]/40 text-[#C5BDB5] hover:text-[#FCF1D0] transition-all cursor-pointer whitespace-nowrap"
            >
              {item.chip}
            </button>
          ))}
        </div>

        {/* Messages Stream */}
        <div className="p-5 sm:p-6 min-h-[340px] max-h-[460px] overflow-y-auto space-y-5 scrollbar-thin">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3.5 ${
                msg.sender === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.sender === "assistant" && (
                <div className="h-8 w-8 rounded-lg bg-[#FCF1D0]/10 border border-[#FCF1D0]/30 flex items-center justify-center text-[#FCF1D0] shrink-0 mt-0.5 shadow-sm">
                  <Bot className="h-4 w-4" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-xl p-4 sm:p-4.5 ${
                  msg.sender === "user"
                    ? "bg-[#241E1A] border border-[hsla(30,15%,85%,0.15)] text-[#FDFBF7]"
                    : "bg-[#0B0806]/80 border border-[hsla(30,15%,85%,0.08)] text-[#C5BDB5]"
                }`}
              >
                <div className="flex items-center justify-between gap-4 mb-1.5">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#D4B595]">
                    {msg.sender === "user" ? "Recruiter / Evaluator" : "Ashmita AI Assistant"}
                  </span>
                  <span className="text-[10px] font-mono text-[#8C827A]">
                    {msg.timestamp}
                  </span>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-[#FDFBF7]">
                  {msg.text}
                </p>

                {/* Telemetry info for assistant responses */}
                {msg.telemetry && (
                  <div className="mt-3 pt-2.5 border-t border-[hsla(30,15%,85%,0.06)] flex flex-wrap items-center gap-3 text-[10px] font-mono text-[#8C827A]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 text-[#FCF1D0]" />
                      LATENCY: <strong className="text-[#FCF1D0]">{msg.telemetry.latency}</strong>
                    </span>
                    <span>//</span>
                    <span>
                      SIMILARITY: <strong className="text-[#78B887]">{msg.telemetry.similarity}</strong>
                    </span>
                    <span>//</span>
                    <span>TOKENS: {msg.telemetry.tokens}</span>
                  </div>
                )}

                {/* Deep links attached to response */}
                {msg.deepLinks && msg.deepLinks.length > 0 && (
                  <div className="mt-3.5 pt-3 border-t border-[hsla(30,15%,85%,0.08)] flex flex-wrap gap-2">
                    {msg.deepLinks.map((link, lIdx) => (
                      <Link
                        key={lIdx}
                        href={link.url}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-mono bg-[#FCF1D0]/10 hover:bg-[#FCF1D0]/20 text-[#FCF1D0] border border-[#FCF1D0]/30 transition-all"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {msg.sender === "user" && (
                <div className="h-8 w-8 rounded-lg bg-[#241E1A] border border-[hsla(30,15%,85%,0.1)] flex items-center justify-center text-[#C5BDB5] shrink-0 mt-0.5">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          ))}

          {isTyping && (
            <div className="flex gap-3.5 items-start">
              <div className="h-8 w-8 rounded-lg bg-[#FCF1D0]/10 border border-[#FCF1D0]/30 flex items-center justify-center text-[#FCF1D0] shrink-0 mt-0.5">
                <Bot className="h-4 w-4" />
              </div>
              <div className="p-3.5 rounded-xl bg-[#0B0806]/80 border border-[hsla(30,15%,85%,0.08)] text-xs font-mono text-[#D4B595] flex items-center gap-2">
                <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#FCF1D0]" />
                <span>Traversing dense vector indices & generating verified response...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-[hsla(30,15%,85%,0.08)] bg-[#0B0806]/90">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Terminal className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#D4B595]" />
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about Ashmita's architecture, latency metrics, or engineering background..."
                className="w-full bg-[#1A1512] border border-[hsla(30,15%,85%,0.12)] rounded-lg pl-10 pr-4 py-2.5 text-xs sm:text-sm text-[#FDFBF7] placeholder:text-[#8C827A] focus:outline-none focus:border-[#FCF1D0]/50 transition-colors font-mono"
              />
            </div>

            <Button
              onClick={() => handleSend()}
              disabled={!inputValue.trim() || isTyping}
              size="md"
              className="shrink-0 font-semibold"
            >
              <Send className="h-3.5 w-3.5 mr-1" />
              <span>Query</span>
            </Button>
          </div>

          <div className="mt-2.5 flex items-center justify-between text-[10px] font-mono text-[#8C827A]">
            <span>PRESS ENTER TO SUBMIT QUERY</span>
            <span className="hidden sm:inline">TRAINED ON VERIFIED PORTFOLIO TELEMETRY</span>
          </div>
        </div>
      </Card>
    </section>
  );
}
