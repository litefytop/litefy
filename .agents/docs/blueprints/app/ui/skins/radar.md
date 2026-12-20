# Radar 皮肤（app/ui/skins/radar.tsx）

做什么：Radar 皮肤——根（`w-full`）+ SVG（`mt-2` 居中、`max-w-72` 上限、溢出可见）→ 网格 + 轴标签 + 序列多边形 → 图例（ChartLegend 皮肤整包，居中）。

## 组合

- [chart-legend](./chart-legend.md) — 使用其 `chartLegendClasses`、`chartLegendPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [radar](../components/radar.md) — 使用其 `Radar`、`RadarProps`

## 步骤

1. 组合（自上而下）：同「做什么」。
2. 网格：环与辐条发丝线（`stroke-[0.5px]`）+ `border` 描边色；最外环加粗闭合（`data-[outer=true]:stroke-1`）；轴标签 `fill-foreground` + `text-xs` + `font-label tracking-label case-label`。
3. 序列多边形：14% 洗色填充（`fill-opacity` 任意声明挂载）+ `stroke-[1.5px]` + 圆角拐点（`stroke-linejoin:round`）；hover 折到 28% 洗色（`data-[hovered=true]`）、失焦折到 35% 显（`data-[dimmed=true]`）；透明度过渡 `duration-sm`。
4. 专属令牌：无（序列填色为运行期色板）。