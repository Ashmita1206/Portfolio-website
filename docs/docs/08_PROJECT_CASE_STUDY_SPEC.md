# 08 — PROJECT CASE STUDY PAGE SPECIFICATION

## 1. Case Study Architecture Template

Every flagship project page (`/projects/[slug]`) must follow a rigorous 8-part engineering narrative:

```
+-----------------------------------------------------------------------------------+
| 01. HERO BANNER: Project Title, One-liner, Tech Stack Badges, Live Demo / Repo CTA |
+-----------------------------------------------------------------------------------+
| 02. EXECUTIVE SUMMARY: Problem Statement, Solution Overview, Measurable Impact    |
+-----------------------------------------------------------------------------------+
| 03. SYSTEM ARCHITECTURE: High-Resolution Flow Diagram (Nodes, APIs, Data Flow)    |
+-----------------------------------------------------------------------------------+
| 04. KEY TECHNICAL CHALLENGES: Edge cases, memory leaks, latency bottlenecks solved |
+-----------------------------------------------------------------------------------+
| 05. CORE INNOVATIONS & ALGORITHMIC APPROACH: Model choices, RAG pipeline design   |
+-----------------------------------------------------------------------------------+
| 06. PRODUCTION METRICS & BENCHMARKS: Latency (p95/p99), accuracy, throughput      |
+-----------------------------------------------------------------------------------+
| 07. INTERACTIVE DEMO / MEDIA SHOWCASE: Video walkthrough or embedded API playground|
+-----------------------------------------------------------------------------------+
| 08. KEY LEARNINGS & NEXT STEPS: What would be done differently in v2.0            |
+-----------------------------------------------------------------------------------+
```

---

## 2. Layout & Typography Rules for Case Studies

- **Grid**: 12-column editorial grid with 60ch max-width body text for optimal readability.
- **Metrics Display**: Large 48px monospace numerical callouts (`mono` font) paired with 14px muted labels (`99.4% Retrieval Precision`).
- **Diagrams**: Vector SVG architecture flowcharts with hoverable node tooltips detailing data protocols (gRPC, WebSocket, REST).
- **Navigation**: Sticky table-of-contents sidebar tracking current section scroll location.
