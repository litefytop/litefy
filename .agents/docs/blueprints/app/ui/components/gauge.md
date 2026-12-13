# Gauge 骨架（app/ui/components/gauge.tsx）

做什么：半圆仪表盘，轨道弧、数值弧与中心读数。

## 组合

- [chart-kit](../utils/chart-kit.md) — 使用其 `polar`
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 行为 / 状态

- 导出 `Gauge`；`value`、`min` 默认 0、`max` 默认 100、`label?`、`valueFormatter` 默认 `toLocaleString`、`thickness` 默认 16、`color?`、`ariaLabel`
- 比例 `ratio = clamp((value - min) / (max - min), 0, 1)`；`max <= min` 时按 0
- 布局：svg 视口 240 × 150，圆心 `(120, 120)`、半径 90，弧从 -180° 到 0°（上半圆）；弧宽取 `thickness`，端点圆头
- 弧以描边路径表达：轨道整段（`track` 槽），数值弧用同路径加 `stroke-dasharray` 按比例截断（`arc` 槽），两段同起止点
- 数值弧颜色：`color` 优先，否则 `useChartPalette`（utils/use-chart-palette，`count = 1`、`probeParentRef` 指向根）首色——单档短路 `mono`，末档即 `--chart` 原值，仪表恒读图表色
- 读数：中心 `readout` 槽显示格式化后的 `value`，`label` 槽显示说明文字；两者恒渲染，缺 `label` 时该槽为空
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` 并带 `aria-label`，否则 `role="presentation"`
- 槽位：`classNames: root / svg / track / arc / readout / label`；`styles: root / svg / readout / label`
