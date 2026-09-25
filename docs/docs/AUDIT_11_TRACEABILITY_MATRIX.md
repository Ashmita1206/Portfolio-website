# AUDIT 11 — END-TO-END TRACEABILITY MATRIX

## 1. Traceability Principle

Every core requirement in the portfolio specification must trace directly back from an empirical observation to underlying reasoning, an architectural decision, and specific target specification documents.

---

## 2. Global Traceability Chain

```
[ RESEARCH OBSERVATION ] ---> [ REASONING ] ---> [ ARCHITECTURAL DECISION ] ---> [ TARGET SPECIFICATIONS ]
```

| Req ID | Research Observation | Engineering / UX Reasoning | Architectural Decision | Target Specifications |
|---|---|---|---|---|
| **TRC-001** | Top creative portfolios (Kshitij, Vaibhav) balance high-tech visuals with clean content. | Ashmita needs to communicate AI/ML systems depth without creating recruiter friction. | Adopt **Concept B: Living Intelligence** (Obsidian canvas + GLSL node background). | `00_MASTER_VISION` <br> `03_CREATIVE_DIRECTION` <br> `07_HOME_PAGE_SPEC` |
| **TRC-002** | Recruiters spend < 30s finding PDF resume & basic tech stack. | Obfuscating resume links behind complex 3D or menus causes bounce rates. | Include sticky "Resume PDF" CTA in top-right header and ⌘K menu. | `05_INFO_ARCHITECTURE` <br> `06_RECRUITER_JOURNEY` <br> `13_INTERACTION_SYSTEM` |
| **TRC-003** | Heavy WebGL scenes lag or drain battery on mobile devices. | Mobile GPUs require aggressive asset degradation to maintain 60 FPS. | Reduce mobile particle count to 300 points; pause RAF when out of viewport. | `12_3D_WEBGL_BIBLE` <br> `15_RESPONSIVE_SYSTEM` <br> `17_PERFORMANCE_SPEC` |
| **TRC-004** | AI chatbots often hallucinate facts or feel like generic popups. | Technical credibility requires 100% grounded facts and seamless UI integration. | Integrate AI assistant into ⌘K menu; enforce RAG strict JSON grounding. | `14_AI_ASSISTANT_SPEC` <br> `19_CONTENT_ARCH` <br> `20_TECHNICAL_ARCH` |
| **TRC-005** | Developer tools & AI platforms (Vercel, OpenAI) use clean mono/sans typography. | Geist Sans + Geist Mono provides ideal technical density and legibility. | Standardize on Geist Sans (Variable) and Geist Mono font tokens. | `09_DESIGN_SYSTEM` <br> `10_TYPOGRAPHY_SYSTEM` |
