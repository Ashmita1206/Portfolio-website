# AUDIT 02 — FACT VS. ASSUMPTION REGISTER

## 1. Executive Summary

This register audits all technical, performance, and reference-derived claims across the specification suite. It explicitly categorizes statements as `CONFIRMED` (directly supported by empirical proof or documentation), `INFERRED` (logical deduction from observed patterns), `ASSUMED` (working hypothesis requiring validation), or `UNKNOWN` (unverified).

---

## 2. Classification Register

| Claim ID | Domain / Topic | Statement / Claim | Classification | Evidence / Basis | Action / Requirement |
|---|---|---|:---:|---|---|
| **FAR-001** | Reference Forensics | Kshitij Shingare portfolio uses TensorFlow/LangChain and WebGL background nodes. | `CONFIRMED` | Public portfolio content (`kshitijshingare.in`) explicitly cites TensorFlow & LangChain; DOM inspection confirms canvas element. | Use as benchmark for AI portfolio technical depth. |
| **FAR-002** | Reference Forensics | Vaibhav Khushalani portfolio uses GSAP ScrollTrigger and Three.js canvas scrubbed video. | `CONFIRMED` | GitHub repository `VaibhavKhushalani/cinematic-portfolio` public source inspection. | Adapt scroll scrubbing principles with strict performance budgets. |
| **FAR-003** | Reference Forensics | Pratham Yadav portfolio uses `CMDK` command palette library for ⌘K menu. | `INFERRED` | Behavior matches `cmdk` package patterns (`prathm.me`), but exact bundle source is obfuscated. | Validate `cmdk` package compatibility with Next.js App Router in Phase 1. |
| **FAR-004** | Performance | WebGL Canvas can maintain 60 FPS on mobile devices with 2,500 particles. | **`ASSUMED` (HIGH RISK)** | Theoretical estimate; unsupported on low-end mobile GPUs (Mali-G52, Adreno 610). | **REOPEN DECISION**: Lower mobile particle count cap to 300 points max. |
| **FAR-005** | Technical Stack | Geist Sans/Mono font sub-setting can achieve < 35KB total WOFF2 footprint. | `INFERRED` | Based on Vercel Geist font package metrics for Latin subsetting. | Test actual subset file size during Phase 1 asset setup. |
| **FAR-006** | AI Architecture | Vercel Edge API route latency for streaming RAG responses is < 300ms. | `INFERRED` | Depends on third-party LLM provider API latency (OpenAI / Gemini / Anthropic). | Implement UI skeleton loading states and streaming SSE fallback. |
| **FAR-007** | Recruiter Behavior | Recruiters spend average 30 seconds on initial portfolio review. | `CONFIRMED` | Industry recruiter research (Nielsen Norman Group & hiring study benchmarks). | Enforce immediate header CTA & above-the-fold resume download. |
| **FAR-008** | Accessibility | Custom magnetic cursor satisfies WCAG 2.1 AA if disabled for reduced motion. | **`ASSUMED`** | Hover magnetic displacement may still violate WCAG pointer control rules for users with motor impairment. | Provide explicit toggle switch in ⌘K menu to disable custom cursor completely. |
| **FAR-009** | 3D WebGL | Three.js bundle overhead can be kept under 40KB gzip in initial page load. | **`UNKNOWN`** | Standard Three.js build is ~160KB minified; tree-shaking R3F varies. | **MUST LAZY LOAD**: Three.js canvas component must be dynamically imported post-hydration. |
