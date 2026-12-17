# Tooltip 皮肤（app/ui/skins/tooltip.tsx）

做什么：Tooltip 皮肤——接线容器不自带外观；两个着装件各走自己的 `className`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`
- [tooltip](../components/tooltip.md) — 使用其 `Tooltip`、`TooltipTrigger`、`TooltipContent`、`TooltipProps` 等

## 步骤

1. 接线容器：同「做什么」。
2. 触发词：行内车道豁免——不撑高行盒，`inline-flex` + `px-2` + `rounded-md`，`text-sm` + `font-emphasis`。
3. 浮泡：`w-max min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))]` 自适应浮层，`px-4 py-2`，`rounded-xl` + `border-frame` + `accent` 背景色 + `shadow-hint`，`text-sm` + `font-field`。
4. 专属令牌：无。