# DualAxes 皮肤（app/ui/skins/dual-axes.tsx）

做什么：DualAxes 皮肤——根 `w-full min-w-0`；svg `mt-2 w-full`；画布不铺底色，底色由消费方背景承担。

## 组合

- [chart-legend](./chart-legend.md) — 使用其 `chartLegendClasses`、`chartLegendPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [dual-axes](../components/dual-axes.md) — 使用其 `DualAxes`、`DualAxesProps`

## 步骤

1. 根与画布：同「做什么」。
2. 网格与轴：`grid` 槽 `stroke-border`、`axis` 槽 `stroke-border`；刻度文本 `fill-foreground text-xs font-label tracking-label case-label`；左、右轴分组只承载几何，皮肤不挂类，`leftAxis` / `rightAxis` 槽留给消费方。
3. 柱：`transition-opacity duration-sm data-[dimmed=true]:opacity-35`，与 Bar 同款；柱色由骨架内联（运行期色板）。
4. 线：`fill-none stroke-[1.5] [stroke-linejoin:round] [stroke-linecap:round] transition-opacity duration-sm data-[dimmed=true]:opacity-35`，描边色由骨架内联。
5. 面积：`stroke-none transition-opacity duration-sm data-[dimmed=true]:opacity-35`，填充色与 18% 透明度由骨架内联。
6. 命中带：`fill-transparent`，只做指针承接。
7. 读数：`mt-2 h-5 truncate text-xs leading-body font-label tracking-label case-label typo-secondary tabular-nums`，与 Bar 同款。
8. 图例：`root` 接 `ChartLegend` 皮肤类串，色块走 `square` 形态。
9. 专属令牌：无（序列色为运行期色板）。