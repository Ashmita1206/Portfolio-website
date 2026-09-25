# 23 — RISK REGISTER & MITIGATION STRATEGY

## 1. Risk Matrix & Assessment

| Risk ID | Risk Description | Probability | Impact | Mitigation Strategy |
|---|---|:---:|:---:|---|
| **RSK-001** | **WebGL Mobile GPU Lag / Battery Drain** | Medium | High | Implement adaptive device pixel ratio (DPR 1.0 on mobile), limit particle count to 300, and pause RAF render loop when canvas is out of viewport (`IntersectionObserver`). |
| **RSK-002** | **Recruiter Navigation Friction** | Low | High | Maintain standard top navigation header with explicit "Resume PDF" download button; keep scroll behavior 100% native with zero hijacking. |
| **RSK-003** | **Cognitive Overload / Animation Noise** | Medium | Medium | Restrict high-intensity motion to section scroll reveals; enforce Tier 1 (150ms-250ms) snappy durations for all UI hover states. |
| **RSK-004** | **AI Assistant Hallucination / Rate Limits**| Medium | Medium | Enforce strict RAG system prompt guardrails; fall back to static local JSON response search if API endpoint fails or throttles. |
| **RSK-005** | **Scope Explosion in Phase 1** | High | High | Enforce strict MoSCoW prioritization (MUST / SHOULD / NICE TO HAVE) defined in `24_SCOPE_ROADMAP.md`. |
