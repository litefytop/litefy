# 首页路由 · minimal 车道（routes/home.tsx）

做什么：`/:lang` 首页入口——minimal 车道的薄路由文件，只做车道装配；页面主体实现在 [home-view](./home-view.md)。

## 组合

- [home-view](./home-view.md) — 复用其 `HomeRoute` 主体与 `homeContent` 双语文案

## 步骤

1. `links` 只挂 `app/global.css`——minimal 车道唯一样式入口。
2. `meta`：语言钳制（`LANGUAGES` 不含时回站点默认语言）、canonical `${siteUrl}/{lang}`、`robots: index, follow` 与 socialMeta；canonical 与 og:locale 使用钳制后的语言。
3. 默认导出直接 re-export `home-view` 的 `HomeRoute`，不写任何分支逻辑。
