# 15 — RESPONSIVE SYSTEM & VIEWPORT ADAPTATION SPECIFICATION

## 1. Breakpoint Architecture

- **Mobile Small (`sm`)**: `320px – 479px` (Single column, max touch-target emphasis).
- **Mobile Large / Phablet (`md`)**: `480px – 767px` (Single column, expanded margins).
- **Tablet (`lg`)**: `768px – 1023px` (2-column grids, collapsed sticky sidebars).
- **Desktop Standard (`xl`)**: `1024px – 1439px` (12-column grid, ⌘K shortcuts visible).
- **Desktop Ultra-Wide (`2xl`)**: `1440px+` (Max-width container cap `1320px` centered).

---

## 2. Component Adaptation Matrix

| Component | Desktop (`>= 1024px`) | Tablet (`768px - 1023px`) | Mobile (`< 768px`) |
|---|---|---|---|
| **Header Nav** | Full link array + ⌘K hint + Resume CTA | Collapsed menu trigger + Resume icon | Fixed bottom pill navbar + mobile sheet |
| **WebGL Background** | 2,500 particles, interactive physics | 1,000 particles, reduced force | 300 particles, static drift background |
| **Project Cards** | 3D perspective stack on scroll | 2D sticky stack | Single column vertical scroll cards |
| **Custom Cursor** | Magnetic dot cursor with action labels | Native touch pointer | Native touch pointer (`pointer: coarse`) |
| **Command Palette** | Modal triggered via ⌘K | Modal triggered via header icon | Fullscreen slide-up sheet |
| **AI Assistant** | Split-pane inline query interface | Collapsible drawer | Fullscreen modal query overlay |

---

## 3. Mobile Touch & Performance Rules

1. **Touch Targets**: All interactive elements (buttons, project cards, pills, icon triggers) must have a minimum touch target area of `44px x 44px`.
2. **Hover Elimination**: Zero UI state dependencies on `:hover`. Every interactive element must have explicit `:active` / touch feedback states (`scale(0.98)`).
3. **Scroll Locking**: Prevent unwanted horizontal overflow (`overflow-x: hidden`) on root html container.
