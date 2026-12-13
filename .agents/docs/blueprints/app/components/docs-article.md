# 文档正文壳（app/components/docs-article.tsx）

做什么：文档正文壳——包住文档 MDX 正文的壳件，挂在 `DocsShell` 的 main 滚动列内。

## 组合

- [docs-page-nav](./docs-page-nav.md) — 使用其 `DocsPageNav`
- [related-components](./related-components.md) — 使用其 `RelatedComponents`

## 步骤

- 层：界面域·壳层——包住文档 MDX 正文的壳件，挂在 `DocsShell` 的 main 滚动列内。
- 导出 `DocsArticle`：props 为 `title` / `description` / `locale` / `markdownUrl` / `githubPath` / `tree` / `slug` / `children`。
- 正文盒 `<article class="typography">` 宽走 `max-w-160` 居中随方案栅格缩放；子代排版约束（表格、标题上下距、段落行宽 40em、列表项间距）全写在 article 的任意变体类串里，排版令牌与行宽见 `.agents/docs/blueprints/app/components/docs-shell.md`。
- 头部页题工具条：`h1` 页题 + 可选描述段，其下 flex 工具行放「复制 Markdown」按钮与「打开」下拉菜单（查看 Markdown、在 ChatGPT / Claude 打开，有 `githubPath` 时追加在 GitHub 打开）；复制成功 2 秒回显；工具条只含按钮件、不吃正文链接排版。
- 尾部：`children`（MDX 正文）之后挂 `RelatedComponents`（组件条目 `slug` 命中依赖表才出，见 `.agents/docs/blueprints/app/components/related-components.md`），再挂 `DocsPageNav`（`tree` 传入才渲染，见 `.agents/docs/blueprints/app/components/docs-page-nav.md`）。
- 文案收在文件头 `LABELS`（`.agents/docs/blueprints/app/lib/i18n.md`），按 `labelsOf(locale)` 索引。
