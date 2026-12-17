# OKLCH 颜色原语（app/lib/style-color.ts）

做什么：站点主题派生用的 OKLCH 颜色原语——解析、格式化、换算与对比度；不触碰 DOM，不依赖站点其他模块。边界：任意 CSS 颜色串到 RGBA 的解析归 `color.ts`，本文件只管 `oklch()` 字面量与派生律所需的数学。

## 步骤

1. `parseOklch(input)` / `formatOklch(color)`：解析 `oklch(L% C H)` 字面量（`none` 记 0、允许 `/ alpha` 后缀），按固定精度回写；非法输入返回 null — 完成标志：`tests/style-tint-boot.test.ts` 与 `tests/factory-face-sync.test.ts` 的色值比较成立。
2. `clamp01` / `srgbToOklch` / `oklchToRgb`：sRGB 与 OKLCH 互转、通道钳制 — 完成标志：取色器初始值可经 `srgbToOklch` 转成 oklch 快照色。
3. `luminance` / `contrastRatio`：按 WCAG 相对亮度算对比度——派生律据此在深墨 / 白纸之间二选一前景色；`app/lib/color.ts` 再导出 `srgbToOklch` 保持既有引用面 — 完成标志：`derive()` 产出的 `--foreground` 等配对前景与静态方案一致。