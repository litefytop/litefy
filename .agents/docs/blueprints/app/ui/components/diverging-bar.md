# DivergingBar 骨架（app/ui/components/diverging-bar.tsx）

做什么：对称条形图——类目居中、两侧各从零基线向外长的镜像条形，两侧共用一条绝对值刻度。

## 组合

- [chart-scaffold](../utils/chart-scaffold.md) — 使用其 `useChartInteraction`、`chartDimmed`（交互状态机与压暗判定）
- [chart-kit](../utils/chart-kit.md) — 使用其 `bandScale`、`estimateTextWidth`、`niceTicks`、`scaleLinear`
- [chart-legend](./chart-legend.md) — 使用其 `ChartLegend`、`ChartLegendClassNames`
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 类型与导出

- `DivergingBarSeries`：`{ label, values, side? = "left", color? }`；`values` 与 `categories` 对齐，`side` 取 `DivergingBarSide`（`"left" | "right"`）。
- `DivergingBarClassNames` / `DivergingBarStyles`：槽位 `root` / `svg` / `grid` / `axis` / `label` / `bar` / `hit` / `readout` / `legend`。
- `DivergingBarProps`：`categories`、`series`、`height`、`valueFormatter`、`showLegend`（默认 true）、`ariaLabel`、`className`、`classNames`、`styles`。
- 导出组件 `DivergingBar`。

### 行为 / 状态

- 每侧只取第一个同侧系列（按声明顺序）；缺一侧就只画另一侧。
- 取值：`values` 取绝对值，侧别决定方向。
- 刻度：两侧共用同一最大值，`niceTicks(0, max)` 作答；底部一条贯穿两半的刻度轴，零落中央类目缝中线，两侧刻度标签按绝对值标出。
- 几何：`VIEW_WIDTH` 640、`height` 定高宽自适应（缺省 `类目数 × 36 + 32`，下限 180）；类目缝宽按最长标签估算加 24px，钳在 `[72, 视宽 40%]`，超宽标签按同一估算截断加省略号；两侧半区等宽，`bandScale` 切行高，条形从各自内缘向外长。
- 颜色：`useChartPalette`（`count = max(1, series.length)`、`defaultMode: "mono"`、`probeParentRef` 指根）按声明顺序分配，`series.color` 直通。
- 悬停：每类目一条横贯两半的透明命中带，`mouseenter` / `mouseleave` 写 `hover`；`readout` 显示类目名与两侧格式化值；`data-hovered` / `data-dimmed` 落命中行条形。
- 图例复用 `ChartLegend`（`swatch="square"`），`onToggle` 翻转 hidden；hidden 系列不参与绘制、刻度与读数（两侧都隐藏按空图渲染）。
- 结构：root > legend（顶部，`showLegend` 时）> readout（恒渲染占位）> svg。
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` + `aria-label`，否则 `role="presentation"`；图例项为按钮，`Enter` / `Space` 切换显隐。