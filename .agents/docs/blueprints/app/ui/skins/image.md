# Image 皮肤（app/ui/skins/image.tsx）

做什么：Image 皮肤——裁切定位盒（`relative overflow-hidden`），`border-control` 边宽档 + `bg-muted` 背景色 + `shadow-surface` 阴影——留白的方案两答皆空；`fullSrc` 加载成功后根节点发射 `data-zoom="true"`，据此给 `cursor-zoom-in`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [image](../components/image.md) — 使用其 `Image`、`ImageProps`

## 步骤

1. 外框：同「做什么」。
2. 图片槽与占位层：绝对叠层铺满裁切（`absolute inset-0`）——主图 `object-cover`（无过渡动画）；默认骨架 `bg-skeleton skeleton` 共享脉冲 utility（仅 loading 期挂载）。
3. 查看层：`zoom` 槽为全屏 dialog（`h-dvh w-full` 居中 grid）——**显示模式必须用 `open:grid`**，裸 display 会覆盖 UA 关态 `display:none`；`full` 槽大图 `max-h-[90dvh] max-w-[90dvw] object-contain`；`close` 槽右上角钮（`rounded-md`）——`bg-muted text-muted-fg` 静置、hover 整对换成 `accent` 对；遮罩用任意值 `backdrop:bg-[rgba(0,0,0,0.6)]`。
4. 组合导出：`imagePartClasses` 供 PreviewCard 等宿主装配图片。
5. 专属令牌：无。