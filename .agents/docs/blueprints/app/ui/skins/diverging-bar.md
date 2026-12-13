# DivergingBar 皮肤（app/ui/skins/diverging-bar.tsx）

做什么：DivergingBar 皮肤——根 `w-full min-w-0`；svg `mt-2 w-full`；画布不铺底色。

## 组合

- [chart-legend](./chart-legend.md) — 使用其 `chartLegendClasses`、`chartLegendPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [diverging-bar](../components/diverging-bar.md) — 使用其 `DivergingBar`、`DivergingBarProps`

## 步骤

1. 根与画布：根 `w-full min-w-0`；svg `mt-2 w-full`；画布不铺底色。
2. 网格与轴：`grid` 槽 `stroke-border`、`axis` 槽 `stroke-border`；刻度与类目文本 `fill-foreground text-xs control-label`。
3. 条形：`transition-opacity duration-sm data-[dimmed=true]:opacity-35`，与 Bar 同款；条形色由骨架内联（运行期色板），皮肤不持色值。
4. 命中带：`fill-transparent`，只做指针承接。
5. 读数：`mt-2 h-5 truncate text-xs leading-body control-label typo-secondary tabular-nums`，与 Bar 同款（画布读数读 `typo-secondary`）。
6. 图例：`root` 接 `ChartLegend` 皮肤类串，色块走 `square` 形态。
7. 专属令牌：无（序列色为运行期色板）。
