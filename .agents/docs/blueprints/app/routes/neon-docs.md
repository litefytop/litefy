# 文档路由 · neon-gradient 车道（app/routes/neon-docs.tsx）

做什么：`:lang/docs/*` 文档入口——neon-gradient 车道的薄路由文件，只做车道装配；页面主体实现在 [docs-view](./docs-view.md)。

## 组合

- [docs-view](./docs-view.md) — 复用其 `DocsView` 主体与 `preloadDocsPage`
- [site-skin](../components/site-skin.md) — 使用其 `SiteSkinProvider`
- [site-skin-bundle](../components/site-skin-bundle.md) — 使用其 `siteSkin`

## 步骤

1. `links` 挂车道专属站点样式 `./neon-site.css`——neon-gradient 车道 chrome 的唯一样式入口（区别于 minimal 的 global.css）。
2. `clientLoader`：按路径 `preloadDocsPage` 后 `hydrate = true`。
3. 默认导出：`SiteSkinProvider` 包 `DocsView`——与 minimal docs 同构，差异只有样式入口与车道前缀。