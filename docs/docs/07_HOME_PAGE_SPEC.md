# 07 — HOME PAGE SECTION-BY-SECTION SPECIFICATION

## Section 01: Preloader & System Initialization Sequence
- **Purpose**: Preload core assets (fonts, WebGL shaders) while setting an intentional, highly technical atmosphere.
- **Visitor Emotion**: Intrigued, expectant, impressed by precision.
- **Content**: Monospace text counter (`[00.0% -> 100.0%]`), system initialization logs (`INITIALIZING GRAPH TOPOLOGY...`).
- **Visual Composition**: Fullscreen dark backdrop (`hsl(220,15%,6%)`), centered monospace text with 1px progress line.
- **Animation**: Counter counts from 0 to 100 in 1.2s using smooth cubic easing (`cubic-bezier(0.16, 1, 0.3, 1)`). Page wipes upward to reveal Hero.
- **Mobile Behavior**: Shorter duration (0.8s), reduced log lines.
- **Reduced Motion**: Skip numeric counter; display instant 0.2s fade-out.
- **Performance Budget**: Must complete within 1200ms total.

---

## Section 02: Hero & Core Identity
- **Purpose**: Establish Ashmita Goyal’s identity, engineering discipline, and value proposition immediately.
- **Visitor Emotion**: "This person is a high-caliber AI/ML engineer with exceptional design taste."
- **Content**:
  - Main Headline: "Ashmita Goyal — AI/ML Engineer & Systems Architect."
  - Sub-headline: "Engineering autonomous agent swarms, multimodal RAG pipelines, and high-performance intelligent interfaces."
  - Status Tag: `[LIVE NODE: ONLINE | LATENCY 14MS]`
  - CTAs: Primary "Explore Projects", Secondary "Download Resume".
- **Visual Composition**: Left-aligned editorial typography over dark obsidian surface (`hsl(220,15%,8%)`). WebGL background node graph visible on right side of canvas.
- **Interaction**: Mouse movement creates subtle gravitational pull on background node graph.
- **Desktop vs Mobile**: On mobile, WebGL nodes shift behind text with reduced particle count (300 particles vs 1500 on desktop).

---

## Section 03: Live System Telemetry Banner
- **Purpose**: Communicate live engineering status, GitHub commit pulse, and system availability.
- **Content**: Rolling ticker displaying latest commit message, active research focus, and current status.
- **Animation**: Continuous horizontal marquee scroll with pause-on-hover interaction.

---

## Section 04: Flagship Projects Showcase
- **Purpose**: Demonstrate end-to-end technical execution through 3–4 primary case studies.
- **Content**:
  - Project 01: Autonomous Agent Orchestration Platform
  - Project 02: Multimodal Real-Time Voice RAG Engine
  - Project 03: Distributed ML Model Evaluation Pipeline
- **Visual Composition**: Vertical sticky scroll layout where project cards stack cleanly with 3D perspective depth as user scrolls.
- **Interaction**: Hovering project card triggers video preview thumbnail playback; clicking opens dedicated project case study route.

---

## Section 05: AI & Engineering Systems Map (Interactive Skills)
- **Purpose**: Replace generic skill percentage bars with an interactive system dependency graph.
- **Content**: Categorized nodes (Agentic AI, LLMs/RAG, PyTorch/Model Fine-tuning, Full-Stack Next.js/WebGL, Cloud Infra).
- **Interaction**: Clicking a skill node highlights related projects and publications instantly.

---

## Section 06: Experience & Career Timeline
- **Purpose**: Show professional trajectory, engineering impact, and team leadership.
- **Content**: Company names, roles, dates, key measurable achievements ("Reduced model inference latency by 42%").

---

## Section 07: Research & Technical Publications
- **Purpose**: Establish academic and technical credibility through research papers, articles, and whitepapers.

---

## Section 08: Live GitHub & Build Activity
- **Purpose**: Provide empirical proof of consistent coding activity via live GitHub API data.

---

## Section 09: Portfolio AI Assistant Section
- **Purpose**: Embedded query interface allowing recruiters to ask questions about Ashmita's experience.

---

## Section 10: Direct Contact & Footer Matrix
- **Purpose**: Frictionless conversion with copyable email, social links, local time indicator, and back-to-top trigger.
