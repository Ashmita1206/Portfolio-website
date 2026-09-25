# 11 — MOTION DESIGN BIBLE

## 1. Global Motion Principles
1. **Motion Has Purpose**: Every animation must guide focus, reveal spatial relationships, or signal state change. No random floating motion.
2. **Snappy Entrances, Instant Responses**: Micro-interactions (hovers, presses) respond within 100ms. Page transitions complete under 400ms.
3. **Natural Easing**: Physics-based cubic bezier deceleration curves (`cubic-bezier(0.16, 1, 0.3, 1)`) mimic real-world inertia.

---

## 2. Duration Tiers & Easing Families

| Tier | Duration Range | Application | Easing Curve |
|---|---|---|---|
| **Tier 0 (Instant)** | 50ms – 100ms | Button active press, checkbox toggle | `cubic-bezier(0, 0, 0.2, 1)` |
| **Tier 1 (Micro)** | 150ms – 250ms | Hover highlights, tooltip reveals | `cubic-bezier(0.16, 1, 0.3, 1)` |
| **Tier 2 (Medium)** | 300ms – 450ms | Card expand, modal open, ⌘K reveal | `cubic-bezier(0.16, 1, 0.3, 1)` |
| **Tier 3 (Page/Section)**| 500ms – 800ms | Page transitions, hero text reveal | `cubic-bezier(0.25, 1, 0.5, 1)` |
| **Tier 4 (Ambient)** | 3000ms – 8000ms | Ambient WebGL particle drift | Linear / Sine wave loop |

---

## 3. Section Entrance & Scroll Reveal Specifications

- **Text Reveal**: Words emerge upward from an overflow-hidden clip container (`translateY(100%) -> translateY(0%)`) with a 0.03s stagger between words.
- **Card Reveal**: Card fades in (`opacity: 0 -> 1`) while sliding up 30px (`translateY(30px -> 0px)`) upon entering 20% of the viewport.
- **Scroll Scrubbing**: Project background image expands from constrained frame (90% width) to full-bleed container over 100vh scroll progress.

---

## 4. Reduced-Motion Fallback Matrix

- **Standard State**: Full WebGL node graph physics, GSAP scroll triggers, cursor magnetics.
- **Reduced Motion (`prefers-reduced-motion: reduce`)**:
  - WebGL node canvas rendered as static opacity image background (zero RAF loop).
  - All scroll translates (`translateY`) set to 0. Instantly swap opacity (`opacity: 0 -> 1` in 150ms).
  - Custom magnetic cursor physics disabled; native OS cursor restored.
