# Banner 皮肤（app/ui/skins/banner.tsx）

做什么：Banner 皮肤——根（消费者 `className` 通道）：整宽 `bg-muted` 背景色 + `muted-fg` 文字色，`flex items-center` 排布视口与关闭钮；文字排版 `text-base` 字号加 `leading-relaxed` 行高，label 三项走 `font-field` / `tracking-label` / `case-label`；不描边、无阴影。

## 组合

- [banner](../components/banner.md) — 使用其 `Banner`、`BannerProps`
- [button](./button.md) — 使用其 `buttonInlineClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 根：同「做什么」。
2. `closable` 为 true 时根条件补 `relative`（脱离文档流关闭钮的锚点）与 `min-h-control`（关闭钮 44 命中区整高）；为 false 不自带定位与最小高度。
3. 视口槽：`flex-1 min-w-0 overflow-hidden`。
4. 轨道槽：`flex` 排成一行不换行、宽度由内容决定、垂直居中。
5. 条目槽：`inline-flex` 不被压缩、垂直居中，条目间 `gap-x-4`；`px-12` 承担首尾节奏，尾部空档同时容纳关闭钮的命中区；骨架的尾随间距内联在同一元素上。
6. 关闭钮槽：复用 `buttonVariants.text` 文字钮——无 hover 反馈；只叠加差异：`bg-muted text-muted-fg` 配对，末端绝对定位 `end-0 top-1/2 -translate-y-1/2`，落在条目尾部内间距空档内。
7. 专属令牌：无。