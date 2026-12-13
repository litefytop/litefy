# 车道样式表直出（app/components/style-stylesheets.tsx）

做什么：共享基底 + 当前车道瘦方案文件两块代码直出——base.css 与 `schemes/<dir>/index.css` 各经 `CodeSource` 呈现，展示页「看这份样式的 CSS」的载体。

## 组合

- [source](./source.md) — 使用其 `CodeSource`、`UI_ROOT`
- [style-templates](../lib/style-templates.md) — 使用其 `findStyleTemplateByPath`、`schemeDir`

## 步骤

- 车道解析：`findStyleTemplateByPath(useLocation().pathname)` 定位当前模板，`schemeDir` 折算方案目录名；基底块固定 `schemes/base.css`、车道块按目录取 `index.css`。
- 布局：基底在上（`mb-4`）、车道在下，两块均走 `CodeSource` 的代码壳；`className` 透传给外层容器。