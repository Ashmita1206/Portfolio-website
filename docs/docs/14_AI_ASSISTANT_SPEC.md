# 14 — PORTFOLIO AI ASSISTANT FUNCTIONAL SPECIFICATION

## 1. System Objective & Positioning

The Portfolio AI Assistant is an embedded, intelligent query engine trained on Ashmita Goyal’s resume, technical architecture documents, GitHub repositories, and publications. It acts as an instant technical interface for recruiters and engineers.

---

## 2. Conceptual RAG Retrieval Flow

```
 +------------------+     +-----------------------+     +------------------------+
 | USER QUESTION    | --> | VECTOR SEARCH / RAG   | --> | SYSTEM PROMPT & LLM    |
 | "Has Ashmita    |     | Retrieve top-k chunks |     | Format response with   |
 | used PyTorch?"   |     | from JSON knowledge   |     | inline project links   |
 +------------------+     +-----------------------+     +------------------------+
                                                                   |
                                                                   v
                                                        +------------------------+
                                                        | OUTPUT RESPONSE        |
                                                        | "Yes. In Project X..." |
                                                        +------------------------+
```

---

## 3. Knowledge Sources & Schema

- **Knowledge Documents**:
  1. `resume_full.json`: Career timeline, roles, education, awards.
  2. `projects_architecture.json`: System design notes, latency benchmarks, tech stack details.
  3. `research_publications.json`: Abstract summaries, methodologies.
  4. `faq_guardrails.json`: Standard responses for salary expectations, location preferences, interview availability.

---

## 4. Guardrails & Unknown-Answer Behaviors

- **Strict Boundaries**: The AI assistant only answers questions related to Ashmita's professional background, projects, skills, and engineering philosophy.
- **Off-Topic / Harmful Input**: "I am specialized exclusively in answering questions about Ashmita Goyal's engineering work and portfolio. For general queries, please try standard web search."
- **Unknown Information**: "I don't have explicit documentation on that specific topic in Ashmita's portfolio records. You can contact her directly via email."

---

## 5. UI Integration Points

- Accessible via `⌘K` command palette ("Ask AI Assistant").
- Dedicated inline query section on the Home Page (Section 09).
- Responses include interactive **Deep Links** to relevant project case study pages or GitHub repositories.
