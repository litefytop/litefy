# LineChart 骨架（app/ui/components/line-chart.tsx）

做什么：Canvas 2D 折线/面积图表，带工具栏（放大/缩小/平移/还原）、图例、tooltip、悬停十字线与拖拽交互。

## 组合

- [chart-kit](../utils/chart-kit.md) — 使用其 `computeYDomain`、`dataWindow`、`decimate`、`minPositiveDelta` 等
- [chart-legend](./chart-legend.md) — 使用其 `ChartLegend`、`ChartLegendClassNames`
- [chart-paint](../utils/chart-paint.md) — 使用其 `computePlotRect`、`drawAxes`、`drawCrosshair`、`drawLineSeries` 等
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 行为 / 状态

- `data` 为 `[x 轴数组, ...各系列数组]` 元组；`series` 配置 `label`/`type`（`line|area`）/`stroke`/`width`/`fill`/`value`（数值格式化）/`show`；`height` 默认 240，`time` 默认 true
- 无障碍：canvas 输出 `role="img"` 与 `aria-label`——`label` prop 优先，缺省取各系列 `label` 以 `, ` 连接，全空回退 `"LineChart"`；canvas 不可聚焦，逐点读取由 tooltip 与图例承担
- 系列颜色：`config.stroke` 优先，否则由 `useChartPalette`（utils/use-chart-palette，`count = max(1, series.length)`、`defaultMode = count ≤ 5 ? "mono" : "fixed"`、`probeParentRef` 指向 wrap）按 index 取色——≤5 系列走 `mono` 同族阶梯（用户定 2026-12-16：5 个颜色以内一律同色板，不按系列数切档；单系列即 `--chart` 原值），≥6 系列才走 `fixed` 分类色板；消费者经 `--chart-palette-mode` 仍可强制换档（判据与解析顺序见 use-chart-palette.md 第 3 / 4 条）；`show === false` 或 `hidden` 集合命中的系列不参与绘制与 tooltip
- 性能约束：绘制管线 `draw` 指针帧缓存——DPR 适配（backing 尺寸 + `setTransform`）；x 域取 `viewRef` 缩放视窗，否则取数据首尾（非 time 模式外扩 0.5）；`dataWindow`/`computeYDomain`/`niceTicks`/`niceTimeTicks`/`scaleLinear`/`seriesPoints`/`decimate`/`minPositiveDelta`/`nearestIndex` 均来自 utils/chart-kit；数据、系列、可见性、主题、尺寸或视窗未变化时，指针帧复用缓存的基础画布，只重绘十字线与选区，不重复扫描 Y 域、分配全量点对象或执行 LTTB
- y 轴：`computeYDomain` 求域后用 `niceTicks` 扩展并生成刻度，刻度数随 `height` 调整；绘图矩形与网格/标签绘制用 utils/chart-paint 的 `computePlotRect`/`drawYAxisGrid`/`drawXAxisLabels`/`drawAxes`（坐标轴颜色取 `--border`）
- x 轴刻度：time 模式用 `niceTimeTicks`（文本 `m/d`），否则 `niceTicks` 数字标签；刻度数随绘图宽度钳制 2–8
- 线/面积：`seriesPoints` + `decimate` 按绘图宽度采样；`type === "area"` 或 `fill === true` 半透明填充，`fill` 字符串则指定色
- 性能约束：主题色探测缓存——`--border`/`--foreground`/`--background`/`--primary` 按 `themeTick` 缓存；`MutationObserver` 监听 `document.documentElement` class/style 变化自增 `themeTick` 触发重绘；十字线圆点的空心遮挡色不读 `--background` 而用 utils/chart-paint 的 `readFaceColor`——从 wrap 起向上遍历祖先取第一个非透明 `background-color` 计算值（canvas 透明，圆点遮挡须与实际承载面同色，图承载在 `accent` 卡面时读画布色会在暗档留色差圈），全透明回退 `--background` 探测；承载面颜色每次全量绘制时重探（全量绘制由主题/尺寸/数据变化触发，祖先底色静态场景下足够）
- 视窗状态：`viewRef { xMin, xMax } | null`，null 表示全范围；全范围取数据首尾（非 time 外扩 0.5），与绘制管线同一套求法
- 悬停与点击通用 `pickAt(px, py)`：判断绘图区内、`nearestIndex` 求最近数据点索引；绘制管线统一读 `hoverRef.current`
- 性能约束：悬停 rAF 合帧与 tooltip 签名缓存——pointermove 命中绘图区时更新 hoverRef、绘制十字线 + 各系列圆点、更新 tooltip（DOM 直改：header 为 x 标签，每可见系列一行 swatch/label/value，`value` 可格式化、缺值显示 `-`）；pointermove 触发的绘制与 tooltip 更新经 rAF 合帧，每帧至多一次；tooltip 位置以 transform 表达并钳制在 wrap 内；tooltip 尺寸读取按内容签名缓存，仅内容变化时重测，几何读与样式写分离（不先写后读引发强制布局）；移出绘图区隐藏
- 点击：pointerdown 立即调 `pickAt` 设置 hoverRef，使触屏 tap 也能显示 tooltip + crosshair；pointerup 时若无显著位移（≤8px）则保持「钉住」状态，tooltip 继续显示；pointercancel 清除全部悬停/拖动状态（系统手势中断兜底）
- 双击还原：原生 `onDoubleClick` 桌面端有效；移动端用 `lastTapRef`（时间 + 坐标）检测 350ms 内同位置连续两指 tap → `viewRef = null` 还原全范围，同时清除 hover
- 拖拽框选缩放（zoom 模式，默认）：pointerdown 在绘图区设置 `dragRef` + `setPointerCapture`，pointermove 更新选区重绘（`drawSelection`）；pointerup 时位移 >8px 换算为新视窗写入 `viewRef` 并清除 tooltip，否则视为点击钉住；双击清空视窗还原
- 平移（pan 模式）：工具栏平移按钮切换 `mode`（`"zoom" | "pan"`，持续态，默认 `"zoom"`）；pan 模式下 pointerdown 记录起点像素与当前视窗（null 先落全范围），pointermove 按像素差换算值域位移（span / plotWidth）整体平移视窗，钳制在数据全范围内，拖动期间清除 hover/tooltip 且不画选区，整帧重绘；位移 ≤8px 视为 tap，保留点击钉住 tooltip；pan 模式下不响应框选缩放
- 工具栏：canvas 上方一行 4 个图标按钮，依次为放大（./icons `plus`）、缩小（`minus`）、平移（`moveHorizontal`，图标面新增键，phosphor/tabler 两个适配器同步补齐）、还原（`rotateCcw`）；放大/缩小为一次性点击——以当前视窗（null 时取全范围）中心为锚，跨度 ×0.5 / ×2，缩小钳制到全范围（到达全范围时 `viewRef` 置 null），放大钳制到数据最小正间隔（`minPositiveDelta`，全量 x 数组）；平移按钮以 `aria-pressed` 反映激活态；还原按钮清空 `viewRef` 回全范围；按钮 aria-label：`Zoom in`/`Zoom out`/`Pan`/`Reset zoom`；`disableToolbar?: boolean` 可整体隐藏工具栏（默认 false 显示）
- 副作用：`ResizeObserver` 监听容器重绘；每次渲染后绘制，首次绘制完成触发一次 `onReady`
- 结构：root > toolbar（恒在最顶）> legend（`legendPlacement: "top" | "bottom"`，top 时紧随工具栏）> body（canvasWrap > canvas、tooltip div）> legend（bottom，默认）
- classNames 槽位：legend（`ChartLegendClassNames`）/toolbar/toolbarButton/body/canvasWrap/canvas/tooltip/tooltipHeader/tooltipRow/tooltipSwatch/tooltipValue
