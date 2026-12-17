# DualAxes 骨架（app/ui/components/dual-axes.tsx）

做什么：共享类目轴的双值轴组合图——柱与折线 / 面积同图叠加，左、右各一套值域与刻度。

## 组合

- [chart-scaffold](../utils/chart-scaffold.md) — 使用其 `useChartInteraction`、`chartDimmed`（交互状态机与压暗判定）
- [chart-kit](../utils/chart-kit.md) — 使用其 `areaPath`、`bandScale`、`estimateTextWidth`、`linePath` 等
- [chart-legend](./chart-legend.md) — 使用其 `ChartLegend`、`ChartLegendClassNames`
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `parseOklch`、`relativeLuminance`、`useChartPalette`

## 步骤

### 类型与导出

- `DualAxesSeries`：`{ label, type, values, axis? = "left", color?, smooth? = false, valueFormatter? }`；`values` 与 `categories` 对齐，`type` 取 `DualAxesSeriesType`（`"bar" | "line" | "area"`），`axis` 取 `DualAxesAxis`（`"left" | "right"`）。
- `DualAxesClassNames` / `DualAxesStyles`：槽位 `root` / `svg` / `grid` / `axis` / `leftAxis` / `rightAxis` / `label` / `bar` / `line` / `area` / `hit` / `readout` / `legend`。
- `DualAxesProps`：`categories`、`series`、`height`（默认 300）、`stacked`（默认 false，只作用于柱）、`showLegend`（默认 true）、`ariaLabel`、`className`、`classNames`、`styles`。
- 导出组件 `DualAxes`。

### 行为 / 状态

- 只做竖向，不设 `orientation`。
- 轴归属：柱恒在左轴（右轴不强含零）；`axis` 只对 line / area 生效，柱忽略。
- 量程：左轴恒含零，负值向另一侧长；右轴不强含零，仅数据跨零时含零；两轴刻度区间数相同，网格线只由左轴出，右轴只出刻度文本与脊线。
- 刻度：私有 `alignedAxis(min, max, intervals)` 给出恰好 `intervals` 段、包住数据的整档刻度；`intervals` 按绘图区高度取 3–5 段；刻度文本各取该轴首个声明系列的 `valueFormatter`，缺省 `String`。
- 几何：`VIEW_WIDTH` 640，`height` 定高宽自适应；`bandScale` 切类目带，左右各一条 `scaleLinear` 映射各自值域；左缘刻度 `textAnchor="end"`、右缘 `"start"` 由骨架内联。
- 刻度列宽：按刻度文本长度估算（`字符数 × 12px`，等宽字体），加 8px 后钳在视宽比例上限内；不用 canvas 实测（保证 SSR 与客户端同值）。
- 颜色：`useChartPalette`（`count = max(2, series.length) + 1`、`defaultMode: "mono"`、`probeParentRef` 指根）按**形态**分配——折线 / 面积取锚码（深），柱取同族更亮一档；同形态多系列顺延，`series.color` 直通覆盖。
- 绘制：柱按 `stacked` 分组或堆叠（只累加柱系列，逐类目按左轴映射）；线 / 面积走 `linePath` / `areaPath`（`smooth` 开单调三次），面积基线为绘图区底边，填充同色 18% 透明；折线不画拐点圆点；柱先画作底，线与面积后画按声明顺序叠加。
- 悬停：每类目一条透明命中带（`rect` 铺满类目带宽、覆盖绘图区高），`mouseenter` / `mouseleave` 写 `hover`；`readout` 槽显示类目名与各可见系列格式化值，移出清空；`data-hovered` / `data-dimmed` 落命中类目的柱、线、面积。
- 数值格式化：`series.valueFormatter` 优先，缺省 `toLocaleString`。
- 图例复用 `ChartLegend`（`swatch="square"`），`onToggle` 翻转 hidden；hidden 系列不参与绘制、量程与读数。
- 结构：root > legend（顶部，`showLegend` 时）> readout（恒渲染占位，无悬停为空）> svg。
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` + `aria-label`，否则 `role="presentation"`；图例项为按钮，`Enter` / `Space` 切换显隐。

### 待定项

- 图表配色是否进快照编辑器未定；运行期已有 `--chart-palette-mode: fixed` 的 CSS 覆盖口，组件层不另开 prop。