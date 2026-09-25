# AUDIT 04 — GIMMICK AUDIT & FEATURE STRESS TEST

## 1. Audit Policy & Core Rule

> [!IMPORTANT]
> **THE GIMMICK ELIMINATION RULE**
> If an interactive feature, animation, or visual effect consumes significant performance/development budget without providing measurable value to recruiter comprehension or engineering credibility, it MUST be modified or removed.

---

## 2. Feature Evaluation & Verdict Matrix

| Feature | Purpose | Recruiter / User Value | Technical & UX Cost | Risk Profile | Audit Verdict | Justification / Action |
|---|---|---|---|---|:---:|---|
| **3D Neural Network Background** | Visual identity & AI/ML positioning | High (establishes high-tech atmosphere) | High (GPU cycles, 160KB Three.js bundle) | Thermal throttling on mobile | **`MODIFY`** | Dynamic import post-hydration; reduce mobile particle count from 2,500 to 300 points; pause RAF render loop when out of viewport. |
| **Custom Magnetic Cursor** | Spatial tactility & micro-interaction | Medium (desktop visual polish) | Low (JS math) | Pointer trap, breaks touch/a11y | **`MODIFY`** | Destroy completely on touch devices; limit displacement to 4px; add toggle switch in ⌘K settings. |
| **1.2s Text Boot Preloader** | Asset preloading & mood setting | Medium (sets technical tone) | Low (1.2s delay) | Friction for repeat visitors | **`MODIFY`** | Skip preloader completely for repeat session visits (`sessionStorage` flag); reduce mobile preloader to 0.6s. |
| **Embedded Portfolio AI Assistant**| Interactive query interface for resume data | High (demonstrates real AI engineering) | High (API cost, latency, hallucination) | Hallucination risk | **`MODIFY`** | Integrate natively into ⌘K command menu & Section 09; strictly ground responses via RAG guardrails. |
| **Ambient Audio Cues** | Sound design on hover | Low | Low | High annoyance factor | **`REMOVE`** | **ELIMINATE ENTIRELY**. Audio cues create user shock in office/recruiter environments. |
| **Live GitHub Commit Marquee** | Empirical proof of coding activity | High (authenticity) | Medium (API rate limit) | API throttle fallback | **`KEEP`** | Cache API response server-side via Next.js ISR (revalidate every 1 hour). |
| **3D Card Perspective Tilt** | Card depth on mouse hover | Low | Low (CSS `transform`) | Motion sickness for some users | **`MODIFY`** | Disable tilt if `prefers-reduced-motion` is active or viewport `< 1024px`. |
| **Global ⌘K Command Palette** | Keyboard-first fast navigation | Very High (power user navigation) | Low (CMDK library) | None | **`KEEP`** | Essential for fast recruiter navigation and direct resume access. |
