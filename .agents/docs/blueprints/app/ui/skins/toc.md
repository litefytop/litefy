# Toc 皮肤（app/ui/skins/toc.tsx）

做什么：Toc 皮肤——桌面 rail（`hidden xl:block sticky top-8 w-56`）与窄屏披露（`xl:hidden` 浮层）同在 DOM，档位显示由方案裁决——80rem 是文档阅读列自己的分界，不占 Layout 三档断点。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [toc](../components/toc.md) — 使用其 `Toc`、`TocProps`

## 步骤

1. 双形态：桌面 rail 与窄屏披露同在 DOM。
2. rail：`border-l-frame` 左缘线，颜色 `track-line`（见 `schemes/elevation.md`「轨道车道」）；标题 `mb-3` 不加粗；列表 `text-inherit`，一级目录（`data-depth` 1–2）叠 `font-label tracking-label case-label`——层级靠字声差 + 缩进梯读出；hover 吃 `accent` 背景档并写 `accent-fg`；缩进梯随 `data-depth`（3–6 级每级递进 0.75rem）。激活行不铺包裹底，文字转 `data-active:text-primary-independent`；行首 marker `before:absolute before:inset-y-1 before:w-0.5 before:rounded-sm before:bg-transparent before:left-1`，激活行点亮 `data-active:before:bg-primary`，depth 1–2 `before:left-1`、3 `left-4`、4 `left-7`、5 `left-10`、6 `left-13`；激活行不挂 hover 底（`data-active:hover:bg-transparent`）且文字钉在 `data-active:hover:text-primary-independent`。桌面 rail 与窄屏面板条目同串生效。
3. 滑标：左缘 2px 竖条 + `rounded-sm` + `bg-column`（读 `--fill-column`，走 180deg 沿长轴，实色由 `--color-column` 兜底；骑在 rail 线上）；`transform` 由骨架内联，类只声明 `origin-top` 与 `duration-sm`。
4. 窄屏状态条：`max-xl` 固定右上角浮签——`accent` 背景 + `foreground` 文字 + 发丝边 + `rounded-xl` + `text-xs` + `font-field`，进度环、当前标题与 chevron 三节 `gap-x-2`，当前标题子节点 `text-inherit`，可点，hover 吃 `accent` 档并写 `accent-fg`，`focus-visible:focus-ring`；当前标题单行截断。
5. 窄屏面板：浮层配方（`rounded-xl` + `border-frame` + `accent` + `shadow-elevated`），自滚动（`max-h-[min(24rem,60vh)]`）；面板条目与 rail 同串——面板无滑标。
6. 进度环：`size-5`；轨描边 `stroke-track-line`，弧 `stroke-primary`；`-rotate-90`，弧长过渡 `duration-sm`。
7. chevron：`size-4` + `text-inherit`，展开翻转。
8. 专属令牌：无。
9. 形态槽锁死：`rail` / `status` / `panel` 三槽承载双形态的断点几何，皮肤合并消费方 `classNames` / `styles` 前先剔除这三键（恒取皮肤常量）；其余装饰槽（title / scroll / list / item / thumb / ring / ringTrack / ringProgress / current / chevron）开放覆盖。无 `variant` prop。