# useChartPalette 图表色板（app/ui/utils/use-chart-palette.ts）

做什么：图表取色的唯一模块——纯计算的固定色码池：22 个 Tailwind 色相族 × 11 档真值（读 `./tailwind-palette`），把锚值映射到色码，按「同色相明度阶梯 → 相邻色相补位 → 换族」给出档序列，色值一律取色码字面，不做 OKLCH 插值；React 取色层：canvas 像素与多系列 DOM 场景在 JS 里从 `--chart` 派生色值，负责探针读取、档位解析与三档组装。WCAG 相对亮度比用于锚码落位与档序筛选。边界：不读业务色、不写 CSS 类、不负责绘制。口径：hook 不读根元素 dark 类；雷达锚 `--chart`；折线 `defaultMode` 为 `count ≤ 5 ? "mono" : "fixed"`（≤5 系列吃 mono 五档，超过走 fixed）。

## 组合

- [tailwind-palette](./tailwind-palette.md) — 使用其 `TAILWIND_FAMILIES`、`TAILWIND_SHADES`、`PaletteShade`

## 步骤

（暂无）