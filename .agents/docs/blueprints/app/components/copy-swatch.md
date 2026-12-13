# 令牌色值复制钮（app/components/copy-swatch.tsx）

做什么：语义令牌的复制入口——点击时实时读根元素上该令牌的原始值并复制，成功后原位盖 Check 圆标 3 秒，`role="status"` 静默播报。

## 组合

- [icons](./icons.md) — 使用其 `Check`
- [clipboard](../lib/clipboard.md) — 使用其 `copyText`
- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`（`Button`、`cn`）

## 步骤

- 取值：`readTokenRaw` 在调用时 `getComputedStyle(document.documentElement).getPropertyValue(token)`，永不换算 HEX——复制结果与令牌定义逐字一致；SSR 下返回空串。
- 反馈：成功后 `copied` 置真盖成功色圆标（`aria-hidden` 纯视觉），语义由 `sr-only` 的 `role="status"` 承担；timer 挂 unmount 清理。
- 按钮：text 变体 + 自定义 className 合并，`aria-label` 为「令牌名 — 已复制文案」。