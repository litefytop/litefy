# 颜色解析（app/lib/color.ts）

做什么：`resolveColor(input)` 把任意 CSS 颜色串折算成 `RGBA`——用挂载在 body 上的隐藏探针 div 让浏览器自己解析（含 `var()`、命名色、oklch 等），失败再回退本地串解析。

## 组合

- [style-color](./style-color.md) — 再导出其 `srgbToOklch` 保持既有引用面

## 步骤

1. 探针：首个调用时建一次性隐藏 div 并常驻复用；SSR 无 document 返回 null。
2. 解析链：写 `el.style.color = input` → 读 `getComputedStyle().color` → `parseComputedColor`；计算失败回退 `parseColorString`（rgba / 十六进制与百分比分量手工折算）。
3. 边界：探针只答颜色语义，不做对比度或调色（归方案包）。