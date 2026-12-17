# ChartLegend 皮肤（app/ui/skins/chart-legend.tsx）

做什么：ChartLegend 皮肤——root 换行 flex 行（`justify-center` 居中、`gap-x-4`）；item 为可点行（`min-h-control` 命中、`aria` 由骨架发、`text-foreground`）——text 角色惯例，hover 加下划线（不换色、不铺底色），不声明按压；`data-hidden` 时 40% 折显；swatch 两态一类：`data-shape="line"` 细条 / `"square"` 方块。

## 组合

- [chart-legend](../components/chart-legend.md) — 使用其 `ChartLegend`、`ChartLegendProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 角色：同「做什么」。
2. 色样不带边框：方形色样 size-2.5 纯色即内容；line 形态同样纯色胶囊。
3. 色块底色来自运行期色板（骨架内联），皮肤不持色值。
4. 类串同时导出（`chartLegendClasses` / `chartLegendPartClasses`）：LineChart 组合经 `classNames.legend` 内嵌图例时直接消费。
5. 专属令牌：无。