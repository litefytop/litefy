---
version: alpha
name: Litefy UI — Flat Minimal
description: Design language of the Litefy UI flat-minimal style template — a calm, square-cornered system for enterprise consoles and information-dense applications. White canvas, blue-white surfaces, deep-sky brand, 1px hairline boundaries, zero radius, zero shadow. The YAML block is the sole numeric authority for tokens; the prose states rules and destinations.
colors:
  background: 'oklch(99.4% 0.003 236)'
  foreground: 'oklch(17.5% 0.032 243)'
  muted: 'oklch(97.7% 0.013 236.62)'
  muted-fg: 'oklch(29.4% 0.066 243.157)'
  disabled: 'oklch(92.2% 0 none)'
  disabled-fg: 'oklch(43.9% 0.066 243.157)'
  accent: 'oklch(89% 0.035 236)'
  accent-fg: 'oklch(29.4% 0.066 243.157)'
  border: 'color-mix(in oklab, var(--foreground) 14%, transparent)'
  primary: 'oklch(39.1% 0.09 240.876)'
  primary-fg: 'oklch(99.2% 0.005 236)'
  primary-hover: 'oklch(37.9% 0.078 243.435)'
  destructive-fg: 'oklch(44.4% 0.177 26.899)'
  destructive: 'oklch(97.1% 0.013 17.38)'
  destructive-hover: 'oklch(93.6% 0.032 17.717)'
  destructive-border: 'oklch(88.5% 0.062 18.334)'
  destructive-fill: 'oklch(70.4% 0.191 22.216)'
  destructive-independent: 'oklch(44.4% 0.177 26.899)'
  info-fg: 'oklch(42.4% 0.199 265.638)'
  info: 'oklch(97% 0.014 254.604)'
  info-hover: 'oklch(93.2% 0.032 255.585)'
  info-border: 'oklch(88.2% 0.059 254.128)'
  info-fill: 'oklch(70.7% 0.165 254.624)'
  info-independent: 'oklch(42.4% 0.199 265.638)'
  success-fg: 'oklch(44.8% 0.119 151.328)'
  success: 'oklch(98.2% 0.018 155.826)'
  success-hover: 'oklch(96.2% 0.044 156.743)'
  success-border: 'oklch(92.5% 0.084 155.995)'
  success-fill: 'oklch(79.2% 0.209 151.711)'
  success-independent: 'oklch(44.8% 0.119 151.328)'
  warning-fg: 'oklch(47.3% 0.137 46.201)'
  warning: 'oklch(98.7% 0.022 95.277)'
  warning-hover: 'oklch(96.2% 0.059 95.617)'
  warning-border: 'oklch(92.4% 0.12 95.746)'
  warning-fill: 'oklch(82.8% 0.189 84.429)'
  warning-independent: 'oklch(47.3% 0.137 46.201)'
  dark-background: 'oklch(28% 0.04 243)'
  dark-foreground: 'oklch(96% 0.012 236)'
  dark-muted: 'oklch(16.5% 0.03 243)'
  dark-muted-fg: 'oklch(90.1% 0.058 230.902)'
  dark-disabled: 'oklch(26.9% 0 none)'
  dark-disabled-fg: 'oklch(70.8% 0.058 230.902)'
  dark-accent: 'oklch(37.9% 0.078 237.323)'
  dark-accent-fg: 'oklch(90.1% 0.058 230.902)'
  dark-border: 'color-mix(in oklab, var(--foreground) 14%, transparent)'
  dark-primary: 'oklch(68.5% 0.169 237.323)'
  dark-primary-fg: 'oklch(16.5% 0.03 243)'
  dark-primary-hover: 'oklch(74.6% 0.16 232.661)'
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
  dark-destructive-independent: 'oklch(80.8% 0.114 19.571)'
  dark-info-independent: 'oklch(80.9% 0.105 251.813)'
  dark-success-independent: 'oklch(87.1% 0.15 154.449)'
  dark-warning-independent: 'oklch(87.9% 0.169 91.605)'
typography:
  sans:
    fontFamily: 'Inter, system-ui, sans-serif'
  mono:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", monospace'
  headline:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 'clamp(2.25rem, 1.5rem + 3vw, 3.75rem)'
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: -0.015em
  h1:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.75rem
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.01em
  h2:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.375rem
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: -0.01em
  h3:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.25rem
    fontWeight: 600
    lineHeight: 1.4
  h4:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.125rem
    fontWeight: 600
    lineHeight: 1.4
  h5:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.0625rem
    fontWeight: 600
    lineHeight: 1.4
  h6:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1rem
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1rem
    lineHeight: 1.7
  description:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.125rem
    lineHeight: 1.75rem
  label:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 0.75rem
    fontWeight: 600
    letterSpacing: 0.02em
  overline:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 0.75rem
    fontWeight: 500
    letterSpacing: 0.1em
  kicker:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 1.625rem
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: 0.1em
    textTransform: uppercase
  code:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 0.875rem
    fontWeight: 500
    lineHeight: 1.25rem
  table-code:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 0.8125rem
rounded:
  none: 0px
  xs: 0px
  sm: 0px
  md: 0px
  lg: 0px
  xl: 0px
  2xl: 0px
  3xl: 0px
  4xl: 0px
  full: 9999px
  pill: 0px
spacing:
  base: 0.25rem
  pad-block: 3rem
heights:
  control: 2.25rem
  field: 2.25rem
borders:
  control: 1px
  hair: 1px
  frame: 1px
motion:
  duration-sm: 120ms
  duration-md: 240ms
  duration-lg: 480ms
  ease-frame: 'cubic-bezier(0.4, 0, 0.2, 1)'
---

# Litefy UI — Flat Minimal design language

## How to use this file

1. This file is the scheme's design language, installed next to `styles/index.css`. The YAML block above is the numeric authority for the tokens it lists; `index.css` implements them and answers mechanism values (focus, tracks, motion, shadows). Where prose and YAML disagree on a listed token, YAML wins and the conflict is reported.
2. The Litefy skill decides **what to use and when** (component choice, composition, behaviour, interaction traps). This file decides **how it looks**: colour roles, type tiers, spacing, width lanes, elevation, motion, shapes, decoration and component defaults.
3. Sections: **Overview** (identity and non-negotiables) · **Colors** · **Typography** · **Layout** · **Elevation & Depth** · **Motion** · **Shapes** · **Decoration** · **Components** · **Do / Don't**. Read the section that owns a decision before writing or editing UI.
4. Precedence: an explicit user request beats this file; this file beats model taste. When a user request breaks a hard ban, explain it and offer the compliant alternative, then follow the user's final call. Audits report problems; they do not auto-fix.

## Overview

1. Look: white canvas, blue-white surfaces, deep-sky brand colour, 1px hairline borders, square corners everywhere, zero shadow, generous whitespace. Seven identity points: **cool blue palette, hairline borders, square corners, zero shadow, hierarchy built by boundaries, colour with meaning, restraint**.
2. Intent: built for enterprise consoles and information-dense applications — dense, states readable at a glance, actions unambiguous. Hierarchy comes from boundary lines, the two surface tiers and whitespace; never from shadow, opacity or faded text. Colour always carries meaning; if you cannot say which state or action a colour marks, it should not be there.
3. The brand has no runtime ladder: `--primary` / `--primary-hover` are answered only by `:root` / `.dark`, `-fg` is single-source; the hover lane `--accent` keeps the scheme's identity and does not follow a preset hue.
4. Surfaces: two resting surfaces only — `muted` (base and local containers) and `background` (reading canvas). Cards, controls and overlays sit on `background` and are separated by boundaries.

## Colors

1. Two resting surfaces: `muted` is the base and local container, `background` is the reading canvas. The page root is always `muted`; topbar / sidebar / footer declare no background and inherit the root; `main` / hero declare `background`. Dialog and popover panels use `background` and separate through the scrim or shadow.
2. `accent` / `accent-fg` are hover-only interaction colours, never a static block background; chat bubbles and code chips read `muted`; skeleton blocks read the shared derived `skeleton` token (`bg-skeleton`). `primary` / `primary-fg` / `primary-hover` is a three-token set: `primary` is the strong solid (active surface `bg-primary` + `text-primary-fg` on primary buttons, Segment, Toggle, Tabs primary, checked states, selected calendar day), the brand text colour (toc / tree / listbox active rows, tabs line variant, current page, in-body links, check marks) and icon-grade indicators (row-leading markers, slider and switch fills, timeline dots). Reading-surface activation (toc / tree / listbox) is a marker plus `text-primary-independent`, never a full wrap background. `primary-hover` is the same-hue deeper step; `primary-fg` is the paired ink on strong blocks. Focus outlines, rings and `shadow-checked` read `primary`. `primary` is scarce: never a large resting area.
3. Tracks and progress grooves are cut-outs that reveal the `muted` beneath and are read by the `border` contrast line; `background` and `muted` need not reach 3:1. A control at rest shares the canvas colour and separates through `border` and the focus ring.
4. No runtime colour ladder: `muted` / `background` / `primary` are answered only by the `:root` / `.dark` base blocks (white canvas + blue-white `muted`), `-fg` is single-source, and the hover lane does not follow a preset hue. `disabled` stays fixed neutral grey and never follows the brand hue. The semantic four answer one shared soft set (red / blue / green / amber, identical in every scheme): day background 50, `-fg` 800, `-border` 200 and `-fill` 400, night a 600 tint at 20% with `-fg` 300, `-border` 900 and `-fill` 500; `-hover` steps one shade deeper (100 day / 600 tint at 30% night), and `-independent` matches the tier `-fg` (800 day / 300 night) as literal AA text on the canvas in `:root` / `.dark`; `-fill` is the opaque 400 / 500 graphic-fill tier — meter / progress / trend fills and status dots read `bg-<status>-fill` / `fill-<status>-fill`, never the soft 50 background tier. `destructive` exists; `card` / `popover` are alias slots that follow `background`; `secondary` does not exist — non-primary buttons use the `outline` variant.
5. Numeric values live only in the YAML above. Gradients are carried only by the `--fill-*` channel; base colour tokens stay solid.

## Typography

1. One sans family (`typography.sans`), code in `typography.mono`. Nine reading roles plus two display roles (`headline` / `kicker` — single-hang only, never inside the long-form scope), not a size scale. Heading sizes answer `:root` (`--text-h1…h6`, `--text-headline`, `--text-kicker`, `--text-overline`) and expose no atomic size utilities; rhythm lives in `@theme` (`--leading-head`, `--leading-headline`, `--leading-body`, `--tracking-headline`, `--tracking-overline`). Compose the full roles (`typo-h1`) or hand-write atoms — never invented values (`text-[15px]`).
2. Tiers:

   | Tier          | Token / utility                         | Size                              | Weight | Use                                        |
   | ------------- | --------------------------------------- | --------------------------------- | ------ | ------------------------------------------ |
   | `headline`    | `typo-headline`                         | clamp 2.25rem → 3.75rem           | 700    | First-screen / display only, one per screen |
   | `kicker`      | `typo-kicker`                           | 1.625rem, uppercase, widest track | 500    | Lead-in line above the headline             |
   | `h1`          | `typo-h1`                               | 1.75rem                           | 700    | Page title                                  |
   | `h2`          | `typo-h2`                               | 1.375rem                          | 700    | Section title (ships a bottom divider)      |
   | `h3`–`h6`     | `typo-h3`…`typo-h6`                     | 1.25 → 1rem                       | 600    | Subsections; **never skip a level**         |
   | `body`        | `text-base leading-body`                | 1rem / 1.7                        | 400    | Paragraphs                                  |
   | `description` | `text-base` → `sm:text-lg`              | 1rem → 1.125rem                   | 400    | `foreground` explanatory text               |
   | `label`       | `text-xs font-semibold tracking-*`      | 0.75rem, +0.02em                  | 600    | Field labels, group headings                |
   | `overline`    | `typo-overline`                         | 0.75rem, uppercase, widest track  | 500    | Section eyebrow                             |
   | inline code   | `text-sm` (mono)                        | 0.875rem                          | 500    | Inline code in titles and body              |
   | table code    | `text-table-code`                       | 0.8125rem                         | 500    | Densest cell tier                           |

3. Heading line height is `leading-head` (1.4); body line height is `leading-body` (1.7) — long-form reading gets room between lines; paragraph spacing ≥ 1.5 × line height; no justification; reading measure `max-w-[40em]` (40 CJK characters or 80 Latin characters, scales with font size), page frame 80rem; **focusable input text on small screens must be ≥ 16px** (iOS Safari zooms the page below that). Error and empty-state copy states "the problem + the next action".
4. Long-form scope (`typography` class; no component, no export): declared in `index.css` under `@scope (.typography) to (.not-typography)` in `@layer base`, element selectors only — `@scope` adds no specificity, so variants, classes and inline values still override it. Character styles come from the single-hang family via `@apply typo-*`, the scope only adds rhythm between blocks and gives the first block no top margin. Non-long-form islands (demo panels, code blocks, components with their own rhythm) opt out with `not-typography`. Business code must not re-declare inside a container what the scope already gives. Baseline: Chrome 118+ / Safari 17.4+ / Firefox 128+.
5. Single-hang family (classes, no component, no export): `typo-h1`…`typo-h6`, `typo-headline`, `typo-kicker`, `typo-body`, `typo-quote`, `typo-list`, `typo-code`, `typo-link`, `typo-inline-link`, `typo-overline`, `typo-secondary`. Links: `typo-link` is the navigation tier — brand text, underline on hover, trailing arrow, `white-space: nowrap`; `typo-inline-link` is the prose tier — always underlined, underline offset one step, thicker on hover. `typo-secondary` carries no colour of its own and inherits the parent container's text colour; container-level `text-foreground` / `text-muted-fg` decide the ink (`muted-fg` only on an actual `muted` surface).
6. Chinese/Latin mixed text: `text-autospace` and `text-spacing-trim` handle spacing and punctuation squeeze with graceful degradation; never insert spaces or rewrite text with JS.
7. Tracking runs opposite to size: large sizes tighten (negative tracking) and small / uppercase labels open up (`tracking-label`); em units only, never px. Each tier is answered separately; one line height never covers all tiers.

## Layout

1. All spacing uses the Tailwind numeric scale (`gap-3`, `p-6`) on one base value `--spacing` 0.25rem (4px grid), half steps (2px) allowed; no hand-written px. Semantic names are documentation only: `xs`=1, `sm`=2, `md`=3, `lg`=4, `xl`=6, `2xl`=8. Sibling gap baseline `gap-4` (1rem). Nesting rule: inner gaps are smaller than outer gaps (`gap` < `mt`, control padding < gap between controls) and differ by at least one step (4 units).
2. Three page-whitespace roles, never mixed: inline gutter (topbar / sidebar / `main`) `px-4` → `md:px-6` → `lg:px-8`; section rhythm `py-12` → `md:py-16` → `lg:py-20` (the same values are available as `--pad-block` 3rem / 4rem / 5rem for inline styles and must match); card padding reads `--padding-panel` 1.5rem.
3. `main` is a container, not a block; the scheme puts no global styling on bare page elements — markup writes its own numeric spacing per breakpoint.
4. Breakpoints: 40rem / 48rem / 64rem. The long-form column's own 80rem split belongs to Toc, not to these three. Container-query breakpoints are grouped by purpose: compact group 28rem. New uses join an existing group; never invent a value.
5. Size and layout: prefer max-width fluidity; content columns centre with `margin-inline: auto` (reading measure `max-w-[40em]`, page frame 80rem). Width and height come from the `--spacing` scale and scale with the scheme; `--container-*` is for `@container` breakpoints only, never a width utility; no cross-scheme fixed boxes, no rem literals except the `em` reading measure; one width utility per element.
6. Width lanes — pick the lane first, then the value; one lane and one `max-w-*` per element; multiple caps compose with `min()`; spaces inside arbitrary values are written `_`:
   - **Reading lane** — continuous prose: `max-w-[40em]`, scales with font size, not with the spacing grid.
   - **Field lane** — Input / Password / NumberField / Select / MultiSelect / Combobox / Cascader / ComboboxField / DatePicker / DateRangePicker / FilterCombobox / Upload: `w-full min-w-0 max-w-[20rem]` (fixed 320px, does not scale with `--spacing`, no fixed min-width). Field row chrome shares the cap so row, control and button align. Textarea is a block-level control outside this lane: `w-full min-w-0`, full container width with no cap (narrow it through `className` when needed).
   - **Content container lane** — standalone content blocks: `w-full min-w-0` plus fixed rem caps `sm` 20rem, `md` 24rem, `lg` 28rem, `xl` 32rem (Transfer adds `2xl` 40rem). Defaults: Card 24rem, ListBox 28rem, Chat 32rem, Transfer 40rem; overridable by size prop / `className` / `classNames.root` / `style`. Form is not in this lane: `<form>` is a structural `w-full` lane whose field grid tracks read 20rem with the column count set by `columns`, centred, buttons in the footer.
   - **Structure lane** — Banner / Callout / Accordion / Collapse / Details, plus charts, gauges, tables, trees, tabs, steps, timelines: `w-full min-w-0`; internal scroll or wrapping handles narrow containers, no fixed min-width on the root.
   - **Overlay lane** — popover-class panels size to content, `max-w-[min(20rem,calc(100vw_-_1rem))]`, no fixed min-width; a panel anchored to a field may match the field width exactly. Dialog defaults to `max-w-[28rem]` and yields to stage width; Drawer takes `w-full` / `h-full` on its main axis with 20 / 24 / 32rem caps and `min-w-0` / `min-h-0`.
   - **Fixed-tier lane** — fixed-form controls, the Toc rail, paper and internal structure use the `--spacing` scale: small control containers take multiples of 11, containers multiples of 16. `min-w-control`, `min-w-11` and `size-*` are internal stable sizes, not a generic root min-width.
   - Consumers override only semantic defaults; width props can pass inline runtime values and `style` must win when written later. Width stability: in normal flow a control's width and height are fixed tiers — changing the selected label, count or badge number must not resize it (fixed parent width + truncate inside; triggers with state-dependent labels sit in a fixed-width container).
7. Hit areas: `--height-field` (bordered input shells) and `--height-control` (every other interactive box) both answer 2.25rem (36px) on fine pointers and step up to 2.75rem (44px) under `@media (pointer: coarse)`, kept as separate semantics so the two densities can be tuned independently; there is no per-component compact tier — panel components read the same token. Three lanes: whole box `min-height` to the control height (36px desktop / 44px coarse); pseudo-element extension for elements that would break density (slider thumbs, icon buttons, corner badges) with `content: ""; position: absolute; inset: calc(50% - var(--height-control) / 2)`; inline text exemption (prose links, tooltip trigger words, toc / breadcrumb links). Hard floor is 24×24 (only the inline and equivalent exemptions apply). When extended targets sit closer than 12px, the extension presses into each other — fall back to the real size. Checkbox / Radio / Switch hit area is the label line box, never an enlarged hidden input. Buttons are hit-area-as-box (`min-h-control min-w-control`) with no outer margin. Inside a connected group or connected shell, inner parts yield to the shell (`min-height: 0` + `align-self: stretch`). Input hit area is the shell itself (`min-height: var(--height-field)`); the status line below the field takes the same floor so replacing the description does not jump the rhythm. No per-component `data-size` ladder.
8. Optical corrections: concentric radius = outer radius − outer padding − outer border width; in a square scheme every radius is 0 so the formula collapses to 0. Only genuinely nested layers use it — siblings take their own tier. Icon and text in one row align by visual weight (`items-center` is geometric; when the glyph baseline and icon box differ, the skin fixes the icon box, not a consumer margin).

## Elevation & Depth

1. **Zero shadow is this scheme's identity**: `--shadow-frame` / `--shadow-block` / `--shadow-surface` / `--shadow-elevated` / `--shadow-hint` and the pressed inner shadow all answer `none`; `--elevation-*` has no tiers. Skin strings still write `shadow-frame` family role classes — the lane answers "no shadow", not a missing value, so switching schemes changes the look rather than losing it. The only exemption is `shadow-checked` / `shadow-unchecked` flat double rings (canvas gap + brand / `muted-fg` outer ring, blur 0): they are state rings, not shadows, with shared geometry and footprint.
2. Hierarchy is built by three lanes only: **boundary lines** (1px `border`; control / hair / frame all 1px), **two surface tiers** (`muted` base and local containers, `background` reading canvas) and **whitespace**. Never use shadow or opacity to add depth.
3. Overlays (Dialog / Drawer / Menu / Popover / Tooltip / command palette) always wear a frame: `border-frame` + `accent` background; no unframed overlay family. Light hints (Tooltip / Toast) are framed only too (`shadow-hint` answers `none`), Toast surface uses the semantic fill (status block rules).
4. Controls on a borderless host must carry their own boundary: the default control form is "fill or text + 1px border", never left bare on a load-bearing surface. Containers own their boundary and hosts reset it; business switch `data-border="none | solid"`.
5. Focus (mechanism values `--focus-*`): 2px solid outline, offset 2px, no glow, reading `primary` in day and night; invalid / destructive switch to `text-destructive-independent` (day / night each their own AA red), same shape. There is no global `:focus-visible` fallback — every focusable element wears `focus-visible:focus-ring` explicitly (destructive elements wear `focus-ring-destructive`); an inner element without it has no ring. The ring is a scheme mechanism; skins wear the role class and never paint the ring themselves. Controls already wearing the double ring (Checkbox / Radio / ColorSwatch / CardSelect) take `focus-ring-halo`: 2px outline only, offset `--focus-offset` + 4px, leaving the state ring intact with a 2px gap. The focus ring may change form but never disappear; never strip the outline without a replacement.
6. Scrollbars: one 6px always-visible classic scrollbar — `::-webkit-scrollbar` width 6px, thumb `var(--border)`, transparent track and corner, hidden arrow buttons; the Firefox lane (`@-moz-document`) answers standard properties `thin` + `var(--border)`. Standard properties must not appear in Chromium (a non-initial value discards the webkit styling and degrades to auto-hiding overlay scrollbars). Components never set scrollbar styles.
7. Tracks: the track family reads shared derived tokens, not `muted`, in two forms — **surface tracks** are grooves (`--track`, derived `oklch(from var(--background) calc(l - 0.09) c h)`): Slider default fine track and thick cell track, Progress / Meter / MeterGroup unfilled bed, Switch track use `bg-track`, and area tracks stack `shadow-track` (`box-shadow: var(--track-inset)`, the shared track mechanism). **Line tracks** are step lines (`--track-line`, day `l - 0.16`, night `l + 0.18`): Toc rail edge, Toc progress ring, FloatingToc bar, Steps unfinished connector, Tree branch use `bg-track-line` / `border-l-track-line` / `stroke-track-line` — no border or inset, only value separation. Filled parts, thumbs and markers answer `primary`. Disabled tracks switch to `bg-disabled` + `text-disabled-fg` without `shadow-track`. LineChart track lines read the `border` wire. `bg-track` / `bg-track-line` establish no text pair; labels beside tracks read `typo-secondary`. Skeleton blocks read the shared derived `--skeleton` token (`bg-skeleton`, a fixed 10% mix from `muted` toward `muted-fg`), not `muted`.
8. Surface and ink pairings: every background pairs with its own foreground — `background→foreground`, `card→card-fg`, `popover→popover-fg`, `muted→muted-fg`, `accent→accent-fg`, `primary→primary-fg`, `disabled→disabled-fg`, the semantic four → their `-fg`; `-hover` backgrounds reuse their family's `-fg`. Never use the same role for both — `bg-primary` never pairs with `text-primary-independent`; `bg-accent` on hover always carries `text-accent-fg` in the same string. Role tokens come in layers: `<role>` solid fill (background, also valid standalone as a tag), `<role>-fg` ink only on that role's surface, `<role>-independent` text-only colour (re-picked by day / night, AA on the canvas). For the semantic four, graphic fills (dot, bar, meter / progress fill) read `<status>-fill` (400 day / 500 night), never the soft 50 background tier. Never write bare `text-<role>` without `-fg` or `-independent`. On the canvas: body text `foreground`, secondary text inherits the parent container colour, disabled ink `disabled-fg`; `muted-fg` is never a generic grey text colour; bare input placeholders read `placeholder:text-inherit`.
9. Layering: the two resting tiers stay `muted` (base, local containers) and `background` (reading canvas); static blocks never take `accent`, `accent` / `accent-fg` appear only on hover. `primary` marks active and primary action; tracks reveal through `border`, no 3:1 is required between the two tiers. Ownership: page-level bars and repeated row slots belong to the base `muted`; main content and clickable control containers belong to `background`; overlays and cards read `popover` / `card`. Text-type controls (text buttons, segment items) paint no surface of their own and follow the host.

## Motion

1. Motion personality: restrained, crisp, no displacement. Allowed moves are colour swaps and fades (opacity 0↔100) and collapse / expand; no bounce, rebound, velocity sensing, lift displacement or theatrical entrances (lattice waves and swaying stay out of this scheme). `lift` moves 0 in this lane — hover feedback changes colour only, never position.
2. Three duration tiers in `--duration-*`: `sm` 120ms, `md` 240ms, `lg` 480ms; micro-interaction default `--transition-duration-frame` 120ms (the `motion-frame` bundle reads it); easing is always `ease-frame` `cubic-bezier(0.4, 0, 0.2, 1)`. Tiers follow magnitude: micro feedback → smallest, small transition → middle, large transition → largest. No raw durations or raw easings (`duration-150`, `ease-[ease]` bypass the reduced-motion contract).
3. Pressing has one entry: the `crush` utility — displacement 0 + `brightness(0.95)` dimming; never hand-write `translate-(--translate-crush)` without the dimming, never substitute displacement for the colour change.
4. Hover feedback changes colour only: clickable rows take the `accent` pair on hover; brand elements take `primary-hover`; no shadow rise (there is no shadow to rise), no displacement. Small controls behave the same.
5. Motion is interruptible: a new input redirects or cancels an animation, reversing from the current visual position — never queue or gate with `isAnimating`. Multiple elements entering together share one tier with staggered delays whose total ≤ one tier duration. Auto-playing decoration must stop under reduced motion and the motion switch.
6. Reduced-motion contract: `prefers-reduced-motion: reduce` or `data-motion="reduce"` zeroes all duration tokens and clamps CSS animations to 1ms; JS motion reads `useMotionPreference`. Any duration that bypasses the tokens bypasses the contract.
7. Opacity exemption list (the only five in the scheme): the `border` token's own 14% wash, hover reveal transitions 0↔100 (tooltip, toast close, field hints), scrim fades (scroll-shadow canvas fade), chart data encoding (`fill-opacity` and dimming in donut / radar — charts use transparency as a medium), and the calendar outside-month day text at 50% (`text-foreground/50`, text alpha, measured ≈ 3.7:1 on the canvas, an accepted trade-off). Every other weakening state pairs `foreground` / `muted-fg` with the background or uses a shape difference (strikethrough, colour change) — never opacity.

## Shapes

1. **Square corners are the only shape answer**: `@theme` answers every radius tier with 0px (including `pill` / `swipe`), so shared code writing `rounded-lg` gets a square corner here rather than no class. Skins must not write `rounded-full` (a static circle does not read tokens and cannot be answered 0) — dots and capsules write `rounded-pill`, which answers 0px here; this scheme has no circles.
2. Track family (slider / progress / switch): rectangular, square, no extra stroke, flat fill; the unfilled bed uses `bg-border` contrast line, fill uses `primary`; tracks are continuous bars — no lattice cells in this scheme.
3. Connected control groups (joined input + button) have inner corners at 0 naturally; no end-cap adjustment needed.

## Decoration

1. Decoration may exist but never floats outside the token system: gradients, glows, noise, shaders and dynamic backgrounds all answer to tokens. The six boundaries: **position** — decoration never enters a readable content box (page-level bottom layers, whitespace areas, explicit display zones only; never under text with text-shadow rescue); **parameters** — intensity, speed, colour and size all come from tokens, no raw angles, stops, durations or colours; **readability** — contrast after overlaying still meets the floors, and when they conflict, dial decoration down, never text; **gradient quality** — long gradients interpolate in oklab / oklch, add noise when needed and insert intermediate stops when adjacent stops differ too much in lightness; **budget** — shaders and canvases are scoped and resolution-limited, stop off-screen, one heavyweight decoration per screen, CSS gradients whenever they suffice; **reduced motion** — dynamic decoration obeys `prefers-reduced-motion` and root `data-motion`, degrading to a static frame rather than disappearing.
2. Decoration never carries meaning: states, hierarchy and selection are carried by palette, boundary and shape. Self-check: turn decoration off completely — information and available actions must be identical.

## Components

1. Components own no colours and no sizes — they pick tiers: colours from the `colors` semantic names, spacing from the numeric scale, hit areas at the control tier (36px desktop, 44px coarse). Per-component props and variants are documented by the component docs and the installed skin source. The exact class string a component wears lives in the installed skin file — default `src/ui/litefy/skins/<name>.tsx`, path from `litefy.json` `skins.path`; read that file when you need the concrete classes; this section states the rules every component follows.
2. Universal component rules (all skins):
   - Values resolve to tokens or named tiers: no literal colours (`#hex`, palette classes), no arbitrary shadows (`shadow-[…]`), no invented shadow / radius / spacing tiers. Semantic colours state status only.
   - Defaults change only through explicit props or override channels; never mutate underlying global styles implicitly.
   - Icons come only from the installed icon library; no emoji as icons. No gradient text, gradient buttons or decorative colour blocks.
   - Finished component or parts, pick one: never put a component's own parts inside it (Dialog already ships its close button); no Tabs inside Tabs; no Drawer / Popover posing as a sidebar.
   - Static, non-interactive content never gets hover motion.
   - Field affix slots (`prefix` / `suffix`, `leading` / `trailing`) never get hover feedback: nothing inside them uses `hover:` variants; affix controls keep pointer cursor and focus only.
   - Never use descendant selectors (`[&_svg]:size-*`) to size consumer-provided icons (`leading` / `trailing` / `icon` / `prefix`); a skin's own icon box uses `size-*` tiers. Skins carry no positioning classes unless the component itself renders an out-of-flow child (hit-area pseudo-element, absolutely positioned slot) — write them as plain variant classes so consumer positioning wins.
   - Reuse before inventing: a string matching an existing variant (text button, icon button, destructive button) references the existing variant (`buttonVariants`) and layers only the differences.
   - Vertical rhythm by layout form: row lists (menu / list / settings rows) use `not-last:border-b-hair` plus `py-snug` to carry the hit area and never insert `gap-y` (that breaks dividers and creates dead zones); card "text + control" stacking is carried by line-height tiers and small block margins (`[&>*+*]:mt-1`); grouping is carried by dividers and group eyebrows, not whitespace; non-row widgets may use gaps on both axes; containers (card, dialog) ship a default vertical gap (`gap-4`) — consumers do not add it.
   - Group labels (menu / list group eyebrow): `font-mono font-strong` + `tracking-label` + `case-label` + `text-muted-fg`, `py-snug text-sm leading-5` matching row rhythm — distinguished by family and weight, not size.
   - Overlay widths run two lanes: y-anchored panels (open up or down from the trigger) match the trigger width exactly (`data-float-match-width`, Select / Combobox / ComboboxField); x-free panels are not width-locked and use a fixed tier (DropdownMenu / ContextMenu / Menu submenus `w-48`).
   - State tiers are written in pairs: changing the background tier writes the paired foreground in the same string — `hover:bg-accent` always with `hover:text-accent-fg`, `data-[active]:bg-primary` with `data-[active]:text-primary-fg`. Filled states stay on their family's `-hover` tier.
   - Stacks of connected items do not each carry a shadow; one projection belongs to the group root and dividers separate items. In this scheme there is no projection at all — dividers and boundaries do the separation.
3. Component short bars for this scheme (components that do not own a scheme-level override simply follow the universal rules above and their installed skin):
   - **Input / Select trigger / field shell**: `background` + `foreground`, 1px `border` stroke + `--height-field` floor, no shadow; focus turns the stroke to `primary` at 2px or fills the shell with `accent`; `invalid` turns `destructive-independent`. The shell carries the whole face on `bg-background` with `text-foreground`; the inner input, value area and textarea are transparent inside it and inherit the shell's text tier (placeholders `placeholder:text-inherit`). No inner `bg-background`, no concentric inner radius, no padding-well.
   - **Card**: `background` + `foreground`, 1px `border-frame` stroke, padding reads `--padding-panel`, fluid width. A clickable card changes only boundary and text colour on hover; a static card gets no hover motion at all.
   - **Overlays** (Dialog / Drawer / Menu / Popover / Tooltip / command palette): `accent` surface + `foreground` ink + `border-frame` stroke, no shadow — overlays always wear a frame.
   - **Bar-form containers** (topbar / sidebar / footer / hero): `muted` + `muted-fg`, separated by boundary lines, no shadow.
   - **Status blocks and status tags**: static background `<status>` (50 day / 600 tint at 20% night), ink `<status>-fg` (800 day / 300 night) and `<status>-border` stroke (200 day / 900 night); graphic fills — meter / progress fills, trend area / bars and status dots — read `<status>-fill` (400 day / 500 night), never the 50 background tier; standalone status text, icons and borders on the canvas read `text-<status>-independent` / `border-<status>-independent`; status colours appear only for status — never decoration, never large backgrounds.
   - **Toc**: the 80rem long-form split belongs to Toc alone and does not consume the Layout breakpoints.
   - **Avatar**: radius follows the scheme ladder (`rounded-md`, 0px here). **SwipeActions**: row body is a square track surface (same as Banner), no radius.
   - **Segmented / Toggle / primary tabs**: active item `bg-primary text-primary-fg`; hover rows `hover:bg-accent hover:text-accent-fg`; reading-surface activation (toc / tree / listbox) uses the marker + `text-primary-independent` treatment.
4. Layering: `muted` is the only base surface, `background` the reading canvas; static blocks never take `accent`; overlay panels use `accent` (the scheme's framed-overlay surface) and are separated by their border. Recess: there is no separate inset colour tier; tracks read the `border` line.

## Do / Don't

1. **No radius**: any non-zero radius is banned; skins write only `rounded-none` and `rounded-pill` (0px here); `rounded-full` and literal radii are banned.
2. **No shadow**: `shadow-sm|md|lg|xl|2xl`, `drop-shadow-*` and any `box-shadow` with blur ≥ 0 are banned; the only exemption is the blur-0 `shadow-checked` / `shadow-unchecked` state rings. Hierarchy comes only from boundary lines, the two surface tiers and whitespace.
3. **Keep the focus ring as drawn** — it is the accessibility floor; never `focus:outline-none` without a replacement ring.
4. **Brand colour is scarce**: one primary action per screen; `primary` never fills large areas; status colours state status only — never decoration, never hierarchy. In the dark tier never put white text on sky-600 / sky-700 mid-blues (4.12 / 5.34 — the 700 passes 4.5 for text but its stroke fails 3:1; the brand runs sky-500 + dark ink).
5. **Hierarchy is never opacity or grey text**: non-current weakening (hidden legend, de-emphasised icon) pairs `foreground` / `muted-fg` with the background or uses a shape difference — opacity appears only in Motion §7's exemption list (calendar outside-month day).
6. **No hand-written focus / disabled / hover / press styles**: interaction states belong to the scheme; no hover displacement and no shadow rise.
7. **No grey borders** (`border-gray-*`, `border-slate-*`, `border-neutral-*`): borders always read the `border` token.
8. **No literal colours, arbitrary shadows, invented tiers, emoji icons, gradient text or decorative colour blocks; no descendant sizing of consumer icons; no nested misuse of finished components** (Tabs in Tabs, Drawer / Popover as a sidebar).
9. **Hit areas and keyboard**: never shrink below the control tier (36px desktop, 44px touch; 24×24 hard floor); hover is never the only entry to an action; every focusable element keeps its focus ring; every text input is ≥ 16px on small screens.
10. **Decoration never carries meaning**; turn decoration off and the page's information and actions must not change.
11. Delivery self-check: swap in example content and the page still reads as calm and square at a glance — **cool blue palette + hairline borders + square corners + zero shadow**; no element steps outside the numeric spacing scale or shows a shadow; switching day / night shows no breakage. Restraint is not emptiness: density comes from type, boundaries and whitespace, not from fading elements — better one colour fewer than one state fewer.
