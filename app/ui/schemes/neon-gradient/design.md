---
version: alpha
name: Litefy UI — Neon Gradient
description: Design language of the Litefy UI neon gradient style template — two canvas tiers (pale purple day / deep blue night), one saturated neon set for the brand and the semantic families, gradient family fills, a contrast wire border (amber-700 day / yellow-400 night), soft shadows by day and neon glows by night. The YAML block is the sole numeric authority for tokens; the prose states rules and destinations.
colors:
  background: 'oklch(97.5% 0.015 325)'
  foreground: 'oklch(25% 0.09 325)'
  muted: '#e9d5ff'
  muted-foreground: 'oklch(38% 0.1 325)'
  disabled: 'oklch(92.2% 0 none)'
  disabled-foreground: 'oklch(43.9% 0 none)'
  accent: '#f472b6'
  accent-foreground: '#0f0a1e'
  border: '#b45309'
  primary: '#22d3ee'
  primary-foreground: '#0f0a1e'
  primary-hover: '#ec4899'
  destructive-foreground: '#0f0a1e'
  destructive: '#f87171'
  destructive-hover: '#fb7185'
  info-foreground: '#0f0a1e'
  info: '#38bdf8'
  info-hover: '#0ea5e9'
  success-foreground: '#0f0a1e'
  success: '#22c55e'
  success-hover: '#4ade80'
  warning-foreground: '#0f0a1e'
  warning: '#fbbf24'
  warning-hover: '#d97706'
  dark-background: 'oklch(32% 0.06 262)'
  dark-foreground: '#fafafa'
  dark-muted: '#a855f7'
  dark-muted-foreground: '#0f0a1e'
  dark-disabled: 'oklch(43.9% 0 none)'
  dark-disabled-foreground: '#e9d5ff'
  dark-accent: '{colors.accent}'
  dark-accent-foreground: '{colors.accent-foreground}'
  dark-border: '#fbbf24'
  dark-primary: '{colors.primary}'
  dark-primary-foreground: '{colors.primary-foreground}'
  dark-primary-hover: '{colors.primary-hover}'
typography:
  sans:
    fontFamily: '"Segoe UI", "Helvetica Neue", system-ui, sans-serif'
  mono:
    fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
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
  height-control: 2.75rem
  height-field: 2.75rem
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
  unchecked: 'var(--shadow-frame), 0 0 0 2px var(--background), 0 0 0 4px var(--muted-foreground)'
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
  unchecked: 'var(--shadow-frame), 0 0 0 2px var(--background), 0 0 0 4px var(--muted-foreground)'
gradients:
  brand: 'linear-gradient(30deg, #22d3ee, #ec4899, #22d3ee)'
  primary: '#22d3ee'
  primary-foreground: '#0f0a1e'
  primary-hover: '#ec4899'
  muted: 'linear-gradient(135deg, #a855f7, #ec4899, #f43f5e)'
  accent: 'linear-gradient(135deg, #f472b6, #a855f7)'
  destructive: 'linear-gradient(135deg, #ec4899, #fb7185, #ef4444)'
  destructive-hover: 'linear-gradient(135deg, #ef4444, #fb7185, #ec4899)'
  success: 'linear-gradient(135deg, #22d3ee, #14b8a6, #22c55e)'
  success-hover: 'linear-gradient(135deg, #22c55e, #14b8a6, #22d3ee)'
  warning: 'linear-gradient(135deg, #facc15, #4ade80, #22d3ee)'
  warning-hover: 'linear-gradient(135deg, #22d3ee, #4ade80, #facc15)'
  info: 'linear-gradient(135deg, #22d3ee, #3b82f6)'
  info-hover: 'linear-gradient(135deg, #3b82f6, #22d3ee)'
gradients-light:
  muted: 'linear-gradient(135deg, #e9d5ff, #fbcfe8, #fecdd3)'
focus:
  outline: '#0e7490'
  outline-destructive: '#be123c'
  dark-outline: '#22d3ee'
  dark-outline-destructive: '#fb7185'
text-independent:
  destructive: '#991b1b'
  info: '#075985'
  success: '#166534'
  warning: '#92400e'
  dark-destructive: '#f87171'
  dark-info: '#38bdf8'
  dark-success: '#22c55e'
  dark-warning: '#fbbf24'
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


## Colors

1. 常驻底色只有两枚：`muted` 是基底与局部容器，`background` 是阅读画布。页面根容器固定 `muted`；topbar / sidebar / footer 不设背景色、继承根层；main / hero 显式 `background`。dialog / popover 面板统一 `background`，靠遮罩或阴影分层。
2. `accent` / `accent-foreground` 只作 hover 交互态，不做静态区块背景；骨架屏、聊天气泡、代码片等静态块读 `muted`。primary 三件按用户定 2026-12-05 三令牌方案作答：`primary` 强色变体走 solid 方案（`bg-primary` 平色青蓝 #22d3ee 作背景色、`--fill-primary` 品牌渐变作填充图，hover 平色粉 `primary-hover` #ec4899）——归控件激活面（主按钮 / Segment / Toggle / Tabs primary 变体 / checked 态 / 日历选中日）与图标级强指示（进度 / 开关 / 滑块填充、时间线圆点、徽标计数），并承担品牌文字（toc / tree / listbox 激活行、tabs line 变体、当前页 / 内链 / 勾选标）与行首 marker；`primary-foreground` 深墨 #0f0a1e 为强色块配对前景。阅读面激活（toc / tree / listbox）是 marker + `text-primary`、不铺包裹底（`primary-light` 浅色变体与 fill 方案包裹机制已删除，用户定 2026-12-05）。
3. 轨道与进度槽镂空透出底层 `muted`，靠 `border` 对比线识别；不要求 `background` 与 `muted` 达 3:1。控件静置面与画布同色，靠 `border` 与 focus ring 分离。
4. 四案三梯运行期档集合同一套（用户定 2026-12-06；同日修订选项集）：`data-brand` 十三色相档、`data-muted` 23 档（default + 8 近中性族 + 13 品牌命名档，muted 无限制）、`data-background` 9 档近中性族（default + 8 族，亮族 100 / 暗族 800）。品牌档自答 `--primary` / `--primary-hover` 两件（昼夜同值，取亮档配深墨前景），`-foreground` 全局作答不随档变；品牌与 muted 档同时重指向对应 `--fill-*`：品牌 `linear-gradient(30deg, var(--primary-hover), var(--primary), var(--primary-hover))`，muted `linear-gradient(135deg, var(--muted), var(--background))`——muted 档只重指向 `muted` / `muted-foreground`（中性族与彩色命名档同构：亮族 200 / 800、暗族 900 / 200），渐变只跟所选档的实心令牌走，语义四族与 accent 渐变不动，不另设令牌通道。default 档并入 `:root` / `.dark` 基答（淡紫 / 深蓝画布 + 青粉渐变），不单独出块。禁用档固定中性灰，不随身份色移动；状态四族与 `-fg` 配对不变。`destructive` 词形保留，不引入 `card` / `popover`；`secondary` 不设（用户定 2026-12-04：非主按钮走 outline 变体）。
5. 色板数值的唯一权威是文件头 YAML；下表数值来自本方案 `index.css` 的 `:root` / `.dark`，两处已对齐。渐变只由 `--fill-*` 附加通道提供，基础令牌保持纯色。


# Neon Gradient — the scheme's own rules

1. **Numeric authority**: the YAML above is the scheme's sole numeric authority; where this prose and a Litefy contract disagree, the Litefy contract (blueprint `ui/schemes.md`) wins and the difference is recorded here.
2. **Two canvas tiers, one brand and semantic set**: the day tier is a pale purple canvas (`oklch(97.5% 0.015 325)`) with deep purple ink; the night tier is a deep blue canvas (`oklch(32% 0.06 262)`) with white ink — the night canvas was raised from L25% because the tier read too dark and floating surfaces sank into it (user ruling 2026-12-12); track readability is the base contract's fixed step, not this value. The site's day/night toggle is live (`:root` answers `color-scheme: light`, `.dark` answers `color-scheme: dark`) and moves only the canvas ladder — `background` / `foreground` / `muted` / `muted-foreground` / `accent` / `border` / `disabled` / `disabled-foreground` plus the canvas-side mechanism values (focus, link, scrollbar, shadows, `--fill-muted`). Brand (`primary` / `primary-hover` / `primary-foreground`, `accent` / `accent-foreground`) and the semantic four answer one saturated neon set in both tiers, so a button, a chip or a status block never repaints when the site switches (blueprint `ui/schemes.md`「逐案签名」第 4 条). Brand and secondary surface never share a hue family: `muted` stays purple (200 by day, 500 by night) and the brand answers the flow's own cyan (`#22d3ee`) — a purple brand read only 1.94:1 on the day `muted` and 1.50:1 on the night chip, i.e. it sank into the secondary surface instead of sitting on it (user ruling 2026-12-12). The muted pair itself is not the lever and stays where it was authored: a bright chip carries dark ink by definition (4.90:1), so what was broken was surviving usages that put `muted-foreground` on the canvas — those answer `foreground` now (same ruling, swept across the skins). The code lane follows the tier through shiki's default light/dark split — no scheme-level or site-entry override; the scheme's own `index.css` does not touch shiki.
3. **Full-gradient paint — fill lane, not the token**: colour tokens stay solid (cyan brand, pink hover, red destructive, cyan-blue info, green success, yellow warning) because text, borders, focus rings, shadows and derivations read them. The paint happens at the fill lane (blueprint rule 4): every isomorphic `bg-*` utility emits its solid token as `background-color` plus the scheme's fill variable as `background-image` — `--fill-primary` / `--fill-primary-hover` / `--fill-muted` / `--fill-accent` / `--fill-destructive` / `--fill-destructive-hover` / `--fill-success` / `--fill-success-hover` / `--fill-warning` / `--fill-warning-hover` / `--fill-info` / `--fill-info-hover`, answered from the YAML `gradients` block in both tiers except `--fill-muted`, which re-depths from `gradients-light` by day — buttons flow 30deg (user ruling 2026-12-05, replaces to-r), cards paint to-br. Variants compose the same utility body, so every state paints the same gradient. `--fill-background` stays undeclared — the canvas colour is solid by definition, the utility's fallback answers `none`, and variants stacking `bg-background` over a family fill (the lattice loader's done/error cells) clear the gradient image with the colour. The lattice wave itself animates OPACITY over the cells' gradient fill — lit cells show the active tier's surface gradient, dim cells let the canvas through. Reading-surface activation (toc / tree / listbox) takes the marker + `text-primary` treatment with no wrap; the gradient flow now paints control surfaces only.
4. **Fluid Luminescence**: the brand fill (`--fill-primary`) paints the control-owned `bg-primary` surfaces (primary buttons) — a cyclic cyan→pink→cyan gradient at cyan-400 / pink-500 neon depth in both tiers, 200% size parked left; `--fill-primary-hover` answers `var(--fill-primary)` (same image, same size), so the button hover (`hover:bg-primary-hover`) just slides `background-position` to the right over 500ms ease-out (YAML `motion.duration-flow`). The 2026-12-05 trio ruling moved reading-surface activation (toc / tree / listbox) to the marker + `text-primary` treatment with no wrap — the flow stays on control surfaces. The glow/soft-shadow feedback and the no-op lift/crush contract are unchanged. Hover and press never move or scale the button — `lift` / `crush` answer as explicit no-ops (Litefy ruling), the feedback is the glow or soft shadow and the colour flow under the text.
5. **Contrast borders, border-4 floor**: one 4px stroke reads every border-width role; `--border` is the style's contrast wire — amber-700 (`#b45309`, 4.65:1 on the pale canvas) by day, yellow-400 (`#fbbf24`, 7.63:1 on the deep blue canvas) by night — the signature edge against the neon fills, and the only thing that separates a frozen neon block from the light canvas (WCAG 1.4.11). Filled icon-grade indicators (checkbox / radio boxes, timeline dots) drop the border outright: a 4px stroke inside a 16px box leaves only an 8px paint area and drowns the check glyph (user ruling 2026-11-22) — the empty frame keeps the wire, the filled state paints edge to edge under the glow ring.
6. **Family-coloured elevation, tiered**: by night, controls glow pink (`0 0 10px rgba(236,72,153,0.5)`, hover 14px/0.7), cards glow cyan (`0 0 14px rgba(34,211,238,0.4)`, hover 20px/0.6), focus glows cyan (`0 0 10px rgba(34,211,238,0.3)`). By day, glows have no physical basis on a light canvas, so the same families answer as offset soft shadows (pink `0 1px 6px rgba(190,24,93,0.35)` for controls, cyan-600 `0 2px 10px rgba(8,145,178,0.28)` for cards, cyan-700 `0 1px 6px rgba(14,116,144,0.35)` for focus; values in YAML `shadows-light`). All shadows share one value set across viewports with a 24px visible-footprint ceiling (blueprint `ui/schemes.md` rule 27). The press is electric activation in both tiers — inset cyan by day, inset white by night (`frame-active`) — never scaling or displacement.
7. **Large rounding**: buttons md (12px ≈ rounded-xl), cards lg (16px ≈ rounded-2xl), shells xl/2xl; pills fully round. `rounded-none` is a forbidden class in this style.
8. **Labels uppercase**, tracking 0.08em; JetBrains Mono is the mono face; headings ride `--text-h1…h6` at weights 700/900. The headline display tier (`typo-headline`) answers the fluid clamp(2.25rem → 3.75rem) at weight 900 for first-screen titles only — one per screen, never inside the long-form scope. The kicker tier (`typo-kicker`) is the golden display lead-in above the headline — 1.625rem (body × φ, Fibonacci 13/8) / 500 / 0.1em uppercase. The overline tier (`typo-overline`) stays 0.75rem / 500 / 0.1em uppercase for section eyebrow lines, always smaller than the heading it labels.
9. **Motion**: duration-300 across the frame, the brand flow 500ms, `ease-frame` standard ease — no fast or linear motion. Colour transitions are legal in `motion-frame`; reduced-motion zeroes everything through the base contract.
10. **Contrast budget — the canvas is measured twice, the brand and the semantic four once**: deep ink (`#0f0a1e`) answers every family `-fg` on the neon fills in both tiers — white would read only 1.8:1 on the cyan-400 flow stop, 2.7:1 on rose-400 and 3.5-4.0:1 on the 500-depth surface stops, while deep ink reads 5.5-10.7:1 across every stop; measured on the solids, `primary-foreground` × `primary` 10.73, `accent-foreground` × `accent` 7.32, and the semantic block pairs 7.01 / 9.06 / 8.51 / 11.62 resting and 7.21 / 7.00 / 11.13 / 6.09 on hover (destructive / info / success / warning) — the same numbers by day and by night. The canvas ladder is what moves: by day `foreground` reads 15.30:1 on `background` and 16.02:1 on `accent`, `muted-foreground` × `muted` 7.74, the amber-700 wire 4.65, the disabled pair 7.48, and the cyan-700 focus and link 4.96 (destructive ring `#be123c` 5.82); by night `foreground` reads 12.20:1 on the deep blue canvas, `muted-foreground` × `muted` 4.90, the yellow-400 wire 7.63, the disabled pair 5.73, and the cyan-400 focus and link 7.05 (destructive ring `#fb7185` 4.73). The one place a neon solid cannot sit is bare day canvas text: the frozen `primary` / `accent` / semantic solids read only 1.23-2.56 against the three day tiers, so `text-<status>-independent` / `border-<status>-independent` answer 800-depth literals by day — destructive 7.69 / 6.10 / 8.05, info 7.00 / 5.56 / 7.33, success 6.60 / 5.24 / 6.91, warning 6.56 / 5.21 / 6.87 across `background` / `muted` / `accent` — and the frozen `<status>` token itself by night (5.82 / 7.52 / 7.07 / 9.65 on the canvas, 5.14 / 6.64 / 6.24 / 8.52 on the raised panel). `muted-foreground` is surface text only: canvas, transparent and raised-panel secondary text reads `typo-secondary` (the typography lane's tier-aware weaker ink, `--typo-secondary-color` / `-dark`), and every surface container must explicitly establish the surface pair. The fills, glows and borders never change to chase contrast — the brand and semantic set is one saturated tier, and the wire plus the canvas-side mechanism values carry the separation. Link colour (`typo-link`) is a mechanism value (same precedent as `--focus-*`, not a palette slot) and therefore rides the canvas: `--link` answers `#0e7490` by day and `#22d3ee` by night (YAML `link` / `dark-link` keys). Every vertical line/column piece — scrollbar thumb, toc current-section thumb, tree active marker — paints one shared columnar fill `--fill-column` / `--fill-column-hover`: a symmetric three-stop gradient at 180deg along the long axis, 700 depth by day (`#be185d → #0e7490 → #be185d`) and the neon pair by night (`#ec4899 → #22d3ee → #ec4899`), with the hover answering the reversed order (YAML `fill-column` / `fill-column-hover` / `dark-fill-column` / `dark-fill-column-hover` keys). Symmetric stops mean a 16px thumb and a full-height scrollbar read the same flow, and three stops keep both ends at a pure stop colour instead of a two-stop midpoint wash. Scrollbars: webkit lane only — 10px `::-webkit-scrollbar`, transparent track/corner, hidden arrow buttons, and the thumb paints the shared columnar fill `--fill-column` (hover `--fill-column-hover`) — forced-classic and always visible; the thumb's 1px ring rides the canvas by night (a yellow-400 ring around a 10px thumb read as a second system beside the canvas-derived rails) while the day tier keeps its amber-700 wire, quiet on a pale canvas; standard `scrollbar-*` properties live only in the Firefox lane (`@-moz-document`, `thin` + `var(--primary)`), never on Chromium, where a non-initial standard value discards the webkit styling and degrades to auto-hiding overlay scrollbars. Components never set scrollbar styles.
11. Do / Don't stays in scheme language only: no thin borders, no neutral gray cards, no rounded-none, no gradient text, no heavy family fills on fill-lane surfaces (the heavy lane is its own answer — control activation and icon-grade indicators, see rule 3), no tier-swapping brand or semantic colour — the toggle moves the canvas ladder only, so a button, a chip or a status block never repaints, and no light-canvas pastel palette is ever authored for them. Disabled controls read the dedicated `disabled` / `disabled-foreground` pair; `bg-disabled` clears gradients, and no wrapper remaps theme colours or fills. General bans: delivery `references/skin-rules.md`; a11y floors: the ui-rules skill.
12. **Recessed faces read the `muted` tier**: the fourth "well" tier is retired (user call, 2026-11-25) — `--color-well` and `--padding-well` are deleted, and the recess shadow / inner-radius mechanism values are retired outright (user call, 2026-11-28; this scheme carries depth with gradients and coloured shadows instead). Field shells carry the whole face on `bg-background` (solid raised tier) and inner inputs, value areas and textareas go transparent inside them (user call, 2026-11-28 unifies the whole field face on the shell). The meter and progress lanes read the `border` wire instead (user call, 2026-11-26): a thin track on the gradient solid disappears, the contrast wire does not. Ink follows the tier: `accent-foreground` on field shells — placeholders ride the shell via `placeholder:text-inherit`. Neumorphic recesses still belong to other styles. Disabled controls take the fixed neutral gray — `oklch(92.2% 0 none)` with `oklch(43.9% 0 none)` (6.19) by day, `oklch(43.9% 0 none)` with `#e9d5ff` (5.73) by night — so a dead chip never reads as a selected one.
13. **Focus wire beyond the state halo**: focus is the solid cyan outline at `--focus-offset` (2px), but controls that already paint `shadow-unchecked` / `shadow-checked` (Checkbox / Radio / ColorSwatch / CardSelect — 2px canvas gap + 2px ring) take `focus-ring-halo`: outline only, offset `--focus-offset` + 4px, so the state ring survives and the focus wire lands 2px beyond it. No glow is stacked on that band — the outline carries the state alone (blueprint `ui/schemes.md`「共享角色类」第 6 条).
14. **Gradient axis follows the geometry, never one house angle**: an area fill runs diagonal — `--fill-primary` 30deg symmetric (cyan→pink→cyan, the flow loops without a seam) and every other family 135deg to-br; a slim tall body runs along its own long axis — every columnar piece reads the single `--fill-column` slot at `linear-gradient(180deg, …)`, top to bottom, because a diagonal band inside a 2-10px column is cropped into two reversed slivers and reads as two stacked colours (scrollbar thumb, toc thumb and tree marker therefore all answer one fill, never three). Two axes, one rule: area → diagonal, slim bar → long axis. The angle is a number inside the value and spends no token slot (the slot count comes from `--fill-*` / `--scrollbar-*`), so collapsing every gradient onto a single angle saves nothing and breaks both geometries; what gets unified is this rule, not the number (user ruling 2026-12-12). The hover pair keeps reversing the stop order (`--fill-*-hover`, `--fill-column-hover`) — that is the interaction grammar, not an axis.
