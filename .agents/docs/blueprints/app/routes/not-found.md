# 404 路由（app/routes/not-found.tsx）

做什么：全站兜底 404——`*` 通配进本路由，HomeShell chrome 包 404 视图；URL 里的语言段顺手记进 localStorage 首选语言，meta 标 Not Found。

## 组合

- [docs-shell](../components/docs-shell.md) — 使用其 `HomeShell`
- [site-skin](../components/site-skin.md) — 使用其 `SiteSkinProvider`、`useSiteSkin`
- [site-skin-bundle](../components/site-skin-bundle.md) — 使用其 `siteSkin`
- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`
- [shared](../lib/shared.md) — 使用其 `appName`

## 步骤

1. `meta`：`Not Found - {appName}` 单条标题。
2. 语言记忆：`useParams().lang` 存在且在浏览器端时写 `localStorage["preferred-language"]`——404 也不丢语言偏好；locale 缺省回站点默认语言。
3. 视图：`SiteSkinProvider` 下经 `useSiteSkin` 取 `buttonVariants`，「返回文档」链接指向站点根，包在 HomeShell chrome 里呈现。