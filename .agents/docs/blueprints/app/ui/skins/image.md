# Image 皮肤（app/ui/skins/image.tsx）

做什么：Image 皮肤——裁切定位盒（`relative overflow-hidden`），`border-control` 边宽档 + `bg-muted` 背景色 + `shadow-surface` 阴影——留白的方案两答皆空（无边框、无阴影）；`fullSrc` 加载成功后根节点发射 `data-zoom="true"`，据此给 `cursor-zoom-in`。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [image](../components/image.md) — 使用其 `Image`、`ImageProps`

## 步骤

1. 外框：裁切定位盒（`relative overflow-hidden`），`border-control` 边宽档 + `bg-muted` 背景色 + `shadow-surface` 阴影——留白的方案两答皆空（无边框、无阴影）；`fullSrc` 加载成功后根节点发射 `data-zoom="true"`，据此给 `cursor-zoom-in`。
2. 图片槽与占位层：绝对叠层铺满裁切（`absolute inset-0`）——主图 `object-cover` 直接显示（无过渡动画，低清预览承担渐进感）；默认骨架 `motion-safe:animate-pulse`（仅 loading 期挂载，无需状态门控）。
3. 查看层：`zoom` 槽为全屏 dialog（`h-dvh w-full` 居中 grid）——**显示模式必须用 `open:grid`**，裸 display 会覆盖 UA 关态 `display:none`，透明 dialog 常驻盖图吃掉所有点击（已踩坑）；`full` 槽大图 `max-h-[90dvh] max-w-[90dvw] object-contain`；`close` 槽右上角钮（`rounded-md`，跟随主题圆角阶梯）——`bg-muted text-muted-foreground` 静置、hover 整对换成 `accent` 对（`hover:bg-accent` + `hover:text-accent-foreground`，用户定 2026-12-11 状态补齐律：悬停铺了底色就必须同状态换前景）；遮罩用任意值 `backdrop:bg-[rgba(0,0,0,0.6)]`（色板无 black token，token 写法不生效）。
4. 组合导出：`imagePartClasses` 供 PreviewCard 等宿主在自己面板内装配图片。
5. 专属令牌：无。
