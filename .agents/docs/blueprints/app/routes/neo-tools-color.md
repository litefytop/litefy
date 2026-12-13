# 颜色工具路由 · neo 车道（routes/neo-tools-color.tsx）

做什么：`/neo/:lang/tools/color` 颜色工具入口——neo-brutalist 车道的薄路由文件，只做车道装配；页面主体实现在 [tools-color-view](./tools-color-view.md)。

## 组合

- [tools-color-view](./tools-color-view.md) — 复用其 `ColorToolsView` 主体与 `toolsColorMeta` meta 工厂

## 步骤

1. `links` 只挂 `routes/neo-site.css`——neo 车道唯一样式入口。
2. `meta = toolsColorMeta("/neo")`——canonical 带车道前缀。
3. 页面体挂 `SiteSkinProvider`（`siteSkin`）渲染 `ColorToolsView`，不写任何分支逻辑。
