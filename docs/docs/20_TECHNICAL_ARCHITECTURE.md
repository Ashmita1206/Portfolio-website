# 20 — TECHNICAL ARCHITECTURE & FRAMEWORK EVALUATION

## 1. Technical Stack Evaluation & Selection

### A. Core Framework Layer
- **Options**: Next.js (App Router) vs Vite + React SPA vs Remix / Astro.
- **Evaluation**: Next.js (App Router) provides Server-Side Rendering (SSR) for instant SEO and initial HTML paint, paired with static export capabilities or Vercel Edge API routes for the portfolio AI assistant.
- **Recommendation**: **Next.js (App Router, React 19 / TypeScript)**.
- **Tradeoff**: Larger bundle size than pure Astro, requiring aggressive code-splitting for Three.js.

---

### B. Animation & Scroll Orchestration
- **Options**: GSAP + ScrollTrigger vs Framer Motion vs Motion One + Lenis.
- **Evaluation**: GSAP ScrollTrigger offers superior timeline scrubbing precision for scroll-driven project expansions. Lenis provides buttery smooth inertia scrolling across desktop and trackpads.
- **Recommendation**: **GSAP (ScrollTrigger, Flip, SplitText) + Lenis Smooth Scroll**.

---

### C. 3D & WebGL Rendering Layer
- **Options**: React Three Fiber (R3F) vs Vanilla Three.js canvas ref.
- **Evaluation**: R3F integrates seamlessly with React state and component lifecycle, allowing reactive node updates when UI state changes.
- **Recommendation**: **React Three Fiber (R3F) + `@react-three/drei` + Custom GLSL Shaders**.

---

### D. AI Assistant Backend Architecture
- **Options**: Client-side vector search vs Vercel Edge Route with Server-Sent Events (SSE).
- **Evaluation**: Vercel Edge Functions running streaming responses via LLM APIs (Gemini / OpenAI API) with lightweight vector RAG lookup.
- **Recommendation**: **Vercel Edge API Route + Streaming SSE + Vector RAG Context**.

---

## 2. Global Architecture Flowchart

```
+-----------------------------------------------------------------------------------+
|                              FRONTEND PRESENTATION                                |
|  Next.js App Router (React 19) + Geist Variable Fonts + Glassmorphism Tokens     |
+------------------------------------------+----------------------------------------+
                                           |
    +--------------------------------------+----------------------------------+
    |                                      |                                  |
+---v------------------+       +-----------v----------+       +---------------v--------------+
| MOTION ORCHESTRATION |       | WEBGL CANVAS LAYER   |       | COMMAND & QUERY ENGINE       |
| GSAP ScrollTrigger   |       | React Three Fiber    |       | CMDK + Vercel Edge API RAG   |
| Lenis Smooth Scroll  |       | Custom GLSL Shaders  |       | Portfolio AI Assistant       |
+----------------------+       +----------------------+       +------------------------------+
```
