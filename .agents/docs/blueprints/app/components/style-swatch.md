# 车道身份色卡（app/components/style-swatch.tsx）

做什么：车道名旁的四格身份色条——primary / accent / background / muted 四枚色块一行排开（用户定 2026-12-06：四格独立不折叠成块），预览车道身份配色。

## 组合

- [style-derive](../lib/style-derive.md) — 使用其 `getSnapshotCached`、`subscribeSnapshot`
- [style-templates](../lib/style-templates.md) — 使用其 `StyleTemplate` 类型
- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`（`cn`）

## 步骤

- 取色：预编辑车道读实时快照的 light 面（经 `useSyncExternalStore` 外部 store，SSR 快照 null 保水合一致），预设车道读模板自带的固定 identity——色值一律字面量直写 `backgroundColor`，禁 `var()`（否则解析到所在车道，行行同色）。
- 呈现：`aria-hidden` 纯装饰，四格 `size-4` 发丝边框（`border-hair border-border`），`cn` 合并消费方 className。