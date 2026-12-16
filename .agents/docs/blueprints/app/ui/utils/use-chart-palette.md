# useChartPalette 图表色板（app/ui/utils/use-chart-palette.ts）

做什么：图表取色的唯一模块（用户定 2026-12-16：色码池与取色 hook 是同一个工作，合并入本文件）——纯计算的固定色码池：22 个 Tailwind 色相族 × 11 档真值（同读 `./tailwind-palette`，不另抄一份），把任意锚值映射到色码，并按「同色相明度阶梯 → 相邻色相补位 → 换族」给出档序列，色值一律来自色码字面，**不做 OKLCH 插值**（用户定 2026-12-12：不再从任意色码里算，只允许在固定色码里选）；React 取色层：canvas 像素与多系列 DOM 场景吃不到 CSS 类，色值在 JS 里从 `--chart` 派生，负责探针读取、档位解析与三档组装。WCAG 相对亮度比用于锚码落位与档序筛选。边界：不读业务色、不写 CSS 类、不负责绘制。

## 组合

- [tailwind-palette](./tailwind-palette.md) — 使用其 `TAILWIND_FAMILIES`、`TAILWIND_SHADES`、`PaletteShade`

## 步骤

### 待定项

1. （已解除）neon-gradient 背景分档曾依赖「hook 读根元素 dark 类」的判定；色板日夜统一后 hook 不再读 dark 类。
2. （已解除）雷达曾以 `--primary` 挂头，改为锚 `--chart` 后品牌无彩不再影响图表。
3. （已解除）折线曾按 ≥3 系列走 `fixed` 分类色板；用户定 2026-12-16：≤5 系列一律吃 `mono` 的 5 档组，超过 5 个才走 `fixed`——骨架 `defaultMode` 已改为 `count ≤ 5 ? "mono" : "fixed"`，与其他图表的 mono 缺省对齐。