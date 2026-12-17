# LineChart 皮肤（app/ui/skins/line-chart.tsx）

做什么：LineChart 皮肤——toolbar（工具栏，根内第一行）+ body（relative 定位上下文）+ canvasWrap（透明画布不铺底色，底色由消费方背景承担，见 use-chart-palette.md）+ canvas + tooltip 五槽位（容器 / 标题 / 行 / 色块 / 数值）→ 图例（`classNames.legend` 接 `ChartLegend` 皮肤，`legendPlacement` top 时紧随工具栏、bottom 时在画布下方）。

## 组合

- [chart-legend](./chart-legend.md) — 使用其 `chartLegendClasses`、`chartLegendPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [line-chart](../components/line-chart.md) — 使用其 `LineChart`、`LineChartProps`

## 步骤

1. 组合（自上而下）：同「做什么」。工具栏：`flex items-center justify-end gap-1 mb-1`；按钮为小号图标钮（`h-7 w-7` 圆角、`border-border` 细边框、`text-foreground`，未按住时 hover 吃 `accent` 对——`hover:bg-accent` + `hover:text-accent-fg`——门控在 `not-aria-pressed:` 上），平移按钮激活态 `aria-pressed:bg-primary aria-pressed:text-primary-fg`（与 `skins/toggle.tsx` 同款令牌），激活态不响应 hover。canvas 光标随模式：zoom 模式 `cursor-crosshair`，pan 模式 `cursor-grab`——骨架以 `data-mode` 暴露，皮肤用 `data-[mode=pan]:cursor-grab`；tooltip 与图例样式不变。
2. 绘色机制：canvas 像素由 JS 色板绘制——档位随系列数自答：≤2 系列走 `mono` 同族阶梯，≥3 系列走 `fixed` 分类色板（见 use-chart-palette.md 第 3 / 4 条）；色板不强制对底 ≥3:1；tooltip 色块与画布序列同源。DOM 零件不自行持色值，运行期数据色是外观通道的例外。
3. 模式开关：`--chart-palette-mode`（`fixed` | `anchored` | `mono`）由消费者经内联样式设置、JS 读取，皮肤不经手；显式开关优先于系列数判定。
4. 卡面不自带：不设 `framed` 一类 prop，卡面是消费方组合——需要托起时在 `className` 上叠 `card bg-card text-card-fg p-4`；嵌入已有卡片时不叠。
5. 专属令牌：无（色板为运行期派生）。