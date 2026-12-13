# 首页路由 · neo 车道（routes/neo-home.tsx）

做什么：`/neo/:lang` 首页入口——neo-brutalist 车道的薄路由文件，只做车道装配；页面主体实现在 [home-view](./home-view.md)。

## 组合

- [home-view](./home-view.md) — 复用其 `HomeRoute` 主体与 `homeContent` 双语文案

## 步骤

1. `links` 只挂 `routes/neo-site.css`——neo 车道唯一样式入口。
2. `meta`：语言取 `params.lang || 站点默认语言`（本道不做 `LANGUAGES` 钳制）、无 canonical、socialMeta 带 `/neo` 前缀 URL。
3. 默认导出直接 re-export `home-view` 的 `HomeRoute`，不写任何分支逻辑。
