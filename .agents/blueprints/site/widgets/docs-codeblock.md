# 文档代码块（app/components/docs-codeblock.tsx）

- DocsCodeBlock：shiki 异步渲染（github-light / dark 双主题、`defaultColor: false`），目标语言失败回退 text，再退裸 `pre`；`className` 直通外层。
- CodeCopyButton：仅图标无背景的复制角标，自带 `absolute top-1 right-1` 定位（`relative` 容器由调用方提供）；缺省可访问名随路由语言「复制代码 / Copy code」，`label` prop 供业务方按内容改名（agents-prompt 传「复制 prompt / Copy prompt」）；成功换 `text-success-independent` 对勾，失败静默。
- CodeSurface：`relative not-typography` 相对容器 + 右上角 `CodeCopyButton`，最小高度 `min-h-[calc(var(--height-control)+var(--spacing)*2)]`；供 mdx 代码块与 agents-prompt 复用。
- CodeStage：`code-stage` 4:3 定窗 + `code-stage-scroll` 内滚，样式细则见 `site/shell/shiki-css.md`。
