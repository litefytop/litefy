# Treemap 骨架（app/ui/components/treemap.tsx）

做什么：矩形树图——按占比把画布切成面积正比的矩形，一块一类目，名称与数值就地标注。

## 组合

- [chart-scaffold](../utils/chart-scaffold.md) — 使用其 `useChartInteraction`、`chartDimmed`（交互状态机与压暗判定）
- [chart-kit](../utils/chart-kit.md) — 使用其 `estimateTextWidth`
- [use-chart-palette](../utils/use-chart-palette.md) — 使用其 `useChartPalette`

## 步骤

### 类型与导出

- `TreemapItem`：`{ label, value }`；零值与负值不参与布局
- `TreemapClassNames` / `TreemapStyles`：槽位 `root` / `svg` / `tile` / `label` / `readout`
- `TreemapProps`：`data`、`height`（默认 320）、`valueFormatter`、`ariaLabel`、`className`、`classNames`、`styles`
- 导出组件 `Treemap`

### 行为 / 状态

- 布局：私有 `squarify` 按面积降序摆放——逐行取最短边、按最差长宽比决定换行，行内按面积切分，坐标全在 `VIEW_WIDTH` 640 × `height` 的视口内算，不做 DOM 测量
- 缝隙：每块向内收 1px，缝由画布底色露出，不画描边
- 标注：块宽 ≥ 72 且高 ≥ 30 时in-place 写名称（按 `estimateTextWidth` 截断加省略号），高 ≥ 52 时再补一行数值；装不下的块只留色块
- 面积：`squarify` 收的是绝对面积（`占比 × VIEW_WIDTH × height`），不是裸占比——视口尺寸必须并进面积，否则切出来的块只有几个像素
- 颜色：`useChartPalette`（`count = min(8, max(2, data.length + 1))`、`defaultMode: "mono"`、`probeParentRef` 指向根）按面积名次取档，取 `palette.slice(1)` 的强半段（丢最弱一档），用完循环
- 悬停：块自身即命中区，`mouseenter` / `mouseleave` 写 `hover`；`readout` 显示名称、数值与占比（一位小数）；`data-hovered` / `data-dimmed` 落在块上
- 结构：root > readout（恒渲染占位）> svg；没有图例、没有坐标轴
- 无障碍：svg 仅在传 `ariaLabel` 时 `role="img"` 并带 `aria-label`，否则 `role="presentation"`
