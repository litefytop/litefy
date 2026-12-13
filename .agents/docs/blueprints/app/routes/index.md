# 根路由（app/routes/index.tsx）

做什么：`/` 站点根入口——minimal 车道首页的根路径形态：挂 global.css，meta 用中文档缺省文案（title / description / canonical / robots + 社交），默认导出直接 re-export HomeRoute。

## 组合

- [home-view](./home-view.md) — 复用其 `HomeRoute` 主体与 `homeContent` 双语文案
- [seo](../lib/seo.md) — 使用其 `socialMeta`
- [shared](../lib/shared.md) — 使用其 `siteUrl`

## 步骤

1. `links`：`app/global.css`。
2. `meta`：title / description 取 `homeContent.zh`（根路径即中文缺省面），`robots: index, follow` + canonical `${siteUrl}/`，社交标签 locale 记 zh。
3. 默认导出直接 re-export `HomeRoute`，零分支。