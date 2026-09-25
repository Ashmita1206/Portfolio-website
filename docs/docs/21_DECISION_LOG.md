# 21 — ARCHITECTURAL & CREATIVE DECISION LOG

| Decision ID | Question / Subject | Options Evaluated | Chosen Decision | Rationale & Evidence | Status |
|---|---|---|---|---|:---:|
| **DEC-001** | Core Overarching Concept | AI OS vs Living Intelligence vs Laboratory vs Universe | **Concept B: Living Intelligence** | Best balances AI engineering positioning with zero recruiter friction. | `APPROVED` |
| **DEC-002** | 3D Navigation vs Standard Scroll | 3D Car Navigation vs 2D Scroll with WebGL Overlay | **2D Scroll + WebGL Overlay** | 3D navigation (Bruno Simon style) causes 80% recruiter bounce rate. | `APPROVED` |
| **DEC-003** | Primary Typography | Geist vs Inter vs Outfit vs Playfair | **Geist Sans + Geist Mono** | Superior technical legibility and developer tool aesthetic. | `APPROVED` |
| **DEC-004** | Global Search & Nav | Standard Navbar vs ⌘K Command Palette | **Dual Nav (Header + ⌘K Palette)**| ⌘K provides power user shortcuts without breaking standard navigation. | `APPROVED` |
| **DEC-005** | Portfolio AI Assistant UI | Floating Chat Widget vs ⌘K + Native Section | **⌘K + Native Section** | Prevents generic chat popup feel; integrates natively into system IA. | `APPROVED` |
| **DEC-006** | Smooth Scroll Engine | Native Scroll vs Lenis vs Locomotive Scroll | **Lenis Smooth Scroll** | Lightweight (3KB), zero layout jank, fully compatible with GSAP. | `APPROVED` |
| **DEC-007** | Color Space | Hex vs HSL Tokens | **HSL Tokens** | Allows precise opacity manipulation and dynamic theme shifts. | `APPROVED` |
| **DEC-008** | Mobile WebGL Strategy | Disable WebGL vs Adaptive Particle Scaling | **Capped 300 Particles + RAF Pause** | Preserves GPU thermal battery on mobile while keeping visual identity. | `REFINED` |
| **DEC-009** | Code Generation Rules | Early Prototyping vs Phase 0/0.5 Zero Code | **Strict Zero Application Code** | Ensures complete design and architectural alignment before execution. | `APPROVED` |
| **DEC-010** | CSS Strategy | Tailwind CSS vs Vanilla CSS / Modules | **Vanilla CSS Modules + Tokens**| Maximum control over complex animations and micro-interaction states. | `APPROVED` |
| **DEC-011** | Ambient Hover Audio | Enable Sound Effects vs Remove Entirely | **REMOVED ENTIRELY** | Audio cues cause user shock in office/recruiter environments (`AUDIT_04`). | `REJECTED` |
| **DEC-012** | AI RAG Execution | Client-side RAG vs Edge API Route SSE | **Vercel Edge API Route + SSE** | Keeps initial JS bundle under 120KB; prevents bundle bloat (`AUDIT_01`). | `APPROVED` |
