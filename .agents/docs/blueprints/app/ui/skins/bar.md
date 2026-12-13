# Bar 皮肤（app/ui/skins/bar.tsx）

做什么：Bar 皮肤——根（`w-full min-w-0`）+ 图例（ChartLegend 皮肤整包，居中）+ 读数行 + SVG（`mt-2 w-full`）。

## 组合

- [bar](../components/bar.md) — 使用其 `Bar`、`BarProps`
- [chart-legend](./chart-legend.md) — 使用其 `chartLegendClasses`、`chartLegendPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 组合（自上而下）：根（`w-full min-w-0`）+ 图例（ChartLegend 皮肤整包，居中）+ 读数行 + SVG（`mt-2 w-full`）。
2. 网格与轴：网格线发丝档 `stroke-border`、轴脊同色 `stroke-border`；刻度与类目标签 `fill-foreground` + `text-xs` + label 声（`control-label`）。
3. 柱：`transition-opacity duration-sm`；`data-[dimmed=true]` 折到 35% 显——读数靠明暗不靠换色（图表数据编码豁免）；柱色由骨架内联（运行期色板，同 LineChart 例外），皮肤不持色值。
4. 读数行：`mt-2 flex h-5 items-center gap-x-3 overflow-hidden` + `text-xs` + `leading-body` + `control-label` + `typo-secondary` + `tabular-nums`；固定行高保证无悬停时不留塌陷，单行溢出裁切、不换行。画布上的读数不铺次要背景，故读 `foreground`，不读 `muted-foreground`（`.agents/docs/schemes.md`「次要文本跟随次要背景」，用户定 2026-12-12）。
   1. 类目名：`shrink-0 typo-secondary`
   2. 系列项：`flex shrink-0 items-center gap-x-1.5`
   3. 色标：与图例方形色标同一形档 `size-2.5 shrink-0 rounded-sm`（背景由骨架内联运行期系列色）
   4. 数值：随行 `tabular-nums`
5. 专属令牌：无（序列填色与色标为运行期数据色）。
