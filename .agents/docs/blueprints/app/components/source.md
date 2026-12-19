# 源码文件浏览器（app/components/source.tsx · Source / FileSource）

做什么：源码文件浏览器——顶栏 `app/ui/` 路径眉 + 分组（无样式骨架 / 皮肤 / 样式入口）文件钮，自然高度。

## 组合

- [docs-codeblock](./docs-codeblock.md) — 使用其 `LazyCodeStage`
- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`
- [highlight-code](../lib/highlight-code.md) — 使用其 `HighlightedCode`

## 步骤

- 文件列表态：同「做什么」。
- 预览态：顶栏当前文件名 + 返回钮；预览根 flex 列、默认定高 `h-128`，预览码区 `min-h-0 flex-1 overflow-hidden p-3` 撑满且不滚；`LazyCodeStage` 传 `h-full! aspect-auto!` 取消 site.css 的 4:3 定窗（无层规则须 important 覆盖）改撑满码区——单一滚动条归 CodeStage 内部 `code-stage-scroll`，杜绝连续滚动条；分片未到位只画空窗、不出提示文案。
- 高度经 `className` 由消费方接管：传 `min-h-0 flex-1 h-auto max-h-none` 即撑满父容器（安装卡），码区随之撑满、CodeStage 单内滚；不传则默认定高 `h-128` 窗口单内滚。
- rawFiles 覆盖 `app/ui` 五类 glob（components / utils / skins 与 schemes 的 `*.css`、`*/index.css`），全部走 `?highlight&import` 查询，语言与 HTML 由构建期插件按扩展名决定；`schemes/*/design.md` 不做页内预览，不进 rawFiles（改由 design-docs 新窗口直链原文）。