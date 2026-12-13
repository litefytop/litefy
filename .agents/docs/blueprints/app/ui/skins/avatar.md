# Avatar 皮肤（app/ui/skins/avatar.tsx）

做什么：Avatar 皮肤——44×44，`md` 圆角（跟随主题圆角阶梯，与控件同档，不做专属令牌），`border` 描边（颜色走 `border` 令牌）+ `shadow-base` 抬起，`bg-muted` 背景色，裁切溢出。

## 组合

- [avatar](../components/avatar.md) — 使用其 `Avatar`、`AvatarProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 外框：44×44，`md` 圆角（跟随主题圆角阶梯，与控件同档，不做专属令牌），`border` 描边（颜色走 `border` 令牌）+ `shadow-base` 抬起，`bg-muted` 背景色，裁切溢出。
2. 图片槽：铺满整格。
3. 缺省加载占位：调用方未传 skeleton 时，皮肤渲染自有的 shimmer 块（自带样式：铺满整格、`accent` 背景色 + `motion-safe:animate-pulse`，`data-motion="reduce"` 下压平）。
4. 缺省失败占位：调用方未传 fallback 时，皮肤渲染自有的空底格子（自带样式：铺满整格、`muted` 背景色，与外框底同档）。
5. 文字 fallback：调用方传字符串时，皮肤包进自有的居中文字 span（`p-3` 居中，`text-base` + label 三项，`muted` 背景色配 `muted-foreground` 文字色）；传元素时原样渲染，外观归调用方。
