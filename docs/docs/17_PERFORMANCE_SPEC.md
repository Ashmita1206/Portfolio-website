# 17 — PERFORMANCE BUDGET & CORE WEB VITALS SPECIFICATION

## 1. Target Core Web Vitals & Lighthouse Benchmarks

| Metric | Target Value | Hard Threshold / Budget Limit |
|---|---|---|
| **Lighthouse Performance** | `>= 95 / 100` | `< 90` triggers build failure |
| **Lighthouse Accessibility** | `100 / 100` | `< 100` triggers build failure |
| **Lighthouse SEO** | `100 / 100` | `< 100` triggers build failure |
| **Largest Contentful Paint (LCP)**| `< 1.2 seconds` | Max `1.8 seconds` |
| **Interaction to Next Paint (INP)**| `< 50 milliseconds` | Max `100 milliseconds` |
| **Cumulative Layout Shift (CLS)** | `0.00` | Max `0.02` |
| **First Contentful Paint (FCP)** | `< 0.6 seconds` | Max `1.0 seconds` |

---

## 2. Resource & Asset Budgets

- **Initial JavaScript Bundle**: Maximum `120 KB` (Gzip compressed) for critical render path.
- **WebGL / Three.js Code Splitting**: Three.js and custom GLSL shaders dynamically imported (`import()`) *after* main thread hydration.
- **Font Subsetting**: Geist WOFF2 fonts subsetted to Latin character set only (total font footprint `< 35 KB`).
- **Images**: Next-gen AVIF / WebP format with strict height/width dimensions to prevent CLS.
- **Video Previews**: Muted H.265 / AV1 MP4 clips capped at `< 2 MB` per video asset, loaded lazily on scroll intersection.

---

## 3. WebGL Lazy Loading & Hydration Sequence

```
+------------------+     +-----------------------+     +------------------------+
| 01. CRITICAL DOM | --> | 02. HYDRATE INTERACTIVE| --> | 03. LAZY LOAD THREE.JS |
| Render HTML/CSS  |     | React/Next.js UI & ⌘K |     | Initialize WebGL Canvas|
| (FCP < 0.6s)     |     | (INP < 50ms)          |     | Background Shader      |
+------------------+     +-----------------------+     +------------------------+
```
