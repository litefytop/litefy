# chart-codes 图表色码池（app/ui/utils/chart-codes.ts）

做什么：图表取色的**固定色码池**——22 个 Tailwind 色相族 × 11 档真值（同读 `./tailwind-palette`，不另抄一份）。把任意锚值映射到色码，并按「同色相明度阶梯 → 相邻色相补位 → 换族」给出档序列。图表色值一律来自色码字面，**不做 OKLCH 插值**（用户定 2026-12-12：不再从任意色码里算，只允许在固定色码里选）。

## 组合

- [tailwind-palette](./tailwind-palette.md) — 使用其 `TAILWIND_FAMILIES`、`TAILWIND_SHADES`、`PaletteShade`

## 步骤
