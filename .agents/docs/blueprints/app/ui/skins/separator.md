# Separator 皮肤（app/ui/skins/separator.tsx）

做什么：Separator 皮肤——颜色走 `border` 令牌，方向由 wrapper `orientation` prop 选串解析（默认横向），横向 `h-px`、纵向 `w-px` + `min-h-6` 下限。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [separator](../components/separator.md) — 使用其 `Separator`、`SeparatorProps`

## 步骤

1. 裸线形态（无 children）：发丝线——同「做什么」所列。
2. 带标签形态：flex 居中行（display 由骨架内联），`gap-2` 节奏；横向 `w-full` + `my-4` 纵向外距，纵向只留 `min-h-6`；标签走 `text-label leading-label font-label tracking-label case-label` + `foreground`；线仍是 `bg-border`（`classNames.line`）。
3. 专属令牌：无。