# Waterfall 骨架（app/ui/components/waterfall.tsx）

做什么：瀑布图——类目按顺序累计的浮动柱，增量从上一根落点长起，合计柱从零长起，相邻柱间一条水平连线标累计水位，变动柱顶写明该段增量。

## 组合

- [chart-scaffold](../utils/chart-scaffold.md) — 使用其 `useChartInteraction`、`chartDimmed`（交互状态机与压暗判定）
- [chart-kit](../utils/chart-kit.md) — 使用其 `bandScale`、`estimateTextWidth`、`niceTicks`、`scaleLinear`

## 步骤

### 类型与导出

- `WaterfallItem`：`{ label, value, type? = "delta" }`，`type` 取 `WaterfallItemType`（`"delta" | "total"`）。
- `WaterfallClassNames` / `WaterfallStyles`：槽位 `root` / `svg` / `grid` / `axis` / `label` / `bar` / `value` / `connector` / `hit` / `readout`。
- `WaterfallProps`：`items`、`height`（默认 260）、`valueFormatter`、`ariaLabel`、`className`、`classNames`、`styles`。
- 导出组件 `Waterfall`。

### 行为 / 状态

- 累计：`delta` 从当前水位 `from` 长到 `from + value`，水位随之移动；`total` 从零长到 `value` 并把水位重置为该值。
- 量程：所有段起止点与零同域，`niceTicks` 后向外扩到刻度端点——零轴必须落在绘图区内，负段向另一侧长。
- 几何：`VIEW_WIDTH` 640、`height` 定高宽自适应、顶部留白 22；`bandScale`（`padding` 0.3）切类目，柱宽即带宽；相邻柱间在上一段落点水位画水平连线，只连到下一根柱边缘。
- 数值标注：只标 `delta` 段，`total` 段不出（合计由悬停读数与刻度承担）；文本落柱上边缘上方 5px、水平居中——正增量补 `+`，负增量随 `format` 带负号；宽按 `estimateTextWidth`（12px）估算，超过 `band.step − 4` 的整条省略；标注随所属柱同收 `data-dimmed`。
- 颜色：骨架不内联色值，柱发 `data-tone`（`up` / `down`）并以 `fill="currentColor"` 兜底；首段按变化 0 记 `up`，非首段合计柱与首段值比较（`to >= baseline` 记 `up`，否则 `down`），增量柱按 `value >= 0` 记 `up`；语义色由皮肤按 `data-tone` 作答（上行 `success-fill`、下行 `destructive-fill`，取语义图形填充档，日 400 / 夜 500）；`classNames.bar` 的 `fill-*` 可覆盖。
- 悬停：每类目一条透明命中带（铺满绘图区高），`mouseenter` / `mouseleave` 写 `hover`；`readout` 显示类目名与该段累计值 `to`（不带正号）；`data-hovered` / `data-dimmed` 落柱与数值标注。
- 结构：root > readout（恒渲染占位）> svg；无图例。
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` + `aria-label`，否则 `role="presentation"`。
- 数值格式化：`valueFormatter` 缺省 `toLocaleString`，正增量柱顶标注补 `+`，悬停读数原样格式化。