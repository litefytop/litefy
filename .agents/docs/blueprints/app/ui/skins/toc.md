# Toc 皮肤（app/ui/skins/toc.tsx）

做什么：Toc 皮肤——桌面 rail（`hidden xl:block sticky top-8 w-56`）与窄屏披露（`xl:hidden` 浮层）同在 DOM，档位显示由方案裁决——80rem 是文档阅读列自己的分界，不占 Layout 三档断点。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [toc](../components/toc.md) — 使用其 `Toc`、`TocProps`

## 步骤

1. 双形态：桌面 rail（`hidden xl:block sticky top-8 w-56`）与窄屏披露（`xl:hidden` 浮层）同在 DOM，档位显示由方案裁决——80rem 是文档阅读列自己的分界，不占 Layout 三档断点。
2. rail：`border-l-frame` 左缘线，颜色 `track-line`（用户定 2026-12-10 方案 B 从 `muted` 改令牌、2026-12-12 分形态：左缘线读线状令牌 `--track-line`，日档画布之下的暗线、夜档画布之上的亮线；不加 border、不叠 inset，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「轨道车道」）；标题 `mb-3` 不加粗（用户定 2026-12-05 晚：标题不占字重，层级只靠缩进梯与条目自身的字声差读出）；列表声明 `text-inherit`，条目正文继承列表文字色（常规字重、默认字距、不变形），一级目录（`data-depth` 1–2）叠 label 声（`control-label`）——层级靠字声差 + 缩进梯双通道读出；hover 吃 `accent` 背景档（并写它的配对前景 `accent-fg`）；缩进梯随 `data-depth`（3–6 级每级递进 0.75rem）。激活呈现与侧栏 Tree 统一的「marker + 品牌文字」读法（用户定 2026-12-05）：激活行不铺包裹底，文字转 `data-active:text-primary-independent`（primary 深色档，亮暗档画布可读）；行首 marker 走 `before:` 几何（`before:absolute before:inset-y-1 before:w-0.5 before:rounded-sm before:bg-transparent before:left-1`），激活行点亮 `data-active:before:bg-primary`，缩进梯同族对齐——depth 1–2 行 `before:left-1`、depth 3 行 `before:left-4`、depth 4 行 `before:left-7`、depth 5 行 `before:left-10`、depth 6 行 `before:left-13`（自身缩进 − 2 步距，marker 贴在文字前方，与 Tree 行首竖条同律）；激活行不挂 hover 底（`data-active:hover:bg-transparent`）且文字钉在品牌色（`data-active:hover:text-primary-independent`，属性选择器特异度高于通用 `hover:`）；桌面 rail 与窄屏面板条目同串生效。
3. 滑标：左缘 2px 竖条 + `rounded-sm` + `bg-column`（用户定 2026-12-12：竖向线柱统一读 `--fill-column`，与滚动条拇指、Tree marker 同一枚填充；2px 窄条上 30deg 三段渐变会被裁成糊色，故走 180deg 沿长轴，实色由 `--color-column`（= `--primary`）兜底；骑在 rail 线上，与条首 marker 同族同色——滑标表达连续滚动位置，marker 表达离散激活行，双通道同色）；`transform` 由骨架内联（测量 offset + scale），类只声明锚点（`origin-top`）与节奏（`duration-sm`）。
4. 窄屏状态条：`max-xl` 固定右上角浮签——`accent` 背景色 + `foreground` 文字色 + 发丝边 + `rounded-xl` + `text-xs` + `font-field`，进度环、当前标题与 chevron 三节取 `gap-x-2`（经验规则：行式组合内图标与文字同档），当前标题子节点 `text-inherit`，可点，hover 吃 `accent` 背景档（并写它的配对前景 `accent-fg`），`focus-visible:focus-ring` 焦点读法；当前标题单行截断。
5. 窄屏面板：浮层配方（`rounded-xl` + `border-frame` + `accent` + `shadow-elevated`），自滚动（`max-h-[min(24rem,60vh)]`）；面板条目与 rail 同串——面板无滑标，激活行的 marker + `text-primary-independent` 是唯一信号。
6. 进度环：`size-5`；轨描边走 `stroke-track-line`（用户定 2026-12-10 方案 B 从 `stroke-muted` 改令牌、2026-12-12 分形态——环轨是 SVG 细描边，读 `--track-line`，日档暗线、夜档亮线，不加 border / inset），弧走 `stroke-primary`（primary 深色档）；`-rotate-90` 起点朝上，弧长过渡 `duration-sm`。
7. chevron：`size-4` + `text-inherit`，展开翻转。
8. 专属令牌：无。
9. 形态槽锁死：`rail` / `status` / `panel` 三槽承载双形态的断点几何（`hidden xl:block` / `max-xl:fixed` / `xl:hidden` 与定宽），属完整组件的形态关键槽——皮肤合并消费方 `classNames` / `styles` 前先剔除这三键，消费方覆盖一律忽略，三槽恒取皮肤常量；其余装饰槽（title / scroll / list / item / thumb / ring / ringTrack / ringProgress / current / chevron）仍开放覆盖（.agents/skills/ui-rules/SKILL.md 用法 5：完整组件形态类名按形态分离、形态关键槽不开放覆盖）。变体通道已随 fill/line 移除（用户定 2026-12-05），皮肤不再有 `variant` prop。
