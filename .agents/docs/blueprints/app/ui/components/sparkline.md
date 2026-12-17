# Sparkline 骨架（app/ui/components/sparkline.tsx）

做什么：微型内联走势图，纯 SVG、无交互；默认取图表色板，与单系列 Bar / Donut 同一档色；`tone="trend"` 时按涨跌发 `data-tone`，语义色由皮肤作答。

## 组合

- [chart-kit](../utils/chart-kit.md) — 使用其 `areaPath`、`linePath`、`scaleLinear`、`ChartPoint`
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 类型与导出

- 导出 `Sparkline`、`SparklineVariant`（`"line" | "area" | "bar"`）、`SparklineTone`（`"chart" | "current" | "trend"`）。
- `SparklineProps`：`data`、`variant`（默认 `line`）、`smooth`（默认 false）、`tone`（默认 `"chart"`）、`className`、`classNames`（`bar` / `area` / `line`），其余 `svg` 属性透传。

### 行为 / 状态

- 坐标系固定 `viewBox="0 0 100 32"` + `preserveAspectRatio="none"`；y 轴由 `scaleLinear([min, max], [29, 3])` 映射，空数据按 `[0, 0]` 兜底（域跨度为 0 取量程中点）。
- 极值单趟 reduce 求得，不以展开实参列表传 `Math.min/max`；点集与路径按 `data` / `variant` / `smooth` 经 `useMemo` 缓存。
- line / area：x 步长 `100 / max(1, len - 1)`，点集交 `linePath`，`smooth` 走单调三次；折线带 `vectorEffect="non-scaling-stroke"`。
- area：额外渲染 `areaPath(points, 31, smooth)` 闭合到底边，再叠同一条折线。
- bar：`slot = 100 / len`，柱宽 `max(0.5, slot * 0.7)` 居中，柱高 `max(0.5, 32 - top)`。
- 涨跌：line / area 对全部点做最小二乘斜率，`< 0` 为 `down`，否则 `up`；bar 逐根与前一柱比较（首柱与持平记 `up`）；不画文字。
- 颜色：`useChartPalette({ count: 1, defaultMode: "mono" })` 只取首档——单系列同档（`--chart`），`--chart-palette-mode: fixed` 同样跟切；不探宿主（不占 `svg` ref）。
- 着色：`tone="chart"` 写 `fill` / `stroke` 呈现属性（`classNames` 的 `fill-*` / `stroke-*` 可覆盖）；`tone="current"` 写 `currentColor`；`tone="trend"` 以 `currentColor` 兜底并在折线、面积、柱上发 `data-tone`（`up` / `down`），语义色交皮肤按 `data-tone` 作答。
- area 的 15% 洗色由骨架 `fillOpacity` 承担；皮肤不持透明度。
- 槽位类分别落 `classNames.bar`（rect）、`classNames.area`（面积 path）、`classNames.line`（折线 path）。
- 无坐标轴、图例、tooltip、hover；显示尺寸由外层 CSS 拉伸。
- 槽位：`classNames: bar / area / line`；无 styles。