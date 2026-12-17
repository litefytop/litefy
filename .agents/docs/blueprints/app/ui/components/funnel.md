# Funnel 骨架（app/ui/components/funnel.tsx）

做什么：漏斗图，按阶段值收窄的梯形分层，标签与值分列右侧，悬停高亮。

## 组合

- [chart-scaffold](../utils/chart-scaffold.md) — 使用其 `useChartInteraction`（悬停与隐藏状态机）
- [chart-legend](./chart-legend.md) — 使用其 `ChartLegend`、`ChartLegendClassNames`
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 行为 / 状态

- 导出 `Funnel`；`data: FunnelStage[]`（`{ label, value, color? }`）、`gap` 默认 4、`valueFormatter` 默认 `toLocaleString`、`showLegend` 默认 false、`ariaLabel`。
- 颜色：`stage.color` 优先，否则 `useChartPalette`（`count = max(1, data.length)`、`defaultMode: "mono"`、`probeParentRef` 指根）按 index 取模——单阶段 `--chart` 原值，多阶段同色系阶梯。
- 自身状态：`hover`（阶段索引）、`hidden`（阶段集）；hidden 阶段不绘制、不参与最大宽计算。
- 布局：svg 视口宽 640、高 `max(160, data.length × 56)`；漏斗区 x 40–340（最大宽 300），标签区自 360 起；每层高 = 绘图高 / 阶段数 − `gap`。
- 宽度：本层顶边 = 可见值 / 最大可见值 × 300（负值归零），底边取下一可见层的宽度，末层底边与顶边同宽；全为 0 时梯形按 0 宽输出、只剩标签。
- 梯形路径按顶边左右端点与底边左右端点闭合，层间留 `gap` 纵向缝。
- 悬停：层挂 `mouseenter` / `mouseleave` 写 `hover`；命中层 `data-hovered`、其余 `data-dimmed`；标签与值不弱化。
- 图例复用 `ChartLegend`（`swatch="square"`），`onToggle` 翻转 hidden，`onHover` 写 `hover`；默认关闭。
- 结构：root > legend（顶部，`showLegend` 时）> svg。
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` + `aria-label`，否则 `role="presentation"`；图例项为按钮，`Enter` / `Space` 切换显隐。
- 槽位：`classNames: root / svg / band / label / value / legend`；`styles: root / svg / label / value / legend`。