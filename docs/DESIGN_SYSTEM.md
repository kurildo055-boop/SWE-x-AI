# SWE-x-AI — Design System

> Direction (from reference imagery): **dark = cinematic midnight navy with controlled
> cyan→violet gradients and restrained glass; light = white/lavender, soft and premium.**
> Controlled, not neon: gradients live on hero/brand/primary actions and data highlights,
> never as body-text backgrounds; glass is a subtle surface treatment, not frosted
> everything. This document is the token/component contract for the transformation;
> current as-found values are noted where they differ (audit §2.1, F-14).

## 1. Color tokens

### 1.1 Dark theme (default) — midnight navy / cyan / violet

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#070B1A` | App background (deep midnight navy) |
| `--bg-grad` | radial `#131B45` → transparent, top corners | Ambient hero glow only |
| `--surface` | `#0D1330` | Cards, sidebar, panels |
| `--surface-2` | `#141C42` | Inputs, nested cards, hover |
| `--surface-glass` | `rgba(20,28,66,.55)` + `backdrop-filter: blur(14px)` | Topbar, command palette, modals only |
| `--border` | `#232C5E` | Hairlines, card borders |
| `--text` | `#EDF1FF` | Primary text |
| `--muted` | `#A7B0D0` | Secondary text, labels |
| `--accent` (violet) | `#7C3AED` | Primary actions (gradient end), active states |
| `--accent-deep` | `#6D28D9` | Primary button solid/hover, text-bearing violet |
| `--accent-2` (cyan) | `#22D3EE` | Links, highlights, progress, data accents |
| `--violet-soft` | `#A78BFA` | Violet text/icons on dark surfaces |
| `--gradient-brand` | `linear-gradient(90deg,#22D3EE,#7C3AED)` | Logo text, primary CTA, progress bars, score rings |
| `--success` | `#34D399` | Covered/pass |
| `--warning` | `#FBBF24` | Partial, warnings, winner gold |
| `--danger` | `#FB7185` | Missing/fail, destructive |
| `--on-accent` | `#FFFFFF` | Text on violet |
| `--on-cyan` | `#070B1A` | Text on cyan fills |

### 1.2 Light theme — white / lavender

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#F5F3FF` | App background (lavender white) |
| `--surface` | `#FFFFFF` | Cards, sidebar |
| `--surface-2` | `#EDE9FE` | Inputs, nested, hover |
| `--surface-glass` | `rgba(255,255,255,.7)` + blur | Topbar, palette, modals |
| `--border` | `#DDD6FE` | Hairlines |
| `--text` | `#151233` | Primary text |
| `--muted` | `#5B5675` | Secondary text |
| `--accent` | `#6D28D9` | Primary actions, links (violet) |
| `--accent-2` | `#0E7490` | Cyan-family text/links on light (darkened for AA) |
| `--gradient-brand` | `linear-gradient(90deg,#0891B2,#7C3AED)` | Brand/CTA/progress (decorative + large text) |
| `--success` | `#047857` | Pass text |
| `--warning` | `#B45309` | Partial/warning text |
| `--danger` | `#BE123C` | Fail/destructive text |
| `--on-accent` | `#FFFFFF` | Text on violet |

As-found mapping: current `--bg #0B0E17 / --surface #12172A / --accent #7C5CFF /
--accent2 #22C7A9` (dark) and `#F4F6FC/#FFFFFF/#5B6480` (light) migrate to the tokens
above; note the as-found white-on-`#7C5CFF` pairing is 4.35:1 (fails AA for normal
text) — the new `--accent-deep #6D28D9` fixes it at 7.10:1.

### 1.3 Contrast (computed, WCAG 2.x relative luminance)

| Pair | Ratio | Verdict |
|---|---|---|
| Dark `--text #EDF1FF` on `--bg #070B1A` | 17.38:1 | AAA |
| Dark `--muted #A7B0D0` on `--surface #0D1330` | 8.47:1 | AAA |
| Dark cyan `#22D3EE` on `--surface` | 10.08:1 | AAA |
| Dark `--violet-soft #A78BFA` on `--surface` | 6.69:1 | AA |
| White on `--accent #7C3AED` | 5.70:1 | AA |
| White on `--accent-deep #6D28D9` | 7.10:1 | AAA |
| `--on-cyan #070B1A` on cyan `#22D3EE` | 10.84:1 | AAA |
| Dark success/warning/danger on `--surface` | 9.47 / 10.91 / 6.77 :1 | AAA/AAA/AA |
| Light `--text #151233` on white / `--bg` | 18.01 / 16.42 :1 | AAA |
| Light `--muted #5B5675` on white / `--surface-2` | 6.92 / 5.83 :1 | AA |
| Light `--accent #6D28D9` on white | 7.10:1 | AAA |
| Light `--accent-2 #0E7490` on white | 5.36:1 | AA |
| Light success/warning/danger text on white | 5.48 / 5.02 / 6.29 :1 | AA |

Rule: body text only in pairs ≥4.5:1; large text (≥24px or ≥19px bold) ≥3:1; UI
component boundaries/focus indicators ≥3:1 against adjacent colors. Gradient text is
large/bold only and must pass at both gradient ends.

## 2. Typography

- **Family:** system stack (zero-dependency, offline): `"Segoe UI", system-ui,
  -apple-system, Roboto, "Noto Sans Bengali", sans-serif`; mono for code:
  `ui-monospace, "Cascadia Code", Consolas, monospace`. No webfonts (performance/privacy);
  if a display font is ever added, self-host + `font-display: swap`.
- **Scale (rem, 16px root):** display 2.5/1.1 (hero), h1 1.875, h2 1.375, h3 1.125,
  body 1/1.55, small 0.875, caption 0.75 (uppercase, letter-spacing .06em for table
  headers/labels). Weights: 400 body, 600 labels/nav, 700 buttons/headings, 800 logo/scores.
- **Numbers:** `font-variant-numeric: tabular-nums` in tables/scores/progress.
- Bangla (Roman + future script) must render in the same stack without layout shift;
  line-height ≥1.55 protects Bengali conjuncts.

## 3. Spacing, radius, elevation, motion

- **Spacing:** 4px base — `4, 8, 12, 16, 20, 24, 32, 40, 56, 72`. Card padding 20–24;
  page gutter 28 desktop / 16 mobile; max content width 1280 (shell) with sidebar 260.
- **Radius:** `--radius-sm 10` (inputs), `--radius 16` (cards), `--radius-lg 20`
  (modals/hero), pill `999` (buttons, tabs, tags, progress).
- **Elevation:** dark `--shadow: 0 10px 30px rgba(0,0,0,.45)`; light
  `0 10px 30px rgba(76,29,149,.10)`; glass surfaces add 1px `--border` + blur, never
  shadow+glow together. Accent glow (`0 0 24px rgba(124,58,237,.35)`) only on primary
  CTA hover / winner highlight — one glowing element per viewport region.
- **Motion:** 150–250ms ease for hover/panel fade (`translateY(6px)`), 400ms progress
  width, spinner 700ms linear. No parallax, no infinite ambient animation.
  `@media (prefers-reduced-motion: reduce)`: disable transforms/animations, keep opacity.

## 4. Breakpoints & layout

| Breakpoint | Layout |
|---|---|
| ≥1200px | Sidebar + content; two-column module grids |
| 900–1199px | Sidebar collapses to icons/topbar tabs; grids stay 2-col where fit |
| 700–899px | Single column; team rows stack; tables scroll-x (`.table-scroll`) |
| <700px | Topbar wraps; tabs scroll horizontally; cards full-bleed padding 16 |

Touch targets ≥44×44px on coarse pointers. Tables never squeeze below readability —
horizontal scroll with sticky first column for rankings.

## 5. Component inventory (states required for each)

| Component | States / notes |
|---|---|
| App shell (sidebar/topbar) | active nav, collapsed, mobile; AI-status badge (on/off/unknown) |
| Tabs / nav items | default, hover, active (gradient), focus-visible, disabled |
| Buttons: primary (gradient), secondary, ghost, danger | hover lift, active, disabled (45% + no pointer), loading (spinner + label), focus ring |
| Inputs, textarea, select, file, color, number | default, focus (2px accent outline, offset 1), error (danger border + message), disabled; labels always visible |
| Radio mode-toggle / chips | checked = gradient pill; keyboard operable |
| Cards (module, path, check, KV stat) | hover lift (path cards), winner variant (gold wash) |
| Tables (ranking, requirement marking) | winner row, zebra off (hairlines only), numeric right-align option, scroll-x wrapper |
| Progress bar / score ring | `role=progressbar` + `aria-valuenow`; ring shows numeric value as text |
| Badges/tags/status (✓ covered, ◐ partial, ✗ missing) | icon + text, never color alone |
| Details/accordion (team breakdowns) | summary focusable, chevron affordance |
| Command palette | overlay glass, listbox semantics, Esc close, focus trap + restore |
| Toasts/status line | `aria-live=polite`; errors assertive where blocking |
| Empty/loading/error states | every module: skeleton or spinner+copy, honest empty copy, retry action |
| Code block | mono, dark surface in both themes, copy button, max-height + scroll |
| Modal/dialog (confirm, password) | focus trap, labelledby, Esc; replace `window.prompt` for PDF password |

## 6. Accessibility rules (WCAG 2.2 AA target)

1. Contrast per §1.3; never place body text on gradients or glass over imagery.
2. Visible focus on every interactive element (`:focus-visible`, 2px, ≥3:1); never
   `outline:none` without replacement.
3. Full keyboard path: tabs use ARIA tab pattern (arrows + Home/End, `aria-selected`,
   `aria-controls`); palette and modals trap/restore focus; skip-to-content link.
4. Names/labels: icon buttons get `aria-label` (emoji alone is not a name); inputs have
   persistent visible labels; progress/score exposed as text + ARIA.
5. Status not by color alone (✓/◐/✗ + words — preserve current practice).
6. `prefers-reduced-motion` honored; no content flashing; targets ≥24px (AA) / 44px preferred.
7. Language: update `<html lang>` on EN/BN toggle; dynamic status via `aria-live`.
8. Zoom/reflow: usable at 320px width / 400% zoom without two-axis scrolling (tables excepted).

## 7. Do / Don't (reference direction)

**Do:** midnight-navy depth with one cyan→violet gradient voice; glass only for
floating chrome (topbar/palette/modal); generous whitespace; data (scores, progress,
rankings) as the visual hero; light theme as true lavender-white counterpart, not an
inverted afterthought; emoji sparingly as module glyphs, never as sole iconography in
new chrome (prefer inline SVG `currentColor` icons).

**Don't:** neon glow on text/borders everywhere; rainbow gradients per card; glass
cards stacked on glass; gradient body text; drop shadows + glows + blur combined;
pure-black backgrounds; low-contrast muted text for "premium" feel; animation that
delays judging/results; hiding heuristic-vs-AI labeling for visual cleanliness — honesty
labels are part of the brand.
