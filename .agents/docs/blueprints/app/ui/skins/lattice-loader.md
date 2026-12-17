# Lattice Loader 皮肤（app/ui/skins/lattice-loader.tsx）

做什么：Lattice Loader 皮肤——`inline-flex items-center gap-x-3 text-sm font-field text-foreground`；动词由骨架直渲，皮肤把字符串包进自有 span（`min-w-0 whitespace-nowrap`，全 `foreground`），自定义节点直通，文案为空不渲染；缺省动词 `Thinking` / `Done in` / `Failed after` 由皮肤提供；timer 槽 `font-mono text-xs text-foreground`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [lattice-loader](../components/lattice-loader.md) — 使用其 `LatticeLoader`、`LatticeLoaderProps`

## 步骤

1. 行：同「做什么」；本组件是 spin 等价物的实现载体：ThoughtLine 思考态即此波形，定格读对勾。
2. 格阵：`inline-grid`，列轨由骨架内联 `grid-template-columns` 供给，格距 `gap-1`；cell 槽 `size-1.5`（`square` 形态直角、`round` 形态 `rounded-pill`），尺寸走本皮肤串。
3. 点亮波：根挂 `group/lattice`；cell 静置底色 `muted`，`data-status=working` 时挂 `motion-safe:group-data-[status=working]/lattice:animate-lattice`（`@theme inline` 动画档 `--animate-lattice`——圈长与相位写进动画简写：时长读格阵槽内联的 `--lattice-loop`，逐格延迟以第二时间值读格内联的 `--lattice-cell-delay`；独立的 `animation-delay` 长手声明会被简写重置归零，禁用；`@keyframes lattice-wave` 住三案 `index.css`——亮色恒答 `primary`、静置恒答 `muted`，亮窗恒为半圈：`3×3` orbit 任一时刻外圈至多 4 格带色；minimal 半圈亮窗柔和起落、前后缘渐变，neo 半圈 `primary` 半圈 `muted` 硬切、恒 4 格实心弧段步进）；`prefers-reduced-motion` 下波停、格子保持静置色。
4. 定格溶解：`data-status=done|error` 时 cell 过渡到画布底色（`duration-sm` 档）、mark 槽淡显 + 轻模糊收缝（同 `duration-sm`）；mark 槽 `absolute inset-0` 居中叠于格阵槽（格阵槽 `relative`），`size-5`，成功 `text-success`（内置 `Check`）、失败 `text-destructive`（内置 `X`）；动词随 `data-status` 换文案，秒表停摆。
5. 无障碍下限：非可聚焦控件，不挂焦点环；动效尊重 `prefers-reduced-motion`（呼吸类挂 `motion-safe:`，定格换形不受限）。
6. 专属令牌：`--animate-lattice` 与 `@keyframes lattice-*` 住三案 `index.css`；其余无。
7. 组合导出：`latticeLoaderRootClasses` / `latticeLoaderClasses` 供 ThoughtLine 皮肤装配嵌套加载器。