# 09 — DESIGN SYSTEM & VISUAL TOKENS

## 1. Color Token System (HSL Specification)

| Token Name | HSL Value | Hex Equivalent | Purpose / Application |
|---|---|---|---|
| `--color-bg-base` | `hsl(220, 15%, 7%)` | `#0f1115` | Global background canvas |
| `--color-bg-surface-1` | `hsl(220, 14%, 10%)` | `#16191e` | Primary card background |
| `--color-bg-surface-2` | `hsl(220, 12%, 14%)` | `#1f232a` | Secondary card / hover surface |
| `--color-text-primary` | `hsl(210, 20%, 98%)` | `#f8fafc` | Headlines & primary body text |
| `--color-text-secondary` | `hsl(215, 12%, 70%)` | `#a0aec0` | Sub-headlines & body paragraph |
| `--color-text-muted` | `hsl(215, 10%, 45%)` | `#64748b` | Metadata, tags, dates |
| `--color-accent-teal` | `hsl(185, 85%, 55%)` | `#22d3ee` | Primary accent (AI system lights) |
| `--color-accent-blue` | `hsl(217, 91%, 60%)` | `#3b82f6` | Secondary accent (links, highlights) |
| `--color-border-subtle` | `hsla(0, 0%, 100%, 0.08)` | Transparency | 1px architectural borders |
| `--color-border-hover` | `hsla(185, 85%, 55%, 0.3)` | Transparency | Accent border on card hover |
| `--color-status-success` | `hsl(142, 71%, 45%)` | `#22c55e` | Live status indicator |

---

## 2. Architectural Spacing Scale

- `--space-1`: 4px (micro adjustment)
- `--space-2`: 8px (icon gap, pill padding)
- `--space-3`: 12px (badge padding)
- `--space-4`: 16px (card inner padding compact)
- `--space-6`: 24px (card inner padding default)
- `--space-8`: 32px (container gap)
- `--space-12`: 48px (section component gap)
- `--space-16`: 64px (sub-section margin)
- `--space-24`: 96px (section margin desktop)
- `--space-32`: 128px (major hero padding)

---

## 3. Grid Architecture & Layout Boundaries

- **Max Container Width**: `1320px`
- **Desktop Grid**: 12 columns, 24px gutter, 64px outer margin.
- **Tablet Grid**: 8 columns, 16px gutter, 32px outer margin.
- **Mobile Grid**: 4 columns, 12px gutter, 16px outer margin.

---

## 4. Glassmorphism & Surface Specifications

- **Default Glass Container**:
  - Background: `rgba(22, 25, 30, 0.65)`
  - Backdrop Blur: `12px`
  - Border: `1px solid rgba(255, 255, 255, 0.08)`
  - Box Shadow: `0 8px 32px 0 rgba(0, 0, 0, 0.37)`
- **Hover Glass State**:
  - Background: `rgba(31, 35, 42, 0.8)`
  - Border: `1px solid rgba(34, 211, 238, 0.3)`
