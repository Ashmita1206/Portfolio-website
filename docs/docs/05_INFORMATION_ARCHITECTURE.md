# 05 — INFORMATION ARCHITECTURE & SITEMAP

## 1. Global Page Architecture & Sitemap

```
                                    +-----------------------+
                                    |    GLOBAL SYSTEM      |
                                    |   (Header Navigation) |
                                    +-----------+-----------+
                                                |
        +-------------------+-------------------+-------------------+-------------------+
        |                   |                   |                   |                   |
+-------v-------+   +-------v-------+   +-------v-------+   +-------v-------+   +-------v-------+
|   HOME PAGE   |   |   PROJECTS    |   |    ABOUT &    |   |   RESEARCH &  |   | COMMAND MENU  |
|  (System Node)|   |  CASE STUDIES |   |  EXPERIENCE   |   |   THINKING    |   |  (⌘K Overlay) |
+-------+-------+   +-------+-------+   +-------+-------+   +-------+-------+   +-------+-------+
        |                   |                   |                   |                   |
  (12 Sections)     (Deep Routing)      (Timeline Map)     (Publications)       (AI Assistant)
```

---

## 2. Page & Section Roster

### Primary Views
1. **Home (`/`)**: Main multi-section narrative experience.
2. **Project Case Studies (`/projects/[slug]`)**: Dedicated deep-dive architectural breakdowns for flagship projects.
3. **Experience & Timeline (`/about`)**: Background, engineering philosophy, career progression, skills matrix.
4. **Research & Writing (`/research`)**: Publications, whitepapers, technical articles on AI/ML.

### Global Overlays & Modals
1. **⌘K Command Palette**: Global search, theme controls, direct navigation, instant resume trigger.
2. **AI Portfolio Assistant**: Integrated inside ⌘K modal and section footers.
3. **Interactive Project Quick View**: Slide-over drawer for fast project inspection without leaving home page.

---

## 3. Navigation Paths

### Recruiter Fast-Path (< 30 Seconds)
- Header → Direct "Resume PDF" download button OR ⌘K → "Copy Email / Download Resume".
- Home page hero tag → Scroll down 300px directly into Flagship Projects summary cards.

### Engineering Deep-Exploration Path (5+ Minutes)
- Home Page → Select Flagship Project → Open `/projects/agent-framework` → Inspect system architecture diagram, live latency charts, code repo, and test embedded live API demo.
