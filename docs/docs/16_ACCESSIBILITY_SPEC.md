# 16 — ACCESSIBILITY (a11y) & WCAG 2.1 SPECIFICATION

## 1. Accessibility Core Standards

The portfolio targets **WCAG 2.1 AA Compliance** across all pages, overlays, and interactive components.

---

## 2. Accessibility Feature Matrix

| Domain | Requirement | Technical Specification |
|---|---|---|
| **Color Contrast** | Minimum 4.5:1 for normal text; 3:1 for large text & UI icons | Body text `#f8fafc` on `#0f1115` background provides `15.8:1` contrast ratio. |
| **Keyboard Nav** | All interactive elements navigable via `TAB` key | Sequential DOM tab order matching visual flow. Focus trap active on ⌘K modal. |
| **Focus Rings** | Visible focus indicators | High-contrast 2px cyan outline (`outline: 2px solid #22d3ee; outline-offset: 4px;`) on all focused elements. |
| **Screen Readers** | Semantic HTML5 tags (`<main>`, `<nav>`, `<article>`, `<aside>`) | Non-text elements (icons, WebGL canvas) include `aria-hidden="true"`. |
| **ARIA Live Regions**| Dynamic content announcements | AI assistant responses announced via `aria-live="polite"`. |
| **Reduced Motion** | Honor system motion preference | `prefers-reduced-motion: reduce` disables WebGL physics loop and scroll translates. |

---

## 3. WebGL & Canvas Accessibility Fallback

- The 3D WebGL canvas (`<canvas>`) is rendered with `aria-hidden="true"` and `tabindex="-1"`.
- A hidden fallback description `<p class="sr-only">Interactive background particle node visualization representing Ashmita Goyal's engineering project network.</p>` is accessible to screen readers.
