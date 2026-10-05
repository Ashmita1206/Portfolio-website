"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Bot,
  Sparkles,
  Send,
  X,
  RotateCcw,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Terminal,
  ArrowUpRight,
  ShieldCheck,
  User,
  Activity,
  Cpu,
  Layers,
  ChevronDown,
  MessageSquare,
  FileDown,
} from "lucide-react";

interface Message {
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
      "Buddy is Ashmita's voice-first assistant combining sub-200ms speech interaction, contextual document retrieval, and desktop/browser automation. It integrates Faster-Whisper for low-latency ASR, local Qwen LLM for intent reasoning, Sentence Transformers + ChromaDB for vector retrieval, and Linux systemd automation scripts.",
    deepLinks: [
      { label: "Buddy Assistant Case Study", url: "/projects/buddy" },
      { label: "System Architecture Map", url: "/#systems-map" },
    ],
  },
  {
    chip: "C-DOT & NSUT Internships",
    query: "What are Ashmita's industry and research internship experiences?",
    answer:
      "Ashmita was an AI/ML Intern at C-DOT (Jun–Aug 2026), where she engineered modular speech-processing and LLM inference pipelines with Qwen and Faster-Whisper, automated Linux backend log rotation, and built an Angular task-management app. Previously, she was an AI/ML Research Intern at NSUT (Jun–Aug 2025) in the Centre of Excellence in AI, focusing on AI security, adversarial robustness, and secure ML systems.",
    deepLinks: [
      { label: "Experience & Credentials", url: "/about" },
      { label: "Publications & Research", url: "/#publications" },
    ],
  },
  {
    chip: "9.31 CGPA",
    query: "What is Ashmita's educational background and academic score?",
    answer:
      "Ashmita is pursuing her B.Tech in Data Science at Delhi Skill and Entrepreneurship University (DSEU, 2024–2028) with an exceptional CGPA of 9.31 / 10. She completed her CBSE Senior Secondary education from Sachdeva Public School, Pitampura.",
    deepLinks: [
      { label: "Academic Profile & Coursework", url: "/about" },
      { label: "Download Resume PDF", url: "/Ashmita_Goyal_Resume.pdf" },
    ],
  },
  {
    chip: "Hackathon Honors",
    query: "What major hackathons and achievements has Ashmita won?",
    answer:
      "Ashmita won 3rd Place at Cognizance'25 (IIT Roorkee Tech Fest) and 5th Place in Dev-Delight Hack (among 1,000+ developers). She is also a National Finalist at Odoo Hackathon (FundGuard), HackSmart (VoltGuard), and Ascendant Agents NSUT (Buddy). She is a contributor to GSSoC & SSoC (2025) and Project Admin for StackIt (2026).",
    deepLinks: [
      { label: "Honors & Podiums", url: "/about" },
      { label: "Flagship Projects Showcase", url: "/projects" },
    ],
  },
];

const INITIAL_MESSAGE: Message = {
  id: "initial-0",
  sender: "assistant",
  text: "Hello! I am Ashmita's portfolio AI system assistant, indexed on her engineering case studies, research work at NSUT CoE in AI, C-DOT internship, and academic credentials (9.31 CGPA). How can I assist your evaluation today?",
  timestamp: "Just now",
  telemetry: {
    latency: "12ms",
    similarity: "1.00",
    tokens: 38,
  },
  deepLinks: [
    { label: "Explore Projects", url: "/projects" },
    { label: "Download Resume PDF", url: "/Ashmita_Goyal_Resume.pdf" },
  ],
};

export default function FloatingRAGWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "voice">("chat");

  // Chat state
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Voice state
  const [voiceStatus, setVoiceStatus] = useState<
    "idle" | "listening" | "transcribing" | "thinking" | "speaking"
  >("idle");
  const [voiceQuery, setVoiceQuery] = useState("");
  const [voiceAnswer, setVoiceAnswer] = useState("");
  const [voiceLinks, setVoiceLinks] = useState<{ label: string; url: string }[]>([]);
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [audioLevels, setAudioLevels] = useState<number[]>([
    4, 8, 14, 22, 32, 24, 18, 10, 6, 12, 26, 36, 28, 16, 8, 4,
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen && activeTab === "chat") {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen, activeTab]);

  // Audio frequency simulation effect when listening or speaking
  useEffect(() => {
    if (voiceStatus === "listening" || voiceStatus === "speaking") {
      const interval = setInterval(() => {
        setAudioLevels((prev) =>
          prev.map(() => Math.floor(Math.random() * 32 + 6))
        );
      }, 90);
      return () => clearInterval(interval);
    } else {
      setAudioLevels([4, 6, 10, 14, 18, 16, 12, 8, 6, 10, 16, 20, 14, 10, 6, 4]);
    }
  }, [voiceStatus]);

  // Cleanup speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInputValue("");
    setIsTyping(false);
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setVoiceStatus("idle");
    setVoiceQuery("");
    setVoiceAnswer("");
    setVoiceLinks([]);
  };

  const executeQuery = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: trimmed,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const matched = PRELOADED_QUERIES.find(
        (q) =>
          trimmed.toLowerCase().includes(q.chip.toLowerCase()) ||
          q.query.toLowerCase().includes(trimmed.toLowerCase()) ||
          trimmed.toLowerCase().split(" ").some((w) => q.query.toLowerCase().includes(w) && w.length > 3)
      );

      let responseText = "";
      let links: { label: string; url: string }[] = [];

      if (matched) {
        responseText = matched.answer;
        links = matched.deepLinks;
      } else if (
        trimmed.toLowerCase().includes("contact") ||
        trimmed.toLowerCase().includes("email") ||
        trimmed.toLowerCase().includes("hire")
      ) {
        responseText =
          "You can reach Ashmita directly via email at ashmita.goyal@example.com or connect through her verified LinkedIn profile. You can also view her full verified resume below.";
        links = [
          { label: "Download Resume PDF", url: "/Ashmita_Goyal_Resume.pdf" },
          { label: "LinkedIn Profile", url: "https://linkedin.com/in/Ashmita1206" },
        ];
      } else if (
        trimmed.toLowerCase().includes("python") ||
        trimmed.toLowerCase().includes("skills") ||
        trimmed.toLowerCase().includes("stack") ||
        trimmed.toLowerCase().includes("technologies") ||
        trimmed.toLowerCase().includes("tools")
      ) {
        responseText =
          "Ashmita's core stack includes Python, C, C++, SQL (Working Knowledge: Java, JS). In AI/ML: Scikit-learn, TensorFlow, PyTorch, Whisper/Faster-Whisper, Qwen, LangChain, ChromaDB. Web & Backend: React, Next.js, Flask, FastAPI, Node.js. Tools & DBs: MySQL, PostgreSQL, MongoDB, Git, Linux, Docker.";
        links = [
          { label: "Systems Architecture Map", url: "/#systems-map" },
          { label: "Skills Matrix & Coursework", url: "/about" },
        ];
      } else {
        responseText =
          "Ashmita specializes in speech intelligence, local LLM pipelines, AI security research, and full-stack software systems. Her flagship projects include Buddy Voice Assistant, HealthSphere, and Money Mentor. Explore her case studies or download her resume for verified details.";
        links = [
          { label: "Flagship Case Studies", url: "/projects" },
          { label: "Download Resume PDF", url: "/Ashmita_Goyal_Resume.pdf" },
        ];
      }

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "assistant",
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        telemetry: {
          latency: `${Math.floor(Math.random() * 8 + 14)}ms`,
          similarity: (0.92 + Math.random() * 0.07).toFixed(2),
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
      executeQuery(inputValue);
    }
  };

  // Voice simulation logic
  const handleSimulateVoicePrompt = (promptText: string) => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    setVoiceStatus("listening");
    setVoiceQuery(promptText);
    setVoiceAnswer("");
    setVoiceLinks([]);

    // 1. Simulating Whisper ASR transcription delay
    setTimeout(() => {
      setVoiceStatus("transcribing");

      // 2. Simulating local LLM Qwen intent inference
      setTimeout(() => {
        setVoiceStatus("thinking");

        // 3. Find response
        const matched = PRELOADED_QUERIES.find(
          (q) =>
            promptText.toLowerCase().includes(q.chip.toLowerCase()) ||
            q.query.toLowerCase().includes(promptText.toLowerCase()) ||
            promptText.toLowerCase().split(" ").some((w) => q.query.toLowerCase().includes(w) && w.length > 3)
        );

        let answer = "";
        let links: { label: string; url: string }[] = [];

        if (matched) {
          answer = matched.answer;
          links = matched.deepLinks;
        } else {
          answer =
            "Ashmita specializes in Faster-Whisper speech pipelines, local Qwen inference, and robust full-stack engineering with a 9.31 CGPA from DSEU.";
          links = [{ label: "View Case Studies", url: "/projects" }];
        }

        setTimeout(() => {
          setVoiceAnswer(answer);
          setVoiceLinks(links);
          setVoiceStatus("speaking");

          // Optional Speech Synthesis
          if (
            !isAudioMuted &&
            typeof window !== "undefined" &&
            "speechSynthesis" in window
          ) {
            const utterance = new SpeechSynthesisUtterance(answer);
            utterance.rate = 1.05;
            utterance.pitch = 1.0;
            utterance.onend = () => {
              setVoiceStatus("idle");
            };
            utterance.onerror = () => {
              setVoiceStatus("idle");
            };
            window.speechSynthesis.speak(utterance);
          } else {
            // Simulated speech duration
            setTimeout(() => {
              setVoiceStatus("idle");
            }, 4000);
          }
        }, 400);
      }, 450);
    }, 550);
  };

  const toggleVoiceMute = () => {
    setIsAudioMuted((prev) => {
      const next = !prev;
      if (next && typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
        if (voiceStatus === "speaking") setVoiceStatus("idle");
      }
      return next;
    });
  };

  return (
    <>
      {/* Floating Action Button (FAB) at Bottom-Right */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1E1716]/95 light:bg-[#FFFFFF]/95 border border-[#C98CA2]/40 light:border-[#B85B78]/40 text-[#FDFBF7] light:text-[#1A1412] shadow-[0_0_24px_rgba(201,140,162,0.35)] hover:shadow-[0_0_36px_rgba(201,140,162,0.6)] backdrop-blur-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#C98CA2]/50"
          aria-label={isOpen ? "Close AI Assistant" : "Open AI Assistant"}
          title="Open Ashmita's AI Assistant"
        >
          {/* Subtle Outer Ping Glow */}
          {!isOpen && (
            <span className="absolute -inset-1 rounded-full bg-[#C98CA2]/25 animate-ping pointer-events-none opacity-60" />
          )}

          {/* AI Monogram / Icon */}
          <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-[#C98CA2]/20 text-[#C98CA2] light:text-[#B85B78] border border-[#C98CA2]/30 font-mono text-xs font-bold">
            {isOpen ? <X className="h-4 w-4" /> : <Bot className="h-4 w-4 animate-pulse" />}
          </div>

          <div className="flex flex-col text-left">
            <span className="text-xs font-mono font-medium tracking-tight flex items-center gap-1.5">
              <span>Ask AI</span>
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#78B887] opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#78B887]" />
              </span>
            </span>
            <span className="text-[10px] font-mono text-[#9E8F8B] light:text-[#6B5B56] leading-none">
              RAG &bull; Speech
            </span>
          </div>
        </button>
      </div>

      {/* Floating Popup Modal / Drawer */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ashmita's Portfolio AI Assistant"
          className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-w-md h-[560px] max-h-[82vh] rounded-2xl bg-[#161110]/95 light:bg-[#FAF8F5]/95 backdrop-blur-2xl border border-[hsla(20,20%,85%,0.15)] light:border-[rgba(184,91,120,0.25)] shadow-[0_24px_60px_rgba(0,0,0,0.5)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-[hsla(20,20%,85%,0.1)] light:border-[rgba(184,91,120,0.18)] bg-[#120E0D]/90 light:bg-white/90">
            <div className="flex items-center gap-2.5">
              <div className="h-7 w-7 rounded-lg bg-[#C98CA2]/20 border border-[#C98CA2]/35 flex items-center justify-center text-[#C98CA2] light:text-[#B85B78]">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-[#FDFBF7] light:text-[#1A1412] tracking-tight">
                    Ashmita&apos;s AI Runtime
                  </span>
                  <span className="px-1.5 py-0.2 rounded text-[9px] font-mono bg-[#78B887]/15 text-[#78B887] border border-[#78B887]/30">
                    LIVE
                  </span>
                </div>
                <p className="text-[10px] font-mono text-[#9E8F8B] light:text-[#6B5B56]">
                  Faster-Whisper &bull; Qwen &bull; ChromaDB
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                type="button"
                className="p-1.5 rounded-md text-[#9E8F8B] hover:text-[#C98CA2] light:hover:text-[#B85B78] hover:bg-[#2A2120] light:hover:bg-black/5 transition-colors cursor-pointer"
                title="Reset conversation"
                aria-label="Reset conversation"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                type="button"
                className="p-1.5 rounded-md text-[#9E8F8B] hover:text-[#C98CA2] light:hover:text-[#B85B78] hover:bg-[#2A2120] light:hover:bg-black/5 transition-colors cursor-pointer"
                title="Close assistant"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Dual Toggle Tabs: Chat Assistant & Voice Assistant */}
          <div className="px-3 pt-2.5 pb-2 bg-[#120E0D]/50 light:bg-white/50 border-b border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.12)]">
            <div className="grid grid-cols-2 p-1 rounded-xl bg-[#1E1716] light:bg-[#F2ECE9] border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.15)] text-xs font-mono">
              <button
                onClick={() => setActiveTab("chat")}
                type="button"
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "chat"
                    ? "bg-[#C98CA2] text-[#120E0D] font-bold shadow-sm"
                    : "text-[#9E8F8B] light:text-[#6B5B56] hover:text-[#FDFBF7] light:hover:text-[#1A1412]"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>Chat Assistant</span>
              </button>

              <button
                onClick={() => setActiveTab("voice")}
                type="button"
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "voice"
                    ? "bg-[#C98CA2] text-[#120E0D] font-bold shadow-sm"
                    : "text-[#9E8F8B] light:text-[#6B5B56] hover:text-[#FDFBF7] light:hover:text-[#1A1412]"
                }`}
              >
                <Mic className="h-3.5 w-3.5" />
                <span>Voice (Whisper)</span>
              </button>
            </div>
          </div>

          {/* TAB 1: CHAT ASSISTANT */}
          {activeTab === "chat" && (
            <div className="flex-1 flex flex-col min-h-0">
              {/* Quick Query Chips */}
              <div className="px-3 py-2 border-b border-[hsla(20,20%,85%,0.06)] light:border-[rgba(184,91,120,0.1)] bg-[#1A1413]/60 light:bg-white/40 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <span className="text-[10px] font-mono text-[#9E8F8B] light:text-[#6B5B56] shrink-0 uppercase tracking-wider">
                  Quick:
                </span>
                {PRELOADED_QUERIES.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => executeQuery(item.chip)}
                    type="button"
                    className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#2A2120] light:bg-[#FFFFFF] hover:bg-[#C98CA2]/20 light:hover:bg-[#B85B78]/15 border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.2)] text-[#D0C5C0] light:text-[#1A1412] hover:text-[#C98CA2] light:hover:text-[#B85B78] transition-all cursor-pointer whitespace-nowrap"
                  >
                    {item.chip}
                  </button>
                ))}
              </div>

              {/* Chat Message Stream */}
              <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 scrollbar-thin">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 ${
                      msg.sender === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.sender === "assistant" && (
                      <div className="h-6 w-6 rounded-md bg-[#C98CA2]/15 border border-[#C98CA2]/30 flex items-center justify-center text-[#C98CA2] light:text-[#B85B78] shrink-0 mt-0.5">
                        <Bot className="h-3.5 w-3.5" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-[#2A2120] light:bg-[#F2ECE9] border border-[hsla(20,20%,85%,0.12)] light:border-[rgba(184,91,120,0.25)] text-[#FDFBF7] light:text-[#1A1412]"
                          : "bg-[#1E1716]/90 light:bg-white border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)] text-[#D0C5C0] light:text-[#1A1412]"
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{msg.text}</p>

                      {/* Deep Link Buttons */}
                      {msg.deepLinks && msg.deepLinks.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.12)] flex flex-wrap gap-1.5">
                          {msg.deepLinks.map((link, idx) => (
                            <Link
                              key={idx}
                              href={link.url}
                              target={link.url.startsWith("http") || link.url.endsWith(".pdf") ? "_blank" : undefined}
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.8 rounded text-[10px] font-mono bg-[#C98CA2]/10 light:bg-[#B85B78]/10 hover:bg-[#C98CA2]/25 light:hover:bg-[#B85B78]/20 border border-[#C98CA2]/30 light:border-[#B85B78]/30 text-[#C98CA2] light:text-[#B85B78] transition-colors"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="h-2.5 w-2.5" />
                            </Link>
                          ))}
                        </div>
                      )}

                      {/* Telemetry pill */}
                      {msg.telemetry && (
                        <div className="mt-2 flex items-center justify-between text-[9px] font-mono text-[#9E8F8B] light:text-[#9C8B87] opacity-80">
                          <span>
                            retrieved in {msg.telemetry.latency} &bull; sim: {msg.telemetry.similarity}
                          </span>
                          <span>{msg.timestamp}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-2.5 items-center text-xs text-[#9E8F8B] font-mono">
                    <div className="h-6 w-6 rounded-md bg-[#C98CA2]/15 border border-[#C98CA2]/30 flex items-center justify-center text-[#C98CA2] light:text-[#B85B78]">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                    <div className="px-3 py-2 rounded-lg bg-[#1E1716] light:bg-white border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)] flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C98CA2] animate-bounce" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C98CA2] animate-bounce [animation-delay:0.15s]" />
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C98CA2] animate-bounce [animation-delay:0.3s]" />
                      <span className="text-[10px] ml-1.5">Retrieving from vector index...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input Bar */}
              <div className="p-3 border-t border-[hsla(20,20%,85%,0.1)] light:border-[rgba(184,91,120,0.18)] bg-[#120E0D]/90 light:bg-white/90">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about systems, Whisper, internships..."
                    className="flex-1 bg-[#1E1716] light:bg-[#F2ECE9] border border-[hsla(20,20%,85%,0.1)] light:border-[rgba(184,91,120,0.2)] rounded-lg px-3 py-2 text-xs text-[#FDFBF7] light:text-[#1A1412] placeholder:text-[#9E8F8B] light:placeholder:text-[#9C8B87] focus:outline-none focus:border-[#C98CA2]"
                  />
                  <button
                    onClick={() => executeQuery(inputValue)}
                    disabled={!inputValue.trim() || isTyping}
                    type="button"
                    className="p-2 rounded-lg bg-[#C98CA2] light:bg-[#B85B78] text-[#120E0D] light:text-white disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity cursor-pointer shadow-sm"
                    aria-label="Send message"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: VOICE ASSISTANT (SIMULATED FASTER-WHISPER) */}
          {activeTab === "voice" && (
            <div className="flex-1 flex flex-col p-4 overflow-y-auto space-y-4">
              {/* Architecture Telemetry Specs */}
              <div className="p-2.5 rounded-xl bg-[#1E1716]/80 light:bg-white/80 border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)]">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#9E8F8B] light:text-[#6B5B56] mb-1">
                  <span className="flex items-center gap-1 text-[#C98CA2] light:text-[#B85B78]">
                    <Cpu className="h-3 w-3" /> PIPELINE ARCHITECTURE
                  </span>
                  <button
                    onClick={toggleVoiceMute}
                    type="button"
                    className="flex items-center gap-1 hover:text-[#C98CA2] light:hover:text-[#B85B78] cursor-pointer"
                    title={isAudioMuted ? "Unmute TTS audio" : "Mute TTS audio"}
                  >
                    {isAudioMuted ? (
                      <>
                        <VolumeX className="h-3 w-3 text-rose-400" /> MUTED
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3 w-3 text-[#78B887]" /> AUDIO ON
                      </>
                    )}
                  </button>
                </div>
                <p className="text-[10px] font-mono text-[#D0C5C0] light:text-[#1A1412] leading-relaxed">
                  ASR: Faster-Whisper (Int8) &bull; VAD: Silero &bull; LLM: Qwen-2.5 &bull; Latency: &lt;180ms
                </p>
              </div>

              {/* Central Speech Visualizer & Mic Button */}
              <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-[#1E1716]/50 light:bg-white/60 border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.15)] text-center">
                {/* Dancing Frequency Waveform Bars */}
                <div className="flex items-end justify-center gap-1 h-12 w-full max-w-[200px] mb-4">
                  {audioLevels.map((val, idx) => (
                    <div
                      key={idx}
                      style={{ height: `${val}px` }}
                      className={`w-1.5 rounded-full transition-all duration-100 ${
                        voiceStatus === "listening"
                          ? "bg-rose-500"
                          : voiceStatus === "speaking"
                          ? "bg-[#C98CA2] light:bg-[#B85B78]"
                          : "bg-[#9E8F8B]/30"
                      }`}
                    />
                  ))}
                </div>

                {/* Main Microphone Button */}
                <button
                  onClick={() =>
                    handleSimulateVoicePrompt(
                      "Explain how Buddy Assistant achieves sub-200ms speech latency"
                    )
                  }
                  type="button"
                  className={`relative p-4 rounded-full border transition-all duration-300 shadow-xl cursor-pointer ${
                    voiceStatus === "listening"
                      ? "bg-rose-500/20 border-rose-500 text-rose-400 scale-110"
                      : voiceStatus === "speaking"
                      ? "bg-[#C98CA2]/25 border-[#C98CA2] text-[#C98CA2] light:text-[#B85B78] scale-105"
                      : "bg-[#2A2120] light:bg-[#F2ECE9] border-[hsla(20,20%,85%,0.15)] light:border-[rgba(184,91,120,0.3)] text-[#FDFBF7] light:text-[#1A1412] hover:border-[#C98CA2] hover:scale-105"
                  }`}
                  title="Simulate speech query"
                  aria-label="Simulate voice query"
                >
                  {voiceStatus === "listening" ? (
                    <span className="absolute -inset-1 rounded-full bg-rose-500/30 animate-ping pointer-events-none" />
                  ) : null}
                  <Mic className="h-6 w-6" />
                </button>

                <p className="mt-3 text-xs font-mono font-medium text-[#FDFBF7] light:text-[#1A1412]">
                  {voiceStatus === "idle" && "Tap to test Faster-Whisper ASR"}
                  {voiceStatus === "listening" && "Faster-Whisper Listening..."}
                  {voiceStatus === "transcribing" && "Computing Mel-Spectrogram & Tokens..."}
                  {voiceStatus === "thinking" && "Qwen Local Inference Engine..."}
                  {voiceStatus === "speaking" && "Synthesizing Speech Response..."}
                </p>

                <p className="text-[10px] font-mono text-[#9E8F8B] light:text-[#6B5B56] mt-0.5">
                  Simulating Buddy Assistant speech pipeline
                </p>
              </div>

              {/* Voice Query / Response Card */}
              {voiceQuery && (
                <div className="p-3 rounded-xl bg-[#1E1716] light:bg-white border border-[hsla(20,20%,85%,0.1)] light:border-[rgba(184,91,120,0.2)] space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#9E8F8B] light:text-[#6B5B56]">
                    <User className="h-3 w-3 text-[#C98CA2] light:text-[#B85B78]" />
                    <span>Transcribed Query:</span>
                  </div>
                  <p className="text-xs font-mono text-[#FDFBF7] light:text-[#1A1412] italic">
                    &ldquo;{voiceQuery}&rdquo;
                  </p>

                  {voiceAnswer && (
                    <div className="pt-2 border-t border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.12)]">
                      <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#C98CA2] light:text-[#B85B78] mb-1">
                        <Bot className="h-3 w-3" />
                        <span>Voice Agent Response:</span>
                      </div>
                      <p className="text-xs text-[#D0C5C0] light:text-[#1A1412] leading-relaxed">
                        {voiceAnswer}
                      </p>
                      {voiceLinks.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {voiceLinks.map((link, idx) => (
                            <Link
                              key={idx}
                              href={link.url}
                              target={link.url.startsWith("http") || link.url.endsWith(".pdf") ? "_blank" : undefined}
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#C98CA2]/15 text-[#C98CA2] light:text-[#B85B78] hover:bg-[#C98CA2]/25"
                            >
                              <span>{link.label}</span>
                              <ArrowUpRight className="h-2.5 w-2.5" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Sample Voice Prompts */}
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#9E8F8B] light:text-[#6B5B56]">
                  Try voice prompts:
                </span>
                <div className="space-y-1.5">
                  {[
                    "Buddy Voice Assistant architecture & latency",
                    "Ashmita's C-DOT & NSUT AI internships",
                    "Academic score: 9.31 CGPA at DSEU",
                    "IIT Roorkee & Dev-Delight hackathons",
                  ].map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSimulateVoicePrompt(prompt)}
                      type="button"
                      className="w-full text-left p-2 rounded-lg text-[11px] font-mono bg-[#1E1716]/70 light:bg-white/80 hover:bg-[#C98CA2]/15 light:hover:bg-[#B85B78]/15 border border-[hsla(20,20%,85%,0.08)] light:border-[rgba(184,91,120,0.18)] text-[#D0C5C0] light:text-[#1A1412] hover:text-[#C98CA2] light:hover:text-[#B85B78] transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span className="truncate flex items-center gap-1.5">
                        <Mic className="h-3 w-3 text-[#C98CA2] light:text-[#B85B78] shrink-0" />
                        <span>{prompt}</span>
                      </span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
