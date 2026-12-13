# Showcase · 默认车道（routes/showcase.tsx）

做什么：Showcase · 默认车道——默认车道（自定义槽）的 showcase 就是主题编辑器：`/:lang/showcase/custom`（slug = `CUSTOM_STYLE_SLUG`）渲染主题编辑器，页面契约见 `.agents/docs/blueprints/app/routes/appearance-view.md`；其余 slug 保留薄重定向回首页 `/{lang}`（lang 取路由参数，缺省站点默认语言），`links` 仍挂 `global.css` 以免跳转瞬间丢样式（用户定 2026-12-11：编辑器迁入其对应 showcase 页）。

## 组合

- [appearance-view](./appearance-view.md) — 使用其 `AppearanceView`、`appearanceMeta`

## 步骤

- 默认车道（自定义槽）的 showcase 就是主题编辑器：`/:lang/showcase/custom`（slug = `CUSTOM_STYLE_SLUG`）渲染主题编辑器，页面契约见 `.agents/docs/blueprints/app/routes/appearance-view.md`；其余 slug 保留薄重定向回首页 `/{lang}`（lang 取路由参数，缺省站点默认语言），`links` 仍挂 `global.css` 以免跳转瞬间丢样式（用户定 2026-12-11：编辑器迁入其对应 showcase 页）。
- 默认首页的原 showcase 卡位置由「切换风格」引导卡承担（见 `.agents/docs/blueprints/app/routes/home.md` 与 `.agents/docs/blueprints/app/components/style-switch-card.md`）；三条预设车道的 showcase 不受影响。
- 默认车道的观感入口是首页、组件文档与 showcase（即主题编辑器）；styles 文档页在默认车道不渲染 showcase 链接（`components/showcase-link.tsx` 在自定义槽返回 `null`——预设 showcase 只属于预设车道）。
