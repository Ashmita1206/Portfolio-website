"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  links?: { label: string; href: string }[];
}

const STORAGE_KEY = "ashmita-portfolio-chat-v1";

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome-0",
  role: "assistant",
  content:
    "Hey! I'm Ashmita's AI assistant. 👋\nWant to know about her projects, experience, skills, achievements, or technical background? Just ask me!",
};

const SUGGESTED_QUESTIONS = [
  "Who is Ashmita?",
  "What projects has she built?",
  "What internships has she completed?",
  "What is her experience with AI/ML, LLMs and RAG?",
  "What leadership roles has she held?",
  "How can I contact her?",
];

let messageSeq = 0;
function nextMessageId(prefix: string): string {
  messageSeq += 1;
  return `${prefix}-${messageSeq}`;
}

function loadSessionMessages(): ChatMessage[] {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as ChatMessage[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore sessionStorage read errors
  }
  return [WELCOME_MESSAGE];
}

export default function PortfolioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const hydratedRef = useRef(false);

  const handleOpen = () => {
    if (!hydratedRef.current) {
      hydratedRef.current = true;
      setMessages(loadSessionMessages());
    }
    setIsOpen(true);
  };

  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore sessionStorage write errors
    }
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setErrorMsg(null);
    hydratedRef.current = true;
    const userMessage: ChatMessage = {
      id: nextMessageId("user"),
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInputValue("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok || typeof data.reply !== "string") {
        throw new Error(data.error || "Unable to get a response right now.");
      }

      const assistantMessage: ChatMessage = {
        id: nextMessageId("assistant"),
        role: "assistant",
        content: data.reply,
        links: Array.isArray(data.links) ? data.links : undefined,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    setMessages([WELCOME_MESSAGE]);
    setErrorMsg(null);
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
      {/* Floating Chat Trigger */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpen}
          aria-label="Open Ashmita's AI assistant"
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-full fluted-rose-surface border border-[#E2C18A]/70 text-[#FFFDF9] text-[13.5px] font-semibold shadow-[0_18px_36px_-12px_rgba(105,55,62,0.55)] hover:scale-[1.03] transition-transform cursor-pointer"
        >
          <Sparkles className="h-4 w-4 text-[#FFFDF9]" aria-hidden="true" />
          <span>Ask Ashmita&apos;s AI</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="Ashmita's AI Portfolio Assistant"
          className="w-[calc(100vw-2rem)] sm:w-[395px] h-[min(78vh,560px)] rounded-[1.85rem] bg-[#FAF7F2] border border-[#C9AA7A]/55 shadow-[0_28px_60px_-18px_rgba(72,48,42,0.28)] flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="fluted-rose-surface px-5 py-4 border-b border-[#E2C18A]/55 flex items-center justify-between gap-3 text-[#FFFDF9]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-[#FFFDF9]/18 border border-[#FFFDF9]/35 shrink-0">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-semibold leading-tight truncate">
                  Ashmita&apos;s AI Assistant
                </p>
                <p className="text-[11.5px] text-[#FFFDF9]/85 truncate">
                  Grounded in portfolio &amp; GitHub
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleClearChat}
                aria-label="Clear conversation"
                title="Clear chat"
                className="h-8 w-8 rounded-full inline-flex items-center justify-center hover:bg-[#FFFDF9]/18 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI assistant"
                title="Close"
                className="h-8 w-8 rounded-full inline-flex items-center justify-center hover:bg-[#FFFDF9]/18 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            aria-live="polite"
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[86%] rounded-[1.25rem] px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-[#A66770] text-[#FFFDF9] rounded-br-sm"
                      : "bg-[#FFFDF9] border border-[#C9AA7A]/35 text-[#241D1B] rounded-bl-sm shadow-[0_6px_16px_-8px_rgba(72,48,42,0.1)]"
                  }`}
                >
                  {msg.content}

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#C9AA7A]/25 flex flex-wrap gap-2">
                      {msg.links.map((link) => {
                        const isExternal = link.href.startsWith("http");
                        return (
                          <a
                            key={`${link.label}-${link.href}`}
                            href={link.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            onClick={() => {
                              if (!isExternal) setIsOpen(false);
                            }}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4EDE3] text-[#8A4E57] text-[11.5px] font-semibold hover:bg-[#EAE0D2] transition-colors"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-[1.25rem] rounded-bl-sm bg-[#FFFDF9] border border-[#C9AA7A]/35 px-4 py-3 inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A66770] animate-bounce [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A66770] animate-bounce [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A66770] animate-bounce" />
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-xl bg-[#FDF2F2] border border-[#E5B8BC] px-3.5 py-2.5 text-[12.5px] text-[#8A4E57]"
              >
                {errorMsg}
              </div>
            )}

            {/* Quick Prompt Suggestions */}
            {messages.length <= 2 && !isTyping && (
              <div className="pt-1 flex flex-wrap gap-1.5">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="text-left text-[11.5px] font-medium px-3 py-1.5 rounded-full bg-[#FFFDF9] border border-[#C9AA7A]/38 text-[#5E534F] hover:border-[#A66770] hover:text-[#8A4E57] transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(inputValue);
            }}
            className="p-3 bg-[#FFFDF9] border-t border-[#C9AA7A]/30 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about projects, skills, internships..."
              aria-label="Ask a question about Ashmita"
              disabled={isTyping}
              className="flex-1 px-3.5 py-2 rounded-full bg-[#FAF7F2] border border-[#C9AA7A]/35 text-[13.5px] text-[#241D1B] placeholder:text-[#8C7F7A] focus:outline-none focus:border-[#A66770] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isTyping || !inputValue.trim()}
              aria-label="Send message"
              className="h-9 w-9 rounded-full bg-[#A66770] text-[#FFFDF9] inline-flex items-center justify-center hover:bg-[#8A4E57] transition-colors disabled:opacity-45 cursor-pointer shrink-0"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
