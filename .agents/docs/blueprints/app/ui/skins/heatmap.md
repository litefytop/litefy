# Heatmap 皮肤（app/ui/skins/heatmap.tsx）

做什么：Heatmap 皮肤——根（`w-full min-w-0`）+ 读数行 + SVG（`mt-2 w-full`）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [heatmap](../components/heatmap.md) — 使用其 `Heatmap`、`HeatmapProps`

## 步骤

1. 组合（自上而下）：根（`w-full min-w-0`）+ 读数行 + SVG（`mt-2 w-full`）。
2. 单元格：矩形默认无描边；`data-[hovered=true]` 补 `stroke-foreground` + `stroke-1` 描出当前格；格色由骨架按同族色阶内联（运行期数据色），皮肤不持色值。
3. 标签：行/列标签 `fill-foreground` + `text-xs` + label 声（`control-label`）。
4. 读数行：`mt-2 h-5 truncate` + `text-xs` + `leading-body` + `control-label` + `typo-secondary` + `tabular-nums`，固定行高不留塌陷；画布读数读 `typo-secondary`，不读 `muted-foreground`（同 Bar 第 4 条）。
5. 专属令牌：无。
