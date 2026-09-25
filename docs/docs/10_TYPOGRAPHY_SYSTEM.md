# 10 — TYPOGRAPHY SYSTEM & FONT EVALUATION

## 1. Evaluation of 5 Font Systems

| Font System | Display Font | Body Font | Monospace Font | Readability | Technical Feel | Web Performance | Selection Status |
|---|---|---|---|:---:|:---:|:---:|:---:|
| **System 1** | **Geist Sans** | **Geist Sans** | **Geist Mono** | 10/10 | 10/10 | 9.5/10 | **SELECTED PRIMARY** |
| **System 2** | Inter Display | Inter | JetBrains Mono | 9.5/10 | 8.5/10 | 10/10 | Backup Option |
| **System 3** | Outfit | Roboto | Fira Code | 8.5/10 | 7.0/10 | 9.0/10 | Rejected |
| **System 4** | Playfair Display | Inter | Space Mono | 7.0/10 | 5.0/10 | 8.0/10 | Rejected (Too editorial/fashion) |
| **System 5** | Syne | Plus Jakarta Sans | Space Mono | 8.0/10 | 7.5/10 | 8.5/10 | Rejected (Over-stylized) |

---

## 2. Selection Rationale: System 1 (Geist Sans + Geist Mono)

- **Observation**: Geist was crafted specifically for developer tools, technical applications, and high-density digital interfaces.
- **Reasoning**: It provides geometric precision at display sizes while maintaining high legibility at 12px metadata sizes. Geist Mono has optical alignment for code snippets and numerical metrics.
- **Recommendation**: Standardize on **Geist Sans** (Variable font, weight 300–800) for Headings and Body, and **Geist Mono** (Weight 400–700) for all system tags, metrics, dates, and code blocks.
- **Tradeoff**: Requires loading custom WebFont files (~45KB WOFF2 subset), mitigated via `font-display: swap` and local preloading.

---

## 3. Typographic Scale & Hierarchy Scale

- **Display Headline (`H1`)**: 64px desktop / 38px mobile | Weight: 700 | Tracking: `-0.03em` | Line-height: 1.05
- **Section Heading (`H2`)**: 40px desktop / 28px mobile | Weight: 600 | Tracking: `-0.02em` | Line-height: 1.15
- **Sub-heading (`H3`)**: 24px desktop / 20px mobile | Weight: 600 | Tracking: `-0.01em` | Line-height: 1.25
- **Body Large**: 18px | Weight: 400 | Tracking: `0.00em` | Line-height: 1.55
- **Body Regular**: 16px | Weight: 400 | Tracking: `0.00em` | Line-height: 1.60
- **Metadata Tag (`Mono`)**: 13px | Weight: 500 | Tracking: `+0.04em` (Uppercase) | Line-height: 1.40
