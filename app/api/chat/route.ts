import { NextRequest, NextResponse } from "next/server";
import {
  buildSystemKnowledgePrompt,
  ChatTurn,
  generateGroundedReply,
} from "@/lib/assistant-engine";

interface ChatRequestBody {
  messages?: unknown;
}

async function callGeminiIfConfigured(history: ChatTurn[]): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
  const systemInstruction = buildSystemKnowledgePrompt();

  const contents = history.slice(-10).map((turn) => ({
    role: turn.role === "assistant" ? "model" : "user",
    parts: [{ text: turn.content }],
  }));

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 420,
        },
      }),
      signal: AbortSignal.timeout(8000),
    }
  );

  if (!res.ok) return null;
  const json = await res.json();
  const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
  return typeof text === "string" && text.trim().length > 0 ? text.trim() : null;
}

async function callOpenAIIfConfigured(history: ChatTurn[]): Promise<string | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
  const systemInstruction = buildSystemKnowledgePrompt();

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.35,
      max_tokens: 420,
      messages: [
        { role: "system", content: systemInstruction },
        ...history.slice(-10),
      ],
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) return null;
  const json = await res.json();
  const text = json?.choices?.[0]?.message?.content;
  return typeof text === "string" && text.trim().length > 0 ? text.trim() : null;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ChatRequestBody;
    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "Please provide at least one message." },
        { status: 400 }
      );
    }

    const sanitized: ChatTurn[] = body.messages
      .filter(
        (m): m is ChatTurn =>
          Boolean(m) &&
          typeof m === "object" &&
          ("role" in m && (m.role === "user" || m.role === "assistant")) &&
          ("content" in m && typeof m.content === "string")
      )
      .slice(-14)
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 800),
      }))
      .filter((m) => m.content.length > 0);

    if (sanitized.length === 0 || sanitized[sanitized.length - 1].role !== "user") {
      return NextResponse.json(
        { error: "Invalid chat message format." },
        { status: 400 }
      );
    }

    // Try server-side LLM providers securely when configured, with grounded fallback
    const fallback = generateGroundedReply(sanitized);

    try {
      const geminiReply = await callGeminiIfConfigured(sanitized);
      if (geminiReply) {
        return NextResponse.json({
          reply: geminiReply,
          links: fallback.links,
          mode: "gemini",
        });
      }

      const openAiReply = await callOpenAIIfConfigured(sanitized);
      if (openAiReply) {
        return NextResponse.json({
          reply: openAiReply,
          links: fallback.links,
          mode: "openai",
        });
      }
    } catch {
      // Gracefully fall back to grounded server engine if upstream LLM call fails
    }

    return NextResponse.json(fallback);
  } catch {
    return NextResponse.json(
      { error: "Unable to process chat request right now." },
      { status: 500 }
    );
  }
}
