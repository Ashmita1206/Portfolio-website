# AUDIT 08 — AI PORTFOLIO ASSISTANT AUDIT

## 1. Executive Summary

This audit evaluates the functional specification for the embedded AI Portfolio Assistant (`14_AI_ASSISTANT_SPEC.md`). It addresses strict grounding requirements, hallucination prevention, API cost control, latency management, and offline/quota fallback strategies.

---

## 2. Hallucination Prevention & Grounding Mandate

> [!IMPORTANT]
> **ZERO HALLUCINATION RULE**
> The AI Assistant must NEVER invent achievements, skills, publications, employment history, or project metrics. Every response must be strictly grounded in verified JSON data sources (`content/resume.json`, `content/projects.json`).

```
+------------------+     +------------------------+     +------------------------+
| USER QUERY       | --> | SYSTEM PROMPT & RAG    | --> | GROUNDED RESPONSE      |
| "What model did  |     | Search JSON index;     |     | "In Project X, Ashmita |
| Ashmita train?"  |     | Inject verified context|     | fine-tuned Llama-3."   |
+------------------+     +------------------------+     +------------------------+
                                  |
                                  | (If no match found)
                                  v
                         +------------------------+
                         | UNKNOWN FALLBACK       |
                         | "I don't have recorded |
                         | data on that topic."   |
                         +------------------------+
```

---

## 3. Grounding & Guardrail Audit Matrix

| Risk / Failure Mode | Root Cause | Impact | Technical Mitigation |
|---|---|---|---|
| **Hallucinated Metric** | Model generating generic numbers | High (destroys technical credibility) | Enforce `temperature: 0.1` and explicit system prompt: *"Only state metrics present in the context payload."* |
| **Off-Topic Query** | User asking general knowledge or code help | Medium (wasted API tokens) | Intent filter in prompt: Reject non-Ashmita questions with fixed polite redirect. |
| **API Timeout / Rate Limit** | Vercel Edge / LLM provider throttling | Medium (broken UI state) | Fall back to client-side Fuse.js fuzzy text search over `content/resume.json` local data. |
| **Latency (> 1.5s)** | Slow LLM generation | High (UX drop-off) | Stream response via Server-Sent Events (SSE) so first token renders within `< 300ms`. |

---

## 4. Operational Cost Budget

- **Max Monthly API Budget Cap**: $15.00/month.
- **Rate Limiting Policy**: Max 5 queries per user session IP address per 10 minutes.
