---
version: alpha
name: Litefy UI — Neon Gradient
description: Design language of the Litefy UI neon gradient style template — two canvas tiers (pale purple day / deep blue night), a saturated neon set for the brand, one shared soft semantic set (day 50 / 800 / 200 with `-fill` 400, night 600/20 · 300 · 900 with `-fill` 500, identical across every scheme, no gradient fills on semantic families), a contrast wire border (amber-700 day / yellow-400 night), soft shadows by day and neon glows by night. The YAML block is the sole numeric authority for tokens; the prose states rules and destinations.
colors:
  background: 'oklch(97.5% 0.015 325)'
  foreground: 'oklch(25% 0.09 325)'
  muted: '#e9d5ff'
  muted-fg: 'oklch(38% 0.1 325)'
  disabled: 'oklch(92.2% 0 none)'
  disabled-fg: 'oklch(43.9% 0 none)'
  accent: '#f472b6'
  accent-fg: '#0f0a1e'
  border: '#b45309'
  primary: '#22d3ee'
  primary-fg: '#0f0a1e'
  primary-hover: '#ec4899'
  destructive-fg: 'oklch(44.4% 0.177 26.899)'
  destructive: 'oklch(97.1% 0.013 17.38)'
  destructive-hover: 'oklch(93.6% 0.032 17.717)'
  destructive-border: 'oklch(88.5% 0.062 18.334)'
  destructive-fill: 'oklch(70.4% 0.191 22.216)'
  info-fg: 'oklch(42.4% 0.199 265.638)'
  info: 'oklch(97% 0.014 254.604)'
  info-hover: 'oklch(93.2% 0.032 255.585)'
  info-border: 'oklch(88.2% 0.059 254.128)'
  info-fill: 'oklch(70.7% 0.165 254.624)'
  success-fg: 'oklch(44.8% 0.119 151.328)'
  success: 'oklch(98.2% 0.018 155.826)'
  success-hover: 'oklch(96.2% 0.044 156.743)'
  success-border: 'oklch(92.5% 0.084 155.995)'
  success-fill: 'oklch(79.2% 0.209 151.711)'
  warning-fg: 'oklch(47.3% 0.137 46.201)'
  warning: 'oklch(98.7% 0.022 95.277)'
  warning-hover: 'oklch(96.2% 0.059 95.617)'
  warning-border: 'oklch(92.4% 0.12 95.746)'
  warning-fill: 'oklch(82.8% 0.189 84.429)'
  dark-background: 'oklch(32% 0.06 262)'
  dark-foreground: '#fafafa'
  dark-muted: '#a855f7'
  dark-muted-fg: '#0f0a1e'
  dark-disabled: 'oklch(43.9% 0 none)'
  dark-disabled-fg: '#e9d5ff'
  dark-accent: '{colors.accent}'
  dark-accent-fg: '{colors.accent-fg}'
  dark-border: '#fbbf24'
  dark-primary: '{colors.primary}'
  dark-primary-fg: '{colors.primary-fg}'
  dark-primary-hover: '{colors.primary-hover}'
  dark-destructive: 'oklch(57.7% 0.245 27.325 / 20%)'
  dark-destructive-fg: 'oklch(80.8% 0.114 19.571)'
  dark-destructive-hover: 'oklch(57.7% 0.245 27.325 / 30%)'
  dark-destructive-border: 'oklch(39.6% 0.141 25.723)'
  dark-destructive-fill: 'oklch(63.7% 0.237 25.331)'
  dark-info: 'oklch(54.6% 0.245 262.881 / 20%)'
  dark-info-fg: 'oklch(80.9% 0.105 251.813)'
  dark-info-hover: 'oklch(54.6% 0.245 262.881 / 30%)'
  dark-info-border: 'oklch(37.9% 0.146 265.522)'
  dark-info-fill: 'oklch(62.3% 0.214 259.815)'
  dark-success: 'oklch(62.7% 0.194 149.214 / 20%)'
  dark-success-fg: 'oklch(87.1% 0.15 154.449)'
  dark-success-hover: 'oklch(62.7% 0.194 149.214 / 30%)'
  dark-success-border: 'oklch(39.3% 0.095 152.535)'
  dark-success-fill: 'oklch(72.3% 0.219 149.579)'
  dark-warning: 'oklch(66.6% 0.179 58.318 / 20%)'
  dark-warning-fg: 'oklch(87.9% 0.169 91.605)'
  dark-warning-hover: 'oklch(66.6% 0.179 58.318 / 30%)'
  dark-warning-border: 'oklch(41.4% 0.112 45.904)'
  dark-warning-fill: 'oklch(76.9% 0.188 70.08)'
typography:
  sans:
    fontFamily: '"Segoe UI", "Helvetica Neue", system-ui, sans-serif'
  mono:
    fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", monospace'
  headline:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 'clamp(2.25rem, 1.5rem + 3vw, 3.75rem)'
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: -0.01em
  h1:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 2.25rem
    fontWeight: 900
    lineHeight: 1.15
  h2:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.75rem
    fontWeight: 900
    lineHeight: 1.15
  h3:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.2
  h4:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.25rem
    fontWeight: 700
    lineHeight: 1.3
  h5:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.125rem
    fontWeight: 700
    lineHeight: 1.35
  h6:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1rem
    fontWeight: 700
    lineHeight: 1.35
  body:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1rem
    lineHeight: 1.7
  label:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 0.875rem
    fontWeight: 700
    letterSpacing: 0.08em
    textTransform: uppercase
  overline:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 0.75rem
    fontWeight: 500
    letterSpacing: 0.1em
    textTransform: uppercase
  kicker:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 1.625rem
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: 0.1em
    textTransform: uppercase
layout:
  spacing-base: 0.25rem
  height-control: 2.25rem
  height-field: 2.25rem
  stroke: 4px
  padding-control-x: 0.75rem
  padding-panel: 1.5rem
  radius-md: 0.75rem
  radius-lg: 1rem
  radius-2xl: 1.5rem
motion:
  duration-sm: 150ms
  duration-md: 300ms
  duration-lg: 300ms
  duration-frame: 300ms
  duration-flow: 500ms
  ease-frame: 'cubic-bezier(0.4, 0, 0.2, 1)'
  translate-lift: 0rem
  translate-crush: 0rem
shadows:
  frame: '0 0 10px rgba(236, 72, 153, 0.5)'
  frame-hover: '0 0 14px rgba(236, 72, 153, 0.7)'
  frame-focus: '0 0 10px rgba(34, 211, 238, 0.3)'
  frame-focus-destructive: '0 0 10px rgba(244, 63, 94, 0.4)'
  frame-active: 'inset 0 0 10px rgba(255, 255, 255, 0.8)'
  block: '0 0 14px rgba(34, 211, 238, 0.4)'
  block-hover: '0 0 20px rgba(34, 211, 238, 0.6)'
  checked: '0 0 0 2px var(--background), 0 0 0 4px var(--primary), 0 0 10px rgba(34, 211, 238, 0.5)'
  elevated: '0 0 20px rgba(34, 211, 238, 0.6)'
  hint: '0 0 8px rgba(34, 211, 238, 0.3)'
  focus-glow: '0 0 10px rgba(34, 211, 238, 0.3)'
  unchecked: 'var(--shadow-frame), 0 0 0 2px var(--background), 0 0 0 4px var(--muted-fg)'
shadows-light:
  frame: '0 1px 6px rgba(190, 24, 93, 0.35)'
  frame-hover: '0 2px 10px rgba(190, 24, 93, 0.45)'
  frame-focus: '0 1px 6px rgba(14, 116, 144, 0.35)'
  frame-focus-destructive: '0 1px 6px rgba(190, 18, 60, 0.4)'
  frame-active: 'inset 0 0 8px rgba(8, 145, 178, 0.35)'
  block: '0 2px 10px rgba(8, 145, 178, 0.28)'
  block-hover: '0 3px 14px rgba(8, 145, 178, 0.38)'
  checked: '0 0 0 2px var(--background), 0 0 0 4px var(--primary), 0 1px 6px rgba(8, 145, 178, 0.35)'
  elevated: '0 3px 14px rgba(8, 145, 178, 0.38)'
  hint: '0 1px 6px rgba(8, 145, 178, 0.25)'
  focus-glow: '0 1px 6px rgba(14, 116, 144, 0.35)'
  unchecked: 'var(--shadow-frame), 0 0 0 2px var(--background), 0 0 0 4px var(--muted-fg)'
gradients:
  brand: 'linear-gradient(30deg, #22d3ee, #ec4899, #22d3ee)'
  primary: '#22d3ee'
  primary-fg: '#0f0a1e'
  primary-hover: '#ec4899'
  muted: 'linear-gradient(135deg, #a855f7, #ec4899, #f43f5e)'
  accent: 'linear-gradient(135deg, #f472b6, #a855f7)'
  destructive: 'none'
  destructive-hover: 'none'
  success: 'none'
  success-hover: 'none'
  warning: 'none'
  warning-hover: 'none'
  info: 'none'
  info-hover: 'none'
gradients-light:
  muted: 'linear-gradient(135deg, #e9d5ff, #fbcfe8, #fecdd3)'
focus:
  outline: '#0e7490'
  outline-destructive: 'oklch(44.4% 0.177 26.899)'
  dark-outline: '#22d3ee'
  dark-outline-destructive: 'oklch(80.8% 0.114 19.571)'
text-independent:
  destructive: 'oklch(44.4% 0.177 26.899)'
  info: 'oklch(42.4% 0.199 265.638)'
  success: 'oklch(44.8% 0.119 151.328)'
  warning: 'oklch(47.3% 0.137 46.201)'
  dark-destructive: 'oklch(80.8% 0.114 19.571)'
  dark-info: 'oklch(80.9% 0.105 251.813)'
  dark-success: 'oklch(87.1% 0.15 154.449)'
  dark-warning: 'oklch(87.9% 0.169 91.605)'
fill-column: 'linear-gradient(180deg, #be185d, #0e7490, #be185d)'
fill-column-hover: 'linear-gradient(180deg, #0e7490, #be185d, #0e7490)'
dark-fill-column: 'linear-gradient(180deg, #ec4899, #22d3ee, #ec4899)'
dark-fill-column-hover: 'linear-gradient(180deg, #22d3ee, #ec4899, #22d3ee)'
link: '#0e7490'
dark-link: '#22d3ee'
glow:
  color: 'rgba(34, 211, 238, 0.7)'
  size: 12rem
  width: 2px
---

# Litefy UI — Neon Gradient design language

## How to use this file

1. This file is the scheme's design language, installed next to `styles/index.css`. The YAML block above is the numeric authority for the tokens it lists (palette, typography, layout, motion, shadows, gradients, focus, links, glows); `index.css` implements them and answers mechanism values. Where prose and YAML disagree on a listed token, YAML wins and the conflict is reported.
2. The Litefy skill decides **what to use and when** (component choice, composition, behaviour, interaction traps). This file decides **how it looks**: colour roles, type tiers, spacing, width lanes, elevation, motion, shapes, decoration and component defaults.
3. Sections: **Overview** (identity and non-negotiables) · **Colors** · **Typography** · **Layout** · **Elevation & Depth** · **Motion** · **Shapes** · **Decoration** · **Components** · **Do / Don't**. Read the section that owns a decision before writing or editing UI.
4. Precedence: an explicit user request beats this file; this file beats model taste. When a user request breaks a hard ban, explain it and offer the compliant alternative, then follow the user's final call. Audits report problems; they do not auto-fix.

## Overview

1. Look: two canvas tiers — pale purple day / deep blue night — one saturated neon set for the brand, one shared soft semantic set (red / blue / green / amber: 50 / `-fg` 800 / `-border` 200 / `-fill` 400 by day, 600/20 · `-fg` 300 · `-border` 900 · `-fill` 500 by night, identical in every scheme, no gradient fills), a contrast wire border (amber-700 by day / yellow-400 by night), soft coloured shadows by day and neon glows by night, large rounding. The brand flow paints control surfaces; the canvas ladder and the shared semantic steps move with the day / night toggle while the brand never repaints.
2. Day / night: the toggle (`:root` answers `color-scheme: light`, `.dark` answers `color-scheme: dark`) moves the canvas ladder — `background`, `foreground`, `muted`, `muted-fg`, `accent`, `border`, `disabled`, `disabled-fg` plus canvas-side mechanism values (focus, link, scrollbar, shadows, `--fill-muted`) — and the shared semantic four steps (50 / 800 / 200 / `-fill` 400 day, 600/20 · 300 · 900 / `-fill` 500 night). Brand (`primary` / `primary-hover` / `primary-fg`, `accent` / `accent-fg`) answers one saturated neon set in both tiers; the semantic hues stay red / blue / green / amber, so a chip or a status block keeps its meaning when the site switches.
3. Brand and secondary surface never share a hue family: `muted` stays purple (200 by day, 500 by night) and the brand answers cyan (`#22d3ee`) — a purple brand read only 1.94:1 on the day `muted` and 1.50:1 on the night chip. A bright chip carries dark ink by definition (4.90:1); canvas secondary text inherits the parent container colour (normally `foreground`), never `muted-fg`.
4. Code blocks follow the tier through the syntax-highlighter's default light / dark split; the scheme's own CSS does not override them.

## Colors

1. Two resting surfaces: `muted` is the base and local container, `background` is the reading canvas. The page root is always `muted`; topbar / sidebar / footer declare no background and inherit the root; `main` / hero declare `background`. Dialog and popover panels use `background` and separate through the scrim or shadow.
2. `accent` / `accent-fg` are hover-only interaction colours, never a static block background; chat bubbles and code chips read `muted`; skeleton blocks read the shared derived `skeleton` token (`bg-skeleton`). `primary` / `primary-fg` / `primary-hover`: `primary` is the solid cyan `#22d3ee`, `--fill-primary` carries the brand gradient as the fill image, hover is solid pink `primary-hover` `#ec4899` with `--fill-primary-hover`, and `primary-fg` is deep ink `#0f0a1e` — the paired ink on every strong block. `primary` owns control active surfaces (primary buttons, Segment, Toggle, Tabs primary, checked states, selected calendar day), icon-grade indicators (progress / switch / slider fills, timeline dots, badge counts) and brand text (toc / tree / listbox active rows, tabs line variant, current page, in-body links, check marks). Reading-surface activation (toc / tree / listbox) is a marker plus `text-primary-independent`, never a full wrap background. Focus wire, rings and `shadow-checked` read the brand.
3. Tracks and progress grooves are cut-outs that reveal the `muted` beneath and are read by the `border` contrast wire; `background` and `muted` need not reach 3:1. A control at rest shares the canvas colour and separates through `border` and the focus ring.
4. No runtime colour ladder: `muted` / `background` / `primary` are answered only by `:root` / `.dark` base blocks, `-fg` is single-source; `muted`'s gradient lane is fixed to `--fill-muted: linear-gradient(135deg, var(--muted), var(--background))`; the semantic four and the `accent` gradient never move. `disabled` stays fixed neutral grey and never follows the brand hue; the semantic four answer one shared soft set (red / blue / green / amber, identical in every scheme): day 50 / `-fg` 800 / `-border` 200 / `-fill` 400 with `-hover` 100, night a 600 tint at 20% / `-fg` 300 / `-border` 900 / `-fill` 500 with `-hover` 600 tint at 30%; `-independent` matches the tier `-fg` as literal AA values in `:root` / `.dark`; `-fill` is the opaque 400 / 500 graphic-fill tier — meter / progress / trend fills and status dots read `bg-<status>-fill` / `fill-<status>-fill`, never the soft 50 background tier. `destructive` exists; `card` / `popover` are alias slots that follow `background`; `secondary` does not exist — non-primary buttons use the `outline` variant.
5. Colour tokens stay **solid** (cyan brand, pink hover, and the shared destructive red, info blue, success green, warning amber) because text, borders, focus rings, shadows and derivations read them. Full-gradient paint happens at the **fill lane**, never in the token: every isomorphic `bg-*` utility emits its solid token as `background-color` plus the scheme's fill variable as `background-image` — `--fill-primary`, `--fill-primary-hover`, `--fill-muted`, `--fill-accent`, answered from the YAML `gradients` block in both tiers except `--fill-muted` (day uses `gradients-light`); the semantic families answer `--fill-<status>: none`, so a status block paints its soft fill alone with no gradient under the `-fg` ink. Variants compose the same utility body, so every state paints the same gradient. `--fill-background` stays undeclared — the canvas is solid by definition, the fallback answers `none`, and variants stacking `bg-background` over a family fill clear the gradient image with the colour. Variants stack the image away; the lattice wave animates opacity over the cells' gradient fill (lit cells show the active tier's surface gradient, dim cells let the canvas through).
6. **Fluid luminescence**: `--fill-primary` paints control-owned `bg-primary` surfaces as a cyclic cyan → pink → cyan gradient at neon depth in both tiers, 200% size parked left; `--fill-primary-hover` answers the same image and size, so hovering a primary button slides `background-position` to the right over 500ms ease-out (`motion.duration-flow`). Hover and press never move or scale a button — `lift` / `crush` answer as explicit no-ops; the feedback is the glow or soft shadow and the colour flow under the text.
7. Contrast wire: `--border` is the style's contrast wire — amber-700 `#b45309` by day (4.65:1 on the pale canvas), yellow-400 `#fbbf24` by night (7.63:1 on the deep blue canvas). Filled icon-grade indicators (checkbox / radio boxes, timeline dots) drop the border outright: a 4px stroke inside a 16px box leaves only an 8px paint area and drowns the check glyph — the empty frame keeps the wire, the filled state paints edge to edge under the glow ring.
8. Contrast budget: `primary-fg` / `accent-fg` stay deep ink `#0f0a1e` on the neon brand fills — white reads only 1.8:1 on the cyan-400 flow stop, 2.7:1 on rose-400 and 3.5–4.0:1 on the 500-depth stops, while deep ink reads 5.5–10.7:1 across every stop; measured on the solids, `primary-fg` × `primary` 10.73, `accent-fg` × `accent` 7.32. The shared semantic block pairs stay above AA in both tiers — day `-fg` 800 on the 50 fill: destructive 8.51, info 9.67, success 8.63, warning 8.47; night `-fg` 300 on the 600 tint at 20% over the deep blue canvas: destructive 7.02, info 6.74, success 8.51, warning 8.39. The canvas ladder is what moves: by day `foreground` reads 15.30:1 on `background` and 16.02:1 on `accent`, `muted-fg` × `muted` 7.74, the amber-700 wire 4.65, the disabled pair 7.48, the cyan-700 focus and link 4.96 (the destructive ring reads the shared `text-destructive-independent`); by night `foreground` reads 12.20:1 on the deep blue canvas, `muted-fg` × `muted` 4.90, the yellow-400 wire 7.63, the disabled pair 5.73, the cyan-400 focus and link 7.05. Standalone status text and borders (`text-<status>-independent` / `border-<status>-independent`) answer literal colours: by day the 800 steps read destructive 8.62 / 6.95, info 9.77 / 7.87, success 8.31 / 6.69, warning 8.06 / 6.50 across `background` / `muted`; by night the 300 steps switch to light literals reading 7.41 / 7.83 / 10.78 / 10.29 on the deep blue canvas. `muted-fg` is surface text only; canvas, transparent and raised-panel secondary text inherits its parent container colour; every surface container explicitly establishes its surface pair. Fills, glows and borders never change to chase contrast. Link colour (`typo-link`) is a mechanism value riding the canvas: `--link` answers `#0e7490` by day and `#22d3ee` by night. Every vertical line / column piece (scrollbar thumb, toc current-section thumb, tree active marker) paints one shared columnar fill `--fill-column` / `--fill-column-hover`: a symmetric three-stop gradient at 180deg along the long axis, 700-depth by day (`#be185d → #0e7490 → #be185d`) and the neon pair by night (`#ec4899 → #22d3ee → #ec4899`), hover answering reversed order.
9. Disabled controls take the fixed neutral grey — `oklch(92.2% 0 none)` with `oklch(43.9% 0 none)` (6.19) by day, `oklch(43.9% 0 none)` with `#e9d5ff` (5.73) by night — so a dead chip never reads as a selected one; `bg-disabled` clears gradients, and no wrapper remaps theme colours or fills.

## Typography

1. Headings ride `typo-h1…h6` at weights 900 / 700 (`--typo-title-weight` black, `--typo-section-weight` bold); body is sans (`typography.sans`). Labels are uppercase with 0.08em tracking; mono is `typography.mono` (JetBrains Mono is the mono face) and carries overline and kicker. Heading sizes answer `:root` (`--text-h1…h6`, `--text-headline`, `--text-kicker`, `--text-overline`) and expose no atomic size utilities; rhythm lives in `@theme` (`--leading-head`, `--leading-body`, `--tracking-label`). Compose the full roles, never invented sizes.
2. Tiers:

   | Tier          | Token / utility    | Size / weight / tracking                  | Use                                        |
   | ------------- | ------------------ | ----------------------------------------- | ------------------------------------------ |
   | `headline`    | `typo-headline`    | clamp 2.25rem → 3.75rem / 900 / −0.01em   | First-screen display, one per screen, never in long-form scope |
   | `kicker`      | `typo-kicker`      | 1.625rem / 500 / 0.1em uppercase mono     | Golden lead-in above the headline           |
   | `h1`          | `typo-h1`          | 2.25rem / 900 / 1.15                      | Page title                                  |
   | `h2`          | `typo-h2`          | 1.75rem / 900 / 1.15                      | Section title                               |
   | `h3`          | `typo-h3`          | 1.5rem / 700 / 1.15                       | Subsection; **never skip a level**          |
   | `h4`          | `typo-h4`          | 1.25rem / 700 / 1.15                      | Sub-subsection                              |
   | `h5`          | `typo-h5`          | 1.125rem / 700 / 1.15                     | Sub-subsection                              |
   | `h6`          | `typo-h6`          | 1rem / 700 / 1.15                         | Smallest heading, ≥ body size               |
   | `body`        | `text-base leading-body` | 1rem / 1.7                          | Paragraphs                                  |
   | `label`       | `text-label tracking-label case-label` | 0.875rem / 700 / 0.08em uppercase | Field and control labels          |
   | `overline`    | `typo-overline`    | 0.75rem / 500 / 0.1em uppercase mono      | Section eyebrow, always smaller than its heading |

3. Heading line height is `leading-head`; body line height is `leading-body`; paragraph spacing ≥ 1.5 × line height; no justification; reading measure `max-w-[40em]` (40 CJK characters or 80 Latin characters, scales with font size); **focusable input text on small screens must be ≥ 16px**. Error and empty-state copy states "the problem + the next action".
4. Long-form scope (`typography` class; no component, no export): declared in `index.css` under `@scope (.typography) to (.not-typography)` in `@layer base`, element selectors only — `@scope` adds no specificity, so variants, classes and inline values override it. Character styles come from the single-hang family via `@apply typo-*`, the scope adds only block rhythm and gives the first block no top margin. Islands opt out with `not-typography`; business code must not re-declare inside a container what the scope already gives. Baseline: Chrome 118+ / Safari 17.4+ / Firefox 128+.
5. Single-hang family (classes, no component, no export): `typo-h1`…`typo-h6`, `typo-headline`, `typo-kicker`, `typo-body`, `typo-quote`, `typo-list`, `typo-code`, `typo-link`, `typo-inline-link`, `typo-overline`, `typo-secondary`. Links: `typo-link` is the navigation tier — brand text, underline on hover, trailing arrow, `white-space: nowrap`; `typo-inline-link` is the prose tier — always underlined, underline offset one step, thicker on hover. `typo-secondary` carries no colour of its own and inherits the parent container's text colour; container-level `text-foreground` / `text-muted-fg` decide the ink (`muted-fg` only on an actual `muted` surface).
6. Chinese/Latin mixed text: `text-autospace` and `text-spacing-trim` handle spacing and punctuation squeeze with graceful degradation; never insert spaces or rewrite text with JS. Tracking runs opposite to size: large sizes tighten, small / uppercase labels open up (`tracking-label`); em units only, never px.

## Layout

1. Spacing uses the Tailwind numeric scale (`gap-3`, `p-6`) on one base value `--spacing` 0.25rem (4px grid), half steps (2px) allowed; no hand-written px. Semantic names are documentation only: `xs`=1, `sm`=2, `md`=3, `lg`=4, `xl`=6, `2xl`=8. Sibling gap baseline `gap-4` (1rem). Nesting rule: inner gaps are smaller than outer gaps and differ by at least one step (4 units). From the layout YAML: control height `--height-control` 2.25rem (2.75rem coarse), field height `--height-field` 2.25rem (2.75rem coarse), control inline padding `--padding-control-x` 0.75rem, panel padding `--padding-panel` 1.5rem, border stroke 4px.
2. Page gutter and section rhythm come from the numeric scale and may step per breakpoint; `main` is a container, not a block — the scheme puts no global styling on bare page elements, markup writes its own numeric spacing.
3. Breakpoints follow the project's Tailwind configuration; the long-form column's own 80rem split belongs to Toc, not to the layout breakpoints.
4. Size and layout: prefer max-width fluidity; content columns centre with `margin-inline: auto` (reading measure `max-w-[40em]`); widths and heights come from the `--spacing` scale; `--container-*` is for `@container` breakpoints only, never a width utility; one width utility per element.
5. Width lanes — pick the lane first, then the value; one lane and one `max-w-*` per element; multiple caps compose with `min()`; spaces inside arbitrary values are written `_`:
   - **Reading lane** — continuous prose: `max-w-[40em]`, scales with font size, not with the spacing grid.
   - **Field lane** — Input / Password / NumberField / Select / MultiSelect / Combobox / Cascader / ComboboxField / DatePicker / DateRangePicker / FilterCombobox / Upload: `w-full min-w-0 max-w-[20rem]` (fixed 320px, no fixed min-width). Field row chrome shares the cap so row, control and button align. Textarea is a block-level control outside this lane: `w-full min-w-0`, full container width with no cap (narrow it through `className` when needed).
   - **Content container lane** — standalone content blocks: `w-full min-w-0` plus fixed rem caps `sm` 20rem, `md` 24rem, `lg` 28rem, `xl` 32rem (Transfer adds `2xl` 40rem). Defaults: Card 24rem, ListBox 28rem, Chat 32rem, Transfer 40rem; overridable by size prop / `className` / `classNames.root` / `style`. Form is not in this lane: `<form>` is a structural `w-full` lane whose field grid tracks read 20rem with the column count set by `columns`, centred, buttons in the footer.
   - **Structure lane** — Banner / Callout / Accordion / Collapse / Details, plus charts, gauges, tables, trees, tabs, steps, timelines: `w-full min-w-0`; internal scroll or wrapping handles narrow containers, no fixed min-width on the root.
   - **Overlay lane** — popover-class panels size to content, `max-w-[min(20rem,calc(100vw_-_1rem))]`, no fixed min-width; a panel anchored to a field may match the field width exactly. Dialog defaults to `max-w-[28rem]` and yields to stage width; Drawer takes `w-full` / `h-full` on its main axis with 20 / 24 / 32rem caps and `min-w-0` / `min-h-0`.
   - **Fixed-tier lane** — fixed-form controls, the Toc rail, paper and internal structure use the `--spacing` scale: small control containers take multiples of 11, containers multiples of 16. `min-w-control`, `min-w-11` and `size-*` are internal stable sizes, not a generic root min-width.
   - Consumers override only semantic defaults; width props can pass inline runtime values and `style` must win when written later. Width stability: in normal flow a control's width and height are fixed tiers — changing the selected label, count or badge number must not resize it (fixed parent width + truncate inside; triggers with state-dependent labels sit in a fixed-width container).
6. Hit areas: `--height-field` (bordered input shells) and `--height-control` (every other interactive box) both answer 2.25rem (36px) on fine pointers and step up to 2.75rem (44px) under `@media (pointer: coarse)`; there is no per-component compact tier — panel components read the same token. Three lanes: whole box `min-height` to the control height (36px desktop / 44px coarse); pseudo-element extension for elements that would break density (slider thumbs, icon buttons, corner badges) with `content: ""; position: absolute; inset: calc(50% - var(--height-control) / 2)`; inline text exemption (prose links, tooltip trigger words, toc / breadcrumb links). Hard floor is 24×24 (only the inline and equivalent exemptions apply). When extended targets sit closer than 12px, fall back to the real size. Checkbox / Radio / Switch hit area is the label line box, never an enlarged hidden input. Buttons are hit-area-as-box (`min-h-control min-w-control`) with no outer margin. Inside a connected group or shell, inner parts yield (`min-height: 0` + `align-self: stretch`). Input hit area is the shell itself (`min-height: var(--height-field)`); the status line below the field takes the same floor. No per-component `data-size` ladder.
7. Optical corrections: concentric radius = outer radius − outer padding − outer border width; only genuinely nested layers use it — siblings take their own tier. Icon and text in one row align by visual weight (`items-center` is geometric; when the glyph baseline and icon box differ, the skin fixes the icon box, not a consumer margin).

## Elevation & Depth

1. **Family-coloured elevation, tiered**: by night, controls glow pink (`0 0 10px rgba(236,72,153,0.5)`, hover 14px / 0.7), cards glow cyan (`0 0 14px rgba(34,211,238,0.4)`, hover 20px / 0.6), focus glows cyan (`0 0 10px rgba(34,211,238,0.3)`). By day, glows have no physical basis on a light canvas, so the same families answer as offset soft shadows (pink `0 1px 6px rgba(190,24,93,0.35)` for controls, cyan-600 `0 2px 10px rgba(8,145,178,0.28)` for cards, cyan-700 `0 1px 6px rgba(14,116,144,0.35)` for focus; values in YAML `shadows-light`). All shadows share one value set across viewports with a 24px visible-footprint ceiling. No invented shadow tiers: the named roles (`frame`, `frame-hover`, `frame-focus`, `frame-focus-destructive`, `frame-active`, `block`, `block-hover`, `checked`, `elevated`, `hint`, `focus-glow`, `unchecked`) are answered by the YAML shadow blocks.
2. Press is electric activation in both tiers — inset cyan by day, inset white by night (`frame-active`) — never scaling or displacement. Hover and press never move the control (`lift` / `crush` are no-ops; feedback is the glow or shadow and the colour flow).
3. **Contrast borders, 4px floor**: one 4px stroke reads every border-width role; `--border` is the contrast wire (amber-700 day / yellow-400 night). Filled icon-grade indicators drop the border outright; the empty frame keeps the wire, the filled state paints edge to edge under the glow ring. Containers own their boundary and hosts reset it; business switch `data-border="none | solid"`.
4. Focus: solid cyan outline at `--focus-offset` (2px) (`--focus-outline` `#0e7490` day / `#22d3ee` night; the destructive ring reads `--text-destructive-independent`, the shared day / night literals). Controls already painting `shadow-unchecked` / `shadow-checked` (Checkbox / Radio / ColorSwatch / CardSelect — 2px canvas gap + 2px ring) take `focus-ring-halo`: outline only, offset `--focus-offset` + 4px, so the state ring survives and the focus wire lands 2px beyond it. No glow is stacked on that band — the outline carries the state alone. The focus ring may change form but never disappear. There is no global `:focus-visible` fallback — every focusable element wears its focus class explicitly; skins never paint rings themselves.
5. Scrollbars: webkit lane only — 10px `::-webkit-scrollbar`, transparent track and corner, hidden arrow buttons, and the thumb paints the shared columnar fill `--fill-column` (hover `--fill-column-hover`), forced-classic and always visible. The thumb's 1px ring rides the canvas by night (a yellow-400 ring around a 10px thumb read as a second system beside the canvas-derived rails) while the day tier keeps its amber-700 wire. Standard `scrollbar-*` properties live only in the Firefox lane (`@-moz-document`, `thin` + `var(--primary)`), never on Chromium, where a non-initial standard value discards the webkit styling and degrades to auto-hiding overlay scrollbars. Components never set scrollbar styles.
6. Tracks: the track family reads shared derived tokens, not `muted`, in two forms — **surface tracks** are grooves (`--track`, derived `oklch(from var(--background) calc(l - 0.09) c h)`): Slider fine and thick cell tracks, Progress / Meter / MeterGroup unfilled bed, Switch track use `bg-track`, and area tracks stack `shadow-track` (`--track-inset`). **Line tracks** are step lines (`--track-line`, day `l - 0.16`, night `l + 0.18`): Toc rail edge, Toc progress ring, FloatingToc bar, Steps unfinished connector, Tree branch read `--track-line`. Filled parts, thumbs and markers answer `primary`. Disabled tracks switch to `bg-disabled` + `text-disabled-fg`. LineChart track lines read the `border` wire. `bg-track` / `bg-track-line` establish no text pair; labels beside tracks read `typo-secondary`. The meter and progress lanes read the `border` wire (a thin track on a gradient solid disappears, the contrast wire does not). Skeleton blocks read the shared derived `--skeleton` token (`bg-skeleton`, a fixed 10% mix from solid `muted` toward `muted-fg`), not `muted` or `--fill-muted`.
7. Surface and ink pairings: every background pairs with its own foreground — `background→foreground`, `card→card-fg`, `popover→popover-fg`, `muted→muted-fg`, `accent→accent-fg`, `primary→primary-fg`, `disabled→disabled-fg`, the semantic four → their `-fg`; `-hover` backgrounds reuse their family's `-fg`. Never use the same role for both — `bg-primary` never pairs with `text-primary-independent`; `bg-accent` on hover always carries `text-accent-fg` in the same string. Role tokens come in three layers: `<role>` background, `<role>-fg` ink only on that role's surface (`-hover` shares the family `-fg`), `<role>-independent` text-only colour (re-picked by day / night, AA on the canvas). Never write bare `text-<role>` without `-fg` or `-independent`. On the canvas: body text `foreground`, secondary text inherits the parent container colour, disabled ink `disabled-fg`; `muted-fg` is never a generic grey text colour; bare input placeholders read `placeholder:text-inherit`.
8. Recessed faces read the `muted` tier: the fourth "well" tier is retired — `--color-well` and `--padding-well` are deleted, and the recess shadow / inner-radius mechanism values are gone (this scheme carries depth with gradients and coloured shadows instead). Field shells carry the whole face on `bg-background` (the solid raised tier) with `accent-fg` ink — placeholders ride the shell via `placeholder:text-inherit` — and inner inputs, value areas and textareas are transparent inside them.
9. Layering: two resting surfaces — `muted` (base and local containers) and `background` (reading canvas); static blocks never take `accent`; `primary` marks active and primary action. Ownership: page-level bars and repeated row slots belong to the base `muted`; main content and clickable control containers belong to `background`; overlays and cards read `popover` / `card`. Text-type controls paint no surface of their own and follow the host.

## Motion

1. Personality: fluid glow. Duration is 300ms across the frame (`--duration-md` / `--duration-lg` / `--duration-frame` all 300ms), the brand flow 500ms (`--duration-flow`), easing always `ease-frame` — no fast or linear motion. Colour transitions are legal inside `motion-frame`; only transform, opacity and colour animate. Tiers follow magnitude: micro feedback → shortest, small transitions → middle, large transitions → longest.
2. The brand flow: `--fill-primary` slides its `background-position` to the right over 500ms on hover; press activates the inset shadow (`frame-active`). Hover and press never scale or displace.
3. Motion is interruptible: a new input redirects or cancels an animation, reversing from the current visual position — never queue or gate with `isAnimating`. Multiple elements entering together share one tier with staggered delays whose total ≤ one tier duration. Auto-playing decoration stops under reduced motion and the motion switch.
4. Reduced-motion contract: `prefers-reduced-motion: reduce` or `data-motion="reduce"` zeroes every duration token through the base contract; JS motion reads `useMotionPreference`. Any duration that bypasses the tokens bypasses the contract.
5. Opacity is not a weakening tool except where documented: chart data encoding (`fill-opacity`, donut / radar dimming) and the calendar outside-month day text at 50% are the accepted cases; every other weakening pairs `foreground` / `muted-fg` with the background or uses a shape difference. Lattice cells animate opacity as their loading wave medium.

## Shapes

1. **Large rounding**: buttons `md` 12px (≈ `rounded-xl`), cards `lg` 16px (≈ `rounded-2xl`), shells `xl` / `2xl`; pills fully round. `rounded-none` is a forbidden class in this style. Radius tokens live in the YAML `layout` block (`radius-md` 0.75rem, `radius-lg` 1rem, `radius-2xl` 1.5rem).
2. Connected control groups (joined input + button) flatten inner corners to 0, keeping only end caps.
3. Track family (slider / progress / switch): capsule ends, filled `primary`; the unfilled bed reads the muted tier / contrast wire as answered above.
4. Concentric radius = outer radius − outer padding − outer border width; only genuinely nested layers use it.

## Decoration

1. Gradient paint is the scheme's identity, bounded by the fill lane: colour tokens stay solid, gradients live only in `--fill-*` channels and YAML `gradients` / `gradients-light`, never in raw utility strings. **Gradient axis follows the geometry, never one house angle**: an area fill runs diagonal — `--fill-primary` 30deg symmetric (cyan → pink → cyan, looping without a seam) and every other family 135deg to-br; a slim tall body runs along its own long axis — every columnar piece reads the single `--fill-column` slot at `linear-gradient(180deg, …)` because a diagonal band inside a 2–10px column crops into two reversed slivers (scrollbar thumb, toc thumb and tree marker all answer one fill). The hover pair keeps reversing the stop order (`--fill-*-hover`, `--fill-column-hover`) — that is interaction grammar, not an axis.
2. Decoration may exist but never floats outside the token system. The six boundaries: **position** — decoration never enters a readable content box (never under text with text-shadow rescue); **parameters** — intensity, speed, colour and size from tokens, no raw angles, stops, durations or colours; **readability** — contrast floors hold after overlaying, and when they conflict decoration drops, never text; **gradient quality** — long gradients interpolate in oklab / oklch, add noise when needed, insert intermediate stops when adjacent stops differ too much in lightness; **budget** — scoped, resolution-limited, stops off-screen, one heavyweight decoration per screen, CSS gradients before canvas; **reduced motion** — dynamic decoration obeys `prefers-reduced-motion` and `data-motion`, degrading to a static frame.
3. Decoration never carries meaning: status, hierarchy and selection are carried by palette, wire and shape. Self-check: turn decoration off — information and available actions must be identical.

## Components

1. Components own no colours and no sizes — they pick tiers: colours from the `colors` semantic names, radius from the Shapes tiers, spacing from the numeric scale, hit areas at the control tier (36px desktop, 44px coarse). Per-component props and variants are documented by the component docs and the installed skin source. The exact class string a component wears lives in the installed skin file — default `src/ui/litefy/skins/<name>.tsx`, path from `litefy.json` `skins.path`; read that file when you need the concrete classes; this section states the rules every component follows.
2. Universal component rules (all skins):
   - Values resolve to tokens or named tiers: no literal colours, no arbitrary shadows, no invented shadow / radius / spacing tiers. Semantic colours state status only.
   - Defaults change only through explicit props or override channels; never mutate underlying global styles implicitly, and no wrapper remaps theme colours or fills.
   - Icons come only from the installed icon library; no emoji as icons. No gradient text.
   - Finished component or parts, pick one: never put a component's own parts inside it (Dialog already ships its close button); no Tabs inside Tabs; no Drawer / Popover posing as a sidebar. Static content never gets hover motion.
   - Field affix slots (`prefix` / `suffix`, `leading` / `trailing`) never get hover feedback: nothing inside them uses `hover:` variants; affix controls keep pointer cursor and focus only.
   - Never use descendant selectors (`[&_svg]:size-*`) to size consumer-provided icons; a skin's own icon box uses `size-*` tiers. Skins carry no positioning classes unless the component renders an out-of-flow child.
   - Reuse before inventing: reference an existing variant string (`buttonVariants`) and layer only the differences.
   - Vertical rhythm by layout form: row lists use `not-last:border-b-hair` plus `py-snug` (never `gap-y`); card stacking uses line-height tiers and small block margins; grouping uses dividers and group eyebrows; containers ship a default `gap-4`.
   - Group labels: `font-mono font-strong` + `tracking-label` + `case-label` + `text-muted-fg`, `py-snug text-sm leading-5` matching row rhythm.
   - Overlay widths run two lanes: y-anchored panels match the trigger width exactly (`data-float-match-width`); x-free panels are not width-locked (DropdownMenu / ContextMenu / Menu submenus `w-48`).
   - State tiers are written in pairs: changing the background tier writes the paired foreground in the same string (`hover:bg-accent` with `hover:text-accent-fg`; `data-[active]:bg-primary` with `data-[active]:text-primary-fg`).
   - Connected stacks do not each carry a shadow: one projection belongs to the group root and dividers separate items.
3. Component short bars for this scheme:
   - **Primary buttons**: `bg-primary` + `text-primary-fg` + `--fill-primary` gradient, hover `bg-primary-hover` slice and `--fill-primary-hover` slide; no glide displacement or scale; disabled `bg-disabled text-disabled-fg` clearing gradients.
   - **Fields / inputs**: 4px contrast wire (`border`) + `bg-background` face + `accent-fg` ink; inner input transparent, placeholder inherits; invalid swaps to `--focus-outline-destructive` / destructive wire; no inner well colour or padding-well.
   - **Cards / overlays**: cards `lg` radius with cyan family shadow / glow and gradient fill lane on `bg-muted` / `bg-accent`; overlays read `elevated` glow / shadow; overlays wear the 4px wire. Dialog / Drawer / Menu / Popover / Tooltip / command palette use the same overlay lane.
   - **Status blocks / tags / chips**: shared soft semantic fill (`bg-<status>`, 50 day / 600 tint at 20% night) with `-fg` ink (800 day / 300 night) and `<status>-border` stroke (200 day / 900 night); graphic fills — meter / progress fills, trend area / bars and status dots — read `<status>-fill` (400 day / 500 night); the semantic fill lane stays `none` (no gradient); standalone status text and borders on the canvas ride `text-<status>-independent` / `border-<status>-independent`.
   - **Charts**: series colours read the semantic / brand tokens; chart transparency is a medium, not decoration.
   - **Toc / Tree / ListBox**: active row is marker + `text-primary-independent`, no wrap; toc thumb, tree marker and scrollbar thumb share `--fill-column`.
   - **Avatar**: radius follows the scheme ladder. **SwipeActions**: row body follows the surface tier, no radius.
   - **Segmented / Toggle / primary tabs**: active item `bg-primary text-primary-fg`; hover rows `hover:bg-accent hover:text-accent-fg`; reading-surface activation uses the marker + `text-primary-independent` treatment.
4. Layering: `muted` is the base surface, `background` the reading canvas, `popover` / `card` alias the canvas; overlays separate by scrim, glow / shadow and the contrast wire.

## Do / Don't

1. **No thin borders** (the stroke floor is 4px; filled icon-grade indicators drop the border entirely), no neutral grey cards, no `rounded-none`, no gradient text, no heavy family fills on fill-lane surfaces (the heavy lane is control activation and icon-grade indicators).
2. **No tier-swapping brand colour**: the toggle moves the canvas ladder and the shared semantic steps (50 / 800 / 200 / `-fill` 400 by day, 600/20 · 300 · 900 / `-fill` 500 by night); a button, a chip or a status block keeps its hue and meaning; never author a separate night brand palette.
3. **Keep the focus ring** — the outline carries the state, never `focus:outline-none` without a replacement, never stack glow on `focus-ring-halo`, never hand-write focus / disabled / hover / press styles.
4. **No literal colours, arbitrary shadows or gradients, invented tiers, emoji icons or decorative colour blocks; no descendant sizing of consumer icons; no nested misuse of finished components** (Tabs in Tabs, Drawer / Popover as a sidebar).
5. **No wrapper remaps theme colours or fills**; `bg-disabled` clears gradients; disabled controls read the dedicated `disabled` / `disabled-fg` pair.
6. **Hierarchy is never opacity or grey text**; secondary text inherits the parent container colour, and `muted-fg` is used only on an actual `muted` surface; opacity appears only in the documented exemptions.
7. **Hit areas and keyboard**: never shrink below the control tier (36px desktop, 44px touch; 24×24 hard floor); hover is never the only entry to an action; every focusable element keeps its focus ring; every text input is ≥ 16px on small screens.
8. **Gradient axis follows geometry**: area fills diagonal (primary 30deg, others 135deg), slim columns along the long axis (180deg); hover reverses stop order.
9. Delivery self-check: swap in example content and the page still reads as neon gradient at a glance — **two canvas tiers, one saturated neon set, shared soft semantic set (day 50/800/200, night 600/20 · 300 · 900; no semantic gradients), brand gradient fills on control surfaces, 4px contrast wire, coloured family shadows / glows, large rounding**; day and night switch cleanly with brand colours unchanged and status hues stable; no element steps outside the named tiers or loses its focus wire.
