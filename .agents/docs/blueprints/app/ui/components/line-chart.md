# LineChart 骨架（app/ui/components/line-chart.tsx）

做什么：Canvas 2D 折线 / 面积图表，带工具栏（放大 / 缩小 / 平移 / 还原）、图例、tooltip、悬停十字线与拖拽交互。

## 组合

- [chart-kit](../utils/chart-kit.md) — 使用其 `computeYDomain`、`dataWindow`、`decimate`、`minPositiveDelta` 等
- [chart-legend](./chart-legend.md) — 使用其 `ChartLegend`、`ChartLegendClassNames`
- [chart-paint](../utils/chart-paint.md) — 使用其 `computePlotRect`、`drawAxes`、`drawCrosshair`、`drawLineSeries` 等
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 行为 / 状态

- `data` 为 `[x 轴数组, ...各系列数组]` 元组；`series` 配置 `label` / `type`（`line|area`）/ `stroke` / `width` / `fill` / `value`（数值格式化）/ `show`；`height` 默认 240，`time` 默认 true。
- 无障碍：canvas `role="img"` + `aria-label`——`label` 优先，缺省各系列 `label` 以 `, ` 连接，全空回退 `"LineChart"`；canvas 不可聚焦，逐点读取由 tooltip 与图例承担。
- 系列颜色：`config.stroke` 优先，否则 `useChartPalette`（`count = max(1, series.length)`、`defaultMode = count ≤ 5 ? "mono" : "fixed"`、`probeParentRef` 指 wrap）按 index 取色——≤5 系列走 `mono` 同族阶梯（单系列即 `--chart` 原值），≥6 走 `fixed` 分类色板；消费者经 `--chart-palette-mode` 可强制换档（见 `use-chart-palette.md` 第 3 / 4 条）；`show === false` 或 `hidden` 命中的系列不绘制、不进 tooltip。
- 绘制管线（指针帧缓存）：DPR 适配（backing 尺寸 + `setTransform`）；x 域取 `viewRef` 视窗，否则数据首尾（非 time 外扩 0.5）；`dataWindow` / `computeYDomain` / `niceTicks` / `niceTimeTicks` / `scaleLinear` / `seriesPoints` / `decimate` / `minPositiveDelta` / `nearestIndex` 来自 `utils/chart-kit`；数据、系列、可见性、主题、尺寸、视窗未变时复用缓存基础画布，只重绘十字线与选区，不重复扫描 Y 域、分配全量点或执行 LTTB。
- y 轴：`computeYDomain` 后 `niceTicks` 扩展并生成刻度，刻度数随 `height` 调整；绘图矩形与网格 / 标签用 `computePlotRect` / `drawYAxisGrid` / `drawXAxisLabels` / `drawAxes`（轴色 `--border`）。
- x 轴刻度：time 模式 `niceTimeTicks`（`m/d`），否则 `niceTicks` 数字；刻度数按绘图宽钳制 2–8。
- 线 / 面积：`seriesPoints` + `decimate` 按绘图宽采样；`type === "area"` 或 `fill === true` 半透明填充，`fill` 字符串指定色。
- 主题色探测缓存：`--border` / `--foreground` / `--background` / `--primary` 按 `themeTick` 缓存；`MutationObserver` 监听 `document.documentElement` class/style 自增 `themeTick` 重绘；十字线圆点遮挡色不读 `--background`，用 `readFaceColor`——从 wrap 向上遍历祖先取第一个非透明 `background-color` 计算值，全透明回退 `--background` 探测；承载面颜色每次全量绘制时重探。
- 视窗状态：`viewRef { xMin, xMax } | null`，null 为全范围（数据首尾，非 time 外扩 0.5）。
- 悬停与点击共用 `pickAt(px, py)`：判断绘图区内、`nearestIndex` 求最近点；绘制管线统一读 `hoverRef.current`。
- 悬停 rAF 合帧与 tooltip 签名缓存：pointermove 命中绘图区更新 `hoverRef`、绘制十字线 + 各系列圆点、更新 tooltip（DOM 直改：header 为 x 标签，每可见系列一行 swatch / label / value，缺值 `-`）；绘制与 tooltip 更新经 rAF 合帧，每帧至多一次；tooltip 位置用 transform 并钳制在 wrap 内；尺寸按内容签名缓存，仅内容变化重测，几何读与样式写分离；移出隐藏。
- 点击：pointerdown 立即 `pickAt` 设 `hoverRef`（触屏 tap 也显 tooltip + crosshair）；pointerup 无显著位移（≤ 8px）保持「钉住」；pointercancel 清全部悬停 / 拖动状态。
- 双击还原：原生 `onDoubleClick`；移动端 `lastTapRef` 检测 350ms 内同位置连续两指 tap → `viewRef = null` 并清 hover。
- 拖拽框选缩放（zoom 模式，默认）：pointerdown 在绘图区设 `dragRef` + `setPointerCapture`，pointermove 更新选区（`drawSelection`）；pointerup 位移 > 8px 换算新视窗写 `viewRef` 并清 tooltip，否则视为点击钉住；双击还原。
- 平移（pan 模式）：工具栏平移钮切 `mode`（`"zoom" | "pan"`，默认 `"zoom"`）；pan 下 pointerdown 记起点像素与当前视窗（null 先落全范围），pointermove 按像素差换算值域位移（span / plotWidth）整体平移并钳制在数据全范围，拖动期间清 hover / tooltip、不画选区、整帧重绘；位移 ≤ 8px 视为 tap；pan 下不响应框选。
- 工具栏：canvas 上方 4 个图标钮——放大（`./icons` `plus`）、缩小（`minus`）、平移（`moveHorizontal`，phosphor / tabler 两个适配器同步补齐）、还原（`rotateCcw`）；放大 / 缩小一次性点击，以当前视窗（null 全范围）中心为锚，跨度 ×0.5 / ×2，缩小钳制到全范围（到顶 `viewRef = null`），放大钳制到最小正间隔（`minPositiveDelta`，全量 x）；平移钮 `aria-pressed` 反映激活；还原清空 `viewRef`；aria-label `Zoom in` / `Zoom out` / `Pan` / `Reset zoom`；`disableToolbar?: boolean`（默认 false）隐藏工具栏。
- 副作用：`ResizeObserver` 监听容器重绘；每次渲染后绘制，首次绘制完成触发一次 `onReady`。
- 结构：root > toolbar（恒在最顶）> legend（`legendPlacement: "top" | "bottom"`，top 时紧随工具栏）> body（canvasWrap > canvas、tooltip div）> legend（bottom，默认）。
- 槽位：`legend`（`ChartLegendClassNames`）/ `toolbar` / `toolbarButton` / `body` / `canvasWrap` / `canvas` / `tooltip` / `tooltipHeader` / `tooltipRow` / `tooltipSwatch` / `tooltipValue`。