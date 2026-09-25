# AUDIT 06 — HOME PAGE ARCHITECTURE & BALANCE AUDIT

## 1. Executive Summary

This audit evaluates the 10+ home page sections specified in `07_HOME_PAGE_SPEC.md` to ensure optimal narrative balance, prevent cognitive overload, and enforce strict performance constraints.

---

## 2. Home Page Section Audit & Rationalization Table

| Section ID | Original Section Name | Purpose | Audit Evaluation | Decision / Status | Refined Action |
|---|---|---|---|:---:|---|
| **SEC-01** | Preloader Sequence | Asset preloading & technical mood | Essential for setting technical tone, but must not block repeat users. | **`REFINED`** | 1.2s max duration on first visit; 0.0s on repeat visits via `sessionStorage`. |
| **SEC-02** | Hero & Identity | Identity, tagline, main CTAs | Critical above-the-fold identity anchor. | **`KEEP`** | Preserve obsidian backdrop + ambient WebGL background node canvas. |
| **SEC-03** | System Telemetry Marquee | Live commit pulse & status | High credibility signal. | **`KEEP`** | Keep as horizontal continuous marquee with pause-on-hover. |
| **SEC-04** | Flagship Projects Showcase | Primary proof of engineering capability | Core section of the entire portfolio. | **`KEEP`** | Cap at 3–4 flagship case studies with sticky 3D stack behavior. |
| **SEC-05** | Systems Dependency Map | Interactive skill node graph | Replaces generic skill bars with system architecture view. | **`REFINED`** | Ensure fallback 2D pill grid renders if WebGL is disabled or on mobile. |
| **SEC-06** | Experience & Impact | Career timeline & achievements | Critical for recruiter evaluation. | **`KEEP`** | Clean vertical timeline with metric callouts. |
| **SEC-07** | Research & Publications | Academic/whitepaper credibility | High value for AI/ML engineering positioning. | **`KEEP`** | 2-column editorial list with PDF / publication links. |
| **SEC-08** | Live GitHub Activity | GitHub API commit graph | Empirical proof of active coding. | **`KEEP`** | Server-side cached via Next.js ISR (revalidated hourly). |
| **SEC-09** | Portfolio AI Assistant | Embedded RAG query interface | High-tech interactive feature. | **`REFINED`** | Move primary AI entry into ⌘K command menu; keep Section 09 as an elegant inline prompt box. |
| **SEC-10** | Contact & Footer Matrix | Email copy, socials, local time | Final conversion CTA. | **`KEEP`** | Frictionless 1-click email copy & back-to-top trigger. |

---

## 3. Page Length & DOM Depth Constraints

- **Total Page Length Target**: Maximum `6,000px` scroll height on desktop (`4,500px` on mobile).
- **DOM Node Count Target**: Capped at `< 1,200 total DOM elements` on initial load. Below-the-fold sections hydrated dynamically on scroll.
