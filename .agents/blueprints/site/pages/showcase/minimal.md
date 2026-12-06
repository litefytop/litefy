# Showcase · 默认车道（routes/showcase.tsx）

- 默认车道没有 showcase：`/:lang/showcase/:slug` 是一个薄重定向模块，保留文件名占住路径以防 404，任何 slug 一律 `<Navigate to="/{lang}" replace />`（lang 取路由参数，缺省站点默认语言），`links` 仍挂 `global.css` 以免跳转瞬间丢样式。
- 默认首页的原 showcase 卡位置由「切换风格」引导卡承担（见 `site/pages/home.md` 与 `site/widgets/style-switch-card.md`）；三条预设车道的 showcase 不受影响。
- 默认车道的观感入口只剩首页、组件文档与主题编辑器；styles 文档页在默认车道不渲染 showcase 链接（`components/showcase-link.tsx` 在自定义槽返回 `null`）。
