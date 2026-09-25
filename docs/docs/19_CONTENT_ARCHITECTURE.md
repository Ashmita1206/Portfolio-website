# 19 — CONTENT ARCHITECTURE & DATA SCHEMAS

## 1. Project Content Schema

Every project entry in `content/projects/*.json` must strictly conform to this schema:

- `id` (string): Unique identifier (e.g., `"agent-swarm-orchestrator"`).
- `title` (string): Full project name.
- `slug` (string): URL path slug.
- `category` (enum): `"Agentic AI" | "Multimodal RAG" | "Distributed Systems" | "Web Systems"`.
- `tagline` (string): One-line summary.
- `metrics` (array of objects): Label, value, trend (e.g., `{"label": "Inference Latency", "value": "120ms", "trend": "down"}`).
- `technologies` (array of strings): `["PyTorch", "LangChain", "FastAPI", "Next.js", "Redis"]`.
- `problem` (markdown string): Detailed problem context.
- `architecture` (markdown string & SVG path): System design narrative and flowchart diagram link.
- `challenges` (array of markdown strings): Edge cases and optimizations.
- `results` (markdown string): Measurable outcomes.
- `githubUrl` (string): GitHub repo link.
- `demoUrl` (string): Live interactive endpoint link.
- `videoUrl` (string): WebM/MP4 preview video link.

---

## 2. Experience Content Schema

- `company` (string): Organization name.
- `role` (string): Title held.
- `period` (string): Start and end dates.
- `location` (string): Work location / remote status.
- `impact` (array of strings): Bullet points highlighting quantifiable engineering achievements.
- `technologies` (array of strings): Tech used during tenure.

---

## 3. Research & Publications Schema

- `title` (string): Paper or article title.
- `publisher` (string): Journal, conference, or blog platform.
- `date` (string): Publication date.
- `url` (string): Link to PDF or article.
- `summary` (string): Abstract summary.
