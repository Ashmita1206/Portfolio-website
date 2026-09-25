# 13 — INTERACTION SYSTEM & TACTILE BEHAVIORS

## 1. Custom Magnetic Cursor Physics

- **Default State**: Small 8px cyan dot (`rgba(34, 211, 238, 0.8)`) trailing native cursor position with linear interpolation factor `lerp = 0.15`.
- **Magnetic Snap**: When cursor comes within 40px radius of interactive buttons or navigation items, the dot magnetizes to the center of the element with elastic easing (`cubic-bezier(0.25, 1, 0.5, 1)`).
- **Contextual Label**: Hovering project cards expands cursor into a 48px circle displaying text labels (`"VIEW CASE STUDY"`, `"PLAY DEMO"`, `"COPY LINK"`).
- **Touch / Mobile**: Custom cursor automatically destroyed on touch devices (`pointer: coarse`). Native touch feedback restored.

---

## 2. Global Keyboard Command Palette (`⌘K` / `Ctrl+K`)

```
+-----------------------------------------------------------------------+
|  [Search projects, technologies, experience, or system commands...] |
+-----------------------------------------------------------------------+
|  QUICK ACTIONS                                                        |
|  > Download Resume (PDF)                                  [⌘ + D]     |
|  > Ask AI Assistant a Question                            [⌘ + A]     |
|  > Copy Email Address                                     [⌘ + C]     |
|                                                                       |
|  NAVIGATION                                                           |
|  # Flagship Projects Showcase                                         |
|  # AI Systems Dependency Map                                          |
|  # Career Timeline & Impact                                           |
+-----------------------------------------------------------------------+
```

---

## 3. Keyboard Shortcut Matrix

- `⌘ + K` / `Ctrl + K`: Toggle Command Palette.
- `ESC`: Close overlay modal, drawer, or command palette.
- `TAB` / `SHIFT + TAB`: Focus traversal with 2px high-visibility cyan focus ring (`outline: 2px solid #22d3ee; outline-offset: 4px`).
