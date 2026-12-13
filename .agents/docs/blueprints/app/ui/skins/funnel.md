# Funnel 皮肤（app/ui/skins/funnel.tsx）

做什么：Funnel 皮肤——根（`w-full min-w-0`）+ 图例（ChartLegend 皮肤整包，居中，`showLegend` 时）+ SVG（`mt-2 w-full`）。

## 组合

- [chart-legend](./chart-legend.md) — 使用其 `chartLegendClasses`、`chartLegendPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [funnel](../components/funnel.md) — 使用其 `Funnel`、`FunnelProps`

## 步骤

1. 组合（自上而下）：根（`w-full min-w-0`）+ 图例（ChartLegend 皮肤整包，居中，`showLegend` 时）+ SVG（`mt-2 w-full`）。
2. 梯形层：无描边；`transition-opacity duration-sm`，`data-[dimmed=true]` 折到 35% 显（图表数据编码豁免）；层色由骨架内联（运行期色板），皮肤不持色值。
3. 标签区：层名 `fill-foreground` + `text-xs` + label 声（`control-label`）；阶段值 `typo-secondary fill-current` + `text-xs` + `tabular-nums`。
4. 专属令牌：无。
