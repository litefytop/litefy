# Heatmap 骨架（app/ui/components/heatmap.tsx）

做什么：行列强度热力图，单元格色阶编码数值，悬停单元格读数。

## 组合

- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useSameFamilyShades`

## 步骤

### 行为 / 状态

- 导出 `Heatmap`；`rows: string[]`、`columns: string[]`、`values: number[][]`（`values[row][column]`）、`min?` / `max?`、`levels` 默认 6、`valueFormatter` 默认 `toLocaleString`、`ariaLabel`
- 颜色：`useSameFamilyShades`（utils/use-chart-palette，`count = max(2, levels)`，与 `mono` 同一阶梯）按强度取同族色阶——低值贴背景（弱）、高值抵 `--chart` 原值（强）；`min` / `max` 缺省取全部有限值极值，低于 `min` 取首档、高于 `max` 取末档，零跨度时全格取中档
- 自身状态：`hover`（`{ row, column } | null`）
- 布局：svg 视口 640 × 360；绘图区左 88 / 右 12 / 上 26 / 下 24；单元格均分绘图区，矩形内缩 1 留缝；行标签右对齐贴左缘，列标签居中标上缘
- 行/列标签抽稀：行按绘图高度 / 28、列按绘图宽度 / 36 取上限，整除步长取整，先保证不重叠
- 非有限值或越界索引的单元格不渲染；`values` 行短于 `columns` 时缺格跳过
- 悬停：单元格挂 `mouseenter` / `mouseleave` 写入 `hover`；`readout` 槽显示 `行 / 列 · 格式化值`，移出清空；`data-hovered` 落在当前单元格，其余格不弱化
- 结构：root > readout（恒渲染占位，无悬停时为空）> svg
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` 并带 `aria-label`，否则 `role="presentation"`；单元格输出 `data-value` 便于外部读值，不设逐格焦点
- 槽位：`classNames: root / svg / cell / rowLabel / columnLabel / readout`；`styles: root / svg / rowLabel / columnLabel`
