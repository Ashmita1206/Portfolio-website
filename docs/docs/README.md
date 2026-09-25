# Portfolio Documentation

This directory contains the complete Phase 0 research, Phase 0.5 adversarial audit, and specification system for Ashmita Goyal's portfolio.

---

## Phase 0.5 Status

**COMPLETE — Stress-Tested, Audited & Refined**

> Phase 0.5 audit complete. Documentation has been stress-tested and refined. Remaining open questions and decisions are explicitly recorded. The specification is ready for another reasoning/review cycle, not yet implementation.

---

## Audit Suite (Phase 0.5 Documents)

- `AUDIT_00_EXECUTIVE_REPORT.md` — High-level audit summary, 10-point system quality scorecard, and critical findings.
- `AUDIT_01_CROSS_DOCUMENT_CONSISTENCY.md` — Matrix resolving contradictions across specifications and establishing Truth Hierarchy.
- `AUDIT_02_FACT_ASSUMPTION_REGISTER.md` — Classification of external claims into Confirmed, Inferred, Assumed, and Unknown.
- `AUDIT_03_REFERENCE_LESSONS.md` — Principle extraction vs anti-cloning rules for all 7 reference portfolios.
- `AUDIT_04_GIMMICK_AUDIT.md` — Stress test of high-risk features with Keep / Modify / Remove verdicts.
- `AUDIT_05_RECRUITER_FRICTION.md` — Recruiter journey simulations (30s, 2m, 5m) and friction fix mandates.
- `AUDIT_06_HOME_PAGE.md` — Evaluation of home page sections, scroll length, and DOM depth constraints.
- `AUDIT_07_3D_FEASIBILITY.md` — 3D WebGL feasibility categorization (Core, Optional, Experimental, Cut First) and mobile GPU strategy.
- `AUDIT_08_AI_ASSISTANT.md` — AI assistant audit detailing zero-hallucination guardrails and RAG fallback pipelines.
- `AUDIT_09_CONTENT_GAPS.md` — Audit of project metrics, architecture diagrams, and evidence verification requirements.
- `AUDIT_10_SCOPE_AUDIT.md` — Conceptual complexity vs value ROI analysis for feature scope control.
- `AUDIT_11_TRACEABILITY_MATRIX.md` — End-to-end traceability mapping from Research → Reasoning → Decision → Specification.

---

## Core Specifications (26 Documents)

1. `00_MASTER_VISION.md` — Strategic positioning as an AI/ML Engineer & Systems Architect, target visitor emotional trajectory, and mandatory anti-patterns.
2. `01_REFERENCE_FORENSICS.md` — Reverse engineering and forensic breakdowns of 7 benchmark portfolios (5s/30s hooks, typography, motion, 3D, physics, technical stacks).
3. `02_REFERENCE_COMPARISON.md` — Feature evaluation matrix scoring references across 15 technical and visual design dimensions (1–10 scale).
4. `03_CREATIVE_DIRECTION.md` — Evaluation of 5 core concepts; selection rationale for Concept B: "Living Intelligence / Autonomous System Node".
5. `04_BRAND_PERSONALITY.md` — Digital identity matrix defining visual personality, interaction character, writing voice, and brand guidelines.
6. `05_INFORMATION_ARCHITECTURE.md` — Global sitemap, page hierarchy, recruiter fast-paths, deep exploration routes, and overlay routes.
7. `06_RECRUITER_JOURNEY.md` — User journey maps for 5 key visitor personas focusing on decision friction reduction and CTA placement.
8. `07_HOME_PAGE_SPEC.md` — Detailed section-by-section specification for all 10+ home page sections including desktop, mobile, and reduced-motion states.
9. `08_PROJECT_CASE_STUDY_SPEC.md` — Editorial layout template and 8-part engineering narrative structure for project case study routes (`/projects/[slug]`).
10. `09_DESIGN_SYSTEM.md` — Design tokens detailing HSL color palettes, charcoal/cyan themes, architectural spacing scales, grid layout, and glassmorphism specs.
11. `10_TYPOGRAPHY_SYSTEM.md` — Evaluation of 5 font pairing systems and primary selection of Geist Sans (Variable) + Geist Mono font family.
12. `11_MOTION_BIBLE.md` — Motion design specification detailing duration tiers (Tier 0–4), natural deceleration easing curves, scroll reveals, and reduced motion fallbacks.
13. `12_3D_WEBGL_BIBLE.md` — "Autonomous Neural Topology" 3D WebGL scene architecture, GLSL point shaders, camera behaviors, and mobile GPU budgets.
14. `13_INTERACTION_SYSTEM.md` — Custom magnetic dot cursor physics, contextual cursor text labels, focus indicators, and global ⌘K keyboard shortcuts.
15. `14_AI_ASSISTANT_SPEC.md` — RAG retrieval architecture for the portfolio query agent, knowledge source schemas, system guardrails, and citation deep links.
16. `15_RESPONSIVE_SYSTEM.md` — Viewport breakpoint architecture (`320px` to `1440px+`), touch-target constraints (`44x44px`), and mobile WebGL particle scaling.
17. `16_ACCESSIBILITY_SPEC.md` — WCAG 2.1 AA compliance standards, screen reader ARIA live regions, focus trap management, and reduced motion fallbacks.
18. `17_PERFORMANCE_SPEC.md` — Performance budgets, Core Web Vitals targets (LCP < 1.2s, Lighthouse 95+ target), code-splitting, asset optimization, and WebGL lazy loading.
19. `18_SEO_SPEC.md` — Open Graph previews, Twitter cards, and JSON-LD `Person` structured data schemas.
20. `19_CONTENT_ARCHITECTURE.md` — Structured content schemas for Projects, Experience, Research Publications, and Live Telemetry feeds.
21. `20_TECHNICAL_ARCHITECTURE.md` — Technical stack evaluation: Next.js (App Router), GSAP + Lenis, React Three Fiber (R3F), Vercel Edge API routes.
22. `21_DECISION_LOG.md` — Structured decision log tracking 10 core technical and creative decisions with evidence and status tracking.
23. `22_OPEN_QUESTIONS.md` — Active registry of unresolved project choices (flagship project selection, API key management).
24. `23_RISK_REGISTER.md` — Risk assessment matrix identifying technical, UX, and performance risks with probability/impact ratings and mitigations.
25. `24_SCOPE_ROADMAP.md` — MoSCoW feature prioritization roadmap (MUST / SHOULD / NICE TO HAVE / CUT FIRST).
26. `25_FINAL_MASTER_BLUEPRINT.md` — Executive Master Blueprint synthesizing all specifications for Phase 1 handover.

---

## Current Build Status

**NO APPLICATION IMPLEMENTATION YET.**
