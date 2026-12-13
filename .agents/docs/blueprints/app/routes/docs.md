# 文档路由 · minimal 车道（app/routes/docs.tsx）

做什么：`:lang/docs/*` 文档入口——minimal 车道的薄路由文件，只做车道装配；页面主体实现在 [docs-view](./docs-view.md)。

## 组合

- [docs-view](./docs-view.md) — 复用其 `DocsView` 主体与 `preloadDocsPage`
- [site-skin](../components/site-skin.md) — 使用其 `SiteSkinProvider`
- [site-skin-bundle](../components/site-skin-bundle.md) — 使用其 `siteSkin`

## 步骤

1. `links` 只挂 `app/global.css`——minimal 车道唯一样式入口。
2. `clientLoader`：按路径 `preloadDocsPage` 后 `hydrate = true`——首屏文档数据预载随水合完成。
3. 默认导出：`SiteSkinProvider` 包 `DocsView`，不写任何页面分支。