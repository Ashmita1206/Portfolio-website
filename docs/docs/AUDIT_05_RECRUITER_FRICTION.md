# AUDIT 05 — RECRUITER FRICTION & UX BOTTLENECK AUDIT

## 1. Simulation Objectives

To rigorously test the portfolio specification against real-world recruiter behavior patterns across 3 time budgets (30 seconds, 2 minutes, 5 minutes) and eliminate any UX friction that could cause drop-offs.

---

## 2. Persona Simulations & Friction Analysis

### Simulation A: 30-Second Recruiter Fast-Pass
- **Target Goal**: Identify identity, primary tech stack (PyTorch, Next.js, LangChain), location, and download PDF resume.
- **Simulated Path**:
  - `00:00` — Lands on Home Page.
  - `00:01` — Preloader displays text boot. (*Friction Point*: 1.2s delay if unskippable).
  - `00:02` — Reads Hero Tagline: "Ashmita Goyal — AI/ML Engineer & Systems Architect".
  - `00:05` — Looks for Resume download button.
- **Identified Friction Points**:
  1. Preloader delay on repeat visits.
  2. Resume CTA location if buried in hamburger menu on mobile.
- **Required Fixes**:
  - *Fix 1*: Bypass preloader on repeat visits via `sessionStorage`.
  - *Fix 2*: Pin "Resume (PDF)" action button explicitly in top right header and fixed bottom mobile bar.

---

### Simulation B: 2-Minute Hiring Manager Review
- **Target Goal**: Evaluate project quality, production metrics, career progression, and contact options.
- **Simulated Path**:
  - `00:00–00:15` — Hero statement review & ambient WebGL graph scan.
  - `00:15–00:45` — Scrolls to Flagship Projects. Evaluates metrics callouts (`120ms p95 latency`, `99.4% precision`).
  - `00:45–01:30` — Reviews Experience Timeline & tech stack badges.
  - `01:30–02:00` — Clicks "Copy Email" or "Schedule Call".
- **Identified Friction Points**:
  1. Case study cards lacking immediate visible github/demo links on collapsed view.
- **Required Fixes**:
  - Include inline GitHub icon and Live Demo button directly on home page flagship cards.

---

### Simulation C: 5-Minute Deep Engineering Audit
- **Target Goal**: Verify technical depth, architecture diagrams, RAG pipeline design, and test AI assistant.
- **Simulated Path**:
  - Opens `/projects/multimodal-rag` → Inspects SVG architecture flowchart → Tests ⌘K AI Assistant with technical query.
- **Identified Friction Points**:
  1. Architecture diagram resolution on mobile screens.
  2. AI Assistant latency or ungrounded response.
- **Required Fixes**:
  - Provide zoomable SVG container for architecture diagrams on mobile viewports.
