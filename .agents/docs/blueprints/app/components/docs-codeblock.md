# 文档代码块（app/components/docs-codeblock.tsx）

做什么：文档代码块的展示层——直接渲染构建期预高亮好的 `{ code, html, lang }` HTML（运行时零 shiki），`className` 直通外层；复制角标、相对容器与 4:3 舞台同文件导出。

## 组合

- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`
- [highlight-code](../lib/highlight-code.md) — 使用其 `HighlightedCode`、`loadHighlightedCode`、`peekHighlightedCode`

## 步骤

- CodeCopyButton：仅图标无背景的复制角标，自带 `absolute top-1 right-1`（`relative` 容器由调用方提供）；缺省可访问名随路由语言「复制代码 / Copy code」，`label` prop 改名（agents-prompt 传「复制 prompt / Copy prompt」）；成功换 `text-success-independent` 对勾，失败静默。
- CodeSurface：`relative not-typography my-5` 相对容器（首子块由 article 首子清零）+ 右上角 `CodeCopyButton`，最小高度 `min-h-[calc(var(--height-control)+var(--spacing)*2)]`；供 mdx 代码块与 agents-prompt 复用。
- CodeStage：`code-stage` 4:3 定窗 + `code-stage-scroll` 内滚，样式细则见 `app/styles/shiki.md`；入参 `HighlightedCode | null`，空值只画空窗（无提示文案、无复制钮），有值直接内嵌 `html` 并挂复制钮——加载前后同框同尺寸，不出现「加载中→裸文本→高亮」三跳。
- LazyCodeStage：按 `load` 取 `?highlight` 预高亮分片（经 highlight-code 模块级缓存，重复挂载同步命中）；传给 `CodeStage` 渲染，`className` 直通，供 component-preview / templates-detail / source 三处源码面板复用。