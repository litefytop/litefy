# MeterGroup 骨架（app/ui/components/metergroup.tsx）

做什么：只读分组量表——把多项占比渲染为同一条轨道上的相连段，发布 meter 语义；无交互。

## 组合

- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 结构 / 槽位

1. 原子骨架（零样式零布局，`className` 直通，可独立取用）：
   - `MeterTrack`：轨道容器 div，`data-track` + `aria-hidden` 自带，children 即段。
   - `MeterSegment`：单段 div，`data-item` 自带；props `percent`（0–100）、`color?`、`tip?`、`tipClassName?`——inline `width`（`percent%`）与 inline `backgroundColor` 由原子发布；`tip` 传入时保留 `data-tip`，并渲染 `aria-hidden` 提示 span（`data-tip-content`），类名走 `tipClassName`。
   - `MeterLegend`：图例块 div，`data-legend` + `aria-hidden` 自带；props `items: Array<{ label; percent; color? }>` 与槽 `classNames: { item?, swatch?, label?, percent? }`——每项 `div[data-legend-item]` > 色点 span（`data-swatch`，inline 背景）+ 名称 span（`data-label`）+ 百分比 span（`data-percent`）。
2. 组合 `MeterGroup`：
   - props：`value: Array<{ label; value; color? }>`、`min=0`、`max` 缺省取各项 `value` 之和；其余 `div` 属性透传（含 `aria-label`）。
   - 槽 `classNames: { track?, segment?, tip?, legend?, legendItem?, swatch?, label?, percent? }` 逐槽下发到原子件。
   - 根 `role="meter"` + `aria-valuemin` / `aria-valuemax` / `aria-valuenow`（now = 钳后的各项和，可访问名由消费者经 `aria-label`）+ `aria-valuetext`（缺省串接各项 `label 占比%`，以 `, ` 连接；显式值优先）——不引入可聚焦件。
   - 各项 `value` 钳入 `[min, max]` 后计宽：`value / (max − min) × 100`%，算好的 `percent` 传 `MeterSegment`；零值段不渲染；段宽总和超出轨道由轨道裁剪。
   - 段色缺省由色板 hook 按序抽取（`defaultMode: "mono"` 同族阶梯，单段即 `--chart`），显式 `color` 直通；图例色点与对应段同源同色。
   - 段 `tip` = `label · percent%`，与图例同源。
3. 行为：骨架不做 JS 补间，段宽随渲染直接跳变（过渡由皮肤表达）。

### 待定项

- 纵向 `orientation`、`labelOrientation` / `labelPosition`、`showMin` / `showMax` 端标、每项 `icon` 首版不设。