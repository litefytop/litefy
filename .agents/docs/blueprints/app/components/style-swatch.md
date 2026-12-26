# 车道身份色卡（app/components/style-swatch.tsx）

做什么：车道名旁的四格身份色条——primary / accent / background / muted 四枚色块一行排开，预览车道身份配色。

## 组合

- [style-derive](../lib/style-derive.md) — 使用其 `getSnapshotCached`、`subscribeSnapshot`
- [style-templates](../lib/style-templates.md) — 使用其 `StyleTemplate` 类型
- [use-theme](../ui/utils/use-theme.md) — 使用其 `useTheme`（日 / 夜切色，`system` 跟系统媒体查询）
- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`（`cn`）

## 步骤

- 取色：按当前解析后的主题（`light` / `dark`，`system` 监听 `prefers-color-scheme`）选日或夜档；预编辑车道读实时快照的对应档（`snapshot.colors.dark` 缺省回退模板出厂夜色，SSR 快照 null 保水合一致），预设车道读模板生成的 `identity[dark ? "dark" : "light"]`——色值字面量直写 `backgroundColor`，禁 `var()`（否则解析到所在车道，行行同色）。
- 呈现：`aria-hidden` 纯装饰，四格 `size-4` 发丝边框（`border-hair border-border`），`cn` 合并消费方 className。