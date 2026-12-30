---
version: alpha
name: Litefy UI — Neo-Brutalist
description: Design language of the Litefy UI neo-brutalist style template — black and white carry the day structure; at night the canvas and ink reverse to a warm near-black stone-900 on white-outlined blocks and the secondary surface moves to emerald-500 with black ink, while rose-500 primary with rose-400 hover stay inked black and bright-yellow yellow-300 stays the hover lane; by day the identity is lime-300 muted, rose-500 primary and bright-yellow hover, brand strong blocks inked in black; the semantic four sit apart as one shared soft set (day 50 / 800 / 200 with `-fill` 400, night 600/20 · 300 · 900 with `-fill` 500, identical in every scheme); every corner is square, and every shadow is a solid, unblurred offset; every palette token answers a literal colour and every background ships a paired foreground that clears WCAG AA on both the resting and the hover tier. The YAML block is the sole numeric authority for tokens; the prose states rules and destinations.
colors:
  background: 'oklch(98.5% 0 none)'
  foreground: '#0a0a0a'
  muted: 'oklch(89.7% 0.196 126.665)'
  muted-fg: '#0a0a0a'
  disabled: 'oklch(92.2% 0 none)'
  disabled-fg: 'oklch(43.9% 0 none)'
  accent: 'oklch(90.5% 0.182 98.111)'
  accent-fg: '#0a0a0a'
  border: '#0a0a0a'
  primary: 'oklch(64.5% 0.246 16.439)'
  primary-fg: '#0a0a0a'
  primary-hover: 'oklch(71.2% 0.194 13.428)'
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
  destructive-independent: 'oklch(44.4% 0.177 26.899)'
  info-independent: 'oklch(42.4% 0.199 265.638)'
  success-independent: 'oklch(44.8% 0.119 151.328)'
  warning-independent: 'oklch(47.3% 0.137 46.201)'
  dark-background: 'oklch(21.6% 0.006 56.043)'
  dark-foreground: '#fafafa'
  dark-muted: 'oklch(69.6% 0.17 162.48)'
  dark-muted-fg: '#0a0a0a'
  dark-disabled: 'oklch(26.9% 0 none)'
  dark-disabled-fg: 'oklch(70.8% 0 none)'
  dark-accent: 'oklch(90.5% 0.182 98.111)'
  dark-accent-fg: '#0a0a0a'
  dark-border: '#fafafa'
  dark-primary: 'oklch(64.5% 0.246 16.439)'
  dark-primary-fg: '#0a0a0a'
  dark-primary-hover: 'oklch(71.2% 0.194 13.428)'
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
  xs:
    fontSize: 12px
    lineHeight: 1.1
  sm:
    fontSize: 14px
    lineHeight: 1.1
  base:
    fontSize: 16px
    lineHeight: 1.1
  lg:
    fontSize: 18px
    lineHeight: 1.1
  xl:
    fontSize: 20px
    lineHeight: 1.1
  2xl:
    fontSize: 24px
    lineHeight: 1.1
  3xl:
    fontSize: 30px
    lineHeight: 1.1
  4xl:
    fontSize: 36px
    lineHeight: 1.1
  5xl:
    fontSize: 48px
    lineHeight: 1
  6xl:
    fontSize: 60px
    lineHeight: 1
  headline:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 'clamp(36px, 24px + 3vw, 60px)'
    fontWeight: 900
    lineHeight: 1
    letterSpacing: -0.01em
  h1:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 30px
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: -0.01em
  h2:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 24px
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: -0.01em
  h3:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 22px
    fontWeight: 700
    lineHeight: 1.1
  h4:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.1
  h5:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.1
  h6:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: '{typography.sans.fontFamily}'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 16px
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: 0.1em
  overline:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 12px
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: 0.1em
    textTransform: uppercase
  kicker:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 26px
    fontWeight: 900
    lineHeight: 1
    letterSpacing: 0.1em
    textTransform: uppercase
  field:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.4
  code:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.25rem
  table-code:
    fontFamily: '{typography.mono.fontFamily}'
    fontSize: 14px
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
---

# Litefy UI — Neo-Brutalist design language

## How to use this file

1. This file is the scheme's design language, installed next to `styles/index.css`. The YAML block above is the numeric authority for the tokens it lists; `index.css` implements them and answers mechanism values (focus, motion, shadows, stroke). Where prose and YAML disagree on a listed token, YAML wins and the conflict is reported.
2. The Litefy skill decides **what to use and when** (component choice, composition, behaviour, interaction traps). This file decides **how it looks**: colour roles, type tiers, spacing, width lanes, elevation, motion, shapes, decoration and component defaults.
3. Sections: **Overview** (identity and non-negotiables) · **Colors** · **Typography** · **Layout** · **Elevation & Depth** · **Motion** · **Shapes** · **Decoration** · **Components** · **Do / Don't**. Read the section that owns a decision before writing or editing UI.
4. Precedence: an explicit user request beats this file; this file beats model taste. When a user request breaks a hard ban, explain it and offer the compliant alternative, then follow the user's final call. Audits report problems; they do not auto-fix.

## Overview

1. Look: near-ink thick borders on a neutral white canvas, zero-blur solid offset shadows, square corners everywhere, high-contrast flat colour blocks. Day: canvas `oklch(98.5% 0 none)` ≈ `#fafafa` (ink reads ≈ 19.0:1), canvas-side block surfaces read `popover` (shadcn alias, same value as the canvas, separated by border and hard shadow). Night: the canvas and ink reverse — stone-900 warm near-black `oklch(21.6% 0.006 56.043)` ≈ `#1c1917` with `#fafafa` ink, `muted` moves to emerald-500 with black ink, borders flip to paper white. Identity points: **black and white carry the structure, thick borders, hard shadows, square corners, designated fills, hard cuts with no fades**.
2. Signature list: **hard-offset solid shadows (4px at rest / 6px on hover), 2px solid border, zero radius, bright-yellow hover lane (`yellow-300`), night canvas reversal with the identity palette unchanged, no background texture**. Texture is gone: the grid-texture mechanism was removed — a base texture under load-bearing surfaces showed through in patches and read as fragments; large-area impact is carried by colour blocks and hard shadows.
3. Design intent: neo-brutalism follows the architectural movement — raw, unornamented, function first, against every softening: no radius, no gradients, no glow, no fades. Hierarchy comes from stroke weight, type size and displacement; never from opacity or grey text. Colour is not decoration — if you cannot say which action or state a colour marks, it should not be there.
4. Skin contract: component appearance lives in the shared skin layer `skins/*.tsx` utility strings; a component package has no second CSS file. `@theme` deletes the `--color-*` and `--shadow-*` namespaces (`bg-blue-500` / `shadow-lg` simply do not generate) and answers every `--radius-*` tier with 0px so shared code writing `rounded-lg` gets a square corner rather than nothing.
5. Skin exports for hosts that cannot reach a component entry (a `<Link>`, a field shell composed by hand): compose the exported skin strings through this scheme's `cn` (`buttonBase`, `buttonFrame`, `cardClasses` — see `skins/index.ts` and each skin file; the shared `chip` class lives in the base CSS). There is no `data-variant` wiring on this path — pass the string matching the role into `cn`; schemes answer the same strings.

## Colors

1. Two resting surfaces: `muted` is the base and local container, `background` is the reading canvas. The page root is always `muted`; topbar / sidebar / footer declare no background and inherit the root; `main` / hero declare `background`. Dialog and popover panels use `background` (alias `popover`, same value here) and separate by border and shadow.
2. `accent` / `accent-fg` are hover-only interaction colours (the scheme's hover lane: bright yellow `yellow-300` in both tiers), never a static block background; chat bubbles and code chips read `muted`; skeleton blocks read the shared derived `skeleton` token (`bg-skeleton`). `primary` / `primary-fg` / `primary-hover`: `primary` is rose-500 ≈ `#ff006e` in both tiers and `primary-hover` is rose-400; `primary-fg` is ink `#0a0a0a` on both tiers — the only ink that clears 4.5:1 on both the resting and the hover tier (5.39 / 7.36 in both tiers). `primary` is the strong solid (active surface `bg-primary` + `text-primary-fg` on primary buttons, Segment, Toggle, Tabs primary, checked states, selected calendar day), the brand text colour (toc / tree / listbox active rows, tabs line variant, current page, in-body links, check marks) and icon-grade indicators (row-leading markers, slider and switch fills, timeline dots). Reading-surface activation (toc / tree / listbox) is a marker plus `text-primary-independent`, never a full wrap background. `primary-hover` is the same family one step brighter. Focus outlines, rings and `shadow-checked` read `primary`. `primary` is scarce: never a large resting area.
3. Day surfaces: `muted` is lime-300 ≈ `#ccff00`, `background` / `popover` neutral white; night surfaces: `background` is warm near-black stone-900 while `muted` moves to emerald-500 ≈ `#10b981` with ink `#0a0a0a` (the acid lime is too glaring on the dark canvas), `accent` stays yellow-300 and `primary` stays rose-500 (hover rose-400); `muted-fg` stays ink `#0a0a0a` on both tiers. Strong colour blocks always carry ink `#0a0a0a` on the brand block; semantic blocks carry the shared soft pair (day 50 fill with 800 `-fg` and 200 `-border`, night 600 tint at 20% with 300 `-fg` and 900 `-border`); graphic fills — meter / progress fills, trend area / bars and status dots — read `<status>-fill` (400 day / 500 night).
4. Tracks and progress grooves are cut-outs that reveal the `muted` beneath and are read by the `border` contrast line; `background` and `muted` need not reach 3:1. A control at rest shares the canvas colour and separates through `border` and the focus ring.
5. No runtime colour ladder: `muted` / `background` / `primary` are answered only by `:root` / `.dark` base blocks, and the accent interaction lane is the identity's two-tier answer. `disabled` stays fixed neutral grey and never follows the brand hue; the semantic four answer one shared soft set (red / blue / green / amber, identical in every scheme): day background 50, `-fg` 800, `-border` 200 and `-fill` 400, night a 600 tint at 20% with `-fg` 300, `-border` 900 and `-fill` 500; `-hover` steps one shade deeper (100 day / 600 tint at 30% night), and `-independent` matches the tier `-fg` (800 day / 300 night) as literal AA text on the canvas; `-fill` is the opaque graphic-fill tier — meter / progress / trend fills and status dots read `bg-<status>-fill` / `fill-<status>-fill`. `destructive` exists; `card` / `popover` are alias slots that follow `background`; `secondary` does not exist — non-primary buttons use the `outline` variant.
6. No background texture. Numeric values live only in the YAML above (and mechanism values in `index.css`). Large-area impact comes from colour blocks and hard shadows, not from patterns.

## Typography

1. Two answers: **headings in sans (Inter, weight 900)**, **body and default text back to sans**; control labels and field text keep the mono voice (`font-label` is scheme-wide). The type scale is **px-locked and does not change across breakpoints** — component strings never write `md:text-*` / `lg:text-*`; the only exception is the `headline` display tier, which clamps with the viewport. Line boxes lock at 1.1 for headings (display tiers 1). Heading sizes answer `:root` (`--text-h1…h6`, `--text-headline`, `--text-kicker`, `--text-overline`) and expose no atomic size utilities; labels and fields keep named sizes in `@theme` (`--text-label`, `--text-field`), with rhythm in `--leading-head`, `--leading-body`, `--leading-field`, `--tracking-label`.
2. Tiers:

   | Tier          | Token / utility                              | Size                              | Weight | Use                                       |
   | ------------- | -------------------------------------------- | --------------------------------- | ------ | ----------------------------------------- |
   | `headline`    | `typo-headline`                              | clamp 36px → 60px                 | 900    | First-screen / display only, one per screen |
   | `kicker`      | `typo-kicker`                                | 26px / 900 / +0.1em uppercase mono | 900   | Lead-in line above the headline (mono)     |
   | `h1`–`h2`     | `typo-h1` / `typo-h2`                        | 30px / 24px                       | 900    | Page and section titles, graded by weight and stroke |
   | `h3`–`h6`     | `typo-h3`…`typo-h6`                          | 22 / 20 / 18 / 16px               | 700    | Subsections; **never skip a level**        |
   | `body`        | `text-base leading-body`                     | 16px / 1.625                      | 400    | Paragraphs                                 |
   | `label`       | `text-label font-black tracking-label case-label` | 16px / 900 / +0.1em         | 900    | Control and field labels                   |
   | `overline`    | `typo-overline`                              | 12px / 900 / +0.1em uppercase mono | 900   | First-screen and section eyebrows (mono)   |
   | `field`       | `text-field leading-field font-bold`         | 16px / 1.4                        | 700    | Text inside inputs                         |
   | inline code   | `text-sm` (mono; long-form scope fills `muted`, ink `muted-fg`) | 14px            | 500    | Inline code in titles and body             |
   | table code    | `text-table-code`                            | 14px                              | 500    | Densest cell tier                          |

3. Rules: titles carry hierarchy by weight and size alone — no extra webfont. **Grey text weakening is banned**: a block subheading is written `text-sm font-black uppercase tracking-[0.2em] text-foreground border-b-2 border-border pb-2 mb-6`, hierarchy by size and stroke. Body line height ≥ 1.5; no justification; **focusable input text on small screens must be ≥ 16px**. Error and empty-state copy states "the problem + the next action".
4. Long-form scope (`typography` class; no component, no export): same mechanism as every scheme — declared in `index.css` under `@scope (.typography) to (.not-typography)` in `@layer base`, element selectors only (no specificity added; variants, classes and inline values override it), character styles via `@apply typo-*`, the scope adds only block rhythm. This scheme's variant: **Inter 900 headings over sans body, the whole long-form lane outlined in a 2px foreground stroke**, chips and table headers filled `muted` (lime with ink by day / emerald with ink by night), square corners. Islands opt out with `not-typography`; business code must not re-declare inside a container what the scope already gives. Baseline: Chrome 118+ / Safari 17.4+ / Firefox 128+.
5. Single-hang family (classes, no component, no export): `typo-h1`…`typo-h6`, `typo-headline`, `typo-kicker`, `typo-body`, `typo-quote`, `typo-list`, `typo-code`, `typo-link`, `typo-inline-link`, `typo-overline`, `typo-secondary`. Links: `typo-link` is the navigation tier — brand text, underline on hover, trailing arrow, `white-space: nowrap`; `typo-inline-link` is the prose tier — always underlined, underline offset one step, thicker on hover. `typo-secondary` carries no colour of its own and inherits the parent container's text colour; container-level `text-foreground` / `text-muted-fg` decide the ink (`muted-fg` only on an actual `muted` surface).
6. Chinese/Latin mixed text: `text-autospace` and `text-spacing-trim` handle spacing and punctuation squeeze with graceful degradation; never insert spaces or rewrite text with JS. Tracking runs opposite to size: large sizes tighten, small / uppercase labels open up (`tracking-label`); em units only, never px.

## Layout

1. **One tier for dimensional tokens**: `--stroke` is constantly 2px, `--shadow-brutal-*` is constant (rest 4px / hover 6px), `--padding-control-x` 1.5rem constant, `--translate-crush` 0.25rem constant — no breakpoint doubling. Type sizes are px-locked and control height is 2.25rem on desktop and steps to 2.75rem under `@media (pointer: coarse)`. Page whitespace (section rhythm, container gutters) may still use `md:` / `lg:` tiers — that is a layout choice, not a scheme mandate:

   | Role            | Base     | Desktop tier       |
   | --------------- | -------- | ------------------ |
   | Section rhythm  | `py-12`  | `md:py-24 lg:py-32` |
   | Container gutter| `px-4`   | `md:px-8 lg:px-12`  |
   | Card padding    | `p-6`    | `md:p-8`            |
   | Sibling gap     | `gap-4`  | `md:gap-6`          |
   | Control inline padding | `px-6` (`--padding-control-x`) | constant |

2. Spacing has no named tiers standing in for numbers — write the numeric scale directly on one base value `--spacing` 0.25rem (4px grid); semantic names are documentation only (`xs`=1, `sm`=2, `md`=3, `lg`=4, `xl`=6, `2xl`=8); invented tiers and hand-written px are banned. Brutal mass is carried only by signature role tokens (`--stroke` 2px, `--shadow-brutal-*`, `--pad-block` 3 / 4 / 5rem), not by the base value. Inline styles reading `--pad-block` (3rem / 4rem / 5rem) must match the three section tiers. Nesting rule: inner gaps are smaller than outer gaps by at least one step (4 units).
3. Breakpoints: two tiers — 48rem / 64rem (Tailwind `md:` / `lg:` written on utility strings, not tokens); the long-form column's own 80rem split does not consume these two.
4. Hit areas: `--height-control` is 2.25rem (36px) on fine pointers and 2.75rem (44px) under `@media (pointer: coarse)`; there is no per-component compact tier — panel components read the same token. Three lanes: whole box `min-height` to the control height (36px desktop / 44px coarse); pseudo-element extension for elements that would break density (slider thumbs, icon buttons, corner badges) with `content: ""; position: absolute; inset: calc(50% - var(--height-control) / 2)`; inline text exemption (prose links, tooltip trigger words, toc / breadcrumb links). Hard floor is 24×24 (only the inline and equivalent exemptions apply). When extended targets sit closer than 12px, fall back to the real size. Checkbox / Radio / Switch hit area is the label line box, never an enlarged hidden input. Buttons are hit-area-as-box (`min-h-control min-w-control`) with no outer margin. Inside a connected group or shell, inner parts yield (`min-height: 0` + `align-self: stretch`). Input hit area is the shell itself (`min-height: var(--height-field)`). Clickable rows keep block layout using the `py-tight|snug|loose` inverse solves (line box 1.2 / 1.25 / 1.625rem). No `data-size` ladder and no invented token namespace per component.
5. Width lanes — pick the lane first, then the value; one lane and one `max-w-*` per element; multiple caps compose with `min()`; spaces inside arbitrary values are written `_`:
   - **Reading lane** — continuous prose: `max-w-[40em]`, scales with font size, not with the spacing grid.
   - **Field lane** — Input / Password / NumberField / Select / MultiSelect / Combobox / Cascader / ComboboxField / DatePicker / DateRangePicker / FilterCombobox / Upload: `w-full min-w-0 max-w-[20rem]` (fixed 320px, does not scale with `--spacing`, no fixed min-width). Field row chrome shares the cap so row, control and button align. Textarea is a block-level control outside this lane: `w-full min-w-0`, full container width with no cap (narrow it through `className` when needed).
   - **Content container lane** — standalone content blocks: `w-full min-w-0` plus fixed rem caps `sm` 20rem, `md` 24rem, `lg` 28rem, `xl` 32rem (Transfer adds `2xl` 40rem). Defaults: Card 24rem, ListBox 28rem, Chat 32rem, Transfer 40rem; overridable by size prop / `className` / `classNames.root` / `style`. Form is not in this lane: `<form>` is a structural `w-full` lane whose field grid tracks read 20rem with the column count set by `columns`, centred, buttons in the footer. This scheme's prose and content columns use the spacing scale: explanatory text and body columns `max-w-168` (42rem), narrow columns `max-w-144` (36rem).
   - **Structure lane** — Banner / Callout / Accordion / Collapse / Details, plus charts, gauges, tables, trees, tabs, steps, timelines: `w-full min-w-0`; internal scroll or wrapping handles narrow containers, no fixed min-width on the root.
   - **Overlay lane** — popover-class panels size to content, `max-w-[min(20rem,calc(100vw_-_1rem))]`, no fixed min-width; a panel anchored to a field may match the field width exactly. Dialog defaults to `max-w-[28rem]` and yields to stage width; Drawer takes `w-full` / `h-full` on its main axis with 20 / 24 / 32rem caps and `min-w-0` / `min-h-0`.
   - **Fixed-tier lane** — fixed-form controls, the Toc rail, paper and internal structure use the `--spacing` scale: small control containers take multiples of 11, containers multiples of 16. `min-w-control`, `min-w-11` and `size-*` are internal stable sizes, not a generic root min-width.
   - Consumers override only semantic defaults; width props can pass inline runtime values and `style` must win when written later. Width stability: in normal flow a control's width and height are fixed tiers — changing the selected label, count or badge number must not resize it (fixed parent width + truncate inside; triggers with state-dependent labels sit in a fixed-width container). `--container-*` is for `@container` breakpoints only, never a width utility.
6. Optical corrections: concentric radius = outer radius − outer padding − outer border width; in this scheme every radius is 0 so the formula collapses to 0. Only genuinely nested layers use it — siblings take their own tier. Icon and text in one row align by visual weight (`items-center` is geometric; when the glyph baseline and icon box differ, the skin fixes the icon box, not a consumer margin).

## Elevation & Depth

1. Shadows are **solid offsets with blur radius always 0**, shaped `Xpx Xpx 0 0 <shadow-colour>`. The shadow colour is ink `#0a0a0a` in both tiers (`--shadow-color: var(--foreground)` by day, fixed `#0a0a0a` by night; the shadow never flips) — night separation comes from the ink shadow on the dark canvas plus the paper-white border. Tiers come only from the named ladder, written as names, never literals:

   | Tier              | Value                          | Use                                         |
   | ----------------- | ------------------------------ | ------------------------------------------- |
   | `shadow-brutal-2` | 2px                            | First tier restored on hover for transparent-background roles |
   | `shadow-brutal-4` | 4px                            | Resting load-bearing surface (buttons, cards, input shells) |
   | `shadow-brutal-6` | 6px                            | Hover and focus raise by one tier           |
   | `shadow-hover-6`  | 6px, colour `primary`          | Hover shadow colour swap on clickable cards |
   | `shadow-none`     | cleared                        | Pressed (physical crushing) and disabled    |

2. The default `--shadow-*` namespace is deleted — `shadow-sm|md|lg|xl|2xl` and `drop-shadow-*` do not generate in this lane. A transparent-background role that needs to cancel the previous tier writes `shadow-none`.
3. **Border and shadow come as a set** (the opposite of minimal's exclusivity): every load-bearing surface wears `border-2 border-border` plus one hard shadow tier; half-tier surfaces (inline status tags) are stroke-only and carry no shadow. Containers own their boundary and hosts reset it; the business-side switch is `data-border="none | solid"`. Exemption: light hints (Tooltip / Toast) are non-load-bearing overlays — stroke only, no shadow (`shadow-hint` answers `none`). `shadow-checked` / `shadow-unchecked` are blur-0 double rings, not shadows; `--shadow-unchecked` references `var(--shadow-frame)` so the unchecked radio ring joins the load-bearing hard shadow.
4. Focus: 2px hard outline (`--focus-outline: 2px solid var(--foreground)`, offset 2px) plus one raised shadow tier — **no glow, no soft shadow** (`--focus-glow: none`). There is no global `:focus-visible` fallback — every focusable element wears `focus-visible:focus-ring` explicitly or is answered by a shell sweep; an inner element without it has no ring. The ring may change form (background flood) but never disappear. Controls already wearing the double ring (Checkbox / Radio / ColorSwatch / CardSelect) take `focus-ring-halo`: 2px solid outline, offset `--focus-offset` + 4px, leaving the state ring intact with a 2px gap — these do not raise the hard shadow on focus; the outer ring plus the focus stroke is the evidence.
5. Scrollbars: hard-edged squares — 12px wide, `foreground` thumb, 2px background-coloured stroke, no radius (`-webkit-` properties only: standard thin scrollbars render as rounded capsules); arrow buttons hidden, corner transparent; the Firefox lane (`@-moz-document`) answers `thin` + `var(--foreground)`. Standard properties must not appear in Chromium. Components never set scrollbar styles.
6. Tracks: the track family reads shared derived tokens, not `muted`, in two forms — **surface tracks** are grooves (`--track`, derived `oklch(from var(--background) calc(l - 0.09) c h)`): Slider fine and thick cell tracks, Progress / Meter / MeterGroup unfilled bed, Switch track use `bg-track`, and area tracks stack `shadow-track` (`--track-inset`). **Line tracks** are step lines (`--track-line`, day `l - 0.16`, night `l + 0.18`): Toc rail edge, Toc progress ring, FloatingToc bar, Steps unfinished connector, Tree branch read `--track-line`. Filled parts, thumbs and markers answer `primary`; disabled tracks switch to `bg-disabled` + `text-disabled-fg`; LineChart track lines read the `border` wire; labels beside tracks read `typo-secondary`. Skeleton blocks read the shared derived `--skeleton` token (`bg-skeleton`, a fixed 10% mix from `muted` toward `muted-fg`), not `muted`.
7. Surface and ink pairings: every background pairs with its own foreground — `background→foreground`, `card→card-fg`, `popover→popover-fg`, `muted→muted-fg`, `accent→accent-fg`, `primary→primary-fg`, `disabled→disabled-fg`, the semantic four → their `-fg`; `-hover` backgrounds reuse their family's `-fg`. Never use the same role for both — `bg-primary` never pairs with `text-primary-independent`; `bg-accent` on hover always carries `text-accent-fg` in the same string. Role tokens come in three layers: `<role>` background, `<role>-fg` ink only on that role's surface, `<role>-independent` text-only colour (re-picked by day / night, AA on the canvas). Never write bare `text-<role>` without `-fg` or `-independent`. On the canvas: body text `foreground`, secondary text inherits the parent container colour, disabled ink `disabled-fg`; `muted-fg` is never a generic grey text colour; bare input placeholders read `placeholder:text-inherit`.
8. Layering: two resting surfaces — `muted` (base and local containers) and `background` (reading canvas, aliased by `card` / `popover`); static blocks never take `accent`; tracks read `border` (day ink / night white) as their contrast line. Ownership: page-level bars and repeated row slots belong to the base `muted`; main content and clickable control containers belong to `background`; overlays and cards read `popover` / `card`. Text-type controls paint no surface of their own and follow the host.

## Motion

1. Personality: hard cuts, no fades. Duration tiers live in `--duration-*`: `sm` 0ms (colour changes are instant), `md` 150ms (displacement and shadow), `lg` 200ms (enter / exit); easing is always `ease-out`. Transition lists **allow only displacement and shadow** (`motion-frame` carries these three only); `transition-all` is banned; opacity transitions and semi-transparent tinting are banned in place of hard background swaps. Small feedback → smallest tier, small transitions → middle, large transitions → largest.
2. Pressing: `active:crush active:shadow-frame-active` — displacement equals the resting shadow offset and the shadow clears (`--translate-crush` 0.25rem constant). Hover never displaces (`--translate-lift` 0rem — moving a control shifts a pointer resting on its edge and causes hover flicker); displacement is reserved for the press.
3. Hover: background **hard-cuts** — primary buttons swap to `primary-hover`, other interactive surfaces take the `accent` background (text stays the resting ink); the shadow rises one tier (4px → 6px, `hover:lift` adds no movement). Never substitute displacement for shadow growth on hover.
4. Skeleton pulse: uses the core `animate-pulse` template, re-answered in `@theme` as a hard two-step opacity cut (0–49% fully lit, 50–100% 0.85, linear — this language has no gradient wash) and **must carry the `motion-safe:` prefix**.
5. Motion is interruptible: a new input redirects or cancels an animation, reversing from the current visual position — never queue or gate with `isAnimating`. Multiple elements entering together share one tier with staggered delays whose total ≤ one tier duration.
6. Reduced-motion contract: `prefers-reduced-motion` and `data-motion` are switched in `index.css` `@layer base`; business motion uses the `motion-safe:` prefix. Any duration that bypasses the tokens bypasses the contract.
7. Opacity exemptions: the scheme uses no opacity to weaken hierarchy; the only literal exemption is the calendar outside-month day text at 50% (`text-foreground/50`, an accepted trade-off). Every other weakening pairs `foreground` / `muted-fg` with the background or uses a shape difference.

## Shapes

1. **Square corners are the only shape answer**: `@theme` answers every radius tier with 0px, so shared code writing `rounded-lg` gets a square corner here. Skins must not write `rounded-full` (a static circle does not read tokens and cannot be answered 0) — dots, capsules and round buttons write `rounded-pill`, which answers 0px here; this scheme has no circles.
2. Disabled state is never expressed by radius: the skin's disabled string uses `bg-disabled`, `text-disabled-fg`, `cursor-not-allowed` and `shadow-frame-disabled`.
3. Track family (slider / progress / switch): rectangular, square, no extra stroke, flat fill; the unfilled bed uses the `border` contrast line (ink by day / white by night), fill uses `primary`; tracks are continuous bars.

## Decoration

1. Decoration may exist but never floats outside the token system. In this scheme the budget is nearly zero: no gradients, no glow, no noise, no shader, no dynamic background on content surfaces — the only "decoration" is the designated flat fill and the hard shadow. The six boundaries still govern anything you add: **position** — never inside a readable content box; **parameters** — intensity, speed, colour and size from tokens, no raw angles, stops, durations or colours; **readability** — contrast floors hold after overlaying, and when they conflict decoration drops, never text; **gradient quality** — long gradients interpolate in oklab / oklch if one is ever introduced; **budget** — scoped, resolution-limited, stops off-screen, CSS before canvas; **reduced motion** — dynamic decoration obeys `prefers-reduced-motion` and `data-motion`, degrading to a static frame.
2. Decoration never carries meaning: states, hierarchy and selection are carried by stroke, fill and shape. Self-check: turn decoration off — information and available actions must be identical.

## Components

1. Components own no colours and no sizes — they pick tiers: colours from the `colors` semantic names, spacing from the numeric scale, hit areas at the control tier (36px desktop, 44px coarse). Per-component props and variants are documented by the component docs and the installed skin source. The exact class string a component wears lives in the installed skin file — default `src/ui/litefy/skins/<name>.tsx`, path from `litefy.json` `skins.path`; read that file when you need the concrete classes; this section states the rules every component follows.
2. All interactive components share five states, each answered by this scheme so the skin string stays unchanged across schemes:

   | State    | Role the skin writes                                                              | This scheme's answer                                   |
   | -------- | --------------------------------------------------------------------------------- | ------------------------------------------------------ |
   | Default  | `border-control` (buttons) / `border-frame` (cards) + `shadow-frame` / `shadow-block` + resting surface | `--stroke` 2px constant; hard shadow 4px tier          |
   | Hover    | **Hard-cut background**: primary buttons `primary-hover`, other surfaces take `accent` (text keeps resting ink); shadow + one tier, `hover:lift` | 6px tier; `--translate-lift` 0rem — no displacement    |
   | Active   | `active:crush active:shadow-frame-active`                                         | Displacement equals resting shadow offset and clears: `--translate-crush` 0.25rem constant |
   | Focus    | `focus-visible:focus-ring`; input family answers by shell background flood        | 2px hard outline + 6px shadow tier                     |
   | Disabled | Skin's disabled string: `bg-disabled`, `text-disabled-fg`, `cursor-not-allowed`, `shadow-frame-disabled` | Disabled background and ink, shadow cleared |

3. Clickable rows use two shared tokens scheme-wide, never a per-component answer: hover takes the `accent` pair and writes its paired foreground (`hover:bg-accent hover:text-accent-fg`); selected / active takes the `primary` pair (`bg-primary text-primary-fg`); a filled row hovering stays on `primary-hover` and never drops to `accent` (paired ink clears AA at rest and hover on both tiers: 5.39 / 7.36 in both tiers). Menu items, list rows, tree rows, dropdown options, command rows, tabs, segment items, calendar cells, table rows and TOC items all follow this; keyboard highlight (`data-highlighted`) matches pointer hover; both tiers are hard solid fills, never translucent tints.
4. Button tiers are chosen by role in the row, not by taste: same row, same priority never shows two `bg-primary`; next-highest is outline (`bg-background text-foreground` + hard shadow); destructive marks danger only (`bg-destructive text-destructive-fg`); a row with a text reading uses the text role (transparent background, ink always `foreground`, hover underlines without colour or background change); a row with no text and no priority defaults to outline. Baseline string lives in the installed `skins/button.tsx`; write role names, never literals.
5. Semantic tiers the skin layer writes: `shadow-faint` / `shadow-subtle` = `shadow-brutal-2`; `shadow-base` / `shadow-surface` = `shadow-brutal-4` (constant, never doubled); `shadow-elevated` = `shadow-brutal-6`; `shadow-hint` = `none` (light hints: stroke only); `border-hair` / `border-frame` / `border-control` all read `--stroke` (constant 2px); weight roles `font-field` / `font-emphasis` / `font-strong` = 700 / 700 / 900; label tier `font-label` = mono + `font-strong`; `line-cap` / `line-join` answer `butt` / `miter`.
6. Universal component rules (all skins):
   - Values resolve to tokens or named tiers: no literal colours, no arbitrary shadows, no invented shadow / radius / spacing tiers. Semantic colours state status only.
   - Defaults change only through explicit props or override channels; never mutate underlying global styles implicitly.
   - Icons come only from the installed icon library; no emoji as icons. No gradient text, gradient buttons or decorative colour blocks.
   - Finished component or parts, pick one: never put a component's own parts inside it; no Tabs inside Tabs; no Drawer / Popover posing as a sidebar. Static content never gets hover motion.
   - Field affix slots (`prefix` / `suffix`, `leading` / `trailing`) never get hover feedback: nothing inside them uses `hover:` variants; affix controls keep pointer cursor and focus only.
   - Never use descendant selectors (`[&_svg]:size-*`) to size consumer-provided icons; a skin's own icon box uses `size-*` tiers. Skins carry no positioning classes unless the component renders an out-of-flow child.
   - Reuse before inventing: reference an existing variant string (`buttonVariants`) and layer only the differences.
   - Vertical rhythm by layout form: row lists use `not-last:border-b-hair` plus `py-snug` (never `gap-y`); card stacking uses line-height tiers and small block margins; grouping uses dividers and group eyebrows; containers ship a default `gap-4`.
   - Group labels: `font-mono font-strong` + `tracking-label` + `case-label` + `text-muted-fg`, `py-snug text-sm leading-5` matching row rhythm.
   - Overlay widths run two lanes: y-anchored panels match the trigger width exactly (`data-float-match-width`); x-free panels are not width-locked (DropdownMenu / ContextMenu / Menu submenus `w-48`).
   - State tiers are written in pairs: changing the background tier writes the paired foreground in the same string (`hover:bg-accent` with `hover:text-accent-fg`; `data-[active]:bg-primary` with `data-[active]:text-primary-fg`).
   - Connected stacks do not each carry a shadow: one projection belongs to the group root and dividers separate items.
7. Component short bars for this scheme:
   - **Card**: `rounded-lg` (0px here) + `border-frame` + `p-panel` + `background` / `foreground` + `shadow-block`; clickable cards add `hover:lift` / `active:crush` / `hover:shadow-block-hover`; static cards get no hover motion.
   - **Input family**: the shell is load-bearing (border + hard shadow + `min-h-control`) and carries the whole face on `bg-background` with `text-foreground`; inner inputs are transparent inside it (`border-0 outline-none`), text and placeholder inherit the shell tier. Focus floods the shell background with `accent` + `accent-fg`; `invalid` switches to `--focus-outline-destructive` (this scheme's ink stroke), never reusing the default focus.
   - **Inline status tags**: half-tier fill, not load-bearing, no shadow; base fill `muted` with `muted-fg`, primary tier fill `--primary`, status variants fill the semantic background tier `<status>` with ink `<status>-fg` and stroke `<status>-border`; standalone status text, icons and borders on the canvas read `text-<status>-independent` / `border-<status>-independent`.
   - **Overlays** (popover / dialog / drawer / menu / select panel) read `shadow-elevated`; light hints read `shadow-hint` (`none`); overlays always wear the 2px stroke.
   - **Avatar**: radius follows the scheme ladder (`rounded-md`, 0px here). **SwipeActions**: row body is a square track surface (same as Banner), no radius.
   - **Segmented / Toggle / primary tabs**: active item `bg-primary text-primary-fg`; hover rows `hover:bg-accent hover:text-accent-fg`; reading-surface activation (toc / tree / listbox) uses the marker + `text-primary-independent` treatment.
   - **Recess**: there is no separate inset colour tier and no padding-well; the field family carries the whole face on the shell (see Input family above); tracks read the `border` contrast line; the selected-item backing reads `primary`.
8. Layering: `muted` is the base surface, `background` the reading canvas, `popover` / `card` alias the canvas here; overlays separate by stroke and hard shadow.

## Do / Don't

1. **No radius**: any non-zero radius is banned; skins write only `rounded-none` and `rounded-pill` (0px here); `rounded-full` and literal radii are banned.
2. **No blurred shadow**: `shadow-sm|md|lg|xl|2xl`, `drop-shadow-*` and any custom shadow with blur > 0 are banned.
3. **Shadow consistency**: load-bearing interactive surfaces always carry a shadow (`shadow-frame` family: checkbox / radio / switch control faces, upload drop zone, pagination number boxes, colour swatches, standalone List frames); purely decorative display pieces may omit it; the `text` button variant is exempt (no shadow, no motion). Overlays read `shadow-elevated`; light hints answer `none`.
4. **No grey borders** (`border-gray-*`, `border-slate-*`, `border-neutral-*`) and no grey body text — weakened text uses the deep foreground step, not a mid grey. The single exception is the calendar outside-month day text at 50%.
5. **No tinted colour tiers** (`color-mix(… transparent)`, `bg-primary/10`); no colour transitions — `transition-all` and any transition list carrying color / background / opacity are banned; never replace a hard background cut with opacity transition or translucent tint.
6. **No softened easing**: `bounce`, `elastic`, spring curves are banned; ease is always `ease-out`.
7. **No decorative fill as body text colour** (body-level colour only the semantic four); never mismatched foreground and tier — black ink on dark fills or white ink on light fills fail 4.5:1; strong blocks always take the bright solid with ink.
8. **No button active displacement smaller than the resting shadow offset** (pressing must flatten it); no hover that only displaces without growing the shadow; no soft shadows or focus glow; never `focus:outline-none` without a replacement stroke.
9. **No `md:text-*` / `lg:text-*` in component strings**: type sizes are px-locked.
10. **No one-sided heavy border decoration** (`border-l-*` / `border-r-*` accent bars), no card inside card, no grey text on coloured background; no tiny uppercase eyebrow above every section heading; Inter / Roboto / Geist are not body fonts here.
11. **No literal colours, arbitrary shadows, invented tiers, emoji icons, gradient text or decorative colour blocks; no descendant sizing of consumer icons; no nested misuse of finished components** (Tabs in Tabs, Drawer / Popover as a sidebar).
12. **Hit areas and keyboard**: never shrink below the control tier (36px desktop, 44px touch; 24×24 hard floor); hover is never the only entry to an action; every focusable element keeps its focus ring; every text input is ≥ 16px on small screens.
13. Delivery self-check: no leftover non-zero corner (decorative circles aside); every shadow from the named ladder with blur 0; borders `border-2`; displacement and shadow run `duration-150 ease-out` with background colour outside the list; hover grows the shadow by one tier and only active clears it; active displacement equals the resting shadow offset; focus is a 2px hard outline plus one shadow tier; ink on fills reads the matching `-fg`; control height never doubles; day and night are distinguishable at a glance; swapping in example content still reads as neo-brutalist at a glance.
