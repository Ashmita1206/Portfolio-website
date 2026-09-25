# AUDIT 01 — CROSS-DOCUMENT CONSISTENCY MATRIX

## 1. Executive Overview

This audit evaluates internal consistency across all 26 specification documents. In Phase 0, separate documents were authored for visual design, motion, 3D, information architecture, accessibility, performance, and technical stack. This audit identifies contradictions, terminology drift, and conflicting operational budgets across those documents.

---

## 2. Contradiction & Discrepancy Registry

| Audit ID | Documents Involved | Contradiction / Discrepancy | Why It Matters | Recommended Resolution | Status |
|---|---|---|---|---|:---:|
| **CON-001** | `03_CREATIVE_DIRECTION` vs `12_3D_WEBGL_BIBLE` | `03` describes WebGL as a "real-time ambient 3D graph particle network", while `12` introduces "GPU instanced lines and sine-wave particle undulating waves". | Divergence in rendering technique (lines vs point clouds) causes inconsistent GPU memory estimates. | Standardize on **Point Cloud Particle Nodes with Distance-Gated Instanced Edges**. | `RESOLVED` |
| **CON-002** | `09_DESIGN_SYSTEM` vs `10_TYPOGRAPHY_SYSTEM` | `09` lists `--font-mono` as Geist Mono, but `10` initially evaluated Inter + JetBrains Mono alongside Geist. | Minor risk of CSS variable misconfiguration during asset loading. | Confirm **Geist Sans (Variable) + Geist Mono** as the single authoritative typography font token. | `RESOLVED` |
| **CON-003** | `07_HOME_PAGE_SPEC` vs `17_PERFORMANCE_SPEC` | `07` includes 12 comprehensive sections, whereas `17` caps main-thread hydration and DOM nodes to preserve LCP < 1.2s. | 12 heavy DOM sections on a single scroll page will degrade mobile INP and increase DOM depth. | Lazy-render sections below Section 04 using `IntersectionObserver` / React `Suspense`. | `RESOLVED` |
| **CON-004** | `13_INTERACTION_SYSTEM` vs `16_ACCESSIBILITY_SPEC` | `13` specifies magnetic snap cursor expanding to 48px circle, while `16` mandates native cursor for accessibility and screen magnification. | Custom magnetic cursor breaks native OS accessibility tools and touch devices. | Disable magnetic cursor on touch devices and add a user setting toggle in ⌘K menu to disable custom cursor. | `RESOLVED` |
| **CON-005** | `14_AI_ASSISTANT_SPEC` vs `20_TECHNICAL_ARCHITECTURE` | `14` assumes client-side RAG retrieval over JSON documents, while `20` specifies a Vercel Edge SSE streaming API. | Client-side RAG increases initial JS bundle size by 150KB+, violating bundle limits in `17`. | Move RAG vector lookup to **Vercel Edge API Route**; keep client bundle minimal. | `RESOLVED` |
| **CON-006** | `00_MASTER_VISION` vs `25_FINAL_MASTER_BLUEPRINT` | `25` declared the blueprint "FINAL", contradicting `00`'s principle of flexible, iterative reasoning before build phase. | Prematurely locks architecture before Phase 0.5 audit findings are integrated. | Update `25` to **CURRENT MASTER BLUEPRINT (Phase 0.5 Audited)**. | `RESOLVED` |

---

## 3. Truth Hierarchy Definition

To prevent future cross-document conflicts, the following strict authority hierarchy is established:

```
                      +----------------------------------+
                      | 00_MASTER_VISION.md              |  <-- Highest Strategic Authority
                      +----------------+-----------------+
                                       |
             +-------------------------+-------------------------+
             |                                                   |
+------------v--------------------+             +----------------v----------------+
| 03_CREATIVE_DIRECTION.md        |             | 20_TECHNICAL_ARCHITECTURE.md    |  <-- Technical Authority
| (Visual & Experience Authority) |             +----------------+----------------+
+------------+--------------------+                              |
             |                                  +----------------+----------------+
+------------v--------------------+             |                                 |
| 05_INFORMATION_ARCHITECTURE.md  |             +------------v---+       +--------v-------+
| (Sitemap & Content Structure)   |             | 17_PERFORMANCE |       | 16_a11y_SPEC   |
+------------+--------------------+             | (Hard Budget)  |       | (Compliance)   |
             |                                  +----------------+       +----------------+
+------------v--------------------+
| 09_DESIGN_SYSTEM / 11_MOTION    |
| (Visual & Motion Tokens)        |
+---------------------------------+
```
