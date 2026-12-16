# 文档代码块（app/components/docs-codeblock.tsx）

做什么：文档代码块——shiki 异步渲染（github-light / dark 双主题、`defaultColor: false`），目标语言失败回退 text，再退裸 `pre`；`className` 直通外层。

## 组合

- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`

## 步骤

- DocsCodeBlock：shiki 异步渲染（github-light / dark 双主题、`defaultColor: false`），目标语言失败回退 text，再退裸 `pre`；`className` 直通外层。
- 性能约束：高亮结果模块级缓存（用户定 2026-12-11）——按 `lang + code` 记忆进行中的 Promise 与已完成的 HTML，同一代码块整个会话只高亮一次，重复挂载（页签切换、路由返回）同步命中不闪纯文本；缓存随会话存续不设上限（站点片段量级可忽略）。文档 mdx 的静态代码块不走本组件的运行时高亮，构建期已由 rehype-code 完成（见 `.agents/docs/blueprints/app/components/mdx.md`）。
- CodeCopyButton：仅图标无背景的复制角标，自带 `absolute top-1 right-1` 定位（`relative` 容器由调用方提供）；缺省可访问名随路由语言「复制代码 / Copy code」，`label` prop 供业务方按内容改名（agents-prompt 传「复制 prompt / Copy prompt」）；成功换 `text-success-independent` 对勾，失败静默。
- CodeSurface：`relative not-typography my-5` 相对容器（上下外边距与正文段间距同档，代码块不再紧贴上下段落；首子块由 article 首子清零）+ 右上角 `CodeCopyButton`，最小高度 `min-h-[calc(var(--height-control)+var(--spacing)*2)]`；供 mdx 代码块与 agents-prompt 复用。
- CodeStage：`code-stage` 4:3 定窗 + `code-stage-scroll` 内滚，样式细则见 `.agents/docs/blueprints/app/styles/shiki.md`。
