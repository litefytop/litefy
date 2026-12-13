# Bar 骨架（app/ui/components/bar.tsx）

做什么：类目轴柱状/条形图，竖直与横向两向、分组与堆叠两种排布，图例切换显隐、带色标的悬停读数。

## 组合

- [chart-scaffold](../utils/chart-scaffold.md) — 使用其 `useChartInteraction`、`chartDimmed`（交互状态机与压暗判定）
- [chart-kit](../utils/chart-kit.md) — 使用其 `bandScale`、`estimateTextWidth`、`niceTicks`、`scaleLinear`
- [chart-legend](./chart-legend.md) — 使用其 `ChartLegend`、`ChartLegendClassNames`
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 行为 / 状态

- 导出 `Bar`；`categories: string[]`、`series: BarSeries[]`（`{ label, values, color? }`，`values` 与 `categories` 对齐）、`orientation` 默认 `"vertical"`（`"horizontal"` 为条形）、`stacked` 默认 false、`showLegend` 默认 true、`valueFormatter` 默认 `toLocaleString`、`ariaLabel`
- 颜色：`series.color` 优先，否则 `useChartPalette`（utils/use-chart-palette，`count = max(1, series.length)`、`defaultMode: "mono"`、`probeParentRef` 指向根）按 index 取模——单系列整图 `--chart` 原值，多系列（分组 / 堆叠）为同色系阶梯（柱是大色块，靠明度区分）；类目之间的区分不靠换色，读数由 `readout` 与悬停承担
- 转向即换轴映射，不是旋转：`bandScale` 与 `scaleLinear` 互换角色、矩形的 `x/width` 与 `y/height` 互换、两条脊线互换、标签的 `textAnchor` / `dominantBaseline` 互换；分组、堆叠、正负值、图例、hidden、readout 与方向无关
- 尺寸契约（两向各自的硬约束，不许互相借用）：竖向——高固定（`height` 默认 240），宽自适应（`viewBox` 640 撑满容器），类目标签沿 x 抽稀（按绘图宽 / 70）；横向——宽固定 640，高随类目数生长（`max(180, categories.length × 36 + 32)`，`height` 可覆盖），类目标签沿 y 抽稀（按绘图高 / 28），左侧留白由类目标签列决定
- 横向标签列：按 `labelWidth` 逐字估算（全角 1em、数字 0.62em、大写 0.68em、小写与其余 0.55em、空格 0.28em，基准 12px 与皮肤 `text-xs` 档对齐）取最长类目，`+16` 内边距，钳在 `[56, 视宽 × 40%]`；纯函数估算而非 canvas 实测，保证 SSR 与客户端同值、无 hydration 偏差与二次回流；竖向左留白是数值刻度用的固定 44，与标签列无关
- 自身状态：`hover`（类目索引）、`legendHover`（系列索引）、`hidden`（系列索引集）；hidden 系列不参与绘制、量程与读数；`series` 为空时只画坐标轴
- 量程：零轴恒在域内；分组取可见值极值，堆叠按类目正负分别累加后取极值；`niceTicks` 扩展下上界并出刻度，刻度数随绘图高度（竖向 3–6、横向随宽度 2–8）
- 布局：`bandScale`（utils/chart-kit）把绘图区按类目切等带宽，返回步长、带宽与取中点的 `at`；分组柱把带宽在可见系列间均分，堆叠柱占满带宽；负值向零轴另一侧生长
- 坐标轴：竖向 y 刻度与横向网格线在左、类目标签在底；横向 x 刻度与纵向网格线在底、类目标签在左；`axis` 槽渲染两条脊线
- 类目标签按可用长度抽稀（竖向按绘图宽度 / 70、横向按绘图高度 / 28 取上限，整除步长取整），先保证不重叠
- 悬停：类目以 `<g>` 成组挂指针事件，进入任一柱置 `hover`；`readout` 槽输出类目名 + 逐可见系列项（色标 + 系列名 + 格式化值，色标背景取该系列色、与图例同形），数值缺失记 `-`，移出清空；`data-hovered` 落在命中类目的柱上，`data-dimmed` 落在非命中类目或非命中系列（`legendHover`）的柱上
- 图例复用 `ChartLegend`（`swatch="square"`），`onToggle` 翻转 hidden，`onHover` 写入 `legendHover`
- 结构：root > legend（顶部，`showLegend` 时）> readout（恒渲染占位，无悬停时为空）> svg
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` 并带 `aria-label`，否则 `role="presentation"`；图例项为按钮，`Enter` / `Space` 切换显隐
- 槽位：`classNames: root / svg / grid / axis / label / bar / readout / readoutCategory / readoutItem / readoutSwatch / readoutValue / legend`；`styles: root / svg / label / legend`
