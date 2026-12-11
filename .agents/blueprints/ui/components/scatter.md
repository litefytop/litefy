# Scatter 骨架（app/ui/components/scatter.tsx）

- 职责：数值双轴散点/气泡图，多系列叠加、图例切换显隐、悬停点位读数。

## 行为 / 状态

- 导出 `Scatter`；`series: ScatterSeries[]`（`{ label, points, color? }`，`points` 为 `{ x, y, size? }[]`）、`xDomain?` / `yDomain?`（`[min, max]`）、`height` 默认 320、`sizeRange` 默认 `[3.5, 14]`、`valueFormatter` 默认 `toLocaleString`、`showLegend` 默认 true、`ariaLabel`
- 颜色：`series.color` 优先，否则 `useChartPalette`（utils/use-chart-palette，`count = max(1, series.length)`、`probeParentRef` 指向根）按 index 取模——单系列返回 `--primary` 原值，多系列为 `fixed` 分类色板（碎点靠色相分得开）
- 自身状态：`hover`（`{ series, index } | null`）、`legendHover`（系列索引）、`hidden`（系列索引集）；hidden 系列不参与绘制、量程与读数
- 量程：`xDomain` / `yDomain` 优先；否则取全部可见点极值并按跨度 5% 外扩，零跨度外扩 ±1；`niceTicks` 出刻度，刻度数随绘图宽度 2–8
- 点半径：点无 `size` 时取 `sizeRange[0]`；有 `size` 时按全部可见点的 `size` 极值线性映射到 `sizeRange`（开方比例，面积与数值同感）；极值相等时取 `sizeRange` 中值
- 布局：svg 视口宽 640、高取 `height`；绘图区左 48 / 右 16 / 上 16 / 下 32；x 与 y 双向网格线与刻度文本，`axis` 槽渲染两条脊线
- 悬停：点挂 `mouseenter` / `mouseleave` 写入 `hover`；`readout` 槽显示 `系列名 · x, y`（`valueFormatter` 两值），移出清空；`data-hovered` 落在命中点，`data-dimmed` 落在非命中系列（`legendHover`）的点
- 图例复用 `ChartLegend`（`swatch="square"`），`onToggle` 翻转 hidden，`onHover` 写入 `legendHover`
- 结构：root > legend（顶部，`showLegend` 时）> readout（恒渲染占位，无悬停时为空）> svg
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` 并带 `aria-label`，否则 `role="presentation"`；图例项为按钮，`Enter` / `Space` 切换显隐
- 槽位：`classNames: root / svg / grid / axis / label / point / readout / legend`；`styles: root / svg / label / legend`
